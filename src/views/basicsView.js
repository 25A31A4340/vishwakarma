import { CONCEPTS, CONCEPT_CATEGORIES, CONCEPT_DIFFICULTIES } from "../../data/concepts.js";
import { CONCEPT_GUIDES } from "../../data/conceptGuides.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { store } from "../state/store.js";
import { askItemQuestion, getAskStatus, subscribeAskStatus, toggleAskOnlineMode } from "../services/askService.js";
import {
  ICONS,
  announce,
  escapeHtml,
  formatCheckDate,
  renderSafeInlineText,
  renderSafeRichText,
  safeExternalUrl,
} from "../utils/dom.js";
import { renderSourceLinks, renderTrustBadge } from "../utils/trust.js";
import { renderEmptyState, renderErrorState } from "../components/states.js";

let filterState = {
  search: "",
  category: "all",
  difficulty: "all",
  review: "all",
};

export function renderBasicsView(container, { conceptId = null, openAskDrawer, showToast = null }) {
  if (!conceptId) {
    renderConceptsIndex(container, { openAskDrawer });
    return;
  }
  const concept = CONCEPTS.find((c) => c.id === conceptId);
  if (!concept) {
    container.innerHTML = renderErrorState({
      title: "Concept not found",
      message: `No concept matches "${conceptId}" in Doubts & Basics.`,
      backHref: "#/basics",
      backLabel: "Back to Doubts",
    });
    return;
  }
  renderConceptArticle(container, concept, { showToast });
}

