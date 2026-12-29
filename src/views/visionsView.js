import { VISION_JOURNEYS } from "../../data/visions.js";
import { VISION_CHAPTER_NOTES } from "../../data/visionChapters.js";
import { buildVisionDrawerGuide } from "../../data/v3DeepGuides.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { CONCEPTS } from "../../data/concepts.js";
import { COMPANIES } from "../../data/companies.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { ICONS, escapeHtml, renderSafeInlineText, safeExternalUrl } from "../utils/dom.js";
import { renderPublicVerifyNote, renderTrustBadge } from "../utils/trust.js";
import { renderEmptyState, renderErrorState } from "../components/states.js";

let filters = {
  search: "",
  region: "all",
};

export function renderVisionsView(container, { visionId = null, openTopicDrawer = null } = {}) {
  if (!visionId) {
    renderIndex(container);
    return;
  }
  const entry = VISION_JOURNEYS.find((v) => v.id === visionId);
  if (!entry) {
    container.innerHTML = renderErrorState({
      title: "Vision journey not found",
      message: `No founder story matches "${visionId}".`,
      backHref: "#/visions",
      backLabel: "Back to Vision Journeys",
    });
    return;
  }
  renderDetail(container, entry, { openTopicDrawer });
}

function openVisionGuide(openTopicDrawer, entry, activeKey) {
  if (!openTopicDrawer) return;
  const customGuide = buildVisionDrawerGuide(entry, activeKey);
  openTopicDrawer(customGuide.statusStepId, { customGuide });
}

function renderIndex(container) {
  const draw = () => {
    const q = filters.search.trim().toLowerCase();
    const visible = VISION_JOURNEYS.filter((v) => {
      if (filters.region !== "all" && v.region !== filters.region) return false;
      if (!q) return true;
      return `${v.person} ${v.companies} ${v.domain} ${v.headline} ${v.summary}`.toLowerCase().includes(q);
    });

    const countEl = container.querySelector("#visions-count");
    if (countEl) countEl.textContent = `${visible.length} of ${VISION_JOURNEYS.length} long-form founder journeys`;

    const mount = container.querySelector("#visions-list");
    if (!mount) return;
    if (visible.length === 0) {
      mount.innerHTML = renderEmptyState({
        title: "No journeys match your filter",
        message: "Try searching Elon Musk, Jensen Huang, Demis Hassabis, Google, OpenAI, or Deepinder Goyal.",
        actionLabel: "Reset filters",
        actionAttr: `id="visions-reset-btn"`,
      });
      mount.querySelector("#visions-reset-btn")?.addEventListener("click", () => {
        filters = { search: "", region: "all" };
        container.querySelector("#visions-search").value = "";
        container.querySelector("#visions-region").value = "all";
        draw();
      });
      return;
    }

    mount.innerHTML = `<div class="v2-card-grid">${visible
      .map(
        (v) => `
        <article class="v2-item-card">
          <div class="badge-row">
            ${renderTrustBadge(v.reviewStatus)}
            <span class="badge badge-accent">${escapeHtml(v.domain)}</span>
            <span class="badge badge-neutral">${escapeHtml(v.region)}</span>
            <span class="small muted">Checked ${escapeHtml(v.lastCheckedDate)}</span>
          </div>
          <h3><a href="#/visions/${escapeHtml(v.id)}" style="color:inherit; text-decoration:none;">${escapeHtml(v.person)}</a></h3>
          <div class="v2-meta-line"><strong>${escapeHtml(v.companies)}</strong></div>
          <p class="v2-body-text">${escapeHtml(v.summary)}</p>
          <div class="v2-why-box"><strong>Core arc:</strong> ${escapeHtml(v.headline)}</div>
          <div class="v2-card-footer">
            <span class="small muted">6 structured chapters • ${v.milestones.length} key milestones</span>
            <a href="#/visions/${escapeHtml(v.id)}" class="btn btn-primary btn-sm">Read full journey ${ICONS.arrowRight}</a>
          </div>
        </article>`
      )
      .join("")}</div>`;
  };

  container.innerHTML = `
    <div class="v2-wrap">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Version 3 • Founder &amp; Company Stories</p>
          <h1>Vision Journeys</h1>
          <p class="page-subtitle">Balanced, long-form stories of how major technology leaders turned early curiosity and real struggles into long-term visions — starting with Elon Musk, NVIDIA, DeepMind, Google, OpenAI, and India's Zomato.</p>
        </div>
      </div>

      <div class="callout callout-info" style="margin-bottom:1rem;">
        ${ICONS.info}
        <div>
          <strong>Honest timelines • Real milestones &amp; struggles</strong>
          <p>Every story separates verified delivered milestones from stated future ambitions, with primary biography/timeline links and check dates.</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="visions-search">Search vision journeys</label>
          <input id="visions-search" class="input" type="search" placeholder="Search Elon Musk, SpaceX, NVIDIA, CUDA, AlphaFold, Zomato..." value="${escapeHtml(filters.search)}" />
        </div>
      </div>

      <div class="v2-filter-grid">
        <select id="visions-region" class="select" aria-label="Filter by region">
          <option value="all" ${filters.region === "all" ? "selected" : ""}>All regions</option>
          <option value="Global" ${filters.region === "Global" ? "selected" : ""}>Global</option>
          <option value="India" ${filters.region === "India" ? "selected" : ""}>India</option>
        </select>
      </div>

      <p class="result-count" id="visions-count"></p>
      <div id="visions-list"></div>
      ${renderPublicVerifyNote()}
    </div>
  `;

  container.querySelector("#visions-search")?.addEventListener("input", (e) => {
    filters.search = e.target.value;
    draw();
  });
  container.querySelector("#visions-region")?.addEventListener("change", (e) => {
    filters.region = e.target.value;
    draw();
  });

  draw();
}

