import { PAPER_COLLECTION_TARGET, RESEARCH_PAPERS } from "../../data/papers.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { ICONS, escapeHtml, safeExternalUrl } from "../utils/dom.js";
import { renderTrustBadge } from "../utils/trust.js";
import { renderEmptyState } from "../components/states.js";

let filters = {
  search: "",
  topic: "all",
  year: "all",
  difficulty: "all",
  repo: "all", // "all" | "yes" | "no"
};

export function renderPapersView(container) {
  const topics = ["all", ...new Set(RESEARCH_PAPERS.map((p) => p.topic))];
  const years = ["all", ...Array.from(new Set(RESEARCH_PAPERS.map((p) => String(p.year)))).sort((a, b) => Number(b) - Number(a))];
  const diffs = ["all", "Beginner", "Intermediate", "Advanced"];

  const draw = () => {
    const q = filters.search.trim().toLowerCase();
    const visible = RESEARCH_PAPERS.filter((p) => {
      if (filters.topic !== "all" && p.topic !== filters.topic) return false;
      if (filters.year !== "all" && String(p.year) !== filters.year) return false;
      if (filters.difficulty !== "all" && p.difficulty !== filters.difficulty) return false;
      if (filters.repo === "yes" && !p.repoUrl) return false;
      if (filters.repo === "no" && p.repoUrl) return false;
      if (!q) return true;
      return `${p.title} ${p.authors} ${p.affiliations} ${p.topic} ${p.summary} ${p.whyRead}`.toLowerCase().includes(q);
    }).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

    const countEl = container.querySelector("#papers-count");
    if (countEl) {
      countEl.textContent = `${visible.length} of ${RESEARCH_PAPERS.length} verified curated papers (collection schema ready for ${PAPER_COLLECTION_TARGET}+)`;
    }

    const mount = container.querySelector("#papers-grid-mount");
    if (!mount) return;
    if (visible.length === 0) {
      mount.innerHTML = renderEmptyState({
        title: "No papers match those filters",
        message: "Try clearing search or changing topic, year, difficulty, or repository availability.",
        actionLabel: "Reset filters",
        actionAttr: `id="papers-reset-btn"`,
      });
      mount.querySelector("#papers-reset-btn")?.addEventListener("click", () => {
        filters = { search: "", topic: "all", year: "all", difficulty: "all", repo: "all" };
        container.querySelector("#papers-search").value = "";
        container.querySelector("#papers-topic").value = "all";
        container.querySelector("#papers-year").value = "all";
        container.querySelector("#papers-diff").value = "all";
        container.querySelector("#papers-repo").value = "all";
        draw();
      });
      return;
    }

    mount.innerHTML = `<div class="v2-card-grid">${visible
      .map((p) => {
        const paperHref = safeExternalUrl(p.paperUrl);
        const repoHref = safeExternalUrl(p.repoUrl);
        const rmLinks = (p.relatedRoadmapIds || [])
          .map((rid) => ROADMAPS.find((r) => r.id === rid))
          .filter(Boolean)
          .slice(0, 2);

        return `
          <article class="v2-item-card">
            <div class="badge-row">
              ${renderTrustBadge(p.reviewStatus)}
              <span class="badge badge-accent">${escapeHtml(p.topic)}</span>
              <span class="badge badge-neutral">${escapeHtml(p.difficulty)}</span>
              <span class="small muted">${escapeHtml(String(p.year))}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <div class="v2-meta-line">
              <span><strong>${escapeHtml(p.affiliations)}</strong></span>
            </div>
            <p class="small muted" style="margin:0;">${escapeHtml(p.authors)}</p>
            <p class="v2-body-text">${escapeHtml(p.summary)}</p>
            <div class="v2-why-box">
              <strong>Why read it:</strong> ${escapeHtml(p.whyRead)}
            </div>
            <div class="v2-card-footer">
              <div class="v2-link-row">
                ${
                  paperHref
                    ? `<a href="${escapeHtml(paperHref)}" target="_blank" rel="noopener noreferrer" class="source-link">Original paper ${ICONS.external}</a>`
                    : ""
                }
                ${
                  repoHref
                    ? `<a href="${escapeHtml(repoHref)}" target="_blank" rel="noopener noreferrer" class="source-link" title="${escapeHtml(p.repoNote || "Official repository")}">${escapeHtml(p.repoLabel || "Official GitHub")} ${ICONS.external}</a>`
                    : `<span class="v2-no-repo">No verified repository found.</span>`
                }
              </div>
              <div class="v2-link-row">
                <span class="small muted">Checked ${escapeHtml(p.lastCheckedDate || "N/A")}</span>
                ${rmLinks
                  .map(
                    (r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="btn btn-sm">${escapeHtml(r.shortTitle)}</a>`
                  )
                  .join("")}
              </div>
            </div>
          </article>
        `;
      })
      .join("")}</div>`;
  };

  container.innerHTML = `
    <div class="v2-wrap">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Explore more • Modern AI Library (${RESEARCH_PAPERS.length} verified • 2020–2025)</p>
          <h1>Research Papers</h1>
          <p class="page-subtitle">Modern, high-impact papers (2020–2025) from universities and labs worldwide—summarized in plain original wording with zero copied abstracts.</p>
        </div>
      </div>

      <div class="callout callout-info" style="margin-bottom:1rem;">
        ${ICONS.info}
        <div>
          <strong>Modern collection (2020–2025) • Verified links only</strong>
          <p>Older pre-2020 classics (Word2Vec, Adam, ResNet, BatchNorm, Transformer, BERT) are removed from this list so you focus on current AI engineering—study those fundamentals in plain language inside <a href="#/basics/transformers-attention">Doubts &amp; Basics</a>. Where no official author repository was confirmed, we explicitly show <em>“No verified repository found.”</em></p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="papers-search">Search research papers</label>
          <input id="papers-search" class="input" type="search" placeholder="Search title, author, lab, DeepSeek, Qwen, RAG, agents, FlashAttention, Harvard..." value="${escapeHtml(filters.search)}" />
        </div>
      </div>

      <div class="v2-filter-grid">
        <select id="papers-topic" class="select" aria-label="Filter by topic">
          ${topics.map((t) => `<option value="${escapeHtml(t)}" ${filters.topic === t ? "selected" : ""}>${t === "all" ? "All topics" : escapeHtml(t)}</option>`).join("")}
        </select>
        <select id="papers-year" class="select" aria-label="Filter by year">
          ${years.map((y) => `<option value="${escapeHtml(y)}" ${filters.year === y ? "selected" : ""}>${y === "all" ? "All years" : escapeHtml(y)}</option>`).join("")}
        </select>
        <select id="papers-diff" class="select" aria-label="Filter by difficulty">
          ${diffs.map((d) => `<option value="${escapeHtml(d)}" ${filters.difficulty === d ? "selected" : ""}>${d === "all" ? "All difficulties" : escapeHtml(d)}</option>`).join("")}
        </select>
        <select id="papers-repo" class="select" aria-label="Filter by repository availability">
          <option value="all" ${filters.repo === "all" ? "selected" : ""}>All repo statuses</option>
          <option value="yes" ${filters.repo === "yes" ? "selected" : ""}>Verified repo available</option>
          <option value="no" ${filters.repo === "no" ? "selected" : ""}>No verified repo</option>
        </select>
      </div>

      <p class="result-count" id="papers-count"></p>
      <div id="papers-grid-mount"></div>
    </div>
  `;

  container.querySelector("#papers-search")?.addEventListener("input", (e) => {
    filters.search = e.target.value;
    draw();
  });
  container.querySelector("#papers-topic")?.addEventListener("change", (e) => {
    filters.topic = e.target.value;
    draw();
  });
  container.querySelector("#papers-year")?.addEventListener("change", (e) => {
    filters.year = e.target.value;
    draw();
  });
  container.querySelector("#papers-diff")?.addEventListener("change", (e) => {
    filters.difficulty = e.target.value;
    draw();
  });
  container.querySelector("#papers-repo")?.addEventListener("change", (e) => {
    filters.repo = e.target.value;
    draw();
  });

  draw();
}
