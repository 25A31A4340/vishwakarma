import { SITE_CONFIG } from "../../data/siteConfig.js";
import { store } from "../state/store.js";
import { getAskStatus, toggleAskOnlineMode } from "../services/askService.js";
import { ICONS, announce, escapeHtml } from "../utils/dom.js";

let confirmResetOpen = false;

function renderThreadRow(thread, activeThreadId, isChatView) {
  const isActive = isChatView && thread.id === activeThreadId;
  return `
    <li class="thread-item ${isActive ? "is-active" : ""}">
      <button
        type="button"
        class="thread-open-btn"
        data-thread-action="open"
        data-thread-id="${escapeHtml(thread.id)}"
        aria-current="${isActive ? "page" : "false"}"
        title="${escapeHtml(thread.title)}"
      >
        <span class="thread-title">${escapeHtml(thread.title)}</span>
      </button>
      <div class="thread-actions">
        <button
          type="button"
          class="thread-action-btn ${thread.pinned ? "is-pinned" : ""}"
          data-thread-action="pin"
          data-thread-id="${escapeHtml(thread.id)}"
          aria-label="${thread.pinned ? "Unpin conversation" : "Pin conversation"}: ${escapeHtml(thread.title)}"
          title="${thread.pinned ? "Unpin" : "Pin"}"
        >${ICONS.pin}</button>
        <button
          type="button"
          class="thread-action-btn"
          data-thread-action="delete"
          data-thread-id="${escapeHtml(thread.id)}"
          aria-label="Delete conversation: ${escapeHtml(thread.title)}"
          title="Delete"
        >${ICONS.trash}</button>
      </div>
    </li>
  `;
}

/**
 * Calm matte-charcoal sidebar inspired by Image 1.
 * Exact primary nav order: New chat, Roadmaps, Doubts, Model Rankings, Dream Companies.
 */
