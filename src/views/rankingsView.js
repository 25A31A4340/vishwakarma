import {
  AA_META,
  AA_MODELS,
  BENCHMARK_CATEGORIES,
  BENCHMARK_EVALUATIONS,
  CAPABILITY_INDEXES,
  CREATORS,
  MODEL_ENTRIES,
  REAL_SOURCES_DIRECTORY,
} from "../../data/models.js";
import { ICONS, escapeHtml } from "../utils/dom.js";
import { renderPublicVerifyNote, renderTrustBadge } from "../utils/trust.js";

const SECTIONS = [
  { id: "aa-sec-intelligence", label: "Intelligence", tag: "Snapshot" },
  { id: "aa-sec-capability", label: "Capability Indexes", tag: "" },
  { id: "aa-sec-benchmarks", label: "Benchmarks", tag: "" },
  { id: "aa-sec-openness", label: "Openness Index", tag: "" },
  { id: "aa-sec-cost", label: "Cost", tag: "" },
  { id: "aa-sec-performance", label: "Performance", tag: "" },
  { id: "aa-sec-tokens", label: "Token Use", tag: "" },
  { id: "aa-sec-context", label: "Context Window", tag: "" },
  { id: "aa-sec-size", label: "Model Size (Open Weights Models Only)", tag: "" },
];

let ui = {
  search: "",
  limit: "all", // "12" | "20" | "all"
  access: "all", // "all" | "prop" | "open" | "api"
  view: "bar", // "bar" | "table"
  costTab: "task", // "task" | "total" | "blended"
  perfTab: "speed", // "speed" | "time" | "ttfat"
  evalGroup: "All",
  selectedId: null,
  activeSectionId: "aa-sec-intelligence",
};

const MODEL_BY_NAME = new Map(AA_MODELS.map((m) => [m.model, m]));

/**
 * Original minimal geometric vector emblem per creator (zero copied trademarked logos).
 */
function creatorGlyph(shape) {
  switch (shape) {
    case "bars":
      return `<path d="M5 13V5h2l2 8H7m3-8h2l2 8h-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "hex":
      return `<polygon points="9,3.5 13.5,6.2 13.5,11.8 9,14.5 4.5,11.8 4.5,6.2" stroke="#fff" stroke-width="1.5" fill="none"/><circle cx="9" cy="9" r="1.6" fill="#fff"/>`;
    case "ring":
      return `<circle cx="9" cy="9" r="4.8" stroke="#fff" stroke-width="1.8" fill="none"/><path d="M9 9h4.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`;
    case "infinity":
      return `<path d="M4.2 9c0-1.7 1.3-2.8 2.6-2.8 1.4 0 2.2 1.8 2.2 2.8s.8 2.8 2.2 2.8c1.3 0 2.6-1.1 2.6-2.8s-1.3-2.8-2.6-2.8c-1.4 0-2.2 1.8-2.2 2.8s-.8 2.8-2.2 2.8C5.5 11.8 4.2 10.7 4.2 9Z" stroke="#fff" stroke-width="1.5" fill="none"/>`;
    case "wave":
      return `<path d="M3.5 11.5c1.5-4.5 3-4.5 4.5 0s3-4.5 4.5 0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/>`;
    case "diamond":
      return `<polygon points="9,3.5 14,9 9,14.5 4,9" stroke="#fff" stroke-width="1.5" fill="none"/>`;
    case "drop":
      return `<path d="M9 3.6c2.6 3.1 4.2 5 4.2 7a4.2 4.2 0 1 1-8.4 0c0-2 1.6-3.9 4.2-7Z" fill="rgba(255,255,255,.88)"/>`;
    case "arc":
      return `<path d="M4.5 11.5a4.5 4.5 0 0 1 9 0" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="9" cy="12" r="1.4" fill="#fff"/>`;
    case "slash":
      return `<path d="M5 5h8l-8 8h8" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "steps":
      return `<path d="M4.5 13V6.5l4.5 3.5 4.5-3.5V13" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "smile":
      return `<path d="M4.5 10.5c2.6 2.8 6.4 2.8 9 0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="6.5" cy="7" r="1.1" fill="#fff"/><circle cx="11.5" cy="7" r="1.1" fill="#fff"/>`;
    case "cross":
      return `<path d="M5 5l8 8M13 5l-8 8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`;
    case "prism":
      return `<polygon points="9,3.5 14,13 4,13" stroke="#fff" stroke-width="1.5" fill="none"/>`;
    case "dots":
      return `<circle cx="6" cy="6.5" r="1.4" fill="#fff"/><circle cx="12" cy="6.5" r="1.4" fill="#fff"/><circle cx="9" cy="12" r="1.4" fill="#fff"/>`;
    case "arrow":
      return `<path d="M5 12L12.5 4.5M8 4.5h4.5V9" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "twin":
      return `<circle cx="6.6" cy="9" r="2.2" fill="#fff"/><circle cx="11.4" cy="9" r="2.2" stroke="#fff" stroke-width="1.4" fill="none"/>`;
    case "eye":
      return `<path d="M3.5 9s2.5-3.8 5.5-3.8S14.5 9 14.5 9s-2.5 3.8-5.5 3.8S3.5 9 3.5 9Z" stroke="#fff" stroke-width="1.4" fill="none"/><circle cx="9" cy="9" r="1.4" fill="#fff"/>`;
    default:
      return `<path d="M4 13l5-9 5 9" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  }
}

function renderCreatorIcon(creatorName) {
  const c = CREATORS[creatorName] || { color: "#64748b", shape: "peak" };
  return `<span class="aa-creator-icon" data-creator="${escapeHtml(creatorName)}" style="background:${escapeHtml(c.color)};" title="${escapeHtml(creatorName)}" aria-hidden="true">
    <svg width="16" height="16" viewBox="0 0 18 18">${creatorGlyph(c.shape)}</svg>
  </span>`;
}

/**
 * Compact AA-style vertical bar chart card used inside Capability Indexes & Benchmarks.
 * Uses only exact real leader rows captured from artificialanalysis.ai/models.
 */