function renderConceptsIndex(container, { openAskDrawer }) {
  const drawList = () => {
    const q = filterState.search.trim().toLowerCase();
    const filtered = CONCEPTS.filter((c) => {
      if (filterState.category !== "all" && c.category !== filterState.category) return false;
      if (filterState.difficulty !== "all" && c.difficulty !== filterState.difficulty) return false;
      if (filterState.review !== "all" && c.reviewStatus !== filterState.review) return false;
      if (!q) return true;
      const g = CONCEPT_GUIDES[c.id];
      const guideText = g
        ? [
            ...(g.howItWorks || []),
            g.realWorldExample?.title || "",
            g.realWorldExample?.scenario || "",
            g.realWorldExample?.howItHelps || "",
            ...(g.keyTerms || []),
            ...(g.mistakes || []),
            ...(g.tryIt || []),
            ...(g.extraFaqs || []).map((f) => `${f.q} ${f.a}`),
          ].join(" ")
        : "";
      return `${c.title} ${c.summary} ${c.whyItMatters} ${c.example} ${c.category} ${(c.faqs || []).map((f) => `${f.q} ${f.a}`).join(" ")} ${guideText}`
        .toLowerCase()
        .includes(q);
    });

    const countEl = container.querySelector("#basics-count");
    if (countEl) {
      countEl.textContent = `${filtered.length} of ${CONCEPTS.length} concepts`;
    }

    container.querySelectorAll("[data-cat-pill]").forEach((pill) => {
      const val = pill.getAttribute("data-cat-pill");
      const active = val === filterState.category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });

    const wrap = container.querySelector("#basics-list");
    if (!wrap) return;

    if (filtered.length === 0) {
      wrap.innerHTML = renderEmptyState({
        title: "No concepts match your filters",
        message: "Try searching RAG, tokens, embeddings, agents, or MCP—or clear filters.",
        actionLabel: "Clear filters",
        actionAttr: `id="basics-clear-btn"`,
      });
      wrap.querySelector("#basics-clear-btn")?.addEventListener("click", () => {
        filterState = { search: "", category: "all", difficulty: "all", review: "all" };
        container.querySelector("#basics-search").value = "";
        container.querySelector("#basics-category").value = "all";
        container.querySelector("#basics-difficulty").value = "all";
        container.querySelector("#basics-review").value = "all";
        drawList();
      });
      return;
    }

    wrap.innerHTML = `<div class="editorial-dir-grid">${filtered
      .map(
        (c) => `
        <article class="editorial-card">
          <div class="editorial-card-meta">
            <span class="status-tiny-dot is-${escapeHtml(c.reviewStatus)}" aria-hidden="true"></span>
            <span>${escapeHtml(c.category)}</span>
            <span>·</span>
            <span>${escapeHtml(c.difficulty)}</span>
          </div>
          <h2><a href="#/basics/${escapeHtml(c.id)}" style="color:inherit; text-decoration:none;">${escapeHtml(c.title)}</a></h2>
          <p>${renderSafeInlineText(c.summary)}</p>
          <div class="editorial-card-foot">
            <a href="#/basics/${escapeHtml(c.id)}" style="font-weight:600;">Read &amp; ask doubts →</a>
            <button
              type="button"
              class="msg-act-btn"
              data-ask-concept="${escapeHtml(c.id)}"
              data-ask-label="${escapeHtml(c.title)}"
            >${ICONS.ask} Quick ask</button>
          </div>
        </article>`
      )
      .join("")}</div>`;

    wrap.querySelectorAll("[data-ask-concept]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openAskDrawer({
          type: "concept",
          id: btn.getAttribute("data-ask-concept"),
          label: btn.getAttribute("data-ask-label"),
        });
      });
    });
  };

  container.innerHTML = `
    <div style="max-width:960px; margin:0 auto;">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Plain-Language Library</p>
          <h1>Doubts &amp; Basics</h1>
          <p class="page-subtitle">
            Clean, beginner-friendly guides with everyday examples, expanding doubts, and inline Q&amp;A right inside each article.
          </p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="basics-search">Search concepts</label>
          <input id="basics-search" class="input" type="search" placeholder="Search concepts, SQL, Python, HR…" value="${escapeHtml(filterState.search)}" />
        </div>
        <label class="sr-only" for="basics-category">Filter by category</label>
        <select id="basics-category" class="select">
          <option value="all">All categories</option>
          ${CONCEPT_CATEGORIES.map((cat) => `<option value="${escapeHtml(cat)}" ${filterState.category === cat ? "selected" : ""}>${escapeHtml(cat)}</option>`).join("")}
        </select>
        <label class="sr-only" for="basics-difficulty">Filter by difficulty</label>
        <select id="basics-difficulty" class="select">
          <option value="all">All levels</option>
          ${CONCEPT_DIFFICULTIES.map((d) => `<option value="${escapeHtml(d)}" ${filterState.difficulty === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
        </select>
        <label class="sr-only" for="basics-review">Filter by status</label>
        <select id="basics-review" class="select">
          <option value="all">All statuses</option>
          <option value="draft" ${filterState.review === "draft" ? "selected" : ""}>Draft</option>
          <option value="verified" ${filterState.review === "verified" ? "selected" : ""}>Verified</option>
        </select>
      </div>

      <div class="category-pill-bar" role="group" aria-label="Quick category filter">
        <button type="button" class="cat-filter-pill ${filterState.category === "all" ? "is-active" : ""}" data-cat-pill="all" aria-pressed="${filterState.category === "all"}">All <span>${CONCEPTS.length}</span></button>
        ${CONCEPT_CATEGORIES.map((cat) => {
          const n = CONCEPTS.filter((c) => c.category === cat).length;
          return `<button type="button" class="cat-filter-pill ${filterState.category === cat ? "is-active" : ""}" data-cat-pill="${escapeHtml(cat)}" aria-pressed="${filterState.category === cat}">${escapeHtml(cat)} <span>${n}</span></button>`;
        }).join("")}
      </div>

      <p class="result-count" id="basics-count"></p>
      <div id="basics-list"></div>
    </div>
  `;

  container.querySelectorAll("[data-cat-pill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.category = btn.getAttribute("data-cat-pill");
      const sel = container.querySelector("#basics-category");
      if (sel) sel.value = filterState.category;
      drawList();
    });
  });

  container.querySelector("#basics-search")?.addEventListener("input", (e) => {
    filterState.search = e.target.value;
    drawList();
  });
  container.querySelector("#basics-category")?.addEventListener("change", (e) => {
    filterState.category = e.target.value;
    drawList();
  });
  container.querySelector("#basics-difficulty")?.addEventListener("change", (e) => {
    filterState.difficulty = e.target.value;
    drawList();
  });
  container.querySelector("#basics-review")?.addEventListener("change", (e) => {
    filterState.review = e.target.value;
    drawList();
  });

  drawList();
}

/**
 * Calm, borderless Claude/Linear-style concept article with hairline FAQ accordions
 * AND an inline Doubt Composer right at the bottom (no nested box-soup!).
 */
let activeArticleStatusUnsub = null;

function describeArticleAskMode(st) {
  if (st.checking) {
    return {
      text: "Checking Live AI server…",
      cls: "small muted",
      btnLabel: "Checking…",
      btnCls: "pill-mode-tag",
      pressed: "false",
      disabled: true,
    };
  }
  if (st.liveActive) {
    return {
      text: `Live AI (${st.providerLabel} • ${st.model}) • Student topics only`,
      cls: "small",
      btnLabel: "Online",
      btnCls: "pill-mode-tag is-live",
      pressed: "true",
      disabled: false,
    };
  }
  if (st.source === "static-no-backend" || st.source === "file" || st.source === "unreachable") {
    return {
      text: "Live AI is unavailable right now.",
      cls: "small muted",
      btnLabel: "Go Online",
      btnCls: "pill-mode-tag is-offline-switch",
      pressed: "false",
      disabled: false,
    };
  }
  return {
    text: st.lastNotice || "Live AI is unavailable right now.",
    cls: "small muted",
    btnLabel: "Go Online",
    btnCls: "pill-mode-tag is-offline-switch",
    pressed: "false",
    disabled: false,
  };
}

function renderConceptArticle(container, concept, { showToast = null } = {}) {
  const guide = CONCEPT_GUIDES[concept.id] || null;
  const allFaqs = [...(concept.faqs || []), ...(guide?.extraFaqs || [])];
  const relatedConcepts = concept.relatedConceptIds
    .map((id) => CONCEPTS.find((c) => c.id === id))
    .filter(Boolean);
  const relatedRoadmaps = concept.relatedRoadmapIds
    .map((id) => ROADMAPS.find((r) => r.id === id))
    .filter(Boolean);

  let localMessages = [];
  let savedThreadId = null;
  let isAsking = false;

  const renderInlineReply = (msg) => {
    if (msg.role === "user") {
      return `<div class="stream-msg-user"><p>${escapeHtml(msg.text)}</p></div>`;
    }
    const trace = Array.isArray(msg.reasoningSteps) ? msg.reasoningSteps : [];
    const cites = Array.isArray(msg.citations) ? msg.citations : [];
    return `
      <div class="assistant-turn">
        <span class="assistant-avatar" aria-hidden="true">S</span>
        <div class="assistant-body-col">
          ${
            trace.length
              ? `<details class="reasoning-disclosure">
                   <summary><span class="reasoning-chev" aria-hidden="true">▸</span> How this answer was built</summary>
                   <div class="reasoning-steps-box">${trace.map((t) => `<span>• ${escapeHtml(t)}</span>`).join("")}</div>
                 </details>`
              : ""
          }
          <div class="assistant-prose">${renderSafeRichText(msg.text)}</div>
          ${
            cites.length
              ? `<details class="msg-sources-details">
                   <summary>Sources (${cites.length})</summary>
                   <div class="msg-sources-panel">
                     ${cites
                       .map((c) => {
                         const url = safeExternalUrl(c.url);
                         return `<div>${renderTrustBadge(c.reviewStatus || "draft")} ${escapeHtml(c.sourceTitle || concept.title)} ${url ? `— <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.urlLabel || "Source")} ${ICONS.external}</a>` : ""}</div>`;
                       })
                       .join("")}
                   </div>
                 </details>`
              : ""
          }
        </div>
      </div>
    `;
  };

  const draw = () => {
    container.innerHTML = `
      <article class="article-wrap">
        <div class="article-meta-bar">
          <nav class="article-crumb" aria-label="Breadcrumb">
            <a href="#/">Home</a><span>/</span><a href="#/basics">Doubts</a><span>/</span><span>${escapeHtml(concept.title)}</span>
          </nav>
          <a href="#article-ask-anchor" class="article-quiet-pill" id="jump-to-doubt-btn">${ICONS.ask} Ask a doubt ↓</a>
        </div>

        <h1 class="article-title">${escapeHtml(concept.title)}</h1>
        <p class="article-lead">${renderSafeInlineText(concept.summary)}</p>

        <div class="article-tags">
          <span class="article-tag-item">
            <span class="status-tiny-dot is-${escapeHtml(concept.reviewStatus)}" aria-hidden="true"></span>
            <strong>${escapeHtml(concept.reviewStatus.charAt(0).toUpperCase() + concept.reviewStatus.slice(1))}</strong>
            <span>(${escapeHtml(formatCheckDate(concept.lastCheckedDate, concept.reviewStatus))})</span>
          </span>
          <span>·</span>
          <span>${escapeHtml(concept.category)}</span>
          <span>·</span>
          <span>${escapeHtml(concept.difficulty)}</span>
        </div>

        <section class="article-section">
          <h2>Why it matters for students</h2>
          <p>${renderSafeInlineText(concept.whyItMatters)}</p>
        </section>

        <section class="article-section">
          <h2>Simple example</h2>
          <div class="article-example">${renderSafeInlineText(concept.example)}</div>
        </section>

        ${
          guide
            ? `
          ${
            guide.howItWorks?.length
              ? `
            <section class="article-section">
              <h2>How it works (step by step)</h2>
              <ol class="detail-list" style="display:grid; gap:0.42rem;">
                ${guide.howItWorks.map((step) => `<li>${renderSafeInlineText(step)}</li>`).join("")}
              </ol>
            </section>`
              : ""
          }

          ${
            guide.realWorldExample
              ? `
            <section class="article-section">
              <h2>Real-world example — ${renderSafeInlineText(guide.realWorldExample.title)}</h2>
              <div class="article-example" style="border-left-color:#10b981;">
                <p style="margin:0 0 0.5rem;"><strong>Scenario:</strong> ${renderSafeInlineText(guide.realWorldExample.scenario)}</p>
                <p style="margin:0;"><strong>How it helps:</strong> ${renderSafeInlineText(guide.realWorldExample.howItHelps)}</p>
              </div>
            </section>`
              : ""
          }

          ${
            guide.keyTerms?.length
              ? `
            <section class="article-section">
              <h2>Key terms to remember</h2>
              <ul class="detail-list" style="display:grid; gap:0.35rem;">
                ${guide.keyTerms.map((term) => `<li>${renderSafeInlineText(term)}</li>`).join("")}
              </ul>
            </section>`
              : ""
          }

          ${
            guide.mistakes?.length || guide.tryIt?.length
              ? `
            <div class="v3-insight-grid" style="margin:1.25rem 0 1.65rem;">
              ${
                guide.mistakes?.length
                  ? `
                <section class="v3-insight-box" style="border-left:3px solid #f59e0b;">
                  <h3>Common beginner mistakes to avoid</h3>
                  <ul class="detail-list" style="margin:0.35rem 0 0; padding-left:1.15rem; display:grid; gap:0.3rem;">
                    ${guide.mistakes.map((m) => `<li>${renderSafeInlineText(m)}</li>`).join("")}
                  </ul>
                </section>`
                  : ""
              }
              ${
                guide.tryIt?.length
                  ? `
                <section class="v3-insight-box" style="border-left:3px solid #10b981;">
                  <h3>Try this yourself</h3>
                  <ul class="detail-list" style="margin:0.35rem 0 0; padding-left:1.15rem; display:grid; gap:0.3rem;">
                    ${guide.tryIt.map((t) => `<li>${renderSafeInlineText(t)}</li>`).join("")}
                  </ul>
                </section>`
                  : ""
              }
            </div>`
              : ""
          }`
            : ""
        }

        ${
          allFaqs.length > 0
            ? `
          <section class="article-section">
            <h2>Common doubts <span class="small muted" style="font-weight:500;">(${allFaqs.length})</span></h2>
            <div class="doubt-accordion-list">
              ${allFaqs
                .map(
                  (f, i) => `
                <details class="doubt-accordion" ${i < 2 ? "open" : ""}>
                  <summary>
                    <span>${renderSafeInlineText(f.q)}</span>
                    <span class="doubt-acc-plus" aria-hidden="true">+</span>
                  </summary>
                  <p>${renderSafeInlineText(f.a)}</p>
                </details>`
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        <section class="article-section">
          <h2>Keep exploring</h2>
          <div class="article-links-row">
            ${relatedConcepts
              .map((c) => `<a href="#/basics/${escapeHtml(c.id)}" class="article-quiet-pill">${escapeHtml(c.title)}</a>`)
              .join("")}
            ${relatedRoadmaps
              .map((r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="article-quiet-pill">${escapeHtml(r.title)} roadmap →</a>`)
              .join("")}
          </div>
        </section>

        <section class="article-doubt-box" id="article-ask-anchor" aria-label="Ask a follow-up doubt">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
            <h2 style="margin:0; font-size:1.06rem;">Ask a doubt about ${escapeHtml(concept.title)}</h2>
            ${(() => {
              const info = describeArticleAskMode(getAskStatus());
              return `
                <div style="display:inline-flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                  <span id="article-mode-text" class="${info.cls}" style="${getAskStatus().liveActive ? "color:var(--verified-text); font-weight:600;" : ""}">${escapeHtml(info.text)}</span>
                  <button
                    type="button"
                    id="article-mode-toggle"
                    class="${info.btnCls}"
                    aria-pressed="${info.pressed}"
                    ${info.disabled ? "disabled" : ""}
                  ><span class="pill-mode-dot" aria-hidden="true"></span><span>${escapeHtml(info.btnLabel)}</span></button>
                </div>`;
            })()}
          </div>

          ${
            localMessages.length > 0
              ? `<div class="article-doubt-thread">${localMessages.map(renderInlineReply).join("")}${isAsking ? `<p class="small muted" role="status" style="margin:0;">Thinking…</p>` : ""}</div>`
              : `<div class="followup-row">
                  <button type="button" class="followup-chip" data-article-q="Explain this in simple words">Explain simply →</button>
                  <button type="button" class="followup-chip" data-article-q="Give me a relatable example">Another example →</button>
                  <button type="button" class="followup-chip" data-article-q="Is this verified or draft?">Trust status →</button>
                </div>`
          }

          <form class="pill-composer" id="article-doubt-form">
            <label class="sr-only" for="article-doubt-input">Ask a doubt about ${escapeHtml(concept.title)}</label>
            <input
              id="article-doubt-input"
              class="pill-input"
              style="padding-left:0.65rem;"
              type="text"
              placeholder="Ask anything about ${escapeHtml(concept.title)}…"
              autocomplete="off"
              ${isAsking ? "disabled" : ""}
            />
            <button type="submit" class="pill-send-btn" aria-label="Send doubt" ${isAsking ? "disabled" : ""}>${ICONS.arrowUp}</button>
          </form>
        </section>

        <div class="article-source-line">
          <span>${escapeHtml(concept.trustNote)}</span>
          <span class="source-links">${renderSourceLinks(concept.sources)}</span>
        </div>
      </article>
    `;

    container.querySelector("#article-mode-toggle")?.addEventListener("click", async () => {
      const res = await toggleAskOnlineMode();
      announce(res.message);
      showToast?.(res.message, !res.ok);
    });

    container.querySelector("#jump-to-doubt-btn")?.addEventListener("click", (e) => {
      e.preventDefault();
      container.querySelector("#article-doubt-input")?.scrollIntoView({ behavior: "smooth", block: "center" });
      container.querySelector("#article-doubt-input")?.focus();
    });

    const submitDoubt = async (rawText) => {
      const text = String(rawText || "").trim();
      if (!text || isAsking) return;
      isAsking = true;

      const ctx = { type: "concept", id: concept.id, label: concept.title };
      if (!savedThreadId) {
        const created = store.createThread({ context: ctx });
        savedThreadId = created.id;
      }

      const priorHistory = localMessages.slice(-6);
      const uMsg = store.appendMessage(savedThreadId, { role: "user", text });
      localMessages = [...localMessages, uMsg];
      draw();

      try {
        const reply = await askItemQuestion(text, ctx, { history: priorHistory });
        const aMsg = store.appendMessage(savedThreadId, {
          role: "assistant",
          text: reply.text,
          citations: reply.citations,
          reasoningSteps: reply.reasoningSteps || [],
          followUps: reply.followUps || [],
        });
        localMessages = [...localMessages, aMsg];
      } finally {
        isAsking = false;
        draw();
        container.querySelector("#article-doubt-input")?.focus();
      }
    };

    container.querySelectorAll("[data-article-q]").forEach((btn) => {
      btn.addEventListener("click", () => submitDoubt(btn.getAttribute("data-article-q")));
    });

    container.querySelector("#article-doubt-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = container.querySelector("#article-doubt-input")?.value?.trim();
      if (val) submitDoubt(val);
    });
  };

  draw();

  activeArticleStatusUnsub?.();
  activeArticleStatusUnsub = subscribeAskStatus((st) => {
    const textEl = container.querySelector("#article-mode-text");
    const btnEl = container.querySelector("#article-mode-toggle");
    if (!container.isConnected || (!textEl && !btnEl)) {
      activeArticleStatusUnsub?.();
      activeArticleStatusUnsub = null;
      return;
    }
    const info = describeArticleAskMode(st);
    if (textEl) {
      textEl.className = info.cls;
      textEl.textContent = info.text;
      textEl.style.color = st.liveActive ? "var(--verified-text)" : "";
      textEl.style.fontWeight = st.liveActive ? "600" : "";
    }
    if (btnEl) {
      btnEl.className = info.btnCls;
      btnEl.setAttribute("aria-pressed", info.pressed);
      btnEl.disabled = info.disabled;
      btnEl.innerHTML = `<span class="pill-mode-dot" aria-hidden="true"></span><span>${escapeHtml(info.btnLabel)}</span>`;
    }
  });
}
