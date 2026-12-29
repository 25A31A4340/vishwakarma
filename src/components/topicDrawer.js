import { ROADMAPS } from "../../data/roadmaps.js";
import { CONCEPTS } from "../../data/concepts.js";
import { TOPIC_EXPLANATIONS } from "../../data/topicExplanations.js";
import { lookupTopicGuide } from "../../data/topicGuides.js";
import { store } from "../state/store.js";
import { askItemQuestion, getAskStatus, subscribeAskStatus, toggleAskOnlineMode } from "../services/askService.js";
import {
  ICONS,
  announce,
  escapeHtml,
  formatCheckDate,
  renderSafeInlineText,
  renderSafeRichText,
  safeExternalUrl,
} from "../utils/dom.js";

function findStepRecord(stepId) {
  for (const roadmap of ROADMAPS) {
    for (const stage of roadmap.stages) {
      const step = stage.steps.find((s) => s.id === stepId);
      if (step) return { roadmap, stage, step };
    }
  }
  return null;
}

/**
 * Resolves the richest 100%-free explanation & student Q&As for whatever node/sub-topic
 * was clicked across all 98 roadmaps. Never creates fake "Premium" or "Free Resources" blocks.
 */
function renderRichLessonBlocks({
  deepDive = "",
  comparison = null,
  mistakes = [],
  practiceSteps = [],
  deepDiveHeading = "How it works in depth",
}) {
  const deepHtml = deepDive
    ? `
      <section class="td-deep-section">
        <h3 class="td-section-heading">${escapeHtml(deepDiveHeading)}</h3>
        <div class="td-deep-prose">${renderSafeRichText(deepDive)}</div>
      </section>`
    : "";

  const compareHtml =
    comparison && Array.isArray(comparison.headers) && Array.isArray(comparison.rows) && comparison.rows.length > 0
      ? `
      <section class="td-deep-section">
        <h3 class="td-section-heading">${escapeHtml(comparison.title || "Side-by-side comparison")}</h3>
        <div class="td-compare-wrap">
          <table class="td-compare-table">
            <thead>
              <tr>${comparison.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${comparison.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${renderSafeInlineText(cell)}</td>`).join("")}</tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
      </section>`
      : "";

  const mistakesHtml =
    Array.isArray(mistakes) && mistakes.length > 0
      ? `
      <section class="td-mistakes-box" aria-label="Common beginner mistakes">
        <div class="td-section-kicker">Common beginner mistakes to avoid</div>
        <ul class="td-bullets">
          ${mistakes.map((m) => `<li>${renderSafeInlineText(m)}</li>`).join("")}
        </ul>
      </section>`
      : "";

  const practiceHtml =
    Array.isArray(practiceSteps) && practiceSteps.length > 0
      ? `
      <section class="td-practice-box" aria-label="How to practice this">
        <div class="td-section-kicker">Try this yourself (step by step)</div>
        <ol class="td-practice-list">
          ${practiceSteps.map((p) => `<li>${renderSafeInlineText(p)}</li>`).join("")}
        </ol>
      </section>`
      : "";

  return `${deepHtml}${compareHtml}${mistakesHtml}${practiceHtml}`;
}

function buildCompleteTopicContent({ roadmap, stage, step, activeSubtopic }) {
  const title = activeSubtopic || step.title;
  const directGuide = lookupTopicGuide(title);

  // Match against the 78 rich concepts library too
  const titleLow = title.toLowerCase();
  const conceptMatch =
    CONCEPTS.find(
      (c) =>
        c.title.toLowerCase() === titleLow ||
        c.id.replace(/-/g, " ") === titleLow ||
        c.title.toLowerCase().split("(")[0].trim() === titleLow
    ) ||
    (!activeSubtopic && step.relatedConceptIds?.length
      ? CONCEPTS.find((c) => step.relatedConceptIds.includes(c.id))
      : null);

  const subExp = activeSubtopic ? TOPIC_EXPLANATIONS[activeSubtopic] : null;
  const siblings = (step.topics || []).filter((t) => t !== activeSubtopic);
  const sharedDeepDive =
    `Inside the **${roadmap.title}** roadmap, **${title}** sits in **Stage ${stage.order}: ${stage.title}** under the milestone **${step.title}**.\n\n` +
    `**Why this step matters in real work:** ${step.whyItMatters}` +
    (siblings.length
      ? `\n\n**How it connects to neighboring topics:** It works alongside ${siblings.slice(0, 6).join(", ")} — learning how they fit together helps you debug real projects instead of memorizing isolated definitions.`
      : "");
  const sharedMistakes = [
    `Skipping prerequisites (${step.prerequisites.slice(0, 2).join(", ") || "Stage 1 basics"}) and jumping straight into advanced frameworks.`,
    `Watching videos passively about **${title}** without building even one tiny working snippet or note.`,
    `Trying to memorize every edge case upfront — focus on the core idea first, then look up syntax in official docs when coding.`,
  ];
  const sharedPractice = [
    `Read the summary and example above, then explain **${title}** in 2 plain sentences in your own notebook.`,
    `Spend ~20–30 minutes building a tiny experiment related to: ${step.projectIdea}`,
    `Check off **Done** above once you can explain what **${title}** solves and when you'd use it, then move toward: ${step.nextStepHint}`,
  ];
  const extraFaqs = [
    {
      q: `What prerequisites should I check before learning ${title}?`,
      a: `${step.prerequisites.join(" • ") || "Basic computer literacy and willingness to practice hands-on."} Rough self-paced time budget for all of **${step.title}**: **${step.estimatedHours}**.`,
    },
    {
      q: `What mini-project proves I actually understand ${title}?`,
      a: `${step.projectIdea} Keep it small, commit it to GitHub with a short README, and record one bug you hit and fixed.`,
    },
    {
      q: `What comes right after ${step.title}?`,
      a: step.nextStepHint,
    },
  ];

  if (directGuide) {
    return {
      title,
      summary: directGuide.summary,
      deepDive: sharedDeepDive,
      keyPoints: directGuide.keyPoints || [],
      example: directGuide.example || "",
      mistakes: sharedMistakes,
      practiceSteps: sharedPractice,
      faqs: [...(directGuide.faqs || []), ...extraFaqs].slice(0, 5),
    };
  }

  if (conceptMatch) {
    return {
      title,
      summary: subExp ? `${subExp.what}\n\n${conceptMatch.summary}` : conceptMatch.summary,
      deepDive:
        `**Why it matters for students:** ${conceptMatch.whyItMatters}\n\n` +
        `Inside **${roadmap.title}** (Stage ${stage.order}: ${stage.title}), **${title}** connects directly to **${step.title}**: ${step.whyItMatters}`,
      keyPoints: [
        `Category: **${conceptMatch.category}** • Difficulty: **${conceptMatch.difficulty}**`,
        `Part of **${step.title}** (~${step.estimatedHours} total milestone budget).`,
        ...(siblings.length ? [`Neighboring sub-topics: ${siblings.slice(0, 5).join(", ")}.`] : []),
      ],
      example: subExp?.example || conceptMatch.example || "",
      mistakes: sharedMistakes,
      practiceSteps: sharedPractice,
      faqs: [
        ...(conceptMatch.faqs || []),
        {
          q: `How does ${title} connect to ${roadmap.title}?`,
          a: `It sits inside Stage ${stage.order} (${stage.title}) under **${step.title}**. ${step.whyItMatters}`,
        },
        ...extraFaqs,
      ].slice(0, 5),
    };
  }

  if (subExp) {
    return {
      title,
      summary: subExp.what,
      deepDive: sharedDeepDive,
      keyPoints: [
        `Part of **${step.title}** (Stage ${stage.order}: ${stage.title}) in the **${roadmap.title}** roadmap.`,
        `Rough time budget for the whole milestone: **${step.estimatedHours}**.`,
        ...(siblings.length ? [`Learn right alongside: ${siblings.slice(0, 5).join(", ")}.`] : []),
      ],
      example: subExp.example,
      mistakes: sharedMistakes,
      practiceSteps: sharedPractice,
      faqs: [
        {
          q: `What should I learn right alongside ${title}?`,
          a: `Review the sibling topics in this step: ${step.topics.join(", ")}.`,
        },
        ...extraFaqs,
      ],
    };
  }

  // Rich step-level fallback covering every single roadmap box across all 98 maps
  const siblingSummary = step.topics.length
    ? `Key sub-topics inside **${step.title}** include: ${step.topics.join(", ")}.`
    : "";
  return {
    title,
    summary: activeSubtopic
      ? `**${activeSubtopic}** is a core building block inside **${step.title}** (Stage ${stage.order}: ${stage.title}) of the **${roadmap.title}** roadmap. Mastering it helps you handle practical engineering problems and explain trade-offs clearly in interviews.`
      : `${step.whyItMatters}`,
    deepDive: sharedDeepDive,
    keyPoints: [
      ...(siblingSummary ? [siblingSummary] : []),
      `Typical self-paced study budget for this step: **${step.estimatedHours}**.`,
      `Next recommended direction: ${step.nextStepHint}`,
    ],
    example: `Hands-on practice idea: ${step.projectIdea}`,
    mistakes: sharedMistakes,
    practiceSteps: sharedPractice,
    faqs: [
      {
        q: `What is ${title} used for in real student projects?`,
        a: `${step.whyItMatters} Practice it directly by building: ${step.projectIdea}`,
      },
      ...extraFaqs,
    ],
  };
}

