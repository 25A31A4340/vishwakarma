import { SITE_CONFIG } from "../../data/siteConfig.js";
import { store } from "../state/store.js";
import {
  askItemQuestion,
  getAskStatus,
  getSuggestedPrompts,
  listSelectableContexts,
  resolveContextItem,
  subscribeAskStatus,
  toggleAskOnlineMode,
} from "../services/askService.js";
import { ICONS, announce, escapeHtml, renderSafeRichText, safeExternalUrl } from "../utils/dom.js";
import { renderTrustBadge } from "../utils/trust.js";

function renderMessage(msg) {
  const isUser = msg.role === "user";
  const citations = Array.isArray(msg.citations) ? msg.citations : [];

  const citationsHtml =
    !isUser && citations.length > 0
      ? `
      <div class="chat-citations">
        <strong>Sources &amp; fields relied on:</strong>
        ${citations
          .map((c) => {
            const url = safeExternalUrl(c.url);
            const fields = Array.isArray(c.fieldsUsed) ? c.fieldsUsed.join(", ") : "";
            return `
              <div>
                ${renderTrustBadge(c.reviewStatus || "draft")}
                <span>${escapeHtml(c.sourceTitle || c.recordRef || `${SITE_CONFIG.name} entry`)}</span>
                ${fields ? `<span class="mono">[${escapeHtml(fields)}]</span>` : ""}
                ${
                  url
                    ? `— <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.urlLabel || "External link")} ${ICONS.external}</a>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>`
      : "";

  return `
    <div class="chat-msg ${isUser ? "chat-msg-user" : "chat-msg-assistant"}">
      <div class="chat-msg-text">${isUser ? `<p>${escapeHtml(msg.text)}</p>` : renderSafeRichText(msg.text)}</div>
      ${citationsHtml}
    </div>
  `;
}

function renderContextOptions(selectedContext) {
  const all = listSelectableContexts();
  const grouped = new Map();
  for (const opt of all) {
    if (!grouped.has(opt.group)) grouped.set(opt.group, []);
    grouped.get(opt.group).push(opt);
  }
  const selectedKey =
    selectedContext && selectedContext.type !== "none" && selectedContext.id
      ? `${selectedContext.type}::${selectedContext.id}`
      : "none::";

  let html = "";
  for (const [group, items] of grouped.entries()) {
    html += `<optgroup label="${escapeHtml(group)}">`;
    for (const item of items) {
      const value = item.id ? `${item.type}::${item.id}` : "none::";
      html += `<option value="${escapeHtml(value)}" ${value === selectedKey ? "selected" : ""}>${escapeHtml(item.label)}</option>`;
    }
    html += `</optgroup>`;
  }
  return html;
}

let activeAskPanelStatusUnsub = null;

function describePanelStatus(st) {
  if (st.checking) {
    return {
      text: "Checking Live AI server…",
      btnLabel: "Checking…",
      btnCls: "pill-mode-tag",
      pressed: "false",
      disabled: true,
    };
  }
  if (st.liveActive) {
    return {
      text: `Live AI (${st.providerLabel} • ${st.model}) • Student topics only`,
      btnLabel: "Online",
      btnCls: "pill-mode-tag is-live",
      pressed: "true",
      disabled: false,
    };
  }
  if (st.source === "static-no-backend" || st.source === "file" || st.source === "unreachable") {
    return {
      text: "Live AI is unavailable right now.",
      btnLabel: "Go Online",
      btnCls: "pill-mode-tag is-offline-switch",
      pressed: "false",
      disabled: false,
    };
  }
  return {
    text: st.lastNotice || "Live AI is unavailable right now.",
    btnLabel: "Go Online",
    btnCls: "pill-mode-tag is-offline-switch",
    pressed: "false",
    disabled: false,
  };
}

/**
 * Shared Ask UI mounted inside either the contextual slide-over drawer
 * or the dedicated #/ask workspace view.
 */
export function renderAskPanel(container, { threadId, isDrawer = false, onClose = null, onOpenFull = null, showToast = null }) {
  let thread = threadId ? store.getThread(threadId) : store.getThread(store.getState().activeThreadId);
  if (!thread) {
    thread = store.createThread({ context: { type: "none", id: null, label: "No specific item" } });
  }

  let isRenaming = false;
  let isSending = false;
  let inlineError = "";

  const draw = () => {
    const fresh = store.getThread(thread.id);
    if (!fresh) {
      container.innerHTML = `
        <div class="ask-shell">
          <div class="state-card" style="margin:1.5rem;">
            <h3>Thread removed</h3>
            <p>This conversation was deleted. Start a fresh scoped question anytime.</p>
            <button type="button" class="btn btn-primary btn-sm" id="ask-recover-btn">Start new thread</button>
          </div>
        </div>
      `;
      container.querySelector("#ask-recover-btn")?.addEventListener("click", () => {
        thread = store.createThread({ context: { type: "none", id: null, label: "No specific item" } });
        draw();
      });
      return;
    }
    thread = fresh;

    const resolved = resolveContextItem(thread.context);
    const prompts = getSuggestedPrompts(resolved);

    container.innerHTML = `
      <div class="ask-shell">
        <div class="ask-header">
          <div class="ask-header-top">
            ${
              isRenaming
                ? `
                <form class="ask-rename-form" id="ask-rename-form">
                  <label class="sr-only" for="ask-rename-input-${isDrawer ? "drawer" : "page"}">Rename thread</label>
                  <input
                    id="ask-rename-input-${isDrawer ? "drawer" : "page"}"
                    class="input"
                    type="text"
                    maxlength="80"
                    value="${escapeHtml(thread.title)}"
                    required
                  />
                  <button type="submit" class="btn btn-primary btn-sm">Save</button>
                  <button type="button" class="btn btn-sm" id="ask-rename-cancel">Cancel</button>
                </form>`
                : `
                <div class="ask-thread-title-wrap">
                  <h2 class="ask-thread-title" title="${escapeHtml(thread.title)}">${escapeHtml(thread.title)}</h2>
                  ${thread.isDemoSeed ? `<span class="badge badge-demo">Demo</span>` : ""}
                </div>
                <div class="btn-row">
                  <button type="button" class="btn btn-sm btn-ghost" id="ask-rename-btn" title="Rename thread" aria-label="Rename thread">
                    ${ICONS.edit}
                  </button>
                  <button type="button" class="btn btn-sm ${thread.pinned ? "btn-primary" : "btn-ghost"}" id="ask-pin-btn" aria-pressed="${thread.pinned}" title="${thread.pinned ? "Unpin thread" : "Pin thread"}">
                    ${ICONS.pin}<span>${thread.pinned ? "Pinned" : "Pin"}</span>
                  </button>
                  ${
                    isDrawer && onOpenFull
                      ? `<button type="button" class="btn btn-sm" id="ask-expand-btn">Full view</button>`
                      : ""
                  }
                  ${
                    isDrawer && onClose
                      ? `<button type="button" class="icon-btn" id="ask-drawer-close" aria-label="Close Ask panel">${ICONS.close}</button>`
                      : ""
                  }
                </div>`
            }
          </div>

          <div class="ask-context-bar">
            <label for="ask-context-select-${isDrawer ? "drawer" : "page"}" class="muted"><strong>Context:</strong></label>
            <select
              id="ask-context-select-${isDrawer ? "drawer" : "page"}"
              class="select"
              style="height:32px; flex:1; min-width:160px; max-width:100%;"
            >
              ${renderContextOptions(thread.context)}
            </select>
            ${
              resolved
                ? `${renderTrustBadge(resolved.reviewStatus)}
                   <a href="${escapeHtml(resolved.href)}" class="small" ${isDrawer ? 'data-close-on-nav="true"' : ""}>Open item ${ICONS.arrowRight}</a>`
                : `<span class="badge badge-neutral">Single-item scope</span>`
            }
          </div>
        </div>

        <div class="ask-offline-strip" style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
          ${(() => {
            const st = getAskStatus();
            const info = describePanelStatus(st);
            return `
              <span id="ask-panel-status-text">${escapeHtml(info.text)}</span>
              <button
                type="button"
                id="ask-panel-mode-toggle"
                class="${info.btnCls}"
                aria-pressed="${info.pressed}"
                ${info.disabled ? "disabled" : ""}
              ><span class="pill-mode-dot" aria-hidden="true"></span><span>${escapeHtml(info.btnLabel)}</span></button>
            `;
          })()}
        </div>

        <div class="ask-messages" id="ask-messages-${isDrawer ? "drawer" : "page"}" role="log" aria-live="polite">
          ${
            thread.messages.length === 0
              ? `
              <div class="state-card" style="margin:auto 0; padding:1.5rem 1.2rem;">
                <h3>${resolved ? `Ask about "${escapeHtml(resolved.title)}"` : `Ask about one ${escapeHtml(SITE_CONFIG.name)} item`}</h3>
                <p>
                  ${
                    getAskStatus().liveActive
                      ? resolved
                        ? `Live AI answers your question with this single ${escapeHtml(resolved.typeLabel)} attached as context.`
                        : `Ask any AI, Data Science, CS, programming, or career question — powered by Live AI.`
                      : resolved
                      ? `Offline Mode reads only the structured fields and source metadata inside this single ${escapeHtml(resolved.typeLabel)}.`
                      : `Choose a roadmap step, concept, company profile, or model demo entry above to ask grounded offline questions.`
                  }
                </p>
              </div>`
              : thread.messages.map(renderMessage).join("")
          }
          ${
            inlineError
              ? `<div class="callout callout-draft" role="alert"><strong>Could not process question:</strong><p>${escapeHtml(inlineError)}</p></div>`
              : ""
          }
        </div>

        <div class="ask-prompts" aria-label="Suggested questions">
          ${prompts
            .map(
              (p) =>
                `<button type="button" class="prompt-pill" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`
            )
            .join("")}
        </div>

        <div class="ask-composer">
          <form class="ask-form" id="ask-form-${isDrawer ? "drawer" : "page"}">
            <label class="sr-only" for="ask-input-${isDrawer ? "drawer" : "page"}">Ask a question about the selected item</label>
            <textarea
              id="ask-input-${isDrawer ? "drawer" : "page"}"
              class="ask-input"
              rows="2"
              placeholder="${resolved ? `Ask about ${escapeHtml(resolved.title)}...` : "Select an item above or ask how offline mode works..."}"
              ${isSending ? "disabled" : ""}
            ></textarea>
            <button type="submit" class="btn btn-primary" ${isSending ? "disabled" : ""}>
              ${isSending ? "Working..." : "Send"}
            </button>
          </form>
          <span class="small muted">Enter to send • Shift+Enter for new line • Stored locally in your browser only.</span>
        </div>
      </div>
    `;

    // Scroll to bottom when messages exist
    const msgWrap = container.querySelector(`#ask-messages-${isDrawer ? "drawer" : "page"}`);
    if (msgWrap && thread.messages.length > 0) {
      msgWrap.scrollTop = msgWrap.scrollHeight;
    }

    // Bind events
    container.querySelector("#ask-panel-mode-toggle")?.addEventListener("click", async () => {
      const res = await toggleAskOnlineMode();
      announce(res.message);
      showToast?.(res.message, !res.ok);
    });

    container.querySelector("#ask-drawer-close")?.addEventListener("click", () => onClose?.());
    container.querySelector("#ask-expand-btn")?.addEventListener("click", () => {
      store.setActiveThread(thread.id);
      onOpenFull?.();
    });

    container.querySelectorAll("[data-close-on-nav='true']").forEach((a) => {
      a.addEventListener("click", () => onClose?.());
    });

    container.querySelector("#ask-pin-btn")?.addEventListener("click", () => {
      store.togglePinThread(thread.id);
      announce(thread.pinned ? "Unpinned conversation." : "Pinned conversation to sidebar.");
      draw();
    });

    container.querySelector("#ask-rename-btn")?.addEventListener("click", () => {
      isRenaming = true;
      draw();
      container.querySelector(`#ask-rename-input-${isDrawer ? "drawer" : "page"}`)?.focus();
    });

    container.querySelector("#ask-rename-cancel")?.addEventListener("click", () => {
      isRenaming = false;
      draw();
    });

    container.querySelector("#ask-rename-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = container.querySelector(`#ask-rename-input-${isDrawer ? "drawer" : "page"}`);
      const next = input?.value?.trim();
      if (next) {
        store.renameThread(thread.id, next);
      }
      isRenaming = false;
      draw();
    });

    container
      .querySelector(`#ask-context-select-${isDrawer ? "drawer" : "page"}`)
      ?.addEventListener("change", (e) => {
        const val = e.target.value;
        const [type, id] = val.split("::");
        const opt = listSelectableContexts().find(
          (o) => o.type === type && (o.id || "") === (id || "")
        );
        store.updateThreadContext(thread.id, {
          type: type || "none",
          id: id || null,
          label: opt ? opt.label : "No specific item",
        });
        announce(`Updated Ask context to ${opt ? opt.label : "General"}.`);
        draw();
      });

    const submitQuestion = async (rawText) => {
      const text = String(rawText || "").trim();
      if (!text || isSending) return;
      inlineError = "";
      isSending = true;
      const priorHistory = (store.getThread(thread.id)?.messages || []).slice(-6);
      store.appendMessage(thread.id, { role: "user", text });
      draw();
      try {
        const answer = await askItemQuestion(text, store.getThread(thread.id)?.context, {
          history: priorHistory,
        });
        store.appendMessage(thread.id, {
          role: "assistant",
          text: answer.text,
          citations: answer.citations,
        });
      } catch (err) {
        inlineError = err?.message || "Unexpected error generating offline context reply.";
      } finally {
        isSending = false;
        draw();
        container.querySelector(`#ask-input-${isDrawer ? "drawer" : "page"}`)?.focus();
      }
    };

    container.querySelectorAll("[data-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        submitQuestion(btn.getAttribute("data-prompt"));
      });
    });

    const inputEl = container.querySelector(`#ask-input-${isDrawer ? "drawer" : "page"}`);
    inputEl?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitQuestion(inputEl.value);
      }
    });

    container.querySelector(`#ask-form-${isDrawer ? "drawer" : "page"}`)?.addEventListener("submit", (e) => {
      e.preventDefault();
      submitQuestion(inputEl?.value || "");
    });
  };

  draw();

  activeAskPanelStatusUnsub?.();
  activeAskPanelStatusUnsub = subscribeAskStatus((st) => {
    const textEl = container.querySelector("#ask-panel-status-text");
    const btnEl = container.querySelector("#ask-panel-mode-toggle");
    if (!container.isConnected || (!textEl && !btnEl)) {
      activeAskPanelStatusUnsub?.();
      activeAskPanelStatusUnsub = null;
      return;
    }
    const info = describePanelStatus(st);
    if (textEl) textEl.textContent = info.text;
    if (btnEl) {
      btnEl.className = info.btnCls;
      btnEl.setAttribute("aria-pressed", info.pressed);
      btnEl.disabled = info.disabled;
      btnEl.innerHTML = `<span class="pill-mode-dot" aria-hidden="true"></span><span>${escapeHtml(info.btnLabel)}</span>`;
    }
  });
}
