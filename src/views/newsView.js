import { NEWS_INGESTION_STATUS, NEWS_ITEMS, NEWS_STATUS_META } from "../../data/news.js";
import { COMPANIES } from "../../data/companies.js";
import { ICONS, escapeHtml, renderSafeInlineText, safeExternalUrl } from "../utils/dom.js";
import { renderPublicVerifyNote, renderSourceLinks } from "../utils/trust.js";
import { renderEmptyState } from "../components/states.js";

const LEADS_STORAGE_KEY = "projects_news_leads_v1";
const STATUS_OVERRIDES_KEY = "projects_news_status_v1";

let activeTab = "confirmed"; // "confirmed" | "queue"
let filters = {
  search: "",
  topic: "all",
  company: "all",
  windowDays: "30", // "7" | "14" | "30" (NEVER allows > 30!)
  queueStatus: "all",
};

function todayUTC() {
  const now = new Date();
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

function parseISODateUTC(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ""))) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function daysAgoFromToday(dateStr) {
  const ts = parseISODateUTC(dateStr);
  if (ts === null) return Infinity;
  return Math.floor((todayUTC() - ts) / 86400000);
}

function isWithinRollingWindow(publishedDate, maxDays = 30) {
  const clampedMax = Math.min(30, Math.max(1, Number(maxDays) || 30));
  const age = daysAgoFromToday(publishedDate);
  // Strict: exclude future dates >1 day out and anything strictly older than rolling 30 days
  return age >= -1 && age <= clampedMax;
}

function readLocalJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson(key, val) {
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Storage full or unavailable
  }
}

function getAllNewsItems() {
  const customLeads = readLocalJson(LEADS_STORAGE_KEY, []);
  const overrides = readLocalJson(STATUS_OVERRIDES_KEY, {});
  const safeLeads = Array.isArray(customLeads) ? customLeads : [];
  return [...NEWS_ITEMS, ...safeLeads].map((item) => {
    const ov = overrides && overrides[item.id];
    if (ov && NEWS_STATUS_META[ov.reviewStatus]) {
      return {
        ...item,
        reviewStatus: ov.reviewStatus,
        lastVerifiedDate: ov.lastVerifiedDate ?? item.lastVerifiedDate,
      };
    }
    return item;
  });
}

function renderStatusBadge(status) {
  const meta = NEWS_STATUS_META[status] || NEWS_STATUS_META["new-lead"];
  return `<span class="badge ${meta.badgeClass}">${escapeHtml(meta.label)}</span>`;
}

function renderConfirmedCard(item) {
  const company = item.companyId ? COMPANIES.find((c) => c.id === item.companyId) : null;
  const age = daysAgoFromToday(item.publishedDate);
  const ageText = age <= 0 ? "Today" : age === 1 ? "1 day ago" : `${age} days ago`;

  return `
    <article class="v2-item-card">
      <div class="badge-row">
        ${renderStatusBadge(item.reviewStatus)}
        <span class="badge badge-accent">${escapeHtml(item.topic)}</span>
        <span class="small muted">${escapeHtml(item.organization)}</span>
      </div>
      <h3>${escapeHtml(item.headline)}</h3>
      <div class="v2-meta-line">
        <span>Published: <strong>${escapeHtml(item.publishedDate)}</strong> (${escapeHtml(ageText)})</span>
        <span>•</span>
        <span>Verified: <strong>${escapeHtml(item.lastVerifiedDate || "Not stated")}</strong></span>
      </div>
      <p class="v2-body-text">${renderSafeInlineText(item.summary)}</p>
      <div class="v2-why-box">
        <strong>Why it matters to students:</strong> ${escapeHtml(item.whyItMatters)}
      </div>
      ${
        item.nextStep
          ? `<p class="small" style="margin:0; color:var(--text-secondary);"><strong>Next step:</strong> ${escapeHtml(item.nextStep)}${
              item.relatedHref
                ? ` — <a href="${escapeHtml(item.relatedHref)}">${escapeHtml(item.relatedLabel || "Open in Project S")} →</a>`
                : ""
            }</p>`
          : ""
      }
      <div class="v2-card-footer">
        <div class="source-links">${renderSourceLinks(item.sources)}</div>
        ${
          company
            ? `<a href="#/companies/${escapeHtml(company.id)}" class="btn btn-sm">${escapeHtml(company.name)} profile</a>`
            : ""
        }
      </div>
    </article>
  `;
}