/**
 * Clean Image 4-style bright white slide-over Topic Drawer:
 * - NO "Premium Resources" and NO "Free Resources" sections (everything explained openly!).
 * - Shows complete topic summary, key breakdowns, relatable example, hairline Q&A accordions,
 *   sibling topic pills, and inline doubts Q&A above the sticky yellow ↑ send bar.
 * - Quiet bottom attribution line links out to roadmap.sh if a learner wants the original/paid track.
 */
let activeTopicDrawerStatusUnsub = null;

function patchTopicDrawerStatus(container, st) {
  const el = container.querySelector("#td-mode-badge");
  if (!el) return;
  if (st.checking) {
    el.className = "td-demo-micro";
    el.textContent = "Checking…";
  } else if (st.liveActive) {
    el.className = "td-demo-micro is-live";
    el.textContent = `Live AI • ${st.providerLabel}`;
  } else if (st.source === "file") {
    el.className = "td-demo-micro";
    el.innerHTML = `<a href="http://127.0.0.1:8000" style="color:#1d4ed8; text-decoration:none;">Offline — Open Live AI →</a>`;
  } else {
    el.className = "td-demo-micro";
    el.textContent = "Offline Mode";
  }
}

export function renderTopicDrawer(
  container,
  { stepId, subtopic = null, customGuide = null, onClose, onStatusChange }
) {
  if (customGuide) {
    renderCustomGuideDrawer(container, { customGuide, onClose, onStatusChange });
    return;
  }

  const found = findStepRecord(stepId);
  if (!found) {
    container.innerHTML = `
      <div class="td-header">
        <strong>Topic not found</strong>
        <button type="button" class="td-close-btn" id="topic-close-btn" aria-label="Close topic panel">${ICONS.close}</button>
      </div>
      <div class="td-body"><p style="color:#4b5563;">This roadmap topic could not be located.</p></div>
    `;
    container.querySelector("#topic-close-btn")?.addEventListener("click", onClose);

    const modeBadgeBtn = container.querySelector("#td-mode-badge");
    if (modeBadgeBtn && modeBadgeBtn.tagName === "BUTTON") {
      modeBadgeBtn.addEventListener("click", async () => {
        const res = await toggleAskOnlineMode();
        announce(res.message);
      });
    }
    return;
  }

  const { roadmap, stage, step } = found;
  let activeSubtopic =
    subtopic && step.topics.includes(subtopic) ? subtopic : null;
  let localMessages = [];
  let savedThreadId = null;
  let isAsking = false;

  const currentContext = () => ({
    type: "roadmap-step",
    id: step.id,
    label: activeSubtopic || step.title,
    subtopic: activeSubtopic,
  });

  const renderInlineMessage = (msg) => {
    if (msg.role === "user") {
      return `<div class="td-doubt-user">${escapeHtml(msg.text)}</div>`;
    }
    const trace = Array.isArray(msg.reasoningSteps) ? msg.reasoningSteps : [];
    const traceHtml = trace.length
      ? `<details class="reasoning-disclosure" style="margin-bottom:0.3rem;">
           <summary style="color:#6b7280;"><span class="reasoning-chev" aria-hidden="true">▸</span> How this answer was built</summary>
           <div class="reasoning-steps-box" style="color:#4b5563; border-left-color:#cbd5e1;">
             ${trace.map((t) => `<span>• ${escapeHtml(t)}</span>`).join("")}
           </div>
         </details>`
      : "";
    return `
      <div class="td-doubt-assistant">
        ${traceHtml}
        ${renderSafeRichText(msg.text)}
      </div>
    `;
  };

  const draw = ({ scrollToBottom = false } = {}) => {
    const status = store.getStepStatus(step.id);
    const content = buildCompleteTopicContent({ roadmap, stage, step, activeSubtopic });
    const st = getAskStatus();
    const rmUrl = safeExternalUrl(roadmap.roadmapShUrl || "https://roadmap.sh");
    const starterDoubts = [
      `Explain ${content.title} simply`,
      "Give me a practical example",
      "What prerequisites do I need?",
    ];

    container.innerHTML = `
      <div class="td-header">
        <div class="td-crumb">
          <strong>${escapeHtml(roadmap.shortTitle)}</strong>
          <span>• Stage ${stage.order}</span>
        </div>

        <div class="td-right-controls">
          <div class="td-status-seg" role="group" aria-label="Learning status">
            <button
              type="button"
              class="td-seg-btn ${status === "learning" ? "is-learning" : ""}"
              data-toggle-status="learning"
              aria-pressed="${status === "learning"}"
            ><span class="td-seg-ico is-learn">●</span>Learning</button>
            <button
              type="button"
              class="td-seg-btn ${status === "done" ? "is-done" : ""}"
              data-toggle-status="done"
              aria-pressed="${status === "done"}"
            ><span class="td-seg-ico is-done">✓</span>Done</button>
            <button
              type="button"
              class="td-seg-btn ${status === "skip" ? "is-skip" : ""}"
              data-toggle-status="skip"
              aria-pressed="${status === "skip"}"
            ><span class="td-seg-ico is-skip">×</span>Skip</button>
          </div>
          <button type="button" class="td-close-btn" id="topic-close-btn" aria-label="Close topic panel">${ICONS.close}</button>
        </div>
      </div>

      <div class="td-body" id="td-scroll-body">
        <div class="td-intro">
          ${
            activeSubtopic
              ? `<button type="button" class="td-parent-link" id="td-show-parent-btn">← Back to ${escapeHtml(step.title)}</button>`
              : ""
          }
          <h2 class="td-title">${escapeHtml(content.title)}</h2>
          <div class="td-summary-prose">${renderSafeRichText(content.summary)}</div>
        </div>

        ${
          content.keyPoints.length > 0
            ? `
          <div class="td-breakdown-box">
            <div class="td-section-kicker">Key takeaways &amp; breakdown</div>
            <ul class="td-bullets">
              ${content.keyPoints.map((pt) => `<li>${renderSafeInlineText(pt)}</li>`).join("")}
            </ul>
            ${
              content.example
                ? `<div class="td-example-strip"><strong>Example:</strong> ${renderSafeRichText(content.example)}</div>`
                : ""
            }
          </div>`
            : content.example
            ? `<div class="td-breakdown-box"><div class="td-section-kicker">Example</div><div class="td-summary-prose">${renderSafeRichText(content.example)}</div></div>`
            : ""
        }

        ${renderRichLessonBlocks({
          deepDive: content.deepDive,
          comparison: content.comparison,
          mistakes: content.mistakes,
          practiceSteps: content.practiceSteps,
          deepDiveHeading: `Why ${content.title} matters & how it fits`,
        })}

        ${
          content.faqs.length > 0
            ? `
          <section class="td-faq-section" aria-label="Common questions">
            <h3 class="td-faq-heading">Common questions about ${escapeHtml(content.title)}</h3>
            <div class="td-faq-list">
              ${content.faqs
                .map(
                  (f, i) => `
                <details class="td-faq-item" ${i < 2 ? "open" : ""}>
                  <summary>
                    <span>${renderSafeInlineText(f.q)}</span>
                    <span class="td-faq-plus" aria-hidden="true">+</span>
                  </summary>
                  <p>${renderSafeInlineText(f.a)}</p>
                </details>`
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        ${
          step.topics.length > 0
            ? `
          <div class="td-siblings-section">
            <div class="td-mini-label">Explore sibling topics in ${escapeHtml(step.title)}</div>
            <div class="td-subtopic-pills">
              ${step.topics
                .map(
                  (t) => `
                  <button
                    type="button"
                    class="td-subtopic-chip-btn ${activeSubtopic === t ? "is-active" : ""}"
                    data-pick-subtopic="${escapeHtml(t)}"
                  >${escapeHtml(t)}</button>`
                )
                .join("")}
            </div>
          </div>`
            : ""
        }

        <section class="td-doubts-section" aria-label="Ask doubts about this topic">
          <div class="td-doubts-head">
            <strong>Ask a doubt</strong>
            ${
              st.liveActive
                ? `<span id="td-mode-badge" class="td-demo-micro is-live">Live AI • ${escapeHtml(st.providerLabel)}</span>`
                : st.source === "file"
                ? `<span id="td-mode-badge" class="td-demo-micro"><a href="http://127.0.0.1:8000" style="color:#1d4ed8; text-decoration:none;">Offline — Open Live AI →</a></span>`
                : `<span id="td-mode-badge" class="td-demo-micro">Offline Mode</span>`
            }
          </div>

          ${
            localMessages.length > 0
              ? `<div class="td-doubt-thread">${localMessages.map(renderInlineMessage).join("")}</div>`
              : `<div class="td-action-pills">
                  ${starterDoubts
                    .map(
                      (q) =>
                        `<button type="button" class="td-action-btn" data-inline-doubt="${escapeHtml(q)}">${escapeHtml(q)}</button>`
                    )
                    .join("")}
                </div>`
          }
        </section>

        <p class="td-muted-note">
          Everything here is free for students • <strong>${escapeHtml(step.reviewStatus.toUpperCase())}</strong> (${escapeHtml(formatCheckDate(step.lastCheckedDate, step.reviewStatus))}).
          ${rmUrl ? `Want to explore more or optional paid courses? Visit <a href="${escapeHtml(rmUrl)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;">roadmap.sh</a>.` : ""}
        </p>
      </div>

      <form class="td-bottom-bar" id="td-bottom-ask-form">
        <label class="sr-only" for="td-bottom-input">Ask anything about ${escapeHtml(content.title)}</label>
        <div class="td-input-box">
          <span class="td-sparkle" aria-hidden="true">✦</span>
          <input
            id="td-bottom-input"
            type="text"
            class="td-input"
            placeholder="Ask anything about ${escapeHtml(content.title)}…"
            autocomplete="off"
            ${isAsking ? "disabled" : ""}
          />
          <button type="submit" class="td-yellow-send" aria-label="Send doubt" ${isAsking ? "disabled" : ""}>↑</button>
        </div>
      </form>
    `;

    const scrollBody = container.querySelector("#td-scroll-body");
    if (scrollToBottom && scrollBody) {
      scrollBody.scrollTop = scrollBody.scrollHeight;
    }

    container.querySelector("#topic-close-btn")?.addEventListener("click", onClose);

    const modeBadgeBtn = container.querySelector("#td-mode-badge");
    if (modeBadgeBtn && modeBadgeBtn.tagName === "BUTTON") {
      modeBadgeBtn.addEventListener("click", async () => {
        const res = await toggleAskOnlineMode();
        announce(res.message);
      });
    }

    container.querySelector("#td-show-parent-btn")?.addEventListener("click", () => {
      activeSubtopic = null;
      localMessages = [];
      savedThreadId = null;
      draw();
    });

    container.querySelectorAll("[data-pick-subtopic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubtopic = btn.getAttribute("data-pick-subtopic");
        localMessages = [];
        savedThreadId = null;
        draw();
        scrollBody?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-toggle-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clicked = btn.getAttribute("data-toggle-status");
        const nextStatus = status === clicked ? "pending" : clicked;
        store.setStepStatus(step.id, nextStatus);
        announce(`Marked "${step.title}" as ${nextStatus}.`);
        onStatusChange?.(step.id, nextStatus);
        draw();
      });
    });

    const sendDoubt = async (rawText) => {
      const text = String(rawText || "").trim();
      if (!text || isAsking) return;
      isAsking = true;

      const ctx = currentContext();
      if (!savedThreadId) {
        const created = store.createThread({ context: ctx });
        savedThreadId = created.id;
      } else {
        store.updateThreadContext(savedThreadId, ctx);
      }

      const priorHistory = localMessages.slice(-6);
      const userMsg = store.appendMessage(savedThreadId, { role: "user", text });
      localMessages = [...localMessages, userMsg];
      draw({ scrollToBottom: true });

      try {
        const reply = await askItemQuestion(text, ctx, { history: priorHistory });
        const assistantMsg = store.appendMessage(savedThreadId, {
          role: "assistant",
          text: reply.text,
          citations: reply.citations,
          reasoningSteps: reply.reasoningSteps || [],
          followUps: reply.followUps || [],
        });
        localMessages = [...localMessages, assistantMsg];
      } catch (err) {
        localMessages = [
          ...localMessages,
          {
            role: "assistant",
            text: err?.message || "Could not answer this doubt right now.",
            citations: [],
          },
        ];
      } finally {
        isAsking = false;
        draw({ scrollToBottom: true });
        container.querySelector("#td-bottom-input")?.focus();
      }
    };

    container.querySelectorAll("[data-inline-doubt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendDoubt(btn.getAttribute("data-inline-doubt"));
      });
    });

    container.querySelector("#td-bottom-ask-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = container.querySelector("#td-bottom-input");
      if (input?.value?.trim()) {
        sendDoubt(input.value);
      }
    });
  };

  draw();

  activeTopicDrawerStatusUnsub?.();
  activeTopicDrawerStatusUnsub = subscribeAskStatus((st) => {
    if (!container.isConnected || !container.querySelector("#td-mode-badge")) {
      activeTopicDrawerStatusUnsub?.();
      activeTopicDrawerStatusUnsub = null;
      return;
    }
    patchTopicDrawerStatus(container, st);
  });
}

/**
 * Rich white slide-over drawer for the roadmap.sh-style Introduction Anchor Block
 * (the yellow "Introduction" box + all 5 curved cream sub-topic boxes on all 98 roadmaps).
 * Zero "Premium Resources" or "Free Resources" clutter — pure original student guide + Q&A.
 */
function renderCustomGuideDrawer(container, { customGuide, onClose, onStatusChange }) {
  const {
    roadmap = null,
    crumbTitle = roadmap?.shortTitle || "Guide",
    sectionLabel = "Introduction",
    siblingHeading = "Introduction guide topics",
    contextType = "roadmap",
    contextId = roadmap?.id || null,
    contextTitle = roadmap?.title || crumbTitle,
    reviewStatus = roadmap?.reviewStatus || "draft",
    lastCheckedDate = roadmap?.lastCheckedDate || null,
    sources = null,
    exampleLabel = "Student example",
    starterDoubts: customStarterDoubts = null,
    statusStepId,
    items = [],
    activeKey: initialKey,
  } = customGuide;
  let activeKey = items.some((x) => x.key === initialKey) ? initialKey : items[0]?.key;
  let localMessages = [];
  let savedThreadId = null;
  let isAsking = false;

  const getActiveItem = () => items.find((x) => x.key === activeKey) || items[0];

  const currentContext = (item) => ({
    type: contextType,
    id: contextId,
    subtopic: item.title,
    focusSummary: item.summary,
    label: `${contextTitle} — ${item.title}`,
  });

  const renderInlineMessage = (msg) => {
    if (msg.role === "user") {
      return `<div class="td-doubt-user">${escapeHtml(msg.text)}</div>`;
    }
    const trace = Array.isArray(msg.reasoningSteps) ? msg.reasoningSteps : [];
    const traceHtml = trace.length
      ? `<details class="reasoning-disclosure" style="margin-bottom:0.3rem;">
           <summary style="color:#6b7280;"><span class="reasoning-chev" aria-hidden="true">▸</span> How this answer was built</summary>
           <div class="reasoning-steps-box" style="color:#4b5563; border-left-color:#cbd5e1;">
             ${trace.map((t) => `<span>• ${escapeHtml(t)}</span>`).join("")}
           </div>
         </details>`
      : "";
    return `
      <div class="td-doubt-assistant">
        ${traceHtml}
        ${renderSafeRichText(msg.text)}
      </div>
    `;
  };

  const draw = ({ scrollToBottom = false } = {}) => {
    const item = getActiveItem();
    if (!item) {
      onClose?.();
      return;
    }
    const status = statusStepId ? store.getStepStatus(statusStepId) : "pending";
    const st = getAskStatus();
    const rmUrl = roadmap ? safeExternalUrl(roadmap.roadmapShUrl || "https://roadmap.sh") : null;
    const starterDoubts =
      typeof customStarterDoubts === "function"
        ? customStarterDoubts(item)
        : Array.isArray(customStarterDoubts)
        ? customStarterDoubts
        : [
            `Explain ${item.title} simply`,
            `How do I start ${crumbTitle} as a student in India?`,
            `What projects help me learn ${crumbTitle}?`,
          ];

    const footerLinksHtml =
      Array.isArray(sources) && sources.length > 0
        ? `Sources: ${sources
            .map((s) => {
              const href = safeExternalUrl(s.url);
              return href
                ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;">${escapeHtml(s.label)}</a>`
                : escapeHtml(s.label);
            })
            .join(" • ")}`
        : rmUrl
        ? `Want to explore more or optional paid courses? Visit <a href="${escapeHtml(rmUrl)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;">roadmap.sh</a>.`
        : "";

    container.innerHTML = `
      <div class="td-header">
        <div class="td-crumb">
          <strong>${escapeHtml(crumbTitle)}</strong>
          <span>• ${escapeHtml(sectionLabel)}</span>
        </div>

        <div class="td-right-controls">
          ${
            statusStepId
              ? `<div class="td-status-seg" role="group" aria-label="${escapeHtml(sectionLabel)} status">
                  <button
                    type="button"
                    class="td-seg-btn ${status === "learning" ? "is-learning" : ""}"
                    data-toggle-status="learning"
                    aria-pressed="${status === "learning"}"
                  ><span class="td-seg-ico is-learn">●</span>Learning</button>
                  <button
                    type="button"
                    class="td-seg-btn ${status === "done" ? "is-done" : ""}"
                    data-toggle-status="done"
                    aria-pressed="${status === "done"}"
                  ><span class="td-seg-ico is-done">✓</span>Done</button>
                  <button
                    type="button"
                    class="td-seg-btn ${status === "skip" ? "is-skip" : ""}"
                    data-toggle-status="skip"
                    aria-pressed="${status === "skip"}"
                  ><span class="td-seg-ico is-skip">×</span>Skip</button>
                </div>`
              : ""
          }
          <button type="button" class="td-close-btn" id="topic-close-btn" aria-label="Close topic panel">${ICONS.close}</button>
        </div>
      </div>

      <div class="td-body" id="td-scroll-body">
        <div class="td-intro">
          ${
            item.key !== items[0]?.key
              ? `<button type="button" class="td-parent-link" data-pick-intro="${escapeHtml(items[0].key)}">← Back to ${escapeHtml(items[0].pillLabel || items[0].title)}</button>`
              : ""
          }
          <h2 class="td-title">${escapeHtml(item.title)}</h2>
          <div class="td-summary-prose">${renderSafeRichText(item.summary)}</div>
        </div>

        ${
          (item.keyPoints && item.keyPoints.length > 0) || item.example
            ? `
          <div class="td-breakdown-box">
            <div class="td-section-kicker">Key takeaways &amp; breakdown</div>
            ${
              item.keyPoints && item.keyPoints.length > 0
                ? `<ul class="td-bullets">
                     ${item.keyPoints.map((pt) => `<li>${renderSafeInlineText(pt)}</li>`).join("")}
                   </ul>`
                : ""
            }
            ${
              item.example
                ? `<div class="td-example-strip"><strong>${escapeHtml(exampleLabel)}:</strong> ${renderSafeRichText(item.example)}</div>`
                : ""
            }
          </div>`
            : ""
        }

        ${renderRichLessonBlocks({
          deepDive: item.deepDive,
          comparison: item.comparison,
          mistakes: item.mistakes,
          practiceSteps: item.practiceSteps,
          deepDiveHeading: item.deepDiveHeading || "Detailed breakdown & intuition",
        })}

        ${
          item.faqs && item.faqs.length > 0
            ? `
          <section class="td-faq-section" aria-label="Common questions">
            <h3 class="td-faq-heading">Common questions about ${escapeHtml(item.title)}</h3>
            <div class="td-faq-list">
              ${item.faqs
                .map(
                  (f, i) => `
                <details class="td-faq-item" ${i < 2 ? "open" : ""}>
                  <summary>
                    <span>${renderSafeInlineText(f.q)}</span>
                    <span class="td-faq-plus" aria-hidden="true">+</span>
                  </summary>
                  <p>${renderSafeInlineText(f.a)}</p>
                </details>`
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        ${
          items.length > 1
            ? `
          <div class="td-siblings-section">
            <div class="td-mini-label">${escapeHtml(siblingHeading)}</div>
            <div class="td-subtopic-pills">
              ${items
                .map(
                  (entry) => `
                  <button
                    type="button"
                    class="td-subtopic-chip-btn ${entry.key === item.key ? "is-active" : ""}"
                    data-pick-intro="${escapeHtml(entry.key)}"
                  >${escapeHtml(entry.pillLabel || entry.title)}</button>`
                )
                .join("")}
            </div>
          </div>`
            : ""
        }

        <section class="td-doubts-section" aria-label="Ask doubts about this topic">
          <div class="td-doubts-head">
            <strong>Ask a doubt</strong>
            ${
              st.liveActive
                ? `<button type="button" id="td-mode-badge" class="td-demo-micro is-live" style="cursor:pointer;" title="Click to switch to Offline Mode">Live AI • ${escapeHtml(st.providerLabel)}</button>`
                : st.source === "file"
                ? `<span id="td-mode-badge" class="td-demo-micro"><a href="http://127.0.0.1:8000" style="color:#1d4ed8; text-decoration:none;">Offline — Open Live AI →</a></span>`
                : `<button type="button" id="td-mode-badge" class="td-demo-micro" style="cursor:pointer;" title="Click to connect Live AI">Offline Mode • Go Online</button>`
            }
          </div>

          ${
            localMessages.length > 0
              ? `<div class="td-doubt-thread">${localMessages.map(renderInlineMessage).join("")}${isAsking ? `<div class="td-doubt-assistant" role="status" style="color:#6b7280;">Thinking…</div>` : ""}</div>`
              : `<div class="td-action-pills">
                  ${starterDoubts
                    .map(
                      (q) =>
                        `<button type="button" class="td-action-btn" data-inline-doubt="${escapeHtml(q)}">${escapeHtml(q)}</button>`
                    )
                    .join("")}
                </div>`
          }
        </section>

        <p class="td-muted-note">
          Everything here is free for students • <strong>${escapeHtml(String(reviewStatus).toUpperCase())}</strong> (${escapeHtml(formatCheckDate(lastCheckedDate, reviewStatus))}).
          ${footerLinksHtml}
        </p>
      </div>

      <form class="td-bottom-bar" id="td-bottom-ask-form">
        <label class="sr-only" for="td-bottom-input">Ask anything about ${escapeHtml(item.title)}</label>
        <div class="td-input-box">
          <span class="td-sparkle" aria-hidden="true">✦</span>
          <input
            id="td-bottom-input"
            type="text"
            class="td-input"
            placeholder="Ask anything about ${escapeHtml(item.title)}…"
            autocomplete="off"
            ${isAsking ? "disabled" : ""}
          />
          <button type="submit" class="td-yellow-send" aria-label="Send doubt" ${isAsking ? "disabled" : ""}>↑</button>
        </div>
      </form>
    `;

    const scrollBody = container.querySelector("#td-scroll-body");
    if (scrollToBottom && scrollBody) {
      scrollBody.scrollTop = scrollBody.scrollHeight;
    }

    container.querySelector("#topic-close-btn")?.addEventListener("click", onClose);

    const modeBadgeBtn = container.querySelector("#td-mode-badge");
    if (modeBadgeBtn && modeBadgeBtn.tagName === "BUTTON") {
      modeBadgeBtn.addEventListener("click", async () => {
        const res = await toggleAskOnlineMode();
        announce(res.message);
      });
    }

    container.querySelectorAll("[data-pick-intro]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeKey = btn.getAttribute("data-pick-intro");
        localMessages = [];
        savedThreadId = null;
        draw();
        scrollBody?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-toggle-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!statusStepId) return;
        const clicked = btn.getAttribute("data-toggle-status");
        const nextStatus = status === clicked ? "pending" : clicked;
        store.setStepStatus(statusStepId, nextStatus);
        announce(`Marked "${contextTitle}" as ${nextStatus}.`);
        onStatusChange?.(statusStepId, nextStatus);
        draw();
      });
    });

    const sendDoubt = async (rawText) => {
      const text = String(rawText || "").trim();
      if (!text || isAsking) return;
      isAsking = true;

      const ctx = currentContext(item);
      if (!savedThreadId) {
        const created = store.createThread({ context: ctx });
        savedThreadId = created.id;
      } else {
        store.updateThreadContext(savedThreadId, ctx);
      }

      const priorHistory = localMessages.slice(-6);
      const userMsg = store.appendMessage(savedThreadId, { role: "user", text });
      localMessages = [...localMessages, userMsg];
      draw({ scrollToBottom: true });

      try {
        const reply = await askItemQuestion(text, ctx, { history: priorHistory });
        const assistantMsg = store.appendMessage(savedThreadId, {
          role: "assistant",
          text: reply.text,
          citations: reply.citations,
          reasoningSteps: reply.reasoningSteps || [],
          followUps: reply.followUps || [],
        });
        localMessages = [...localMessages, assistantMsg];
      } catch (err) {
        localMessages = [
          ...localMessages,
          {
            role: "assistant",
            text: err?.message || "Could not answer this doubt right now.",
            citations: [],
          },
        ];
      } finally {
        isAsking = false;
        draw({ scrollToBottom: true });
        container.querySelector("#td-bottom-input")?.focus();
      }
    };

    container.querySelectorAll("[data-inline-doubt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendDoubt(btn.getAttribute("data-inline-doubt"));
      });
    });

    container.querySelector("#td-bottom-ask-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = container.querySelector("#td-bottom-input");
      if (input?.value?.trim()) {
        sendDoubt(input.value);
      }
    });
  };

  draw();

  activeTopicDrawerStatusUnsub?.();
  activeTopicDrawerStatusUnsub = subscribeAskStatus((st) => {
    if (!container.isConnected || !container.querySelector("#td-mode-badge")) {
      activeTopicDrawerStatusUnsub?.();
      activeTopicDrawerStatusUnsub = null;
      return;
    }
    patchTopicDrawerStatus(container, st);
  });
}
