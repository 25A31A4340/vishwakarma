import { ALGORITHMS, ALGORITHM_CATEGORIES } from "../../data/algorithms.js";
import { ALGO_DEEP_NOTES } from "../../data/algoDeepNotes.js";
import { buildAlgorithmDrawerGuide } from "../../data/v3DeepGuides.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { CONCEPTS } from "../../data/concepts.js";
import { COMPANIES } from "../../data/companies.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { ICONS, escapeHtml, renderSafeInlineText, safeExternalUrl } from "../utils/dom.js";
import { renderPublicVerifyNote, renderTrustBadge } from "../utils/trust.js";
import { renderEmptyState, renderErrorState } from "../components/states.js";

let filters = {
  search: "",
  category: "all",
  difficulty: "all",
};

export function renderAlgorithmsView(
  container,
  { algorithmId = null, openAskDrawer = null, openTopicDrawer = null } = {}
) {
  if (!algorithmId) {
    renderIndex(container, { openTopicDrawer });
    return;
  }
  const algo = ALGORITHMS.find((a) => a.id === algorithmId);
  if (!algo) {
    container.innerHTML = renderErrorState({
      title: "Algorithm guide not found",
      message: `No algorithm breakdown matches "${algorithmId}".`,
      backHref: "#/algorithms",
      backLabel: "Back to Algorithms Library",
    });
    return;
  }
  renderDetail(container, algo, { openAskDrawer, openTopicDrawer });
}

function openAlgoGuide(openTopicDrawer, algo, activeKey) {
  if (!openTopicDrawer) return;
  const customGuide = buildAlgorithmDrawerGuide(algo, activeKey);
  openTopicDrawer(customGuide.statusStepId, { customGuide });
}