function renderQueueCard(item) {
  const inWindow = isWithinRollingWindow(item.publishedDate, 30);
  const windowNote = inWindow
    ? `<span class="badge badge-verified" title="Within rolling 30 days">Inside 30d window</span>`
    : `<span class="badge badge-neutral" title="Excluded from Confirmed main feed">Excluded (&gt;30 days old)</span>`;

  return `
    <article class="v2-item-card">
      <div class="badge-row">
        ${renderStatusBadge(item.reviewStatus)}
        ${item.isSampleData ? `<span class="badge badge-demo">Sample Data</span>` : ""}
        ${windowNote}
        <span class="small muted">${escapeHtml(item.leadSourceType || "Manual lead")}</span>
      </div>
      <h3>${escapeHtml(item.headline)}</h3>
      <div class="v2-meta-line">
        <span>${escapeHtml(item.organization)}</span>
        <span>•</span>
        <span>Topic: ${escapeHtml(item.topic)}</span>
        <span>•</span>
        <span>Original date: <strong>${escapeHtml(item.publishedDate || "Unknown")}</strong></span>
      </div>
      <p class="v2-body-text">${renderSafeInlineText(item.summary)}</p>
      <div class="v2-card-footer">
        <div class="source-links">${renderSourceLinks(item.sources)}</div>
        <div class="v2-review-actions" role="group" aria-label="Local review status for ${escapeHtml(item.headline)}">
          <button type="button" class="btn btn-sm" data-news-status="needs-verification" data-news-id="${escapeHtml(item.id)}">Needs verification</button>
          <button type="button" class="btn btn-sm" data-news-status="confirmed" data-news-id="${escapeHtml(item.id)}" ${!inWindow ? 'disabled title="Cannot surface items older than 30 days in main feed"' : ""}>Confirm</button>
          <button type="button" class="btn btn-sm" data-news-status="rejected" data-news-id="${escapeHtml(item.id)}">Reject</button>
        </div>
      </div>
    </article>
  `;
}

