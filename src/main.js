import { SITE_CONFIG } from "../data/siteConfig.js";
import { ROADMAPS } from "../data/roadmaps.js";
import { COMPANIES } from "../data/companies.js";
import { CONCEPTS } from "../data/concepts.js";
import { store } from "./state/store.js";
import { initAskStatus, subscribeAskStatus } from "./services/askService.js";
import { renderSidebar } from "./components/sidebar.js";
import { renderAskPanel } from "./components/askPanel.js";
import { renderTopicDrawer } from "./components/topicDrawer.js";
import { renderCommandSearch } from "./components/commandSearch.js";
import { renderErrorState, renderLoadingState } from "./components/states.js";
import { renderHomeView } from "./views/homeView.js";
import { renderRoadmapsView } from "./views/roadmapsView.js";
import { renderRankingsView } from "./views/rankingsView.js";
import { renderCompaniesView } from "./views/companiesView.js";
import { renderBasicsView } from "./views/basicsView.js";
import { renderAskView } from "./views/askView.js";
import { renderNewsView } from "./views/newsView.js";
import { renderPapersView } from "./views/papersView.js";
import { renderInternshipsView } from "./views/internshipsView.js";
import { renderAlgorithmsView } from "./views/algorithmsView.js";
import { renderVisionsView } from "./views/visionsView.js";
import { renderMoviesView } from "./views/moviesView.js";
import { renderHealthView } from "./views/healthView.js";
import { announce, escapeHtml } from "./utils/dom.js";

const appShellEl = document.getElementById("app-shell");
const sidebarEl = document.getElementById("sidebar");
const sidebarBackdropEl = document.getElementById("sidebar-backdrop");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileBrandLink = document.getElementById("mobile-brand-link");
const mobileSearchBtn = document.getElementById("mobile-search-btn");
const mobileAskBtn = document.getElementById("mobile-ask-btn");
const mobileBottomNavEl = document.getElementById("mobile-bottom-nav");
const mobileBottomNavMoreBtn = document.getElementById("mobile-bottom-nav-more");
const footerUpdatedEl = document.getElementById("app-footer-updated");
const mainEl = document.getElementById("main-content");
const storageWarningEl = document.getElementById("storage-warning");
const askDrawerEl = document.getElementById("ask-drawer");
const askDrawerBackdropEl = document.getElementById("ask-drawer-backdrop");
const topicDrawerEl = document.getElementById("topic-drawer");
const topicDrawerBackdropEl = document.getElementById("topic-drawer-backdrop");
const searchPaletteBackdropEl = document.getElementById("search-palette-backdrop");
const toastEl = document.getElementById("app-toast");

let askDrawerOpen = false;
let topicDrawerOpen = false;
let searchPaletteOpen = false;
let lastFocusedEl = null;
let toastTimer = null;

function applyBrandMetadata() {
  document.title = `${SITE_CONFIG.name} — Student AI & Data Connector Hub`;
  if (mobileBrandLink) mobileBrandLink.textContent = SITE_CONFIG.name;
  if (footerUpdatedEl && SITE_CONFIG.lastUpdated) {
    footerUpdatedEl.textContent = `Last updated: ${SITE_CONFIG.lastUpdated}`;
  }
}

function showToast(message, isError = false) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.toggle("is-error", Boolean(isError));
  toastEl.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.hidden = true;
    toastEl.classList.remove("is-error");
  }, isError ? 5200 : 2600);
}

