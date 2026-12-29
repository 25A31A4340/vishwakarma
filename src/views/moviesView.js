import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { MOVIE_LESSONS } from "../../data/movieLessons.js";
import { MOVIE_EXTRA_LESSONS } from "../../data/movieExtraLessons.js";
import { buildMovieDrawerGuide } from "../../data/v3DeepGuides.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { COMPANIES } from "../../data/companies.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { ICONS, escapeHtml, renderSafeInlineText, safeExternalUrl } from "../utils/dom.js";
import { renderPublicVerifyNote, renderTrustBadge } from "../utils/trust.js";
import { renderEmptyState, renderErrorState } from "../components/states.js";

let filters = {
  search: "",
  type: "all",
  region: "all",
};

export function renderMoviesView(container, { movieId = null, openTopicDrawer = null } = {}) {
  if (!movieId) {
    renderIndex(container);
    return;
  }
  const item = MOVIES_AND_SERIES.find((m) => m.id === movieId);
  if (!item) {
    container.innerHTML = renderErrorState({
      title: "Title not found",
      message: `No movie or series summary matches "${movieId}".`,
      backHref: "#/movies",
      backLabel: "Back to Movies & Biographies",
    });
    return;
  }
  renderDetail(container, item, { openTopicDrawer });
}

function openMovieGuide(openTopicDrawer, item, activeKey) {
  if (!openTopicDrawer) return;
  const customGuide = buildMovieDrawerGuide(item, activeKey);
  openTopicDrawer(customGuide.statusStepId, { customGuide });
}

function renderIndex(container) {
  const draw = () => {
    const q = filters.search.trim().toLowerCase();
    const visible = MOVIES_AND_SERIES.filter((m) => {
      if (filters.type !== "all" && m.type !== filters.type) return false;
      if (filters.region !== "all" && m.region !== filters.region) return false;
      if (!q) return true;
      return `${m.title} ${m.genre} ${m.year} ${m.shortSummary} ${m.lessons.join(" ")}`
        .toLowerCase()
        .includes(q);
    });

    const countEl = container.querySelector("#movies-count");
    if (countEl) countEl.textContent = `${visible.length} of ${MOVIES_AND_SERIES.length} curated titles (summary + lessons only)`;

    const mount = container.querySelector("#movies-list");
    if (!mount) return;
    if (visible.length === 0) {
      mount.innerHTML = renderEmptyState({
        title: "No titles match those filters",
        message: "Try searching The Social Network, BlackBerry, AlphaGo, Rocket Boys, or Silicon Valley.",
        actionLabel: "Reset filters",
        actionAttr: `id="movies-reset-btn"`,
      });
      mount.querySelector("#movies-reset-btn")?.addEventListener("click", () => {
        filters = { search: "", type: "all", region: "all" };
        container.querySelector("#movies-search").value = "";
        container.querySelector("#movies-type").value = "all";
        container.querySelector("#movies-region").value = "all";
        draw();
      });
      return;
    }

    mount.innerHTML = `<div class="v3-movies-grid">${visible
      .map(
        (m) => `
        <a href="#/movies/${escapeHtml(m.id)}" class="v3-movie-card">
          <div class="badge-row">
            ${renderTrustBadge(m.reviewStatus)}
            <span class="badge badge-accent">${escapeHtml(m.type)}</span>
            <span class="badge badge-neutral">${escapeHtml(m.year)}</span>
          </div>
          <h3>${escapeHtml(m.title)}</h3>
          <span class="small muted">${escapeHtml(m.genre)} • ${escapeHtml(m.region)}</span>
          <p>${escapeHtml(m.shortSummary)}</p>
          <div class="v3-movie-foot">
            <span>${(MOVIE_LESSONS[m.id]?.length || 0) + (MOVIE_EXTRA_LESSONS[m.id]?.length || 0) || m.lessons.length} student lessons</span>
            <span style="color:var(--accent); font-weight:600;">Read summary &amp; lessons →</span>
          </div>
        </a>`
      )
      .join("")}</div>`;
  };

  container.innerHTML = `
    <div class="v2-wrap">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Version 3 • Mindset &amp; Entrepreneurship</p>
          <h1>Movies &amp; Biographies</h1>
          <p class="page-subtitle">Curated films, documentaries, and series that sharpen product thinking, engineering grit, and startup judgment. Click any title to read its educational summary and student lessons.</p>
        </div>
      </div>

      <div class="callout callout-info" style="margin-bottom:1rem;">
        ${ICONS.info}
        <div>
          <strong>Educational summaries only • Zero pirated or copyrighted full content</strong>
          <p>Project S never hosts full movies, streams, downloads, or scripts — only original short summaries, student takeaways, and official reference links (Wikipedia / IMDb).</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="movies-search">Search movies and series</label>
          <input id="movies-search" class="input" type="search" placeholder="Search The Social Network, BlackBerry, AlphaGo, Rocket Boys..." value="${escapeHtml(filters.search)}" />
        </div>
      </div>

      <div class="v2-filter-grid">
        <select id="movies-type" class="select" aria-label="Filter by format">
          <option value="all" ${filters.type === "all" ? "selected" : ""}>All formats</option>
          <option value="Movie" ${filters.type === "Movie" ? "selected" : ""}>Movies</option>
          <option value="Documentary" ${filters.type === "Documentary" ? "selected" : ""}>Documentaries</option>
          <option value="Series" ${filters.type === "Series" ? "selected" : ""}>Series</option>
        </select>
        <select id="movies-region" class="select" aria-label="Filter by region">
          <option value="all" ${filters.region === "all" ? "selected" : ""}>All regions</option>
          <option value="Global" ${filters.region === "Global" ? "selected" : ""}>Global</option>
          <option value="India" ${filters.region === "India" ? "selected" : ""}>India</option>
        </select>
      </div>

      <p class="result-count" id="movies-count"></p>
      <div id="movies-list"></div>
      ${renderPublicVerifyNote()}
    </div>
  `;

  container.querySelector("#movies-search")?.addEventListener("input", (e) => {
    filters.search = e.target.value;
    draw();
  });
  container.querySelector("#movies-type")?.addEventListener("change", (e) => {
    filters.type = e.target.value;
    draw();
  });
  container.querySelector("#movies-region")?.addEventListener("change", (e) => {
    filters.region = e.target.value;
    draw();
  });

  draw();
}