export function renderSidebar(container, { routeKey, onNavigate, onCloseMobile, onOpenSearch, showToast = null }) {
  const state = store.getState();
  // Only show conversations that actually have messages (just like ChatGPT!)
  const nonEmptyThreads = state.threads
    .filter((t) => Array.isArray(t.messages) && t.messages.length > 0)
    .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  const pinned = nonEmptyThreads.filter((t) => t.pinned);
  const recent = nonEmptyThreads.filter((t) => !t.pinned);
  const isChatView = routeKey === "ask";

  const navItems = [
    { key: "roadmaps", href: "#/roadmaps", label: "Roadmaps", icon: ICONS.roadmap },
    { key: "basics", href: "#/basics", label: "Doubts", icon: ICONS.basics },
    { key: "rankings", href: "#/rankings", label: "Model Rankings", icon: ICONS.rankings },
    { key: "companies", href: "#/companies", label: "Dream Companies", icon: ICONS.company },
    { key: "news", href: "#/news", label: "Industry News", icon: ICONS.news },
    { key: "papers", href: "#/papers", label: "Research Papers", icon: ICONS.papers },
    { key: "internships", href: "#/internships", label: "Internships", icon: ICONS.briefcase },
    { key: "algorithms", href: "#/algorithms", label: "Algorithms Library", icon: ICONS.algo },
    { key: "visions", href: "#/visions", label: "Vision Journeys", icon: ICONS.vision },
    { key: "movies", href: "#/movies", label: "Movies & Biographies", icon: ICONS.film },
  ];

  container.innerHTML = `
    <div class="sidebar-top-row">
      <a href="#/" class="brand-link" aria-label="${escapeHtml(SITE_CONFIG.name)} home">
        <span class="brand-name">${escapeHtml(SITE_CONFIG.name)}</span>
        <span class="brand-ver">${escapeHtml(SITE_CONFIG.version)}</span>
      </a>
      <div class="sidebar-top-icons">
        <button
          type="button"
          class="sidebar-icon-btn"
          data-sidebar-action="open-search"
          aria-label="Search topics (Ctrl+K)"
          title="Search (Ctrl+K)"
        >${ICONS.search}</button>
        <button
          type="button"
          class="sidebar-icon-btn sidebar-close-btn"
          id="sidebar-close-btn"
          aria-label="Close navigation menu"
        >${ICONS.close}</button>
      </div>
    </div>

    <nav class="sidebar-primary-nav" aria-label="Main modules">
      <button type="button" class="sidebar-nav-btn" data-sidebar-action="new-chat">
        ${ICONS.compose}
        <span>New chat</span>
      </button>
      ${navItems
        .map(
          (item) => `
          <a
            href="${item.href}"
            class="sidebar-nav-link ${routeKey === item.key ? "is-active" : ""}"
            ${routeKey === item.key ? 'aria-current="page"' : ""}
          >
            ${item.icon}
            <span>${escapeHtml(item.label)}</span>
          </a>`
        )
        .join("")}
    </nav>

    <div class="sidebar-scroll">
      <section class="sidebar-section" aria-label="Pinned conversations">
        <div class="sidebar-section-label"><span>Pinned</span></div>
        ${
          pinned.length > 0
            ? `<ul class="thread-list">${pinned
                .map((t) => renderThreadRow(t, state.activeThreadId, isChatView))
                .join("")}</ul>`
            : `<p class="sidebar-empty-hint">Pin helpful chats here.</p>`
        }
      </section>

      <section class="sidebar-section" aria-label="Recent conversations">
        <div class="sidebar-section-label"><span>Recents</span></div>
        ${
          recent.length > 0
            ? `<ul class="thread-list">${recent
                .map((t) => renderThreadRow(t, state.activeThreadId, isChatView))
                .join("")}</ul>`
            : `<p class="sidebar-empty-hint">No recent chats yet.</p>`
        }
      </section>
    </div>

    <div class="sidebar-footer">
      <div class="sidebar-account-row">
        <span style="display:inline-flex; align-items:center; gap:0.45rem; min-width:0;">
          <span class="sidebar-avatar-dot" aria-hidden="true">${escapeHtml(SITE_CONFIG.shortMark)}</span>
          <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Student (Local)</span>
        </span>
        ${(() => {
          const st = getAskStatus();
          if (st.checking) {
            return `<button type="button" class="sidebar-status-btn" id="sidebar-online-toggle" disabled><span class="status-dot" aria-hidden="true"></span>Checking…</button>`;
          }
          if (st.liveActive) {
            return `<button type="button" class="sidebar-status-btn is-live" id="sidebar-online-toggle" aria-pressed="true" title="${escapeHtml(`Online: ${st.providerLabel} (${st.model}) — click to switch Offline`)}"><span class="status-dot is-live" aria-hidden="true"></span>Online</button>`;
          }
          const tip = st.configured
            ? "Local guide active — click to switch back to Online"
            : "Live AI is unavailable right now — click to retry";
          return `<button type="button" class="sidebar-status-btn" id="sidebar-online-toggle" aria-pressed="false" title="${escapeHtml(tip)}"><span class="status-dot" aria-hidden="true"></span>Go Online</button>`;
        })()}
      </div>
      ${(() => {
        const st = getAskStatus();
        if (st.liveActive || st.checking || !st.lastNotice) return "";
        return `<p class="sidebar-conn-notice" role="status">${escapeHtml(st.lastNotice)}</p>`;
      })()}

      ${
        confirmResetOpen
          ? `
        <div class="reset-confirm-bar" role="alertdialog" aria-label="Confirm resetting local data">
          <p>Reset progress &amp; chats to starter demo?</p>
          <div class="reset-confirm-actions">
            <button type="button" class="btn btn-danger btn-sm" data-sidebar-action="confirm-reset">Reset</button>
            <button type="button" class="btn btn-sm" data-sidebar-action="cancel-reset">Cancel</button>
          </div>
        </div>`
          : `
        <div class="sidebar-footer-actions">
          <button
            type="button"
            class="sidebar-util-btn"
            data-sidebar-action="toggle-theme"
            aria-label="Switch to ${state.theme === "dark" ? "light" : "dark"} theme"
          >
            ${state.theme === "dark" ? ICONS.sun : ICONS.moon}
            <span>${state.theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button type="button" class="sidebar-util-btn" data-sidebar-action="ask-reset">
            ${ICONS.reset}
            <span>Reset</span>
          </button>
        </div>`
      }
    </div>
  `;

  container.querySelector("#sidebar-close-btn")?.addEventListener("click", onCloseMobile);

  container.querySelector("#sidebar-online-toggle")?.addEventListener("click", async () => {
    const res = await toggleAskOnlineMode();
    announce(res.message);
    showToast?.(res.message, !res.ok);
  });

  container.querySelectorAll(".sidebar-nav-link, .sidebar-projects-list a").forEach((link) => {
    link.addEventListener("click", () => onCloseMobile());
  });

  container.querySelector("[data-sidebar-action='open-search']")?.addEventListener("click", () => {
    onCloseMobile();
    onOpenSearch?.();
  });

  container.querySelector("[data-sidebar-action='new-chat']")?.addEventListener("click", () => {
    // Do NOT create an empty thread yet — only save to Recents after the first message is sent.
    onCloseMobile();
    onNavigate("#/");
    window.requestAnimationFrame(() => {
      document.getElementById("pill-ask-input")?.focus();
    });
    announce("Ready for a new chat.");
  });

  container.querySelector("[data-sidebar-action='toggle-theme']")?.addEventListener("click", () => {
    store.toggleTheme();
    announce(`Switched theme to ${store.getState().theme}.`);
  });

  container.querySelector("[data-sidebar-action='ask-reset']")?.addEventListener("click", () => {
    confirmResetOpen = true;
    renderSidebar(container, { routeKey, onNavigate, onCloseMobile, onOpenSearch, showToast });
  });

  container.querySelector("[data-sidebar-action='cancel-reset']")?.addEventListener("click", () => {
    confirmResetOpen = false;
    renderSidebar(container, { routeKey, onNavigate, onCloseMobile, onOpenSearch, showToast });
  });

  container.querySelector("[data-sidebar-action='confirm-reset']")?.addEventListener("click", () => {
    confirmResetOpen = false;
    store.resetLocalData();
    announce("Local progress and chats reset to starter demo.");
    onCloseMobile();
    onNavigate("#/");
  });

  container.querySelectorAll("[data-thread-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-thread-action");
      const id = btn.getAttribute("data-thread-id");
      if (!id) return;

      if (action === "open") {
        store.setActiveThread(id);
        onCloseMobile();
        onNavigate("#/ask");
      } else if (action === "pin") {
        store.togglePinThread(id);
        announce("Updated pinned conversations.");
      } else if (action === "delete") {
        store.deleteThread(id);
        announce("Deleted conversation.");
      }
    });
  });
}
