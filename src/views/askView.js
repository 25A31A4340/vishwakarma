import { renderChatWorkspace } from "./homeView.js";

/**
 * Full-page Ask view (#/ask) uses the exact same calm borderless Image 1 layout
 * instead of the old cramped bordered card.
 */
export function renderAskView(container, { openAskDrawer = null, showToast = null } = {}) {
  renderChatWorkspace(container, {
    initialMode: "ask",
    showModeToggle: true,
    openAskDrawer,
    showToast,
  });
}
