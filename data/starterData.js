/**
 * Starter demo conversations loaded ONLY on a brand-new browser session
 * (never overwrites user conversations, and removable anytime).
 */
export function buildStarterThreads(brandName) {
  const now = new Date().toISOString();
  return [
    {
      id: "demo-thread-rag",
      title: "Demo: Why start with RAG?",
      pinned: true,
      isDemoSeed: true,
      createdAt: now,
      updatedAt: now,
      context: {
        type: "concept",
        id: "rag",
        label: "RAG (Retrieval-Augmented Generation)",
      },
      messages: [
        {
          id: "demo-msg-1",
          role: "user",
          text: "Why should I learn RAG before fine-tuning?",
          createdAt: now,
        },
        {
          id: "demo-msg-2",
          role: "assistant",
          text: "Start with **RAG (Retrieval-Augmented Generation)** whenever your problem is missing facts, changing documents, or needing checkable citations.\n\n- **How RAG works:** Look up relevant passages from your own notes first, then pass them into the prompt so answers stay grounded.\n- **When fine-tuning waits:** Fine-tuning helps mostly with consistent style or narrow task formats *after* you have a strong baseline and clean evaluation set.\n- **Honest limit:** Poor chunking or missing passages can still cause mistakes—citations and eval checks remain essential.",
          createdAt: now,
          reasoningSteps: [
            "Scoped strictly to Doubts & Basics: RAG (concept:rag).",
            "Matched question focus: comparison against fine-tuning.",
            "Read structured fields: summary, whyItMatters, faqs.",
            "Mode: deterministic offline lookup — no live AI API calls.",
          ],
          followUps: [
            "Give me a relatable example",
            "Is this verified or draft?",
          ],
          citations: [
            {
              sourceTitle: "Basics Concept: RAG (Retrieval-Augmented Generation)",
              recordRef: "concept:rag",
              reviewStatus: "draft",
              fieldsUsed: ["summary", "whyItMatters", "faqs"],
              url: "https://huggingface.co/learn",
              urlLabel: "Hugging Face LLM Course",
            },
          ],
        },
      ],
    },
    {
      id: "demo-thread-step",
      title: "Demo: Stage 1 Python goal",
      pinned: false,
      isDemoSeed: true,
      createdAt: now,
      updatedAt: now,
      context: {
        type: "roadmap-step",
        id: "ai-s1-1",
        label: "Python essentials & virtual environments",
      },
      messages: [
        {
          id: "demo-msg-3",
          role: "user",
          text: "What should I build for this step?",
          createdAt: now,
        },
        {
          id: "demo-msg-4",
          role: "assistant",
          text: "Here is a focused mini-project for **Python essentials & virtual environments**:\n\n- **Build idea:** Write a CLI study tracker that reads/writes tasks to a local JSON file and handles invalid input cleanly.\n- **Next step afterward:** Once you can run a script cleanly inside a venv, learn Git so you never lose working versions.",
          createdAt: now,
          reasoningSteps: [
            "Scoped strictly to AI Engineer Step: Python essentials & virtual environments (roadmap-step:ai-s1-1).",
            "Matched question focus: mini-project suggestion.",
            "Read structured fields: projectIdea, nextStepHint.",
            "Mode: deterministic offline lookup — no live AI API calls.",
          ],
          followUps: [
            "What prerequisites do I need?",
            "Where does this information come from?",
          ],
          citations: [
            {
              sourceTitle: "Roadmap Step: Python essentials & virtual environments",
              recordRef: "roadmap-step:ai-s1-1",
              reviewStatus: "draft",
              fieldsUsed: ["projectIdea", "nextStepHint"],
              url: "https://docs.python.org/3/tutorial/",
              urlLabel: "Python 3 Official Tutorial",
            },
          ],
        },
      ],
    },
  ];
}
