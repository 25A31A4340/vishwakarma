import { ROADMAPS } from "../../data/roadmaps.js";
import { CONCEPTS } from "../../data/concepts.js";
import { COMPANIES } from "../../data/companies.js";
import { COMPANY_DETAILS } from "../../data/companyDetails.js";
import { COMPANY_EXTENDED } from "../../data/companyExtended.js";
import { RESEARCH_PAPERS } from "../../data/papers.js";
import { BENCHMARKS, MODEL_ENTRIES } from "../../data/models.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { ICONS, escapeHtml } from "../utils/dom.js";
import { renderTrustBadge } from "../utils/trust.js";

/**
 * Builds a flat client-side search index across all Version 1 entities.
 * Pressing Ctrl+K (or clicking Search in the sidebar) opens the quick-jump palette.
 */
function buildSearchIndex() {
  const items = [];

  for (const r of ROADMAPS) {
    items.push({
      group: "Roadmaps",
      title: r.title,
      subtitle: `${r.stages.length} stages • ${r.tagline}`,
      href: `#/roadmaps/${r.id}`,
      status: r.reviewStatus,
      keywords: `${r.title} ${r.tagline} ${r.idealFor}`.toLowerCase(),
      stepId: null,
      roadmapId: r.id,
    });
    for (const s of r.stages) {
      for (const step of s.steps) {
        items.push({
          group: "Roadmap Steps & Topics",
          title: step.title,
          subtitle: `${r.shortTitle} • Stage ${s.order}: ${s.title}`,
          href: `#/roadmaps/${r.id}?step=${encodeURIComponent(step.id)}`,
          status: step.reviewStatus,
          keywords: `${step.title} ${s.title} ${r.title} ${step.topics.join(" ")} ${step.whyItMatters}`.toLowerCase(),
          stepId: step.id,
          roadmapId: r.id,
        });
      }
    }
  }

  for (const c of CONCEPTS) {
    items.push({
      group: "Basics Concepts",
      title: c.title,
      subtitle: `${c.category} • ${c.difficulty}`,
      href: `#/basics/${c.id}`,
      status: c.reviewStatus,
      keywords: `${c.title} ${c.category} ${c.difficulty} ${c.summary} ${c.example}`.toLowerCase(),
    });
  }

  for (const co of COMPANIES) {
    const det = COMPANY_DETAILS[co.id];
    const ext = COMPANY_EXTENDED[co.id];
    items.push({
      group: "Dream Companies",
      title: co.name,
      subtitle: `${co.focusArea} • ${ext?.companyType || co.roleTypes[0] || ""}`,
      href: `#/companies/${co.id}`,
      status: co.reviewStatus,
      keywords: [
        co.name,
        co.focusArea,
        co.summary,
        ...(co.roleTypes || []),
        ...(co.exploreSkills || []),
        det?.founded || "",
        det?.indiaHubs || "",
        ...(det?.products || []),
        det?.howTheyMakeMoney || "",
        ext?.companyType || "",
        ...(ext?.techStack || []),
        ...(ext?.studentPrograms || []),
        ...(ext?.peers || []),
        ...(ext?.searchKeywords || []),
      ]
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const p of RESEARCH_PAPERS) {
    items.push({
      group: "Research Papers",
      title: p.title,
      subtitle: `${p.year} • ${p.affiliations} • ${p.topic}`,
      href: "#/papers",
      status: p.reviewStatus,
      keywords: `${p.title} ${p.authors} ${p.affiliations} ${p.topic} ${p.year} ${p.summary} ${p.whyRead}`.toLowerCase(),
    });
  }

  const benchMap = new Map(BENCHMARKS.map((b) => [b.id, b]));
  for (const m of MODEL_ENTRIES) {
    const b = benchMap.get(m.benchmarkId);
    items.push({
      group: "Model Demo Entries",
      title: m.model,
      subtitle: `${b ? b.task : m.benchmarkId} • Demo score ${m.score}`,
      href: "#/rankings",
      status: m.reviewStatus,
      keywords: `${m.model} ${m.provider} ${b ? b.task : ""} ${m.weightsType}`.toLowerCase(),
    });
  }

  for (const a of ALGORITHMS) {
    items.push({
      group: "Algorithms Library",
      title: `${a.product} — How It Works`,
      subtitle: `${a.category} • ${a.difficulty}`,
      href: `#/algorithms/${a.id}`,
      status: a.reviewStatus,
      keywords: `${a.product} ${a.company} ${a.category} ${a.tagline} ${a.coreAlgorithms.join(" ")}`.toLowerCase(),
    });
  }

  for (const v of VISION_JOURNEYS) {
    items.push({
      group: "Vision Journeys",
      title: v.person,
      subtitle: `${v.companies} • ${v.domain}`,
      href: `#/visions/${v.id}`,
      status: v.reviewStatus,
      keywords: `${v.person} ${v.companies} ${v.domain} ${v.region} ${v.headline}`.toLowerCase(),
    });
  }

  for (const mv of MOVIES_AND_SERIES) {
    items.push({
      group: "Movies & Biographies",
      title: mv.title,
      subtitle: `${mv.type} (${mv.year}) • ${mv.genre}`,
      href: `#/movies/${mv.id}`,
      status: mv.reviewStatus,
      keywords: `${mv.title} ${mv.type} ${mv.genre} ${mv.region} ${mv.shortSummary}`.toLowerCase(),
    });
  }

  return items;
}

const INDEX = buildSearchIndex();

export function renderCommandSearch(backdropEl, { onSelectItem, onClose }) {
  let query = "";
  let selectedIndex = 0;

  const getMatches = () => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Helpful starter jump shortcuts when empty (capped so 98 roadmaps don't flood the modal)
      return [
        ...INDEX.filter((i) => i.group === "Roadmaps").slice(0, 8),
        ...INDEX.filter((i) => i.stepId === "ai-s3-1" || i.stepId === "ai-s4-4" || i.stepId === "python-s1-2"),
        ...INDEX.filter((i) => i.group === "Basics Concepts").slice(0, 4),
      ];
    }
    const terms = q.split(/\s+/).filter(Boolean);
    return INDEX.filter((item) => terms.every((t) => item.keywords.includes(t))).slice(0, 24);
  };

  backdropEl.innerHTML = `
    <div class="palette-modal" role="dialog" aria-modal="true" aria-label="Quick search across roadmaps, topics, concepts, and companies">
      <div class="palette-input-row">
        ${ICONS.search}
        <label class="sr-only" for="palette-search-input">Search everything</label>
        <input
          id="palette-search-input"
          class="palette-input"
          type="search"
          placeholder="What do you want to learn today? (e.g., RAG, Python, MCP, Sarvam)"
          autocomplete="off"
        />
        <button type="button" class="icon-btn" id="palette-close-btn" aria-label="Close search">${ICONS.close}</button>
      </div>
      <div class="palette-results" id="palette-results" role="listbox"></div>
      <div class="palette-footer">
        <span>↑/↓ navigate • Enter to open • Esc to close</span>
        <span>${INDEX.length} indexed items</span>
      </div>
    </div>
  `;

  const inputEl = backdropEl.querySelector("#palette-search-input");
  const resultsEl = backdropEl.querySelector("#palette-results");

  const drawResults = () => {
    const matches = getMatches();
    if (selectedIndex >= matches.length) selectedIndex = 0;

    if (matches.length === 0) {
      resultsEl.innerHTML = `
        <div class="state-card" style="padding:1.5rem 1rem; border:0;">
          <h3>No matches for "${escapeHtml(query)}"</h3>
          <p>Try searching a career path (AI Engineer, Data Scientist), topic (RAG, chunking, MCP, SQL), or company (Google, Razorpay).</p>
        </div>`;
      return;
    }

    const grouped = new Map();
    matches.forEach((item, idx) => {
      if (!grouped.has(item.group)) grouped.set(item.group, []);
      grouped.get(item.group).push({ item, idx });
    });

    let html = "";
    for (const [group, rows] of grouped.entries()) {
      html += `<div class="palette-group-label">${escapeHtml(group)}</div>`;
      for (const { item, idx } of rows) {
        html += `
          <button
            type="button"
            class="palette-item ${idx === selectedIndex ? "is-selected" : ""}"
            role="option"
            aria-selected="${idx === selectedIndex}"
            data-match-idx="${idx}"
          >
            <div class="palette-item-copy">
              <div class="palette-item-title">${escapeHtml(item.title)}</div>
              <div class="palette-item-sub">${escapeHtml(item.subtitle)}</div>
            </div>
            ${renderTrustBadge(item.status)}
          </button>`;
      }
    }
    resultsEl.innerHTML = html;

    resultsEl.querySelectorAll("[data-match-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-match-idx"));
        const chosen = matches[idx];
        if (chosen) {
          onClose();
          onSelectItem(chosen);
        }
      });
    });

    const activeEl = resultsEl.querySelector(".palette-item.is-selected");
    activeEl?.scrollIntoView({ block: "nearest" });
  };

  inputEl?.addEventListener("input", (e) => {
    query = e.target.value;
    selectedIndex = 0;
    drawResults();
  });

  inputEl?.addEventListener("keydown", (e) => {
    const matches = getMatches();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = matches.length ? (selectedIndex + 1) % matches.length : 0;
      drawResults();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = matches.length ? (selectedIndex - 1 + matches.length) % matches.length : 0;
      drawResults();
    } else if (e.key === "Enter" && matches[selectedIndex]) {
      e.preventDefault();
      const chosen = matches[selectedIndex];
      onClose();
      onSelectItem(chosen);
    }
  });

  backdropEl.querySelector("#palette-close-btn")?.addEventListener("click", onClose);
  backdropEl.addEventListener("click", (e) => {
    if (e.target === backdropEl) onClose();
  });

  drawResults();
  inputEl?.focus();
}
