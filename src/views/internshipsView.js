import { INTERNSHIPS, INTERNSHIP_STATUS_META } from "../../data/internships.js";
import { COMPANIES } from "../../data/companies.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { ICONS, escapeHtml, safeExternalUrl } from "../utils/dom.js";
import { renderEmptyState } from "../components/states.js";

let filters = {
  search: "",
  company: "all",
  topic: "all",
  location: "all",
  workMode: "all",
  eligibility: "all",
  stipend: "all",
  deadline: "all", // "all" | "has-deadline" | "rolling"
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function isExpired(item) {
  if (item.listingStatus === "expired") return true;
  if (item.deadline && /^\d{4}-\d{2}-\d{2}$/.test(item.deadline)) {
    return item.deadline < todayISO();
  }
  return false;
}

function formatWorkMode(m) {
  if (m === "remote") return "Remote";
  if (m === "hybrid") return "Hybrid";
  if (m === "onsite") return "Onsite";
  return "Not stated";
}

function formatStipend(item) {
  if (item.stipendStatus === "paid") {
    return item.stipendAmount ? `Paid (${item.stipendAmount})` : "Paid (amount not stated)";
  }
  if (item.stipendStatus === "unpaid") return "Unpaid";
  return "Not stated on portal";
}

export function renderInternshipsView(container) {
  // Strictly hide expired opportunities from the active directory
  const activeListings = INTERNSHIPS.filter((i) => !isExpired(i));
  const hiddenExpiredCount = INTERNSHIPS.length - activeListings.length;

  const companyOpts = ["all", ...new Set(activeListings.map((i) => i.companyId))];
  const topicOpts = ["all", ...new Set(activeListings.map((i) => i.topic))];
  const locationOpts = ["all", ...new Set(activeListings.map((i) => i.location))];
  const eligOpts = ["all", "Undergrad / B.Tech", "Master's / PhD", "Check portal"];

  const draw = () => {
    const q = filters.search.trim().toLowerCase();
    const visible = activeListings.filter((item) => {
      const co = COMPANIES.find((c) => c.id === item.companyId);
      if (filters.company !== "all" && item.companyId !== filters.company) return false;
      if (filters.topic !== "all" && item.topic !== filters.topic) return false;
      if (filters.location !== "all" && item.location !== filters.location) return false;
      if (filters.workMode !== "all" && item.workMode !== filters.workMode) return false;
      if (filters.stipend !== "all" && item.stipendStatus !== filters.stipend) return false;
      if (filters.deadline === "has-deadline" && !item.deadline) return false;
      if (filters.deadline === "rolling" && item.deadline) return false;
      if (filters.eligibility !== "all") {
        const elLow = item.eligibility.toLowerCase();
        if (filters.eligibility === "Undergrad / B.Tech" && !/(bs|bachelor|b\.tech|undergrad|final|penultimate)/.test(elLow)) return false;
        if (filters.eligibility === "Master's / PhD" && !/(ms|master|m\.tech|phd|graduate)/.test(elLow)) return false;
        if (filters.eligibility === "Check portal" && !elLow.includes("check")) return false;
      }
      if (!q) return true;
      return `${co?.name || ""} ${item.role} ${item.topic} ${item.location} ${item.eligibility} ${item.notes}`.toLowerCase().includes(q);
    });

    const countEl = container.querySelector("#intern-count");
    if (countEl) {
      countEl.textContent = `${visible.length} of ${activeListings.length} active Dream Company pathways shown${hiddenExpiredCount > 0 ? ` (${hiddenExpiredCount} expired hidden)` : ""}`;
    }

    const mount = container.querySelector("#intern-grid-mount");
    if (!mount) return;
    if (visible.length === 0) {
      mount.innerHTML = renderEmptyState({
        title: "No internship pathways match",
        message: "Clear filters to inspect all active Dream Company student portals.",
        actionLabel: "Reset filters",
        actionAttr: `id="intern-reset-btn"`,
      });
      mount.querySelector("#intern-reset-btn")?.addEventListener("click", () => {
        filters = {
          search: "",
          company: "all",
          topic: "all",
          location: "all",
          workMode: "all",
          eligibility: "all",
          stipend: "all",
          deadline: "all",
        };
        ["#intern-search", "#intern-company", "#intern-topic", "#intern-loc", "#intern-mode", "#intern-elig", "#intern-stipend", "#intern-deadline"].forEach((sel, idx) => {
          const el = container.querySelector(sel);
          if (el) el.value = idx === 0 ? "" : "all";
        });
        draw();
      });
      return;
    }

    mount.innerHTML = `<div class="v2-card-grid">${visible
      .map((item) => {
        const co = COMPANIES.find((c) => c.id === item.companyId);
        const stMeta = INTERNSHIP_STATUS_META[item.listingStatus] || INTERNSHIP_STATUS_META["needs-review"];
        const appUrl = safeExternalUrl(item.applicationUrl);
        const secUrl = item.secondaryUrl ? safeExternalUrl(item.secondaryUrl) : null;
        const linkKindLabel =
          item.linkKind === "filtered-search"
            ? "India intern filter"
            : item.linkKind === "program-page"
            ? "Direct program page"
            : "Official jobs board";
        const btnLabel = item.applyLabel || "Apply on official site";
        const rmLinks = (item.relatedRoadmapIds || [])
          .map((rid) => ROADMAPS.find((r) => r.id === rid))
          .filter(Boolean);

        return `
          <article class="v2-item-card">
            <div class="badge-row">
              <span class="badge ${stMeta.badgeClass}">${escapeHtml(stMeta.label)}</span>
              <span class="badge badge-accent">${escapeHtml(item.topic)}</span>
              <span class="badge badge-neutral">${escapeHtml(linkKindLabel)}</span>
            </div>
            <h3>${escapeHtml(co?.name || item.companyId)} — ${escapeHtml(item.role)}</h3>
            <p class="v2-body-text">${escapeHtml(item.notes)}</p>
            <div class="v2-kv-grid">
              <div class="v2-kv-item"><span>Eligibility</span><strong>${escapeHtml(item.eligibility)}</strong></div>
              <div class="v2-kv-item"><span>Location</span><strong>${escapeHtml(item.location)}</strong></div>
              <div class="v2-kv-item"><span>Work mode</span><strong>${escapeHtml(formatWorkMode(item.workMode))}</strong></div>
              <div class="v2-kv-item"><span>Stipend</span><strong>${escapeHtml(formatStipend(item))}</strong></div>
              <div class="v2-kv-item"><span>Deadline</span><strong>${escapeHtml(item.deadline || "Check official portal")}</strong></div>
              <div class="v2-kv-item"><span>Last checked</span><strong>${escapeHtml(item.lastCheckedDate || "Not checked")}</strong></div>
            </div>
            <div class="v2-link-row">
              <span class="small muted">Prep roadmaps:</span>
              ${rmLinks
                .map((r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="btn btn-sm">${escapeHtml(r.shortTitle)}</a>`)
                .join("")}
            </div>
            <div class="v2-card-footer">
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.85rem;">
                ${
                  co
                    ? `<a href="#/companies/${escapeHtml(co.id)}" class="small">${escapeHtml(co.name)} Dream Company profile →</a>`
                    : ""
                }
                ${
                  secUrl && item.secondaryLabel
                    ? `<a href="${escapeHtml(secUrl)}" target="_blank" rel="noopener noreferrer" class="small" style="color:var(--text-muted);">${escapeHtml(item.secondaryLabel)} ${ICONS.external}</a>`
                    : ""
                }
              </div>
              ${
                appUrl
                  ? `<a href="${escapeHtml(appUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(btnLabel)} ${ICONS.external}</a>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("")}</div>`;
  };

  container.innerHTML = `
    <div class="v2-wrap">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Explore more • Dream Companies Only</p>
          <h1>Internships at Dream Companies</h1>
          <p class="page-subtitle">Student internship portals exclusively for companies already inside Dream Companies—linking directly to official application pages with zero invented deadlines or stipends.</p>
        </div>
      </div>

      <div class="callout callout-info" style="margin-bottom:1rem;">
        ${ICONS.info}
        <div>
          <strong>Not affiliated • No applications submitted here</strong>
          <p>Project S never collects personal student info or submits applications. Because live requisitions change daily without an authorized API feed, listings whose exact live opening/stipend/deadline cannot be confirmed are honestly labeled <strong>Needs review</strong>. Expired listings are hidden automatically.</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="intern-search">Search internships</label>
          <input id="intern-search" class="input" type="search" placeholder="Search company, role, skill, or city..." value="${escapeHtml(filters.search)}" />
        </div>
      </div>

      <div class="v2-filter-grid">
        <select id="intern-company" class="select" aria-label="Filter by company">
          ${companyOpts
            .map((cid) => {
              const co = COMPANIES.find((c) => c.id === cid);
              return `<option value="${escapeHtml(cid)}" ${filters.company === cid ? "selected" : ""}>${cid === "all" ? "All Dream Companies" : escapeHtml(co?.name || cid)}</option>`;
            })
            .join("")}
        </select>
        <select id="intern-topic" class="select" aria-label="Filter by role or topic">
          ${topicOpts.map((t) => `<option value="${escapeHtml(t)}" ${filters.topic === t ? "selected" : ""}>${t === "all" ? "All topics" : escapeHtml(t)}</option>`).join("")}
        </select>
        <select id="intern-loc" class="select" aria-label="Filter by location">
          ${locationOpts.map((l) => `<option value="${escapeHtml(l)}" ${filters.location === l ? "selected" : ""}>${l === "all" ? "All locations" : escapeHtml(l)}</option>`).join("")}
        </select>
        <select id="intern-mode" class="select" aria-label="Filter by work mode">
          <option value="all" ${filters.workMode === "all" ? "selected" : ""}>All work modes</option>
          <option value="remote" ${filters.workMode === "remote" ? "selected" : ""}>Remote</option>
          <option value="hybrid" ${filters.workMode === "hybrid" ? "selected" : ""}>Hybrid</option>
          <option value="onsite" ${filters.workMode === "onsite" ? "selected" : ""}>Onsite</option>
          <option value="not-stated" ${filters.workMode === "not-stated" ? "selected" : ""}>Not stated</option>
        </select>
        <select id="intern-elig" class="select" aria-label="Filter by eligibility">
          ${eligOpts.map((e) => `<option value="${escapeHtml(e)}" ${filters.eligibility === e ? "selected" : ""}>${e === "all" ? "All eligibility" : escapeHtml(e)}</option>`).join("")}
        </select>
        <select id="intern-stipend" class="select" aria-label="Filter by stipend status">
          <option value="all" ${filters.stipend === "all" ? "selected" : ""}>All stipend statuses</option>
          <option value="paid" ${filters.stipend === "paid" ? "selected" : ""}>Paid</option>
          <option value="unpaid" ${filters.stipend === "unpaid" ? "selected" : ""}>Unpaid</option>
          <option value="not-stated" ${filters.stipend === "not-stated" ? "selected" : ""}>Not stated</option>
        </select>
        <select id="intern-deadline" class="select" aria-label="Filter by deadline">
          <option value="all" ${filters.deadline === "all" ? "selected" : ""}>All deadlines</option>
          <option value="has-deadline" ${filters.deadline === "has-deadline" ? "selected" : ""}>Has fixed deadline</option>
          <option value="rolling" ${filters.deadline === "rolling" ? "selected" : ""}>Check portal / rolling</option>
        </select>
      </div>

      <p class="result-count" id="intern-count"></p>
      <div id="intern-grid-mount"></div>
    </div>
  `;

  const bind = (sel, key, evt = "change") => {
    container.querySelector(sel)?.addEventListener(evt, (e) => {
      filters[key] = e.target.value;
      draw();
    });
  };
  bind("#intern-search", "search", "input");
  bind("#intern-company", "company");
  bind("#intern-topic", "topic");
  bind("#intern-loc", "location");
  bind("#intern-mode", "workMode");
  bind("#intern-elig", "eligibility");
  bind("#intern-stipend", "stipend");
  bind("#intern-deadline", "deadline");

  draw();
}