function renderSubBarCard({
  title,
  href,
  desc,
  tag = "",
  rows,
  totalBars,
  selectedId,
  metricLabel,
  allowedIds,
  isUnitElo = false,
}) {
  const visibleRows = rows.filter((r) => {
    const ref = MODEL_BY_NAME.get(r.model);
    if (!allowedIds) return true;
    return ref ? allowedIds.has(ref.id) : true;
  });

  const hasChecker = visibleRows.some((r) => {
    const ref = MODEL_BY_NAME.get(r.model);
    return ref && !ref.apiAvailable;
  });

  const maxScore = Math.max(...visibleRows.map((r) => r.score), 1);
  const minBase = isUnitElo ? Math.max(0, Math.min(...visibleRows.map((r) => r.score)) - 220) : 0;
  const span = Math.max(maxScore - minBase, 1);
  const hasFocus = Boolean(selectedId && visibleRows.some((r) => MODEL_BY_NAME.get(r.model)?.id === selectedId));
  const countLabel =
    totalBars && totalBars > rows.length
      ? `Top ${visibleRows.length} of ${totalBars} shown`
      : `${visibleRows.length} of ${totalBars || visibleRows.length} shown`;

  return `
    <article class="aa-subchart-card">
      <div class="aa-subchart-head">
        <a class="aa-subchart-title" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(title)}</span>
          ${ICONS.external}
        </a>
        ${
          tag
            ? `<span class="aa-status-dot-pill ${tag === "New" ? "is-new" : ""}">${escapeHtml(tag)}</span>`
            : ""
        }
      </div>
      <p class="aa-subchart-desc">${escapeHtml(desc)}</p>

      <div class="aa-subchart-meta">
        <div class="aa-checker-legend">
          ${
            hasChecker
              ? `<span class="aa-checker-swatch" aria-hidden="true"></span><span>No public API</span><span style="opacity:0.6;">•</span>`
              : ""
          }
          <span>${escapeHtml(countLabel)}</span>
        </div>
        <span class="aa-subchart-wm">Artificial Analysis</span>
      </div>

      ${
        visibleRows.length === 0
          ? `<p class="aa-card-desc" style="padding:1.25rem 0;">No leader rows match your current top filter.</p>`
          : `
        <div class="aa-subchart-scroll">
          <div class="aa-subchart-stage">
            <div class="aa-subchart-plot ${hasFocus ? "has-focus" : ""}">
              ${visibleRows
                .map((r, idx) => {
                  const ref = MODEL_BY_NAME.get(r.model);
                  const creator = r.creator || ref?.creator || "Unknown";
                  const c = CREATORS[creator] || { color: "#64748b" };
                  const displayVal = r.label != null ? String(r.label) : String(r.score);
                  const pct = Math.max(14, Math.min(100, ((r.score - minBase) / span) * 94));
                  const isChecker = Boolean(ref && !ref.apiAvailable);
                  const isActive = Boolean(ref && ref.id === selectedId);
                  return `
                    <button
                      type="button"
                      class="aa-sub-bar-btn ${isActive ? "is-active" : ""}"
                      ${ref ? `data-aa-pick="${escapeHtml(ref.id)}"` : ""}
                      data-tip-title="${escapeHtml(r.model)}"
                      data-tip-creator="${escapeHtml(creator)} • #${idx + 1}"
                      data-tip-metric="${escapeHtml(metricLabel)}: ${escapeHtml(displayVal)}"
                      data-tip-extra="${escapeHtml(isChecker ? "No publicly available API" : ref?.openWeights ? "Open weights" : "Proprietary API")}"
                      aria-label="${escapeHtml(r.model)} — ${escapeHtml(metricLabel)} ${escapeHtml(displayVal)}"
                    >
                      <span class="aa-sub-bar-val">${escapeHtml(displayVal)}</span>
                      <div
                        class="aa-sub-bar-body ${isChecker ? "is-checker" : ""}"
                        data-creator="${escapeHtml(creator)}"
                        style="height:${pct.toFixed(1)}%; background-color:${escapeHtml(c.color)};"
                      ></div>
                    </button>`;
                })
                .join("")}
            </div>
            <div class="aa-sub-axis-row" aria-hidden="true">
              ${visibleRows
                .map((r) => {
                  const ref = MODEL_BY_NAME.get(r.model);
                  const creator = r.creator || ref?.creator || "Unknown";
                  const isActive = Boolean(ref && ref.id === selectedId);
                  return `
                    <div class="aa-sub-axis-cell ${isActive ? "is-active" : ""}">
                      ${renderCreatorIcon(creator)}
                      <span class="aa-sub-axis-name">${escapeHtml(r.model)}</span>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>`
      }
    </article>
  `;
}

function renderModelBarChart({
  chartId,
  rows,
  valueFn,
  labelInsideFn,
  labelTopFn,
  activeBottomFn = null,
  hasAnyNoApi = false,
  selectedId,
  unitSuffix = "",
  metricTitle = "",
  sortDir = "desc",
}) {
  const validRows = rows.filter((r) => typeof valueFn(r) === "number");
  if (validRows.length === 0) {
    return `<p class="aa-card-desc">No models match the active filters for this metric.</p>`;
  }

  const sorted = [...validRows].sort((a, b) =>
    sortDir === "asc" ? valueFn(a) - valueFn(b) : valueFn(b) - valueFn(a)
  );
  const maxVal = Math.max(...sorted.map(valueFn), 0.001) * (labelTopFn ? 1.18 : 1.08);
  const hasFocus = Boolean(selectedId);

  return `
    <div class="aa-card-meta-row">
      <div class="aa-checker-legend">
        ${
          hasAnyNoApi
            ? `<span class="aa-checker-swatch" aria-hidden="true"></span><span>No publicly available API</span>`
            : `<span>${sorted.length} models shown</span>`
        }
      </div>
      <span class="aa-wm-attr">Source: Artificial Analysis • ${escapeHtml(AA_META.snapshotDate)}</span>
    </div>

    <div class="aa-chart-scroll" data-chart-id="${escapeHtml(chartId)}">
      <div class="aa-bars-stage">
        <div class="aa-plot-area ${hasFocus ? "has-focus" : ""}">
          ${sorted
            .map((m) => {
              const val = valueFn(m);
              const pct = Math.max(8, Math.min(100, (val / maxVal) * 100));
              const c = CREATORS[m.creator] || { color: "#64748b" };
              const isActive = m.id === selectedId;
              const formatted = labelTopFn ? labelTopFn(val) : labelInsideFn(val);
              const activeVal = activeBottomFn ? activeBottomFn(m) : null;
              const activePct =
                activeVal && val > 0 ? Math.max(4, Math.min(92, (activeVal / val) * 100)) : 0;

              return `
                <button
                  type="button"
                  class="aa-bar-btn ${isActive ? "is-active" : ""}"
                  data-aa-pick="${escapeHtml(m.id)}"
                  data-tip-title="${escapeHtml(m.model)}"
                  data-tip-creator="${escapeHtml(m.creator)}"
                  data-tip-metric="${escapeHtml(metricTitle)}: ${escapeHtml(formatted)}${escapeHtml(unitSuffix)}"
                  data-tip-extra="${escapeHtml(
                    activeVal ? `Active: ${activeVal}B • Total: ${val}B` : !m.apiAvailable ? "No publicly available API" : m.openWeights ? "Open weights" : "Proprietary API"
                  )}"
                  aria-label="${escapeHtml(m.model)} — ${escapeHtml(metricTitle)} ${escapeHtml(formatted)}"
                >
                  ${labelTopFn ? `<span class="aa-bar-top">${escapeHtml(formatted)}</span>` : ""}
                  <div
                    class="aa-bar-body ${!m.apiAvailable ? "is-checker" : ""}"
                    data-creator="${escapeHtml(m.creator)}"
                    style="height:${pct.toFixed(1)}%; background-color:${escapeHtml(c.color)};"
                  >
                    ${activePct ? `<span class="aa-bar-active-seg" style="height:${activePct.toFixed(1)}%;"></span>` : ""}
                    ${labelInsideFn ? `<span class="aa-bar-val">${escapeHtml(labelInsideFn(val))}</span>` : ""}
                  </div>
                </button>`;
            })
            .join("")}
        </div>

        <div class="aa-axis-row" aria-hidden="true">
          ${sorted
            .map(
              (m) => `
              <div class="aa-axis-cell ${m.id === selectedId ? "is-active" : ""}">
                ${renderCreatorIcon(m.creator)}
                <span class="aa-axis-name">${escapeHtml(m.model)}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function renderStudentPicks(rows) {
  const pool = rows && rows.length >= 3 ? rows : AA_MODELS;
  const pickTopIntel = [...pool]
    .filter((m) => typeof m.intelligence === "number")
    .sort((a, b) => b.intelligence - a.intelligence)[0];
  const pickBestValue = [...pool]
    .filter((m) => typeof m.intelligence === "number" && m.intelligence >= 50 && typeof m.costPerTaskUsd === "number")
    .sort((a, b) => a.costPerTaskUsd - b.costPerTaskUsd || b.intelligence - a.intelligence)[0];
  const pickFastestSmart = [...pool]
    .filter((m) => typeof m.intelligence === "number" && m.intelligence >= 50 && typeof m.timePerTaskMin === "number")
    .sort((a, b) => a.timePerTaskMin - b.timePerTaskMin || b.intelligence - a.intelligence)[0];
  const pickOpen = [...pool]
    .filter((m) => m.openWeights === true && typeof m.intelligence === "number")
    .sort((a, b) => b.intelligence - a.intelligence)[0];
  const pickBudget = [...pool]
    .filter((m) => typeof m.intelligence === "number" && m.intelligence >= 35 && typeof m.costPerTaskUsd === "number")
    .sort((a, b) => a.costPerTaskUsd - b.costPerTaskUsd || b.intelligence - a.intelligence)[0];

  const picks = [
    pickBestValue && {
      tag: "Best value right now",
      accent: "#10b981",
      model: pickBestValue,
      stat: `Intel ${pickBestValue.intelligence} • $${pickBestValue.costPerTaskUsd.toFixed(2)}/task`,
      why: "Lowest cost per task among 50+ Intelligence models.",
    },
    pickTopIntel && {
      tag: "Highest Intelligence",
      accent: "#8b5cf6",
      model: pickTopIntel,
      stat: `Intel ${pickTopIntel.intelligence}${pickTopIntel.costPerTaskUsd !== null ? ` • $${pickTopIntel.costPerTaskUsd.toFixed(2)}/task` : ""}`,
      why: "Strongest overall reasoning leader in this snapshot.",
    },
    pickFastestSmart && {
      tag: "Fastest smart model",
      accent: "#facc15",
      model: pickFastestSmart,
      stat: `Intel ${pickFastestSmart.intelligence} • ${pickFastestSmart.timePerTaskMin.toFixed(1)}m/task`,
      why: "Lowest time per task among 50+ Intelligence models.",
    },
    pickOpen && {
      tag: "Best open-weight",
      accent: "#38bdf8",
      model: pickOpen,
      stat: `Intel ${pickOpen.intelligence}${pickOpen.costPerTaskUsd !== null ? ` • $${pickOpen.costPerTaskUsd.toFixed(2)}/task` : ""}`,
      why: "Top-scoring model with released weights for learning & research.",
    },
    pickBudget && {
      tag: "Ultra-budget for students",
      accent: "#f97316",
      model: pickBudget,
      stat: `Intel ${pickBudget.intelligence} • $${pickBudget.costPerTaskUsd.toFixed(2)}/task`,
      why: "Cheapest practical API option scoring 35+ Intelligence.",
    },
  ].filter(Boolean);

  if (picks.length === 0) return "";
  return `
    <div class="aa-student-picks" aria-label="Quick student recommendations from snapshot">
      <div class="aa-picks-head">
        <strong>Best for students right now</strong>
        <span>Auto-computed from ${escapeHtml(AA_META.indexVersion)} snapshot (${escapeHtml(AA_META.snapshotDate)}) • Click a card to highlight</span>
      </div>
      <div class="aa-picks-grid">
        ${picks
          .map(
            (pk) => `
          <button
            type="button"
            class="aa-pick-card ${ui.selectedId === pk.model.id ? "is-active" : ""}"
            data-aa-select="${escapeHtml(pk.model.id)}"
            style="--pick-accent:${escapeHtml(pk.accent)};"
          >
            <span class="aa-pick-tag">${escapeHtml(pk.tag)}</span>
            <span class="aa-pick-model">${renderCreatorIcon(pk.model.creator)}<strong>${escapeHtml(pk.model.model)}</strong></span>
            <span class="aa-pick-stat">${escapeHtml(pk.stat)}</span>
            <span class="aa-pick-why">${escapeHtml(pk.why)}</span>
          </button>`
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderSelectedStrip(selected) {
  if (!selected) return "";
  return `
    <div class="aa-selected-bar" role="status">
      <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
        ${renderCreatorIcon(selected.creator)}
        <strong>${escapeHtml(selected.model)}</strong>
        <span style="color:var(--aa-muted);">${escapeHtml(selected.creator)}</span>
        <div class="aa-selected-stats">
          <span>Intel: <strong>${selected.intelligence ?? "N/A"}</strong></span>
          <span>Time: <strong>${selected.timePerTaskMin !== null ? `${selected.timePerTaskMin}m` : "N/A"}</strong></span>
          <span>Cost: <strong>${selected.costPerTaskUsd !== null ? `$${selected.costPerTaskUsd.toFixed(2)}` : "N/A"}</strong></span>
          <span>Speed: <strong>${selected.outputSpeed !== null ? `${selected.outputSpeed} tok/s` : "N/A"}</strong></span>
          <span>Context: <strong>${selected.contextLabel ?? "N/A"}</strong></span>
          ${selected.openness !== null ? `<span>Openness: <strong>${selected.openness}</strong></span>` : ""}
          ${selected.totalParamsB !== null ? `<span>Size: <strong>${selected.totalParamsB.toLocaleString()}B</strong></span>` : ""}
        </div>
      </div>
      <div class="btn-row">
        <button type="button" class="aa-ctrl-btn is-active" id="aa-ask-model-btn">Ask about this</button>
        <button type="button" class="aa-ctrl-btn" id="aa-clear-model-btn">Clear</button>
      </div>
    </div>
  `;
}

function formatParams(v) {
  if (v >= 1000) return `${(v / 1000).toFixed(v % 1000 === 0 ? 1 : 2)}T`;
  return `${Math.round(v)}B`;
}

/**
 * Exact Image 1 style 3-up Hero Bar Chart Card (Intelligence | Time per Task | Cost per Task).
 * Displays a balanced flagship subset of up to 12 models with subtle vertical hover band,
 * centered white labels inside bars (or $X.XX above bars), creator icons, and angled names.
 */
function renderHeroTrioCard({
  dotColor,
  title,
  badge = "",
  desc,
  rows,
  valueFn,
  labelInsideFn = null,
  labelTopFn = null,
  unitSuffix = "",
  sortDir = "desc",
  selectedId,
  metricTitle,
}) {
  const validRows = rows.filter((r) => typeof valueFn(r) === "number");
  const sorted = [...validRows].sort((a, b) =>
    sortDir === "asc" ? valueFn(a) - valueFn(b) : valueFn(b) - valueFn(a)
  );
  const hasNoApi = sorted.some((m) => !m.apiAvailable);
  const maxVal = Math.max(...sorted.map(valueFn), 0.001) * (labelTopFn ? 1.2 : 1.08);
  const hasFocus = Boolean(selectedId && sorted.some((m) => m.id === selectedId));

  return `
    <article class="aa-hero-card">
      <div class="aa-hero-head">
        <div class="aa-hero-title-row">
          <span class="aa-hero-sq" style="background:${escapeHtml(dotColor)};" aria-hidden="true"></span>
          <h3>${escapeHtml(title)}</h3>
        </div>
        ${badge ? `<span class="aa-updated-pill">${escapeHtml(badge)}</span>` : ""}
      </div>
      <p class="aa-hero-desc">${escapeHtml(desc)}</p>
      <div class="aa-hero-legend">
        ${
          hasNoApi
            ? `<span class="aa-checker-swatch" aria-hidden="true"></span><span>No publicly available API</span>`
            : `<span>${sorted.length} flagship models</span>`
        }
      </div>

      ${
        sorted.length === 0
          ? `<p class="aa-card-desc" style="padding:2rem 0;">No models match your active filters.</p>`
          : `
        <div class="aa-hero-scroll">
          <div class="aa-hero-stage">
            <div class="aa-hero-plot ${hasFocus ? "has-focus" : ""}">
              ${sorted
                .map((m) => {
                  const val = valueFn(m);
                  const pct = Math.max(12, Math.min(100, (val / maxVal) * 96));
                  const c = CREATORS[m.creator] || { color: "#64748b" };
                  const displayVal = labelTopFn ? labelTopFn(val) : labelInsideFn(val);
                  const isActive = m.id === selectedId;
                  return `
                    <button
                      type="button"
                      class="aa-hero-bar-btn ${isActive ? "is-active" : ""}"
                      data-aa-pick="${escapeHtml(m.id)}"
                      data-tip-title="${escapeHtml(m.model)}"
                      data-tip-creator="${escapeHtml(m.creator)}"
                      data-tip-score="${escapeHtml(displayVal)}${escapeHtml(unitSuffix)}"
                      data-tip-metric="${escapeHtml(metricTitle)}: ${escapeHtml(displayVal)}${escapeHtml(unitSuffix)}"
                      data-tip-extra="Click for more info"
                      aria-label="${escapeHtml(m.model)} — ${escapeHtml(metricTitle)} ${escapeHtml(displayVal)}"
                    >
                      ${labelTopFn ? `<span class="aa-hero-bar-top">${escapeHtml(displayVal)}</span>` : ""}
                      <div
                        class="aa-hero-bar-body ${!m.apiAvailable ? "is-checker" : ""}"
                        data-creator="${escapeHtml(m.creator)}"
                        style="height:${pct.toFixed(1)}%; background-color:${escapeHtml(c.color)};"
                      >
                        ${labelInsideFn ? `<span class="aa-hero-bar-val">${escapeHtml(displayVal)}</span>` : ""}
                      </div>
                    </button>`;
                })
                .join("")}
            </div>
            <div class="aa-hero-axis-row" aria-hidden="true">
              ${sorted
                .map(
                  (m) => `
                  <div class="aa-hero-axis-cell ${m.id === selectedId ? "is-active" : ""}">
                    ${renderCreatorIcon(m.creator)}
                    <span class="aa-hero-axis-name">${escapeHtml(m.model)}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </div>`
      }
    </article>
  `;
}

export function renderRankingsView(container, { openAskDrawer, onOpenMenu, onOpenSearch, onToggleTheme }) {
  let tooltipEl = document.getElementById("aa-floating-tooltip");
  if (!tooltipEl) {
    tooltipEl = document.createElement("div");
    tooltipEl.id = "aa-floating-tooltip";
    tooltipEl.className = "aa-tooltip";
    tooltipEl.hidden = true;
    document.body.appendChild(tooltipEl);
  }
  tooltipEl.hidden = true;
  if (!window.__aaTooltipGuardsBound) {
    window.__aaTooltipGuardsBound = true;
    const hideTip = () => {
      const tip = document.getElementById("aa-floating-tooltip");
      if (tip) tip.hidden = true;
    };
    window.addEventListener("scroll", hideTip, { passive: true, capture: true });
    window.addEventListener("hashchange", hideTip);
  }

  let observer = null;

  const filterModels = () => {
    const q = ui.search.trim().toLowerCase();
    let list = AA_MODELS.filter((m) => {
      if (ui.access === "open" && !m.openWeights) return false;
      if (ui.access === "prop" && m.openWeights) return false;
      if (ui.access === "api" && !m.apiAvailable) return false;
      if (!q) return true;
      return `${m.model} ${m.creator}`.toLowerCase().includes(q);
    });
    if (ui.limit !== "all") {
      const cap = Number(ui.limit);
      if (Number.isFinite(cap)) {
        const sortedByIntel = [...list].sort(
          (a, b) => (b.intelligence ?? -1) - (a.intelligence ?? -1)
        );
        const keepIds = new Set(sortedByIntel.slice(0, cap).map((x) => x.id));
        list = list.filter((m) => keepIds.has(m.id));
      }
    }
    return list;
  };

  const drawContent = () => {
    tooltipEl.hidden = true;
    const filtered = filterModels();
    if (ui.selectedId && !filtered.some((m) => m.id === ui.selectedId)) {
      ui.selectedId = null;
    }
    const selected = filtered.find((m) => m.id === ui.selectedId) || null;
    const contentEl = container.querySelector("#aa-sections-mount");
    if (!contentEl) return;

    // Flagship 12 subset (by Intelligence) for the balanced Image 1 3-up Hero Bar Chart Cards
    const flagship12 = [...filtered]
      .filter((m) => m.intelligence !== null)
      .sort((a, b) => b.intelligence - a.intelligence)
      .slice(0, 12);

    // Cost active tab config
    const costConfig =
      ui.costTab === "total"
        ? {
            title: "Cost to Run Artificial Analysis Intelligence Index",
            desc: "Total cost (USD) to run all evaluations in the Artificial Analysis Intelligence Index • Lower is better.",
            valueFn: (m) => m.totalCostUsd,
            labelTopFn: (v) => `$${Math.round(v).toLocaleString()}`,
            labelInsideFn: null,
            metricTitle: "Total Index Cost",
            sortDir: "asc",
          }
        : ui.costTab === "blended"
        ? {
            title: "Pricing: Blended Price (7:2:1)",
            desc: "Blended at 7:2:1 (cache-input-output) • USD per 1M tokens • Lower is better.",
            valueFn: (m) => m.blendedPrice,
            labelTopFn: (v) => `$${v.toFixed(2)}`,
            labelInsideFn: null,
            metricTitle: "Blended Price / 1M",
            sortDir: "asc",
          }
        : {
            title: "Cost per Intelligence Index Task",
            desc: "Weighted average cost (USD) per Intelligence Index task • Lower is better.",
            valueFn: (m) => m.costPerTaskUsd,
            labelTopFn: (v) => `$${v.toFixed(2)}`,
            labelInsideFn: null,
            metricTitle: "Cost / Task",
            sortDir: "asc",
          };

    // Performance active tab config
    const perfConfig =
      ui.perfTab === "time"
        ? {
            title: "Time per Intelligence Index Task",
            desc: "Inference time (minutes per Intelligence Index task) • Lower is better.",
            valueFn: (m) => m.timePerTaskMin,
            labelInsideFn: (v) => v.toFixed(1),
            labelTopFn: null,
            unitSuffix: " min",
            metricTitle: "Time / Task",
            sortDir: "asc",
          }
        : ui.perfTab === "ttfat"
        ? {
            title: "Time to First Answer Token",
            desc: "Seconds until first answer token arrives (includes reasoning thinking time) • Lower is better.",
            valueFn: (m) => m.ttfatSec,
            labelTopFn: (v) => `${v.toFixed(1)}s`,
            labelInsideFn: null,
            unitSuffix: "",
            metricTitle: "Time to First Answer",
            sortDir: "asc",
          }
        : {
            title: "Output Speed",
            desc: "Output tokens per second (end-to-end) • Higher is better.",
            valueFn: (m) => m.outputSpeed,
            labelInsideFn: (v) => String(Math.round(v)),
            labelTopFn: null,
            unitSuffix: " tok/s",
            metricTitle: "Output Speed",
            sortDir: "desc",
          };

    const fullTableHtml = `
      <div class="table-wrap" style="margin-top:0.85rem;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Intel</th>
              <th>Time</th>
              <th>Cost / Task</th>
              <th>Speed</th>
              <th>Context</th>
              <th>Openness</th>
              <th>Ask</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (m) => `
                <tr>
                  <td>
                    <div style="display:flex; align-items:center; gap:0.45rem;">
                      ${renderCreatorIcon(m.creator)}
                      <div>
                        <strong>${escapeHtml(m.model)}</strong>
                        <div class="small muted">${escapeHtml(m.creator)} ${!m.apiAvailable ? "• No public API" : m.openWeights ? "• Open" : ""}</div>
                      </div>
                    </div>
                  </td>
                  <td><strong>${m.intelligence ?? "—"}</strong></td>
                  <td>${m.timePerTaskMin !== null ? `${m.timePerTaskMin}m` : "—"}</td>
                  <td>${m.costPerTaskUsd !== null ? `$${m.costPerTaskUsd.toFixed(2)}` : "—"}</td>
                  <td>${m.outputSpeed !== null ? `${m.outputSpeed} t/s` : "—"}</td>
                  <td>${m.contextLabel ?? "—"}</td>
                  <td>${m.openness ?? "—"}</td>
                  <td><button type="button" class="aa-ctrl-btn" data-aa-ask-row="${escapeHtml(m.id)}" data-aa-ask-label="${escapeHtml(m.model)}" style="height:28px; padding:0 0.55rem;">Ask</button></td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    contentEl.innerHTML = `
      <!-- 1. Intelligence -->
      <section class="aa-section" id="aa-sec-intelligence">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Intelligence</h2>
          <span class="aa-updated-pill">Snapshot ${escapeHtml(AA_META.snapshotDate)}</span>
        </div>

        ${renderStudentPicks(filtered)}

        <div class="aa-hero-trio">
          ${renderHeroTrioCard({
            dotColor: "#8b5cf6",
            title: "Intelligence",
            badge: "Snapshot",
            desc: `${AA_META.indexVersion} · Higher is better`,
            rows: flagship12,
            valueFn: (m) => m.intelligence,
            labelInsideFn: (v) => String(v),
            sortDir: "desc",
            selectedId: ui.selectedId,
            metricTitle: "Intelligence Index",
          })}
          ${renderHeroTrioCard({
            dotColor: "#facc15",
            title: "Time per Task",
            desc: "Inference time (minutes) per task · Lower is better",
            rows: flagship12,
            valueFn: (m) => m.timePerTaskMin,
            labelInsideFn: (v) => v.toFixed(1),
            unitSuffix: " min",
            sortDir: "asc",
            selectedId: ui.selectedId,
            metricTitle: "Time / Task",
          })}
          ${renderHeroTrioCard({
            dotColor: "#f97316",
            title: "Cost per Task",
            desc: "Weighted average cost (USD) per task · Lower is better",
            rows: flagship12,
            valueFn: (m) => m.costPerTaskUsd,
            labelTopFn: (v) => `$${v.toFixed(2)}`,
            sortDir: "asc",
            selectedId: ui.selectedId,
            metricTitle: "Cost / Task",
          })}
        </div>
        <p class="aa-trio-footnote">
          Showing top ${flagship12.length} flagship models ranked by Intelligence (${(() => {
            const apiReady = flagship12.filter(
              (m) => typeof m.timePerTaskMin === "number" && typeof m.costPerTaskUsd === "number"
            ).length;
            return apiReady === flagship12.length
              ? "same comparison set across all 3 hero cards"
              : `${apiReady} of ${flagship12.length} have public API latency & cost data; models without a public API appear checkered in Intelligence only`;
          })()}). Full ${filtered.length}-model breakdowns appear directly below • Snapshot checked ${escapeHtml(AA_META.snapshotDate)}.
        </p>

        <div class="aa-card">
          <div class="aa-card-head">
            <div>
              <h3 class="aa-card-title">
                <a href="${escapeHtml(AA_META.evalUrl)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(AA_META.indexVersion)} ${ICONS.external}
                </a>
              </h3>
              <p class="aa-card-desc">${escapeHtml(AA_META.indexSummary)}</p>
            </div>
            <div class="btn-row">
              <button type="button" class="aa-ctrl-btn ${ui.view === "bar" ? "is-active" : ""}" data-aa-view="bar">Bars</button>
              <button type="button" class="aa-ctrl-btn ${ui.view === "table" ? "is-active" : ""}" data-aa-view="table">Table</button>
            </div>
          </div>

          ${
            ui.view === "bar"
              ? renderModelBarChart({
                  chartId: "intelligence",
                  rows: filtered,
                  valueFn: (m) => m.intelligence,
                  labelInsideFn: (v) => String(v),
                  labelTopFn: null,
                  hasAnyNoApi: filtered.some((m) => !m.apiAvailable),
                  selectedId: ui.selectedId,
                  metricTitle: "Intelligence Index",
                  sortDir: "desc",
                })
              : fullTableHtml
          }
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 2. Capability Indexes -->
      <section class="aa-section" id="aa-sec-capability">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Capability Indexes</h2>
        </div>
        <div class="aa-card">
          <div class="aa-card-head">
            <div>
              <h3 class="aa-card-title">Capability Indexes</h3>
              <p class="aa-card-desc">Measures the performance of models on specific capabilities and industries. Top 10 publicly visible leader scores per index captured from artificialanalysis.ai/models on ${escapeHtml(AA_META.snapshotDate)} — click any bar to highlight across all charts.</p>
            </div>
            <a href="${escapeHtml(AA_META.sourceUrl)}#capability-indexes" target="_blank" rel="noopener noreferrer" class="aa-ctrl-btn">All 30 bars on live site ${ICONS.external}</a>
          </div>
          <div class="aa-cap-grid">
            ${CAPABILITY_INDEXES.map((cap) =>
              renderSubBarCard({
                title: cap.name,
                href: cap.href,
                desc: cap.desc,
                rows: cap.rows,
                totalBars: cap.totalBars,
                selectedId: ui.selectedId,
                metricLabel: cap.name,
                allowedIds: new Set(filtered.map((m) => m.id)),
              })
            ).join("")}
          </div>
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 3. Benchmarks -->
      <section class="aa-section" id="aa-sec-benchmarks">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Benchmarks</h2>
        </div>
        <div class="aa-card">
          <div class="aa-card-head">
            <div>
              <h3 class="aa-card-title">Evaluations</h3>
              <p class="aa-card-desc">Evaluations measured independently by Artificial Analysis • AA-PersonalityBench scores are percentile ranks from 1 to 100. Showing top leader bars for all 25 evaluations rendered on /models (${escapeHtml(AA_META.snapshotDate)}).</p>
            </div>
            <a href="https://artificialanalysis.ai/evaluations" target="_blank" rel="noopener noreferrer" class="aa-ctrl-btn">See all 52 evaluations ${ICONS.external}</a>
          </div>

          <div class="aa-eval-filter-bar">
            <div class="aa-eval-pills" role="group" aria-label="Filter evaluations by category">
              ${BENCHMARK_CATEGORIES.map((cat) => {
                const count =
                  cat === "All"
                    ? BENCHMARK_EVALUATIONS.length
                    : BENCHMARK_EVALUATIONS.filter((ev) => ev.groups.includes(cat)).length;
                return `<button type="button" class="aa-eval-pill ${ui.evalGroup === cat ? "is-active" : ""}" data-eval-group="${escapeHtml(cat)}">${escapeHtml(cat)} <span style="opacity:0.65;">${count}</span></button>`;
              }).join("")}
            </div>
          </div>

          <div class="aa-cap-grid">
            ${BENCHMARK_EVALUATIONS.filter(
              (ev) => ui.evalGroup === "All" || ev.groups.includes(ui.evalGroup)
            )
              .map((ev) =>
                renderSubBarCard({
                  title: ev.name,
                  href: ev.href,
                  desc: ev.desc,
                  tag: ev.tag,
                  rows: ev.rows,
                  totalBars: ev.totalBars,
                  selectedId: ui.selectedId,
                  metricLabel: ev.name,
                  allowedIds: new Set(filtered.map((m) => m.id)),
                  isUnitElo: ev.unit === "elo",
                })
              )
              .join("")}
          </div>
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 4. Openness Index -->
      <section class="aa-section" id="aa-sec-openness">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Openness Index</h2>
        </div>
        <div class="aa-card">
          <h3 class="aa-card-title">Artificial Analysis Openness Index: Score</h3>
          <p class="aa-card-desc" style="margin-bottom:0.65rem;">0 to 100 normalized scale assessing license, weights, training info &amp; transparency (higher is more open). 11 models visible in the 2026-12-25 snapshot.</p>
          ${renderModelBarChart({
            chartId: "openness",
            rows: filtered,
            valueFn: (m) => m.openness,
            labelInsideFn: (v) => String(v),
            labelTopFn: null,
            selectedId: ui.selectedId,
            metricTitle: "Openness Index",
            sortDir: "desc",
          })}
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 5. Cost -->
      <section class="aa-section" id="aa-sec-cost">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Cost</h2>
        </div>
        <div class="aa-card">
          <div class="aa-card-tabs" role="tablist" aria-label="Cost metric">
            <button type="button" class="aa-card-tab ${ui.costTab === "task" ? "is-active" : ""}" data-cost-tab="task">Cost per Task</button>
            <button type="button" class="aa-card-tab ${ui.costTab === "total" ? "is-active" : ""}" data-cost-tab="total">Total Index Cost</button>
            <button type="button" class="aa-card-tab ${ui.costTab === "blended" ? "is-active" : ""}" data-cost-tab="blended">Blended Price (7:2:1)</button>
          </div>
          <h3 class="aa-card-title">${escapeHtml(costConfig.title)}</h3>
          <p class="aa-card-desc" style="margin-bottom:0.65rem;">${escapeHtml(costConfig.desc)}</p>
          ${renderModelBarChart({
            chartId: `cost-${ui.costTab}`,
            rows: filtered,
            valueFn: costConfig.valueFn,
            labelInsideFn: costConfig.labelInsideFn,
            labelTopFn: costConfig.labelTopFn,
            selectedId: ui.selectedId,
            metricTitle: costConfig.metricTitle,
            sortDir: costConfig.sortDir,
          })}
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 6. Performance -->
      <section class="aa-section" id="aa-sec-performance">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Performance</h2>
        </div>
        <div class="aa-card">
          <div class="aa-card-tabs" role="tablist" aria-label="Performance metric">
            <button type="button" class="aa-card-tab ${ui.perfTab === "speed" ? "is-active" : ""}" data-perf-tab="speed">Output Speed</button>
            <button type="button" class="aa-card-tab ${ui.perfTab === "time" ? "is-active" : ""}" data-perf-tab="time">Time per Task</button>
            <button type="button" class="aa-card-tab ${ui.perfTab === "ttfat" ? "is-active" : ""}" data-perf-tab="ttfat">Time to First Answer</button>
          </div>
          <h3 class="aa-card-title">${escapeHtml(perfConfig.title)}</h3>
          <p class="aa-card-desc" style="margin-bottom:0.65rem;">${escapeHtml(perfConfig.desc)}</p>
          ${renderModelBarChart({
            chartId: `perf-${ui.perfTab}`,
            rows: filtered,
            valueFn: perfConfig.valueFn,
            labelInsideFn: perfConfig.labelInsideFn,
            labelTopFn: perfConfig.labelTopFn,
            selectedId: ui.selectedId,
            unitSuffix: perfConfig.unitSuffix,
            metricTitle: perfConfig.metricTitle,
            sortDir: perfConfig.sortDir,
          })}
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 7. Token Use -->
      <section class="aa-section" id="aa-sec-tokens">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Token Use</h2>
        </div>
        <div class="aa-card">
          <h3 class="aa-card-title">Output Tokens per Intelligence Index Task</h3>
          <p class="aa-card-desc" style="margin-bottom:0.65rem;">Weighted average output tokens per task (thousands, lower is more concise). Checkered bar = no public API.</p>
          ${renderModelBarChart({
            chartId: "tokens",
            rows: filtered,
            valueFn: (m) => m.outputTokensK,
            labelInsideFn: null,
            labelTopFn: (v) => `${v}k`,
            hasAnyNoApi: filtered.some((m) => !m.apiAvailable && m.outputTokensK !== null),
            selectedId: ui.selectedId,
            metricTitle: "Output Tokens / Task",
            sortDir: "asc",
          })}
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 8. Context Window -->
      <section class="aa-section" id="aa-sec-context">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Context Window</h2>
        </div>
        <div class="aa-card">
          <h3 class="aa-card-title">Context Window</h3>
          <p class="aa-card-desc" style="margin-bottom:0.65rem;">Maximum input token window (higher is better). Unverified edge-clipped entries are omitted rather than guessed.</p>
          ${renderModelBarChart({
            chartId: "context",
            rows: filtered,
            valueFn: (m) => m.contextTokens,
            labelInsideFn: (v) => (v >= 1000000 ? "1M" : `${Math.round(v / 1000)}k`),
            labelTopFn: null,
            hasAnyNoApi: filtered.some((m) => !m.apiAvailable && m.contextTokens !== null),
            selectedId: ui.selectedId,
            metricTitle: "Context Window",
            sortDir: "desc",
          })}
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- 9. Model Size -->
      <section class="aa-section" id="aa-sec-size">
        <div class="aa-section-heading-row">
          <span class="aa-heading-sq" aria-hidden="true"></span>
          <h2 class="aa-section-title">Model Size (Open Weights Models Only)</h2>
        </div>
        <div class="aa-card">
          <h3 class="aa-card-title">Model Size: Total and Active Parameters</h3>
          <p class="aa-card-desc" style="margin-bottom:0.65rem;">Total parameter count in billions (light bottom slice highlights active parameters for MoE models where listed).</p>
          ${renderModelBarChart({
            chartId: "size",
            rows: filtered,
            valueFn: (m) => m.totalParamsB,
            labelInsideFn: null,
            labelTopFn: formatParams,
            activeBottomFn: (m) => m.activeParamsB,
            selectedId: ui.selectedId,
            metricTitle: "Total Parameters",
            sortDir: "desc",
          })}
          ${renderSelectedStrip(selected)}
        </div>
      </section>

      <!-- Official Attribution Footer -->
      <section class="aa-card">
        <h3 class="aa-card-title">Official sources &amp; live explorer</h3>
        <p class="aa-card-desc" style="margin-bottom:0.8rem;">
          Not affiliated with Artificial Analysis. Values above reflect a static public snapshot inspected on ${escapeHtml(AA_META.snapshotDate)} (missing/clipped values are left blank rather than guessed). Creator badges are original geometric icons—not third-party logos.
        </p>
        <div class="grid-2">
          ${REAL_SOURCES_DIRECTORY.map(
            (src) => `
            <div style="border:1px solid var(--aa-card-border); border-radius:9px; padding:0.7rem 0.85rem; background:var(--aa-subtle-bg);">
              <div class="badge-row" style="margin-bottom:0.2rem;">
                <strong style="font-size:0.84rem;">${escapeHtml(src.name)}</strong>
                ${renderTrustBadge(src.reviewStatus)}
              </div>
              <p class="aa-card-desc" style="margin-bottom:0.35rem;">${escapeHtml(src.whatItTracks)}</p>
              <a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem; color:var(--aa-text); text-decoration:underline;">Visit portal ${ICONS.external}</a>
            </div>`
          ).join("")}
        </div>
      </section>
    `;

    // Bind interactive chart & tab handlers
    contentEl.querySelectorAll("[data-aa-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.view = btn.getAttribute("data-aa-view");
        drawContent();
      });
    });

    contentEl.querySelectorAll("[data-cost-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.costTab = btn.getAttribute("data-cost-tab");
        drawContent();
      });
    });

    contentEl.querySelectorAll("[data-perf-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.perfTab = btn.getAttribute("data-perf-tab");
        drawContent();
      });
    });

    contentEl.querySelectorAll("[data-eval-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.evalGroup = btn.getAttribute("data-eval-group") || "All";
        drawContent();
      });
    });

    contentEl.querySelectorAll("[data-aa-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-aa-select");
        ui.selectedId = ui.selectedId === id ? null : id;
        drawContent();
      });
    });

    contentEl.querySelectorAll("[data-aa-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tooltipEl.hidden = true;
        const id = btn.getAttribute("data-aa-pick");
        ui.selectedId = ui.selectedId === id ? null : id;
        drawContent();
      });

      btn.addEventListener("mouseenter", (e) => {
        const title = btn.getAttribute("data-tip-title");
        const creator = btn.getAttribute("data-tip-creator");
        const score = btn.getAttribute("data-tip-score");
        const metric = btn.getAttribute("data-tip-metric");
        const extra = btn.getAttribute("data-tip-extra");
        const iconHtml = renderCreatorIcon(creator.split(" • ")[0]);
        tooltipEl.innerHTML = `
          <div class="aa-tip-head">${iconHtml}<strong>${escapeHtml(title)}</strong></div>
          <div class="aa-tip-score">${escapeHtml(score || metric)}</div>
          <div class="aa-tip-sub">${escapeHtml(extra || "Click for more info")}</div>
        `;
        tooltipEl.hidden = false;
        const pad = 14;
        tooltipEl.style.left = `${Math.min(window.innerWidth - 250, e.clientX + pad)}px`;
        tooltipEl.style.top = `${Math.max(12, e.clientY - 76)}px`;
      });

      btn.addEventListener("mousemove", (e) => {
        const pad = 12;
        tooltipEl.style.left = `${Math.min(window.innerWidth - 250, e.clientX + pad)}px`;
        tooltipEl.style.top = `${Math.max(10, e.clientY - 78)}px`;
      });

      btn.addEventListener("mouseleave", () => {
        tooltipEl.hidden = true;
      });
    });

    contentEl.querySelectorAll("#aa-clear-model-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.selectedId = null;
        drawContent();
      });
    });

    contentEl.querySelectorAll("#aa-ask-model-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!selected) return;
        openAskDrawer({ type: "model", id: selected.id, label: selected.model });
      });
    });

    contentEl.querySelectorAll("[data-aa-ask-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openAskDrawer({
          type: "model",
          id: btn.getAttribute("data-aa-ask-row"),
          label: btn.getAttribute("data-aa-ask-label"),
        });
      });
    });

    // Attach smooth scroll-spy for floating top pill bar
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          ui.activeSectionId = visible[0].target.id;
          container.querySelectorAll("[data-rail-target]").forEach((l) => {
            l.classList.toggle(
              "is-active",
              l.getAttribute("data-rail-target") === ui.activeSectionId
            );
          });
        }
      },
      { rootMargin: "-14% 0px -68% 0px", threshold: 0.01 }
    );
    contentEl.querySelectorAll(".aa-section").forEach((sec) => observer.observe(sec));
  };

  const isDarkNow = document.documentElement.getAttribute("data-theme") === "dark";
  const SHORT_SECTIONS = [
    { id: "aa-sec-intelligence", label: "Models" },
    { id: "aa-sec-capability", label: "Capabilities" },
    { id: "aa-sec-benchmarks", label: "Benchmarks" },
    { id: "aa-sec-openness", label: "Openness" },
    { id: "aa-sec-cost", label: "Cost" },
    { id: "aa-sec-performance", label: "Performance" },
    { id: "aa-sec-tokens", label: "Tokens" },
    { id: "aa-sec-context", label: "Context" },
    { id: "aa-sec-size", label: "Size" },
  ];

  container.innerHTML = `
    <div class="aa-page is-full-bleed">
      <!-- Floating full-bleed top navigation bar (sidebar slides neatly aside on #/rankings!) -->
      <header class="aa-full-header">
        <div class="aa-hdr-left">
          <button type="button" class="aa-brand-pill-btn" id="aa-open-menu-btn" title="Open Project S menu" aria-label="Open Project S navigation sidebar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            <span>Project S</span>
          </button>
          <a href="#/" class="aa-hub-back" title="Back to Ask & Hub">← Hub</a>
        </div>

        <nav class="aa-floating-pill-nav" aria-label="Ranking sections">
          ${SHORT_SECTIONS.map(
            (s) => `<button type="button" class="aa-nav-pill ${ui.activeSectionId === s.id ? "is-active" : ""}" data-rail-target="${s.id}">${escapeHtml(s.label)}</button>`
          ).join("")}
        </nav>

        <div class="aa-hdr-right">
          <button type="button" class="aa-icon-pill-btn" id="aa-theme-toggle-btn" title="Toggle light/dark theme" aria-label="Toggle light or dark theme">
            ${isDarkNow ? ICONS.sun : ICONS.moon}
          </button>
          <button type="button" class="aa-icon-pill-btn" id="aa-global-search-btn" title="Quick search (Ctrl+K)" aria-label="Search Project S">
            ${ICONS.search}
          </button>
          <a href="${escapeHtml(AA_META.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="aa-live-cta-btn">
            Live site ${ICONS.external}
          </a>
        </div>
      </header>

      <div class="aa-full-inner">
        <div class="aa-source-prominent">
          <div class="aa-source-prominent-main">
            <span class="aa-source-badge">Verified Static Snapshot</span>
            <span>
              Not a live feed • Sourced from <a href="${escapeHtml(AA_META.sourceUrl)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(AA_META.indexVersion)}</strong> (artificialanalysis.ai/models) ${ICONS.external}</a>
              • Snapshot checked: <strong>${escapeHtml(AA_META.snapshotDate)}</strong> • Not affiliated
            </span>
          </div>
          ${renderPublicVerifyNote(true)}
        </div>

        <div class="aa-subtoolbar">
          <span class="aa-source-line">
            ${AA_MODELS.length} flagship models shown from ${AA_META.catalogTotalCount} tracked on Artificial Analysis • Click any bar or recommendation to compare across all 9 sections
          </span>
          <div class="aa-top-controls">
            <input
              id="aa-search-input"
              type="search"
              class="aa-ctrl-select"
              placeholder="Filter model or lab…"
              value="${escapeHtml(ui.search)}"
              style="min-width:170px; font-weight:500;"
              aria-label="Filter models"
            />
            <select id="aa-limit-select" class="aa-ctrl-select" aria-label="Models shown">
              <option value="12" ${ui.limit === "12" ? "selected" : ""}>Top 12 models</option>
              <option value="20" ${ui.limit === "20" ? "selected" : ""}>Top 20 models</option>
              <option value="all" ${ui.limit === "all" ? "selected" : ""}>${AA_MODELS.length} of ${AA_META.catalogTotalCount} models</option>
            </select>
            <select id="aa-access-select" class="aa-ctrl-select" aria-label="Filter weights and API">
              <option value="all" ${ui.access === "all" ? "selected" : ""}>All types</option>
              <option value="prop" ${ui.access === "prop" ? "selected" : ""}>Proprietary</option>
              <option value="open" ${ui.access === "open" ? "selected" : ""}>Open weights</option>
              <option value="api" ${ui.access === "api" ? "selected" : ""}>API available</option>
            </select>
          </div>
        </div>

        <div class="aa-sections" id="aa-sections-mount"></div>
      </div>

      <button type="button" class="aa-back-top" id="aa-back-top-btn" aria-label="Scroll to top" title="Scroll to top">
        ${ICONS.arrowUp}
      </button>
    </div>
  `;

  container.querySelector("#aa-open-menu-btn")?.addEventListener("click", () => onOpenMenu?.());
  container.querySelector("#aa-global-search-btn")?.addEventListener("click", () => onOpenSearch?.());
  container.querySelector("#aa-theme-toggle-btn")?.addEventListener("click", (e) => {
    onToggleTheme?.();
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    e.currentTarget.innerHTML = dark ? ICONS.sun : ICONS.moon;
  });

  container.querySelectorAll("[data-rail-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-rail-target");
      ui.activeSectionId = id;
      container.querySelectorAll("[data-rail-target]").forEach((l) => {
        l.classList.toggle("is-active", l.getAttribute("data-rail-target") === id);
      });
      container.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  container.querySelector("#aa-search-input")?.addEventListener("input", (e) => {
    ui.search = e.target.value;
    drawContent();
  });
  container.querySelector("#aa-limit-select")?.addEventListener("change", (e) => {
    ui.limit = e.target.value;
    drawContent();
  });
  container.querySelector("#aa-access-select")?.addEventListener("change", (e) => {
    ui.access = e.target.value;
    drawContent();
  });
  container.querySelector("#aa-back-top-btn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  drawContent();
}

// Keep unused MODEL_ENTRIES check clean via askService compatibility
void MODEL_ENTRIES;