const VISION_CROSS_LINKS = {
  "elon-musk": { companies: [], algos: [], movies: [] },
  "jensen-huang": { companies: ["nvidia"], algos: ["chatgpt-llms"], movies: [] },
  "demis-hassabis": { companies: ["google"], algos: ["chatgpt-llms"], movies: ["alphago-documentary"] },
  "larry-page-sergey-brin": { companies: ["google"], algos: ["google-search", "youtube-recommendations"], movies: [] },
  "sam-altman": { companies: ["microsoft"], algos: ["chatgpt-llms"], movies: [] },
  "deepinder-goyal": { companies: ["swiggy"], algos: ["zomato-swiggy-delivery"], movies: [] },
};

function renderDetail(container, entry, { openTopicDrawer }) {
  const rmLinks = (entry.relatedRoadmapIds || [])
    .map((id) => ROADMAPS.find((r) => r.id === id))
    .filter(Boolean);
  const conceptLinks = (entry.relatedConceptIds || [])
    .map((id) => CONCEPTS.find((c) => c.id === id))
    .filter(Boolean);
  const xlink = VISION_CROSS_LINKS[entry.id] || { companies: [], algos: [], movies: [] };
  const coLinks = xlink.companies.map((id) => COMPANIES.find((c) => c.id === id)).filter(Boolean);
  const algoLinks = xlink.algos.map((id) => ALGORITHMS.find((a) => a.id === id)).filter(Boolean);
  const movLinks = xlink.movies.map((id) => MOVIES_AND_SERIES.find((m) => m.id === id)).filter(Boolean);

  container.innerHTML = `
    <article class="v2-wrap" style="max-width:780px;">
      <a href="#/visions" class="v3-back-link">${ICONS.arrowLeft} Back to Vision Journeys</a>

      <div class="badge-row" style="margin-bottom:0.55rem;">
        ${renderTrustBadge(entry.reviewStatus)}
        <span class="badge badge-accent">${escapeHtml(entry.domain)}</span>
        <span class="badge badge-neutral">${escapeHtml(entry.region)}</span>
        <span class="small muted">Checked ${escapeHtml(entry.lastCheckedDate)}</span>
      </div>

      <h1 style="font-size:clamp(1.9rem,3.6vw,2.45rem); font-weight:700; letter-spacing:-0.03em; margin:0 0 0.35rem;">${escapeHtml(entry.person)}</h1>
      <p class="small muted" style="font-weight:600; margin:0 0 0.85rem;">${escapeHtml(entry.companies)}</p>
      <p class="article-lead" style="margin-bottom:0.55rem;">${escapeHtml(entry.headline)}</p>
      <p class="small muted" style="margin:0 0 1.25rem;">💡 Click any milestone, chapter, or takeaway below to open notes, common doubts, and Q&amp;A on the side.</p>

      <section style="margin-bottom:1.6rem;">
        <h2 style="font-size:1.05rem; margin:0 0 0.35rem;">Key Milestones Timeline</h2>
        <div class="v3-timeline">
          ${entry.milestones
            .map(
              (m, idx) => `
            <button type="button" class="v3-timeline-item v3-clickable-row" data-vision-key="milestone-${idx}">
              <span class="v3-timeline-year">${escapeHtml(m.year)}</span>
              <span>${escapeHtml(m.event)}</span>
            </button>`
            )
            .join("")}
        </div>
      </section>

      ${entry.chapters
        .map((ch, idx) => {
          const note = (VISION_CHAPTER_NOTES[entry.id] || [])[idx];
          return `
        <section class="v3-chapter v3-clickable-card v3-chapter-card" role="button" tabindex="0" data-vision-key="chapter-${idx}">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.2rem;">
            <h2 style="margin:0;">${escapeHtml(ch.heading)}</h2>
            <span class="v3-open-hint">Deep notes &amp; doubts →</span>
          </div>
          ${note?.connection ? `<p style="font-size:0.78rem; color:var(--accent); font-weight:600; margin:0 0 0.45rem;">${escapeHtml(note.connection)}</p>` : ""}
          <p>${renderSafeInlineText(ch.body)}</p>
          ${
            note?.deepDive
              ? `<div style="margin-top:0.65rem; padding-top:0.6rem; border-top:1px solid var(--border); font-size:0.9rem; line-height:1.65;">
                   <p style="margin:0 0 0.45rem;">${renderSafeInlineText(note.deepDive.replace(/\n\n/g, " "))}</p>
                   ${
                     note.keyPoints?.length
                       ? `<ul class="detail-list" style="margin:0.35rem 0 0.45rem; padding-left:1.15rem;">
                            ${note.keyPoints.map((kp) => `<li>${renderSafeInlineText(kp)}</li>`).join("")}
                          </ul>`
                       : ""
                   }
                   ${
                     note.example
                       ? `<div class="v3-analogy-note" style="margin-top:0.4rem;"><strong>Student example:</strong> ${renderSafeInlineText(note.example)}</div>`
                       : ""
                   }
                 </div>`
              : ""
          }
        </section>`;
        })
        .join("")}

      <section class="v3-insight-box v3-clickable-card" role="button" tabindex="0" data-vision-key="takeaways" style="margin:1.4rem 0;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
          <h3 style="margin:0;">Key Takeaways for Students</h3>
          <span class="v3-open-hint">Ask doubts →</span>
        </div>
        <ul class="v3-lesson-list" style="margin-top:0.45rem;">
          ${entry.studentTakeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
      </section>

      <section style="margin-bottom:1.1rem;">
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
          ${algoLinks
            .map((a) => `<a href="#/algorithms/${escapeHtml(a.id)}" class="article-quiet-pill">Algorithm: ${escapeHtml(a.product)} →</a>`)
            .join("")}
          ${movLinks
            .map((m) => `<a href="#/movies/${escapeHtml(m.id)}" class="article-quiet-pill">Film: ${escapeHtml(m.title)} →</a>`)
            .join("")}
          <button type="button" class="article-quiet-pill" id="vision-ask-btn" style="cursor:pointer;">${ICONS.ask} Ask a doubt about ${escapeHtml(entry.person)}</button>
        </div>
      </section>

      ${renderPublicVerifyNote(true)}

      <div class="v3-source-bar">
        <span>Original educational biography • Last verified ${escapeHtml(entry.lastCheckedDate)}</span>
        <div class="v2-link-row">
          ${entry.sources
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

  container.querySelectorAll("[data-vision-key]").forEach((el) => {
    const activate = () => openVisionGuide(openTopicDrawer, entry, el.getAttribute("data-vision-key"));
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

  container.querySelector("#vision-ask-btn")?.addEventListener("click", () => {
    openVisionGuide(openTopicDrawer, entry, "chapter-0");
  });
}