function parseRoute() {
  const raw = window.location.hash || "#/";
  const withoutHash = raw.replace(/^#\/?/, "");
  const [pathPart, queryPart = ""] = withoutHash.split("?");
  const cleaned = pathPart.trim();
  const segments = cleaned ? cleaned.split("/").map((s) => decodeURIComponent(s)) : [];
  const head = (segments[0] || "").toLowerCase();
  const query = new URLSearchParams(queryPart);

  if (!head) return { key: "home", param: null, query };
  if (head === "roadmaps") return { key: "roadmaps", param: segments[1] || null, query };
  if (head === "rankings") return { key: "rankings", param: null, query };
  if (head === "companies") return { key: "companies", param: segments[1] || null, query };
  if (head === "basics") return { key: "basics", param: segments[1] || null, query };
  if (head === "ask") return { key: "ask", param: null, query };
  if (head === "news") return { key: "news", param: null, query };
  if (head === "papers") return { key: "papers", param: null, query };
  if (head === "internships") return { key: "internships", param: null, query };
  if (head === "algorithms") return { key: "algorithms", param: segments[1] || null, query };
  if (head === "visions") return { key: "visions", param: segments[1] || null, query };
  if (head === "movies") return { key: "movies", param: segments[1] || null, query };
  if (head === "health") return { key: "health", param: null, query };
  return { key: "not-found", param: cleaned, query };
}

function getDefaultContextForCurrentRoute() {
  const route = parseRoute();
  if (route.key === "roadmaps" && route.param) {
    const r = ROADMAPS.find((x) => x.id === route.param);
    if (r) return { type: "roadmap", id: r.id, label: r.title };
  }
  if (route.key === "companies" && route.param) {
    const c = COMPANIES.find((x) => x.id === route.param);
    if (c) return { type: "company", id: c.id, label: c.name };
  }
  if (route.key === "basics" && route.param) {
    const c = CONCEPTS.find((x) => x.id === route.param);
    if (c) return { type: "concept", id: c.id, label: c.title };
  }
  return { type: "none", id: null, label: "No specific item" };
}

function navigate(hash) {
  if (window.location.hash === hash) {
    renderRoute();
  } else {
    window.location.hash = hash;
  }
}

function setMobileSidebarOpen(open, animate = true) {
  if (!sidebarEl || !sidebarBackdropEl || !mobileMenuBtn) return;
  sidebarEl.classList.toggle("is-drawer-anim", Boolean(animate));
  sidebarEl.classList.toggle("is-open", open);
  sidebarBackdropEl.hidden = !open;
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
}

function restoreFocus() {
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
  lastFocusedEl = null;
}

function openAskDrawer(context) {
  closeTopicDrawer(false);
  const thread = store.openOrCreateContextThread(context);
  lastFocusedEl = document.activeElement;
  askDrawerOpen = true;
  askDrawerBackdropEl.hidden = false;
  askDrawerEl.hidden = false;

  renderAskPanel(askDrawerEl, {
    threadId: thread.id,
    isDrawer: true,
    onClose: () => closeAskDrawer(true),
    onOpenFull: () => {
      closeAskDrawer(false);
      navigate("#/ask");
    },
    showToast,
  });

  askDrawerEl.querySelector("textarea, button, select")?.focus();
  announce(`Opened Ask panel for ${context.label || "selected item"}.`);
}

function closeAskDrawer(shouldRestore = true) {
  if (!askDrawerOpen) return;
  askDrawerOpen = false;
  askDrawerBackdropEl.hidden = true;
  askDrawerEl.hidden = true;
  if (shouldRestore) restoreFocus();
}

function openTopicDrawer(
  stepId,
  { subtopic = null, customGuide = null, initialTab = "resources", onStatusChange } = {}
) {
  closeAskDrawer(false);
  lastFocusedEl = document.activeElement;
  topicDrawerOpen = true;
  topicDrawerBackdropEl.hidden = false;
  topicDrawerEl.hidden = false;

  renderTopicDrawer(topicDrawerEl, {
    stepId,
    subtopic,
    customGuide,
    initialTab,
    onClose: () => closeTopicDrawer(true),
    onStatusChange,
    onOpenFullAsk: () => {
      closeTopicDrawer(false);
      navigate("#/ask");
    },
  });

  topicDrawerEl.querySelector("button, a")?.focus();
  announce(`Opened explanation for ${customGuide?.title || subtopic || "selected topic"}.`);
}

function closeTopicDrawer(shouldRestore = true) {
  if (!topicDrawerOpen) return;
  topicDrawerOpen = false;
  topicDrawerBackdropEl.hidden = true;
  topicDrawerEl.hidden = true;
  if (shouldRestore) restoreFocus();
}

function openSearchPalette() {
  if (searchPaletteOpen) return;
  lastFocusedEl = document.activeElement;
  searchPaletteOpen = true;
  searchPaletteBackdropEl.hidden = false;
  renderCommandSearch(searchPaletteBackdropEl, {
    onSelectItem: (item) => {
      closeSearchPalette(false);
      navigate(item.href);
    },
    onClose: () => closeSearchPalette(true),
  });
}

function closeSearchPalette(shouldRestore = true) {
  if (!searchPaletteOpen) return;
  searchPaletteOpen = false;
  searchPaletteBackdropEl.hidden = true;
  if (shouldRestore) restoreFocus();
}

function renderNavSidebar() {
  const route = parseRoute();
  renderSidebar(sidebarEl, {
    routeKey: route.key,
    onNavigate: navigate,
    onCloseMobile: () => setMobileSidebarOpen(false),
    onOpenSearch: openSearchPalette,
    showToast,
  });
}

function updateMobileBottomNav(routeKey) {
  if (!mobileBottomNavEl) return;
  const activeKey = routeKey === "ask" ? "home" : routeKey;
  mobileBottomNavEl.querySelectorAll("[data-bnav]").forEach((link) => {
    const isActive = link.getAttribute("data-bnav") === activeKey;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderRoute() {
  const route = parseRoute();
  renderNavSidebar();
  updateMobileBottomNav(route.key);
  const isChatHome = route.key === "home" || route.key === "ask";
  const isRankingsFull = route.key === "rankings";
  appShellEl?.classList.toggle("is-rankings-full", isRankingsFull);
  mainEl.classList.toggle("is-chat-home", isChatHome);
  mainEl.parentElement?.classList.toggle("is-chat-home", isChatHome);
  mainEl.classList.toggle("is-rankings-full", isRankingsFull);
  mainEl.parentElement?.classList.toggle("is-rankings-full", isRankingsFull);
  const aaTip = document.getElementById("aa-floating-tooltip");
  if (aaTip) aaTip.hidden = true;

  try {
    if (route.key === "home") {
      renderHomeView(mainEl, { openAskDrawer, rerender: renderRoute, showToast });
    } else if (route.key === "roadmaps") {
      const focusStepId = route.query.get("step") || null;
      renderRoadmapsView(mainEl, {
        roadmapId: route.param,
        focusStepId,
        openAskDrawer,
        openTopicDrawer,
        openSearch: openSearchPalette,
        showToast,
        rerender: renderRoute,
      });
    } else if (route.key === "rankings") {
      renderRankingsView(mainEl, {
        openAskDrawer,
        onOpenMenu: () => setMobileSidebarOpen(true),
        onOpenSearch: openSearchPalette,
        onToggleTheme: () => {
          store.toggleTheme();
        },
      });
    } else if (route.key === "companies") {
      renderCompaniesView(mainEl, { companyId: route.param, openAskDrawer });
    } else if (route.key === "basics") {
      renderBasicsView(mainEl, { conceptId: route.param, openAskDrawer, showToast });
    } else if (route.key === "news") {
      renderNewsView(mainEl, { showToast });
    } else if (route.key === "papers") {
      renderPapersView(mainEl);
    } else if (route.key === "internships") {
      renderInternshipsView(mainEl);
    } else if (route.key === "algorithms") {
      renderAlgorithmsView(mainEl, { algorithmId: route.param, openAskDrawer, openTopicDrawer });
    } else if (route.key === "visions") {
      renderVisionsView(mainEl, { visionId: route.param, openTopicDrawer });
    } else if (route.key === "movies") {
      renderMoviesView(mainEl, { movieId: route.param, openTopicDrawer });
    } else if (route.key === "health") {
      renderHealthView(mainEl, { showToast });
    } else if (route.key === "ask") {
      closeAskDrawer(false);
      closeTopicDrawer(false);
      renderAskView(mainEl, { openAskDrawer, showToast });
    } else {
      mainEl.innerHTML = renderErrorState({
        title: "Page not found",
        message: `The route "${route.param || ""}" does not exist in Project S v3.0.`,
        backHref: "#/",
        backLabel: "Return to Home",
      });
    }
  } catch (err) {
    console.error("View render failed:", err);
    mainEl.innerHTML = renderErrorState({
      title: "Unable to render this view",
      message: err?.message || "An unexpected client error occurred.",
      backHref: "#/",
      backLabel: "Back to Home",
    });
  }
}

function bindGlobalEvents() {
  window.addEventListener("hashchange", () => {
    setMobileSidebarOpen(false, false);
    closeAskDrawer(false);
    const route = parseRoute();
    if (!route.query.get("step")) {
      closeTopicDrawer(false);
    }
    renderRoute();
    if (!route.query.get("step")) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  });

  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = sidebarEl.classList.contains("is-open");
    setMobileSidebarOpen(!isOpen);
  });

  mobileSearchBtn?.addEventListener("click", openSearchPalette);
  sidebarBackdropEl?.addEventListener("click", () => setMobileSidebarOpen(false));
  askDrawerBackdropEl?.addEventListener("click", () => closeAskDrawer(true));
  topicDrawerBackdropEl?.addEventListener("click", () => closeTopicDrawer(true));

  mobileAskBtn?.addEventListener("click", () => {
    openAskDrawer(getDefaultContextForCurrentRoute());
  });

  mobileBottomNavMoreBtn?.addEventListener("click", () => {
    setMobileSidebarOpen(true);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchPaletteOpen) closeSearchPalette(true);
      else openSearchPalette();
      return;
    }

    if (e.key === "Escape") {
      if (searchPaletteOpen) closeSearchPalette(true);
      else if (topicDrawerOpen) closeTopicDrawer(true);
      else if (askDrawerOpen) closeAskDrawer(true);
      else if (sidebarEl.classList.contains("is-open")) setMobileSidebarOpen(false);
    }
  });

  store.subscribe((_, reason) => {
    renderNavSidebar();
    const warning = store.getStorageWarning();
    if (warning && storageWarningEl) {
      storageWarningEl.textContent = warning;
      storageWarningEl.hidden = false;
    }

    const route = parseRoute();
    if (
      route.key === "ask" &&
      (reason === "thread-select" || reason === "thread-create" || reason === "thread-delete")
    ) {
      renderAskView(mainEl, { openAskDrawer, showToast });
    }
  });
}

function init() {
  applyBrandMetadata();
  const initialState = store.getState();
  document.documentElement.setAttribute("data-theme", initialState.theme);

  const warning = store.getStorageWarning();
  if (warning && storageWarningEl) {
    storageWarningEl.innerHTML = escapeHtml(warning);
    storageWarningEl.hidden = false;
  }

  mainEl.innerHTML = renderLoadingState(`Opening ${SITE_CONFIG.name}...`);
  bindGlobalEvents();

  window.requestAnimationFrame(() => {
    renderRoute();
  });

  subscribeAskStatus(() => {
    renderNavSidebar();
  });
  initAskStatus();
}

init();