const MOVIE_CROSS_LINKS = {
  "the-social-network": { companies: ["meta"], algos: ["instagram-feed-reels"], visions: [] },
  blackberry: { companies: ["apple"], algos: [], visions: [] },
  "alphago-documentary": { companies: ["google"], algos: ["chatgpt-llms"], visions: ["demis-hassabis"] },
  "hidden-figures": { companies: ["ibm"], algos: [], visions: [] },
  "rocket-boys": { companies: [], algos: [], visions: [] },
  "steve-jobs-2015": { companies: ["apple"], algos: [], visions: [] },
};

function renderDetail(container, item, { openTopicDrawer }) {
  const allLessons = [
    ...(MOVIE_LESSONS[item.id] || []),
    ...(MOVIE_EXTRA_LESSONS[item.id] || []),
  ];
  const rmLinks = (item.relatedRoadmapIds || [])
    .map((id) => ROADMAPS.find((r) => r.id === id))
    .filter(Boolean);
  const xlink = MOVIE_CROSS_LINKS[item.id] || { companies: [], algos: [], visions: [] };
  const coLinks = xlink.companies.map((id) => COMPANIES.find((c) => c.id === id)).filter(Boolean);
  const algoLinks = xlink.algos.map((id) => ALGORITHMS.find((a) => a.id === id)).filter(Boolean);
  const visLinks = xlink.visions.map((id) => VISION_JOURNEYS.find((v) => v.id === id)).filter(Boolean);

  container.innerHTML = `
    <article class="v2-wrap" style="max-width:740px;">
      <a href="#/movies" class="v3-back-link">${ICONS.arrowLeft} Back to Movies &amp; Biographies</a>

      <div class="badge-row" style="margin-bottom:0.55rem;">
        ${renderTrustBadge(item.reviewStatus)}
        <span class="badge badge-accent">${escapeHtml(item.type)}</span>
        <span class="badge badge-neutral">${escapeHtml(item.year)}</span>
        <span class="badge badge-neutral">${escapeHtml(item.region)}</span>
        <span class="small muted">Checked ${escapeHtml(item.lastCheckedDate)}</span>
      </div>

      <h1 style="font-size:clamp(1.9rem,3.6vw,2.4rem); font-weight:700; letter-spacing:-0.03em; margin:0 0 0.35rem;">${escapeHtml(item.title)}</h1>
      <p class="small muted" style="margin:0 0 0.5rem;">${escapeHtml(item.genre)}</p>
      <p class="small muted" style="margin:0 0 1.2rem;">💡 Click the summary, any lesson, or Why Watch below to open deeper notes, common doubts, and Q&amp;A on the side.</p>

      <section class="v3-chapter v3-clickable-card v3-chapter-card" role="button" tabindex="0" data-movie-key="summary">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">
          <h2 style="margin:0;">Short Summary</h2>
          <span class="v3-open-hint">Notes &amp; doubts →</span>
        </div>
        <p>${escapeHtml(item.shortSummary)}</p>
      </section>

      <section class="v3-insight-box" style="margin-bottom:1.4rem;">
        <h3 style="margin-bottom:0.2rem;">${allLessons.length}-Part Connected Student Lessons</h3>
        <p class="small muted" style="margin:0 0 0.65rem;">Every lesson connects to the next — click any lesson for deep breakdowns, examples, mistakes, and practice steps.</p>
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          ${(allLessons.length > 0 ? allLessons : item.lessons.map((l, i) => ({ title: `Lesson ${i + 1}`, summary: l, connection: "" })))
            .map(
              (l, idx) => `
            <button type="button" class="v3-lesson-btn" data-movie-key="lesson-${idx}">
              <span class="v3-flow-num" style="margin-top:2px;">${idx + 1}</span>
              <span style="flex:1; text-align:left; display:flex; flex-direction:column; gap:0.15rem;">
                <strong style="color:var(--text); font-size:0.93rem;">${escapeHtml(l.title.replace(/^\d+\.\s*/, ""))}</strong>
                <span style="font-size:0.84rem; color:var(--text-secondary);">${renderSafeInlineText(l.summary)}</span>
                ${l.connection ? `<em style="font-style:normal; font-size:0.74rem; color:var(--accent); opacity:0.9;">${escapeHtml(l.connection)}</em>` : ""}
              </span>
              <span class="v3-open-hint">Open →</span>
            </button>`
            )
            .join("")}
        </div>
      </section>

      <section class="v3-chapter v3-clickable-card v3-chapter-card" role="button" tabindex="0" data-movie-key="why-watch">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">
          <h2 style="margin:0;">Why Watch It</h2>
          <span class="v3-open-hint">Notes &amp; doubts →</span>
        </div>
        <p>${escapeHtml(item.whyStudentsShouldWatch)}</p>
      </section>

      <section style="margin-bottom:1.1rem;">
        <h2 style="font-size:1rem; margin:0 0 0.5rem;">Connected across Project S</h2>
        <div class="article-links-row">
          ${rmLinks
            .map((r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="article-quiet-pill">${escapeHtml(r.title)} roadmap →</a>`)
            .join("")}
          ${coLinks
            .map((c) => `<a href="#/companies/${escapeHtml(c.id)}" class="article-quiet-pill">Company: ${escapeHtml(c.name)} →</a>`)
            .join("")}
          ${algoLinks
            .map((a) => `<a href="#/algorithms/${escapeHtml(a.id)}" class="article-quiet-pill">Algorithm: ${escapeHtml(a.product)} →</a>`)
            .join("")}
          ${visLinks
            .map((v) => `<a href="#/visions/${escapeHtml(v.id)}" class="article-quiet-pill">Vision: ${escapeHtml(v.person)} →</a>`)
            .join("")}
          <button type="button" class="article-quiet-pill" id="movie-ask-btn" style="cursor:pointer;">${ICONS.ask} Ask a doubt about ${escapeHtml(item.title)}</button>
        </div>
      </section>

      ${renderPublicVerifyNote(true)}

      <div class="callout callout-info" style="margin-top:1.25rem;">
        ${ICONS.info}
        <div>
          <strong>Educational summary only</strong>
          <p>This entry contains only the title, original summary, and lessons — no full video, stream, or copyrighted script.</p>
        </div>
      </div>

      <div class="v3-source-bar">
        <span>Reference metadata checked ${escapeHtml(item.lastCheckedDate)}</span>
        <div class="v2-link-row">
          ${item.sources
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

  container.querySelectorAll("[data-movie-key]").forEach((el) => {
    const activate = () => openMovieGuide(openTopicDrawer, item, el.getAttribute("data-movie-key"));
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

  container.querySelector("#movie-ask-btn")?.addEventListener("click", () => {
    openMovieGuide(openTopicDrawer, item, "summary");
  });
}
