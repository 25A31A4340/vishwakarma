import { ICONS, escapeHtml, formatCheckDate, safeExternalUrl } from "./dom.js";

/**
 * Shared trust metadata presentation.
 * Makes Verified vs Draft vs Demo unmistakable across every library.
 */
export const REVIEW_STATUS_META = {
  verified: {
    label: "Verified",
    badgeClass: "badge-verified",
    shortDesc: "Checked by a maintainer against a live primary source.",
  },
  draft: {
    label: "Draft",
    badgeClass: "badge-draft",
    shortDesc: "Starter curated content awaiting human source review.",
  },
  demo: {
    label: "Demo",
    badgeClass: "badge-demo",
    shortDesc: "Illustrative placeholder data — not live or verified.",
  },
};

export function normalizeStatus(status) {
  return REVIEW_STATUS_META[status] ? status : "draft";
}

export function renderTrustBadge(status) {
  const key = normalizeStatus(status);
  const meta = REVIEW_STATUS_META[key];
  return `<span class="badge ${meta.badgeClass}" title="${escapeHtml(meta.shortDesc)}">${escapeHtml(meta.label)}</span>`;
}

export function renderSourceLinks(sources = []) {
  const valid = (sources || [])
    .map((src) => ({
      label: src?.label || "Source link",
      url: safeExternalUrl(src?.url),
      note: src?.note || "",
    }))
    .filter((src) => Boolean(src.url));

  if (valid.length === 0) {
    return `<span class="muted">No live external source attached</span>`;
  }

  return valid
    .map(
      (src) =>
        `<a class="source-link" href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(src.note || "Opens external source in a new tab")}">${escapeHtml(src.label)} ${ICONS.external}</a>`
    )
    .join("");
}

export function renderTrustFooter({ status, lastCheckedDate, sources = [], extraNote = "" }) {
  const dateLabel = formatCheckDate(lastCheckedDate, status);
  const noteHtml = extraNote
    ? `<span class="muted">${escapeHtml(extraNote)}</span>`
    : "";
  return `
    <div class="trust-footer">
      <div class="badge-row">
        ${renderTrustBadge(status)}
        <span>${escapeHtml(dateLabel)}</span>
        ${noteHtml}
      </div>
      <div class="source-links">
        ${renderSourceLinks(sources)}
      </div>
    </div>
  `;
}

export function renderPublicVerifyNote(compact = false) {
  return `<p class="public-verify-note${compact ? " is-compact" : ""}" role="note">We verify information from public sources. Always cross-check official pages.</p>`;
}

/**
 * Infers a clean display category pill (Docs / Tutorial / Portal) for resource links.
 */
export function classifyResourceType(label = "", url = "") {
  const hay = `${label} ${url}`.toLowerCase();
  if (hay.includes("tutorial") || hay.includes("learn") || hay.includes("get-started") || hay.includes("getting_started")) {
    return { label: "Tutorial", className: "res-tutorial" };
  }
  if (hay.includes("portal") || hay.includes("artificialanalysis") || hay.includes("owasp") || hay.includes("nist")) {
    return { label: "Portal", className: "res-portal" };
  }
  return { label: "Docs", className: "res-docs" };
}
