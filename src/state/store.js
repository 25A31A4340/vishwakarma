import { SITE_CONFIG } from "../../data/siteConfig.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { buildStarterThreads } from "../../data/starterData.js";
import { generateId } from "../utils/dom.js";

const STORAGE_KEY = `${SITE_CONFIG.storagePrefix}state`;
const VALID_STEP_STATUSES = new Set(["pending", "learning", "done", "skip"]);

const validRoadmapIds = new Set(ROADMAPS.map((r) => r.id));
const validStepIds = new Set([
  ...ROADMAPS.flatMap((r) => r.stages.flatMap((s) => s.steps.map((step) => step.id))),
  ...ROADMAPS.map((r) => `${r.id}-intro-anchor`),
  ...ALGORITHMS.map((a) => `algo-${a.id}`),
  ...VISION_JOURNEYS.map((v) => `vision-${v.id}`),
  ...MOVIES_AND_SERIES.map((m) => `movie-${m.id}`),
]);

let listeners = new Set();
let storageWarningMessage = "";

function defaultState() {
  const threads = buildStarterThreads(SITE_CONFIG.name);
  return {
    version: 3,
    theme: "dark",
    activeRoadmapId: SITE_CONFIG.defaultRoadmapId,
    stepStatuses: {},
    completedStepIds: [],
    bookmarkedRoadmapIds: [],
    threads,
    activeThreadId: threads[0]?.id || null,
  };
}

function deriveCompletedIds(stepStatuses) {
  return Object.entries(stepStatuses)
    .filter(([id, st]) => validStepIds.has(id) && st === "done")
    .map(([id]) => id);
}

function generateChatTitle(rawText, context) {
  const cleaned = String(rawText || "")
    .replace(/\s+/g, " ")
    .replace(/[?!.]+$/g, "")
    .trim();
  const lower = cleaned.toLowerCase();
  const hasCtx = context && context.type !== "none" && context.label;
  const shortCtx = hasCtx
    ? String(context.label).split("(")[0].trim().slice(0, 24)
    : "";

  // Generic quick prompts read much clearer when paired with the attached topic
  if (hasCtx) {
    if (lower.includes("simple word") || lower.includes("quick explain") || lower === "explain this") {
      return `${shortCtx}: Explanation`;
    }
    if (lower.includes("project") || lower.includes("build")) {
      return `${shortCtx}: Mini-project`;
    }
    if (lower.includes("prereq")) {
      return `${shortCtx}: Prerequisites`;
    }
    if (lower.includes("example")) {
      return `${shortCtx}: Example`;
    }
    if (lower.includes("doubt") || lower.includes("faq")) {
      return `${shortCtx}: Common doubts`;
    }
    if (lower.includes("verified") || lower.includes("draft") || lower.includes("source")) {
      return `${shortCtx}: Source & status`;
    }
  }

  let candidate = cleaned
    .replace(/^(can you please|could you please|please|can you|could you|tell me)\s+/i, "")
    .trim();
  if (!candidate) candidate = hasCtx ? shortCtx : "Chat";
  candidate = candidate.charAt(0).toUpperCase() + candidate.slice(1);

  if (candidate.length <= 42) return candidate;
  const slice = candidate.slice(0, 42);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > 18 ? slice.slice(0, lastSpace) : slice).trim() + "…";
}