export function renderNewsView(container, { showToast } = {}) {
  const draw = () => {
    const allItems = getAllNewsItems();
    const confirmedIn30 = allItems.filter(
      (i) => i.reviewStatus === "confirmed" && isWithinRollingWindow(i.publishedDate, 30)
    );
    const topics = ["all", ...new Set(allItems.map((i) => i.topic).filter(Boolean))];
    const companies = ["all", ...new Set(allItems.map((i) => i.organization).filter(Boolean))];

    const mount = container.querySelector("#news-body-mount");
    if (!mount) return;

    container.querySelectorAll("[data-news-tab]").forEach((b) => {
      const on = b.getAttribute("data-news-tab") === activeTab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });

    if (activeTab === "confirmed") {
      const q = filters.search.trim().toLowerCase();
      const maxD = Math.min(30, Number(filters.windowDays) || 30);
      const visible = confirmedIn30
        .filter((item) => {
          if (!isWithinRollingWindow(item.publishedDate, maxD)) return false;
          if (filters.topic !== "all" && item.topic !== filters.topic) return false;
          if (filters.company !== "all" && item.organization !== filters.company) return false;
          if (!q) return true;
          return `${item.headline} ${item.organization} ${item.topic} ${item.summary} ${item.whyItMatters}`.toLowerCase().includes(q);
        })
        .sort((a, b) => String(b.publishedDate).localeCompare(String(a.publishedDate)));

      mount.innerHTML = `
        <div class="toolbar">
          <div class="search-field">
            ${ICONS.search}
            <label class="sr-only" for="news-search">Search confirmed news</label>
            <input id="news-search" class="input" type="search" placeholder="Search confirmed headlines, orgs, or topics..." value="${escapeHtml(filters.search)}" />
          </div>
          <select id="news-topic" class="select" aria-label="Filter by topic">
            ${topics.map((t) => `<option value="${escapeHtml(t)}" ${filters.topic === t ? "selected" : ""}>${t === "all" ? "All topics" : escapeHtml(t)}</option>`).join("")}
          </select>
          <select id="news-company" class="select" aria-label="Filter by organization">
            ${companies.map((c) => `<option value="${escapeHtml(c)}" ${filters.company === c ? "selected" : ""}>${c === "all" ? "All organizations" : escapeHtml(c)}</option>`).join("")}
          </select>
          <select id="news-days" class="select" aria-label="Filter by date window (max 30 days)">
            <option value="30" ${filters.windowDays === "30" ? "selected" : ""}>Last 30 days</option>
            <option value="14" ${filters.windowDays === "14" ? "selected" : ""}>Last 14 days</option>
            <option value="7" ${filters.windowDays === "7" ? "selected" : ""}>Last 7 days</option>
          </select>
        </div>

        <p class="result-count">${visible.length} confirmed item${visible.length === 1 ? "" : "s"} published within the last ${maxD} days (older items strictly excluded)</p>

        ${
          visible.length === 0
            ? renderEmptyState({
                title: "No confirmed news in this window",
                message:
                  "Project S never fills the feed with older background stories or unverified social posts. Try widening to Last 30 days, clearing filters, or reviewing leads inside the Review Queue tab.",
                actionLabel: "Open Review Queue",
                actionAttr: `id="news-empty-queue-btn"`,
              })
            : `<div class="v2-card-grid">${visible.map(renderConfirmedCard).join("")}</div>`
        }
      `;

      mount.querySelector("#news-search")?.addEventListener("input", (e) => {
        filters.search = e.target.value;
        draw();
      });
      mount.querySelector("#news-topic")?.addEventListener("change", (e) => {
        filters.topic = e.target.value;
        draw();
      });
      mount.querySelector("#news-company")?.addEventListener("change", (e) => {
        filters.company = e.target.value;
        draw();
      });
      mount.querySelector("#news-days")?.addEventListener("change", (e) => {
        filters.windowDays = e.target.value;
        draw();
      });
      mount.querySelector("#news-empty-queue-btn")?.addEventListener("click", () => {
        activeTab = "queue";
        draw();
      });
      return;
    }

    // Review Queue + Manual Lead submission form
    const queueItems = allItems
      .filter((item) => filters.queueStatus === "all" || item.reviewStatus === filters.queueStatus)
      .sort((a, b) => String(b.publishedDate || "").localeCompare(String(a.publishedDate || "")));

    mount.innerHTML = `
      <form class="v2-lead-form" id="news-lead-form">
        <div>
          <h3 style="margin:0 0 0.2rem; font-size:0.98rem;">Add a news lead manually (local browser review queue)</h3>
          <p class="small muted" style="margin:0;">Social posts from X, Reddit, or Hacker News are stored as <strong>New lead</strong> only—never auto-confirmed. Saved locally in your browser; requires human check against an official primary source.</p>
        </div>
        <div class="v2-form-row">
          <div class="v2-field">
            <label for="lead-headline">Headline *</label>
            <input id="lead-headline" required placeholder="e.g. Official library v2.0 release" />
          </div>
          <div class="v2-field">
            <label for="lead-url">Source URL (https://) *</label>
            <input id="lead-url" type="url" required placeholder="https://..." />
          </div>
        </div>
        <div class="v2-form-row">
          <div class="v2-field">
            <label for="lead-org">Company / Organization *</label>
            <input id="lead-org" required placeholder="e.g. PyTorch, Google, GitHub" />
          </div>
          <div class="v2-field">
            <label for="lead-date">Original publication date *</label>
            <input id="lead-date" type="date" required />
          </div>
        </div>
        <div class="v2-form-row">
          <div class="v2-field">
            <label for="lead-topic">Topic</label>
            <select id="lead-topic">
              <option>AI &amp; ML</option>
              <option>Cloud &amp; Infra</option>
              <option>Software Engineering</option>
              <option>Developer Tools</option>
              <option>Research</option>
            </select>
          </div>
          <div class="v2-field">
            <label for="lead-source-type">Lead source type</label>
            <select id="lead-source-type">
              <option>Official blog / release note</option>
              <option>X / Twitter lead (unverified)</option>
              <option>Reddit discussion (unverified)</option>
              <option>Hacker News lead (unverified)</option>
              <option>Other source</option>
            </select>
          </div>
        </div>
        <div class="v2-field">
          <label for="lead-summary">Short note / summary (original wording)</label>
          <textarea id="lead-summary" rows="2" placeholder="What happened and why students should care..."></textarea>
        </div>
        <div style="display:flex; justify-content:flex-end;">
          <button type="submit" class="btn btn-primary btn-sm">Add as New lead</button>
        </div>
      </form>

      <div class="category-pill-bar" role="group" aria-label="Filter queue by review status">
        ${["all", "new-lead", "needs-verification", "confirmed", "rejected"]
          .map((st) => {
            const label = st === "all" ? "All items" : NEWS_STATUS_META[st].label;
            const count = st === "all" ? allItems.length : allItems.filter((i) => i.reviewStatus === st).length;
            return `<button type="button" class="cat-filter-pill ${filters.queueStatus === st ? "is-active" : ""}" data-queue-filter="${st}">${escapeHtml(label)} <span>${count}</span></button>`;
          })
          .join("")}
      </div>

      <div class="v2-card-grid">${queueItems.map(renderQueueCard).join("")}</div>
    `;

    mount.querySelectorAll("[data-queue-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.queueStatus = btn.getAttribute("data-queue-filter");
        draw();
      });
    });

    mount.querySelectorAll("[data-news-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-news-id");
        const nextStatus = btn.getAttribute("data-news-status");
        const overrides = readLocalJson(STATUS_OVERRIDES_KEY, {});
        const isoToday = new Date().toISOString().slice(0, 10);
        overrides[id] = {
          reviewStatus: nextStatus,
          lastVerifiedDate: nextStatus === "confirmed" ? isoToday : null,
        };
        writeLocalJson(STATUS_OVERRIDES_KEY, overrides);
        showToast?.(`Marked as ${NEWS_STATUS_META[nextStatus].label} (local review).`);
        draw();
      });
    });

    mount.querySelector("#news-lead-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const headline = mount.querySelector("#lead-headline").value.trim();
      const rawUrl = mount.querySelector("#lead-url").value.trim();
      const safeUrl = safeExternalUrl(rawUrl);
      if (!safeUrl) {
        showToast?.("Please enter a valid https:// or http:// source URL.");
        return;
      }
      const org = mount.querySelector("#lead-org").value.trim();
      const pubDate = mount.querySelector("#lead-date").value;
      const topic = mount.querySelector("#lead-topic").value;
      const leadSourceType = mount.querySelector("#lead-source-type").value;
      const summary = mount.querySelector("#lead-summary").value.trim() || "Added manually for human source verification.";

      const customLeads = readLocalJson(LEADS_STORAGE_KEY, []);
      customLeads.push({
        id: `manual-${Date.now()}`,
        headline,
        organization: org,
        companyId: null,
        topic,
        leadSourceType,
        publishedDate: pubDate,
        lastVerifiedDate: null,
        reviewStatus: "new-lead",
        summary,
        whyItMatters: "Pending human verification before surfacing in the main Confirmed student feed.",
        nextStep: "Open the attached primary source and verify publication date and claims.",
        relatedHref: null,
        relatedLabel: null,
        sources: [{ label: "Submitted source", url: safeUrl }],
      });
      writeLocalJson(LEADS_STORAGE_KEY, customLeads);
      showToast?.("Saved locally as New lead (requires human verification).");
      draw();
    });
  };

  container.innerHTML = `
    <div class="v2-wrap">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Explore more • Rolling 30-Day Window</p>
          <h1>Industry News</h1>
          <p class="page-subtitle">Confirmed AI, cloud, software, and research updates published strictly within the last 30 days—with original dates, why they matter, and primary sources.</p>
        </div>
      </div>

      <div class="callout callout-info" style="margin-bottom:1rem;">
        ${ICONS.info}
        <div>
          <strong>Human review required • Automatic ingestion not configured</strong>
          <p>${escapeHtml(NEWS_INGESTION_STATUS.note)} Project S does not auto fact-check news or scrape social feeds.</p>
        </div>
      </div>

      <div class="v2-tabs" role="tablist" aria-label="News view">
        <button type="button" class="v2-tab-btn" role="tab" data-news-tab="confirmed">Confirmed Feed (Last 30 Days)</button>
        <button type="button" class="v2-tab-btn" role="tab" data-news-tab="queue">Review Queue &amp; Add Lead</button>
      </div>

      <div id="news-body-mount"></div>
      ${renderPublicVerifyNote()}
    </div>
  `;

  container.querySelectorAll("[data-news-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.getAttribute("data-news-tab");
      draw();
    });
  });

  draw();
}