function renderIndex(container, { openTopicDrawer }) {
  const draw = () => {
    const q = filters.search.trim().toLowerCase();
    const visible = ALGORITHMS.filter((a) => {
      if (filters.category !== "all" && a.category !== filters.category) return false;
      if (filters.difficulty !== "all" && a.difficulty !== filters.difficulty) return false;
      if (!q) return true;
      return `${a.product} ${a.company} ${a.category} ${a.tagline} ${a.coreAlgorithms.join(" ")}`
        .toLowerCase()
        .includes(q);
    });

    const countEl = container.querySelector("#algos-count");
    if (countEl) countEl.textContent = `${visible.length} of ${ALGORITHMS.length} real-world product breakdowns`;

    const mount = container.querySelector("#algos-list");
    if (!mount) return;
    if (visible.length === 0) {
      mount.innerHTML = renderEmptyState({
        title: "No algorithms match those filters",
        message: "Try searching Google Search, Spotify, Instagram, Snapchat, Uber, Zomato, YouTube, or ChatGPT.",
        actionLabel: "Reset filters",
        actionAttr: `id="algos-reset-btn"`,
      });
      mount.querySelector("#algos-reset-btn")?.addEventListener("click", () => {
        filters = { search: "", category: "all", difficulty: "all" };
        container.querySelector("#algos-search").value = "";
        container.querySelector("#algos-cat").value = "all";
        container.querySelector("#algos-diff").value = "all";
        draw();
      });
      return;
    }

    mount.innerHTML = `<div class="v2-card-grid">${visible
      .map(
        (a) => `
        <article class="v2-item-card">
          <div class="badge-row">
            ${renderTrustBadge(a.reviewStatus)}
            <span class="badge badge-accent">${escapeHtml(a.category)}</span>
            <span class="badge badge-neutral">${escapeHtml(a.difficulty)}</span>
            <span class="small muted">Checked ${escapeHtml(a.lastCheckedDate)}</span>
          </div>
          <h3><a href="#/algorithms/${escapeHtml(a.id)}" style="color:inherit; text-decoration:none;">${escapeHtml(a.product)}</a></h3>
          <p class="v2-body-text">${escapeHtml(a.tagline)}</p>
          <div class="v3-mini-flow" aria-label="Algorithm flow">
            ${a.flowSummary
              .map(
                (step, idx) =>
                  `${idx > 0 ? `<span style="color:var(--accent);" aria-hidden="true">→</span>` : ""}<button type="button" class="v3-mini-step v3-clickable-chip" data-open-algo="${escapeHtml(a.id)}" data-open-key="flow-${idx}" title="Open deep guide & doubts for ${escapeHtml(step)}">${escapeHtml(step)}</button>`
              )
              .join("")}
          </div>
          <div class="v2-card-footer">
            <div class="v2-link-row">
              ${a.coreAlgorithms
                .slice(0, 4)
                .map((tag, idx) => {
                  const termIdx = a.keyTerms.findIndex((kt) => kt.term.toLowerCase().includes(tag.split(" ")[0].toLowerCase()));
                  const targetKey = termIdx >= 0 ? `term-${termIdx}` : `phase-${Math.min(idx + 1, a.phases.length)}`;
                  return `<button type="button" class="badge badge-neutral v3-clickable-chip" data-open-algo="${escapeHtml(a.id)}" data-open-key="${targetKey}" title="Open notes & doubts for ${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
                })
                .join("")}
            </div>
            <a href="#/algorithms/${escapeHtml(a.id)}" class="btn btn-primary btn-sm">Open notes ${ICONS.arrowRight}</a>
          </div>
        </article>`
      )
      .join("")}</div>`;

    mount.querySelectorAll("[data-open-algo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const algo = ALGORITHMS.find((x) => x.id === btn.getAttribute("data-open-algo"));
        if (algo) openAlgoGuide(openTopicDrawer, algo, btn.getAttribute("data-open-key"));
      });
    });
  };

  container.innerHTML = `
    <div class="v2-wrap">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Version 3 • Handwritten-Notes Style</p>
          <h1>Algorithms Library</h1>
          <p class="page-subtitle">Understand how everyday apps — Google Search, Spotify, Instagram, Snapchat, Uber, Zomato / Swiggy, YouTube, and ChatGPT — actually work step by step, in plain 1st-year-student language.</p>
        </div>
      </div>

      <div class="callout callout-info" style="margin-bottom:1rem;">
        ${ICONS.info}
        <div>
          <strong>Verified engineering references • Visual phase-by-phase notes</strong>
          <p>Every guide links to official engineering blogs, documentation, or peer-reviewed papers with explicit check dates. Zero copied articles — original student explanations only.</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="algos-search">Search algorithms</label>
          <input id="algos-search" class="input" type="search" placeholder="Search PageRank, Spotify, H3, Swiggy ETA, BERT, RLHF..." value="${escapeHtml(filters.search)}" />
        </div>
      </div>

      <div class="v2-filter-grid">
        <select id="algos-cat" class="select" aria-label="Filter by category">
          <option value="all">All domains</option>
          ${ALGORITHM_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}" ${filters.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
        </select>
        <select id="algos-diff" class="select" aria-label="Filter by difficulty">
          <option value="all" ${filters.difficulty === "all" ? "selected" : ""}>All levels</option>
          <option value="Beginner" ${filters.difficulty === "Beginner" ? "selected" : ""}>Beginner</option>
          <option value="Intermediate" ${filters.difficulty === "Intermediate" ? "selected" : ""}>Intermediate</option>
        </select>
      </div>

      <p class="result-count" id="algos-count"></p>
      <div id="algos-list"></div>
      ${renderPublicVerifyNote()}
    </div>
  `;

  container.querySelector("#algos-search")?.addEventListener("input", (e) => {
    filters.search = e.target.value;
    draw();
  });
  container.querySelector("#algos-cat")?.addEventListener("change", (e) => {
    filters.category = e.target.value;
    draw();
  });
  container.querySelector("#algos-diff")?.addEventListener("change", (e) => {
    filters.difficulty = e.target.value;
    draw();
  });

  draw();
}

function renderDetail(container, algo, { openTopicDrawer }) {
  const deep = ALGO_DEEP_NOTES[algo.id] || null;
  const rmLinks = (algo.relatedRoadmapIds || [])
    .map((id) => ROADMAPS.find((r) => r.id === id))
    .filter(Boolean);
  const conceptLinks = (algo.relatedConceptIds || [])
    .map((id) => CONCEPTS.find((c) => c.id === id))
    .filter(Boolean);
  const coLinks = (deep?.connectedCompanies || [])
    .map((id) => COMPANIES.find((c) => c.id === id))
    .filter(Boolean);
  const visLinks = (deep?.connectedVisions || [])
    .map((id) => VISION_JOURNEYS.find((v) => v.id === id))
    .filter(Boolean);
  const movLinks = (deep?.connectedMovies || [])
    .map((id) => MOVIES_AND_SERIES.find((m) => m.id === id))
    .filter(Boolean);

  container.innerHTML = `
    <article class="v2-wrap" style="max-width:860px;">
      <a href="#/algorithms" class="v3-back-link">${ICONS.arrowLeft} Back to Algorithms Library</a>

      <div class="badge-row" style="margin-bottom:0.55rem;">
        ${renderTrustBadge(algo.reviewStatus)}
        <span class="badge badge-accent">${escapeHtml(algo.category)}</span>
        <span class="badge badge-neutral">${escapeHtml(algo.difficulty)}</span>
        <span class="small muted">Checked ${escapeHtml(algo.lastCheckedDate)}</span>
      </div>

      <h1 style="font-size:clamp(1.85rem,3.4vw,2.35rem); font-weight:700; letter-spacing:-0.03em; margin:0 0 0.5rem;">How ${escapeHtml(algo.product)} Works</h1>
      <p class="article-lead" style="margin-bottom:0.5rem;">${escapeHtml(algo.tagline)}</p>
      <p class="small muted" style="margin:0 0 0.75rem;">💡 Click any flow step, phase card, key term, or box below to open detailed notes, common doubts, and live Q&amp;A on the side.</p>

      <div class="v3-flow-ribbon" aria-label="End-to-end flow">
        ${algo.flowSummary
          .map(
            (step, idx) =>
              `${idx > 0 ? `<span class="v3-flow-arrow" aria-hidden="true">→</span>` : ""}<button type="button" class="v3-flow-node v3-clickable-node" data-guide-key="flow-${idx}" title="Open detailed notes & doubts for ${escapeHtml(step)}"><span class="v3-flow-num">${idx + 1}</span>${escapeHtml(step)}</button>`
          )
          .join("")}
      </div>

      ${
        deep?.asciiFlow
          ? `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.1rem; margin:0 0 0.45rem;">Handwritten-Style Pipeline Diagram</h2>
          <pre class="md-code-block algo-ascii-flow"><code class="mono">${escapeHtml(deep.asciiFlow)}</code></pre>
        </section>`
          : ""
      }

      <h2 style="font-size:1.15rem; margin:0 0 0.5rem;">Step-by-Step Phase Notes</h2>
      <div class="v3-phase-stack">
        ${algo.phases
          .map(
            (ph, idx) => `
          ${
            idx > 0
              ? `<div class="v3-phase-connector" aria-hidden="true"><span class="v3-phase-connector-line"></span></div>`
              : ""
          }
          <section
            class="v3-phase-card v3-clickable-card"
            role="button"
            tabindex="0"
            data-guide-key="phase-${ph.phase}"
            aria-label="Open detailed guide and doubts for Phase ${ph.phase}: ${escapeHtml(ph.title)}"
          >
            <div class="v3-phase-head">
              <span class="v3-phase-badge">Phase ${ph.phase}</span>
              <h3>${escapeHtml(ph.title)}</h3>
              <span class="v3-open-hint">Deep guide &amp; doubts →</span>
            </div>
            <p>${renderSafeInlineText(ph.what)}</p>
            ${
              ph.simpleAnalogy
                ? `<div class="v3-analogy-note"><strong>Simple analogy:</strong> ${renderSafeInlineText(ph.simpleAnalogy)}</div>`
                : ""
            }
            <ul class="v3-step-list">
              ${(ph.steps || []).map((s) => `<li>${renderSafeInlineText(s)}</li>`).join("")}
            </ul>
          </section>`
          )
          .join("")}
      </div>

      <section style="margin-bottom:1.5rem;">
        <h2 style="font-size:1.12rem; margin:0 0 0.25rem;">Key Terms Cheat Sheet</h2>
        <div class="v3-terms-grid">
          ${algo.keyTerms
            .map(
              (kt, idx) => `
            <button
              type="button"
              class="v3-term-card v3-clickable-card"
              data-guide-key="term-${idx}"
              aria-label="Open explanation and common doubts for ${escapeHtml(kt.term)}"
            >
              <strong>${escapeHtml(kt.term)}</strong>
              <span>${escapeHtml(kt.def)}</span>
              <em class="v3-term-hint">Explanation &amp; doubts →</em>
            </button>`
            )
            .join("")}
        </div>
      </section>

      <div class="v3-insight-grid">
        <section
          class="v3-insight-box v3-clickable-card"
          role="button"
          tabindex="0"
          data-guide-key="growth"
          aria-label="Open details on how ${escapeHtml(algo.company)} grew"
        >
          <h3>How ${escapeHtml(algo.company)} grew using it</h3>
          <p>${escapeHtml(algo.howCompanyGrew)}</p>
          <span class="v3-term-hint">Ask doubts about growth →</span>
        </section>
        <section
          class="v3-insight-box v3-clickable-card"
          role="button"
          tabindex="0"
          data-guide-key="student-why"
          aria-label="Open details on why ${escapeHtml(algo.product)} matters for students"
        >
          <h3>Why it matters for students</h3>
          <p>${escapeHtml(algo.whyItMattersForStudents)}</p>
          <span class="v3-term-hint">Interview tips &amp; doubts →</span>
        </section>
      </div>

      ${
        algo.miniProjectIdea
          ? `
        <div
          class="v3-analogy-note v3-clickable-card"
          role="button"
          tabindex="0"
          data-guide-key="project"
          style="margin-bottom:1.4rem;"
        >
          <strong>Build a tiny student project:</strong> ${renderSafeInlineText(algo.miniProjectIdea)}
          <span class="v3-term-hint" style="display:block; margin-top:0.3rem;">Open step-by-step build guide &amp; doubts →</span>
        </div>`
          : ""
      }

      ${
        deep?.workedExample
          ? `
        <section class="v3-insight-box" style="margin-bottom:1.4rem; border-left:3px solid #10b981;">
          <h3>Worked Example: ${escapeHtml(deep.workedExample.title)}</h3>
          <ol class="detail-list" style="margin:0.45rem 0 0; padding-left:1.25rem; display:grid; gap:0.35rem;">
            ${deep.workedExample.steps.map((s) => `<li>${renderSafeInlineText(s)}</li>`).join("")}
          </ol>
        </section>`
          : ""
      }

      ${
        deep?.comparison
          ? `
        <section style="margin-bottom:1.5rem;">
          <h2 style="font-size:1.1rem; margin:0 0 0.45rem;">${escapeHtml(deep.comparison.title)}</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${deep.comparison.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${deep.comparison.rows
                  .map(
                    (row) => `<tr>${row.map((cell) => `<td>${renderSafeInlineText(cell)}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>`
          : ""
      }

      ${
        deep?.interviewQuestions?.length
          ? `
        <section class="v3-insight-box" style="margin-bottom:1.4rem; border-left:3px solid var(--accent);">
          <h3>Common Interview Questions on ${escapeHtml(algo.product)}</h3>
          <ul class="detail-list" style="margin:0.45rem 0 0; padding-left:1.2rem; display:grid; gap:0.3rem;">
            ${deep.interviewQuestions.map((q) => `<li>${renderSafeInlineText(q)}</li>`).join("")}
          </ul>
        </section>`
          : ""
      }

      <section style="margin-bottom:1.2rem;">
        <h2 style="font-size:1rem; margin:0 0 0.5rem;">Connected across Project S</h2>
        <div class="article-links-row">
          ${rmLinks
            .map((r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="article-quiet-pill">${escapeHtml(r.title)} roadmap →</a>`)
            .join("")}
          ${conceptLinks
            .map((c) => `<a href="#/basics/${escapeHtml(c.id)}" class="article-quiet-pill">${escapeHtml(c.title)}</a>`)
            .join("")}
          ${coLinks
            .map((c) => `<a href="#/companies/${escapeHtml(c.id)}" class="article-quiet-pill">Company: ${escapeHtml(c.name)} →</a>`)
            .join("")}
          ${visLinks
            .map((v) => `<a href="#/visions/${escapeHtml(v.id)}" class="article-quiet-pill">Vision: ${escapeHtml(v.person)} →</a>`)
            .join("")}
          ${movLinks
            .map((m) => `<a href="#/movies/${escapeHtml(m.id)}" class="article-quiet-pill">Film: ${escapeHtml(m.title)} →</a>`)
            .join("")}
          <button type="button" class="article-quiet-pill" id="algo-ask-btn" style="cursor:pointer;">${ICONS.ask} Ask a doubt about ${escapeHtml(algo.product)}</button>
        </div>
      </section>

      ${renderPublicVerifyNote(true)}

      <div class="v3-source-bar">
        <span>Original student summary • Last verified ${escapeHtml(algo.lastCheckedDate)}</span>
        <div class="v2-link-row">
          ${algo.sources
            .map((s) => {
              const href = safeExternalUrl(s.url);
              return href
                ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="source-link">${escapeHtml(s.label)} ${ICONS.external}</a>`
                : "";
            })
            .join("")}
        </div>
      </div>
    </article>
  `;

  container.querySelectorAll("[data-guide-key]").forEach((el) => {
    const activate = () => openAlgoGuide(openTopicDrawer, algo, el.getAttribute("data-guide-key"));
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      activate();
    });
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    }
  });

  container.querySelector("#algo-ask-btn")?.addEventListener("click", () => {
    openAlgoGuide(openTopicDrawer, algo, "phase-1");
  });
}