function sanitizeLoadedState(raw) {
  if (!raw || typeof raw !== "object") return defaultState();
  const base = defaultState();

  const theme = raw.version >= 3 ? (raw.theme === "light" ? "light" : "dark") : "dark";
  const activeRoadmapId = validRoadmapIds.has(raw.activeRoadmapId)
    ? raw.activeRoadmapId
    : base.activeRoadmapId;

  // Migrate v1 completedStepIds cleanly into v2 4-state stepStatuses map
  const stepStatuses = {};
  if (raw.stepStatuses && typeof raw.stepStatuses === "object") {
    for (const [id, st] of Object.entries(raw.stepStatuses)) {
      if (validStepIds.has(id) && VALID_STEP_STATUSES.has(st) && st !== "pending") {
        stepStatuses[id] = st;
      }
    }
  } else if (Array.isArray(raw.completedStepIds)) {
    for (const id of raw.completedStepIds) {
      if (validStepIds.has(id)) {
        stepStatuses[id] = "done";
      }
    }
  }

  const completedStepIds = deriveCompletedIds(stepStatuses);
  const bookmarkedRoadmapIds = Array.isArray(raw.bookmarkedRoadmapIds)
    ? [...new Set(raw.bookmarkedRoadmapIds.filter((id) => validRoadmapIds.has(id)))]
    : [];

  let threads = base.threads;
  if (Array.isArray(raw.threads)) {
    threads = raw.threads
      .filter((t) => t && typeof t === "object" && typeof t.id === "string")
      .map((t) => ({
        id: t.id,
        title: typeof t.title === "string" && t.title.trim() ? t.title.trim().slice(0, 80) : "New chat",
        pinned: Boolean(t.pinned),
        isDemoSeed: Boolean(t.isDemoSeed),
        createdAt: typeof t.createdAt === "string" ? t.createdAt : new Date().toISOString(),
        updatedAt: typeof t.updatedAt === "string" ? t.updatedAt : new Date().toISOString(),
        context:
          t.context && typeof t.context === "object" && typeof t.context.type === "string"
            ? {
                type: t.context.type,
                id: t.context.id ? String(t.context.id) : null,
                label: t.context.label ? String(t.context.label) : "General Guide",
              }
            : { type: "none", id: null, label: "No specific item" },
        messages: Array.isArray(t.messages)
          ? t.messages
              .filter((m) => m && typeof m === "object" && (m.role === "user" || m.role === "assistant"))
              .map((m) => ({
                id: typeof m.id === "string" ? m.id : generateId("msg"),
                role: m.role,
                text: String(m.text ?? ""),
                createdAt: typeof m.createdAt === "string" ? m.createdAt : new Date().toISOString(),
                citations: Array.isArray(m.citations) ? m.citations : [],
                reasoningSteps: Array.isArray(m.reasoningSteps) ? m.reasoningSteps : [],
                followUps: Array.isArray(m.followUps) ? m.followUps : [],
              }))
          : [],
      }))
      // Drop legacy empty "New question" threads saved before this fix
      .filter((t) => t.messages.length > 0);
  }

  const activeThreadId =
    raw.activeThreadId && threads.some((t) => t.id === raw.activeThreadId)
      ? raw.activeThreadId
      : threads[0]?.id || null;

  return {
    version: 3,
    theme,
    activeRoadmapId,
    stepStatuses,
    completedStepIds,
    bookmarkedRoadmapIds,
    threads,
    activeThreadId,
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = defaultState();
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        storageWarningMessage =
          "Browser storage is unavailable. Progress and chats will work for this session only.";
      }
      return fresh;
    }
    return sanitizeLoadedState(JSON.parse(raw));
  } catch {
    storageWarningMessage =
      "Local storage could not be read or saved (private mode or blocked storage). Changes apply to this session only.";
    return defaultState();
  }
}

let state = loadState();

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    if (!storageWarningMessage) {
      storageWarningMessage =
        "Could not save changes to browser storage (storage may be full or disabled).";
    }
  }
}

function notify(reason = "update") {
  listeners.forEach((fn) => {
    try {
      fn(state, reason);
    } catch (err) {
      console.error("Store listener failed:", err);
    }
  });
}

