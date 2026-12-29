import { ICONS, escapeHtml } from "../utils/dom.js";

export function renderLoadingState(message = "Loading workspace...") {
  return `
    <div class="view-loading" role="status" aria-live="polite">
      <div class="spinner" aria-hidden="true"></div>
      <p>${escapeHtml(message)}</p>
      <span class="view-loading-sub">Preparing verified guides &amp; interactive maps</span>
    </div>
    <div class="skeleton-grid" aria-hidden="true">
      <div class="skeleton-box"></div>
      <div class="skeleton-box"></div>
      <div class="skeleton-box"></div>
    </div>
  `;
}

export function renderEmptyState({ title, message, actionLabel = "", actionAttr = "", actionHref = "" }) {
  let actionHtml = "";
  if (actionHref && actionLabel) {
    actionHtml = `<a class="btn btn-primary btn-sm" href="${escapeHtml(actionHref)}">${escapeHtml(actionLabel)}</a>`;
  } else if (actionLabel && actionAttr) {
    actionHtml = `<button type="button" class="btn btn-primary btn-sm" ${actionAttr}>${escapeHtml(actionLabel)}</button>`;
  }

  return `
    <div class="state-card" role="status">
      <div class="state-icon-wrap" aria-hidden="true">${ICONS.search}</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      ${actionHtml}
    </div>
  `;
}

export function renderErrorState({ title = "Something went wrong", message, backHref = "#/", backLabel = "Back to Home" }) {
  return `
    <div class="state-card error-state-card" role="alert">
      <div class="state-icon-wrap is-error" aria-hidden="true">${ICONS.alert}</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      <a class="btn btn-sm" href="${escapeHtml(backHref)}">${escapeHtml(backLabel)}</a>
    </div>
  `;
}