export const store = {
  getState() {
    return state;
  },

  getStorageWarning() {
    return storageWarningMessage;
  },

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    if (state.theme === next) return;
    state = { ...state, theme: next };
    document.documentElement.setAttribute("data-theme", next);
    persist();
    notify("theme");
  },

  toggleTheme() {
    this.setTheme(state.theme === "dark" ? "light" : "dark");
  },

  setActiveRoadmap(roadmapId) {
    if (!validRoadmapIds.has(roadmapId)) return;
    state = { ...state, activeRoadmapId: roadmapId };
    persist();
    notify("roadmap");
  },

  toggleBookmarkRoadmap(roadmapId) {
    if (!validRoadmapIds.has(roadmapId)) return false;
    const exists = state.bookmarkedRoadmapIds.includes(roadmapId);
    const bookmarkedRoadmapIds = exists
      ? state.bookmarkedRoadmapIds.filter((id) => id !== roadmapId)
      : [...state.bookmarkedRoadmapIds, roadmapId];
    state = { ...state, bookmarkedRoadmapIds };
    persist();
    notify("bookmark");
    return !exists;
  },

  isRoadmapBookmarked(roadmapId) {
    return state.bookmarkedRoadmapIds.includes(roadmapId);
  },

  getStepStatus(stepId) {
    return state.stepStatuses[stepId] || "pending";
  },

  setStepStatus(stepId, nextStatus) {
    if (!validStepIds.has(stepId) || !VALID_STEP_STATUSES.has(nextStatus)) {
      return "pending";
    }
    const stepStatuses = { ...state.stepStatuses };
    if (nextStatus === "pending") {
      delete stepStatuses[stepId];
    } else {
      stepStatuses[stepId] = nextStatus;
    }
    const completedStepIds = deriveCompletedIds(stepStatuses);
    state = { ...state, stepStatuses, completedStepIds };
    persist();
    notify("progress");
    return nextStatus;
  },

  cycleStepStatus(stepId) {
    const order = ["pending", "learning", "done", "skip"];
    const current = this.getStepStatus(stepId);
    const next = order[(order.indexOf(current) + 1) % order.length];
    return this.setStepStatus(stepId, next);
  },

  toggleStepComplete(stepId) {
    const current = this.getStepStatus(stepId);
    const next = current === "done" ? "pending" : "done";
    this.setStepStatus(stepId, next);
    return next === "done";
  },

  isStepComplete(stepId) {
    return this.getStepStatus(stepId) === "done";
  },

  getRoadmapProgress(roadmapId) {
    const roadmap = ROADMAPS.find((r) => r.id === roadmapId);
    if (!roadmap) {
      return {
        completed: 0,
        done: 0,
        learning: 0,
        skip: 0,
        pending: 0,
        total: 0,
        percent: 0,
        nextStep: null,
        nextStage: null,
      };
    }

    let total = 0;
    let done = 0;
    let learning = 0;
    let skip = 0;
    let pending = 0;
    let nextStep = null;
    let nextStage = null;

    for (const stage of roadmap.stages) {
      for (const step of stage.steps) {
        total += 1;
        const status = this.getStepStatus(step.id);
        if (status === "done") {
          done += 1;
        } else if (status === "learning") {
          learning += 1;
          if (!nextStep) {
            nextStep = step;
            nextStage = stage;
          }
        } else if (status === "skip") {
          skip += 1;
        } else {
          pending += 1;
          if (!nextStep) {
            nextStep = step;
            nextStage = stage;
          }
        }
      }
    }

    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return { completed: done, done, learning, skip, pending, total, percent, nextStep, nextStage };
  },

  getThread(threadId) {
    return state.threads.find((t) => t.id === threadId) || null;
  },

  setActiveThread(threadId) {
    if (threadId && !state.threads.some((t) => t.id === threadId)) return;
    state = { ...state, activeThreadId: threadId };
    persist();
    notify("thread-select");
  },

  createThread({ context = { type: "none", id: null, label: "No specific item" }, title } = {}) {
    const now = new Date().toISOString();
    const defaultTitle =
      title ||
      (context.type !== "none" && context.label
        ? `Ask: ${context.label}`.slice(0, 56)
        : "New question");

    const thread = {
      id: generateId("chat"),
      title: defaultTitle,
      pinned: false,
      isDemoSeed: false,
      createdAt: now,
      updatedAt: now,
      context: {
        type: context.type || "none",
        id: context.id || null,
        label: context.label || "No specific item",
      },
      messages: [],
    };
    state = {
      ...state,
      threads: [thread, ...state.threads],
      activeThreadId: thread.id,
    };
    persist();
    notify("thread-create");
    return thread;
  },

  openOrCreateContextThread(context) {
    const existingEmpty = state.threads.find(
      (t) =>
        t.context.type === context.type &&
        t.context.id === context.id &&
        t.messages.length === 0
    );
    if (existingEmpty) {
      state = { ...state, activeThreadId: existingEmpty.id };
      persist();
      notify("thread-select");
      return existingEmpty;
    }
    return this.createThread({ context });
  },

  updateThreadContext(threadId, context) {
    const now = new Date().toISOString();
    state = {
      ...state,
      threads: state.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              context: {
                type: context.type || "none",
                id: context.id || null,
                label: context.label || "No specific item",
              },
              updatedAt: now,
            }
          : t
      ),
    };
    persist();
    notify("thread-update");
  },

  togglePinThread(threadId) {
    state = {
      ...state,
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, pinned: !t.pinned } : t
      ),
    };
    persist();
    notify("thread-update");
  },

  renameThread(threadId, newTitle) {
    const cleaned = String(newTitle || "").trim().slice(0, 80);
    if (!cleaned) return;
    state = {
      ...state,
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, title: cleaned, updatedAt: new Date().toISOString() } : t
      ),
    };
    persist();
    notify("thread-update");
  },

  deleteThread(threadId) {
    const threads = state.threads.filter((t) => t.id !== threadId);
    const activeThreadId =
      state.activeThreadId === threadId ? threads[0]?.id || null : state.activeThreadId;
    state = { ...state, threads, activeThreadId };
    persist();
    notify("thread-delete");
  },

  appendMessage(threadId, { role, text, citations = [], reasoningSteps = [], followUps = [] }) {
    const now = new Date().toISOString();
    const message = {
      id: generateId("msg"),
      role,
      text: String(text ?? ""),
      createdAt: now,
      citations,
      reasoningSteps,
      followUps,
    };
    state = {
      ...state,
      threads: state.threads.map((t) => {
        if (t.id !== threadId) return t;
        const isFirstUserMessage = role === "user" && t.messages.length === 0;
        const nextTitle = isFirstUserMessage
          ? generateChatTitle(text, t.context)
          : t.title;
        return {
          ...t,
          title: nextTitle || t.title,
          updatedAt: now,
          messages: [...t.messages, message],
        };
      }),
    };
    persist();
    notify("message");
    return message;
  },

  resetLocalData() {
    state = defaultState();
    document.documentElement.setAttribute("data-theme", state.theme);
    persist();
    notify("reset");
  },
};
