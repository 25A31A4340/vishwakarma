import { COMPANIES, COMPANY_FOCUS_AREAS } from "../../data/companies.js";
import { COMPANY_DETAILS } from "../../data/companyDetails.js";
import { COMPANY_EXTENDED } from "../../data/companyExtended.js";
import { INTERNSHIPS } from "../../data/internships.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { CONCEPTS } from "../../data/concepts.js";
import { ICONS, escapeHtml, formatCheckDate, renderSafeInlineText, safeExternalUrl } from "../utils/dom.js";
import { renderPublicVerifyNote } from "../utils/trust.js";
import { renderEmptyState, renderErrorState } from "../components/states.js";

const INDIA_HUB_OPTIONS = [
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Mumbai",
  "Gurugram",
  "Noida",
  "Kolkata",
  "Kochi",
  "Coimbatore",
  "Tenkasi",
  "Delhi NCR",
];

const QUICK_SEARCH_CHIPS = [
  "UPI",
  "CUDA",
  "SaaS",
  "Quick Commerce",
  "Indic LLM",
  "5G",
  "Database",
  "Consulting",
  "GRiD",
  "GSoC",
  "CodeVita",
  "Springboard",
];

let filterState = {
  search: "",
  focus: "all",
  hub: "all",
  roadmap: "all",
};

function buildSearchBlob(company, det, ext) {
  return [
    company.name,
    company.summary,
    company.focusArea,
    ...(company.roleTypes || []),
    ...(company.exploreSkills || []),
    det?.founded || "",
    det?.indiaHubs || "",
    ...(det?.products || []),
    det?.howTheyMakeMoney || "",
    ...(det?.engineeringThemes || []),
    det?.interviewFocus || "",
    det?.whyStudentsTarget || "",
    ext?.companyType || "",
    ...(ext?.techStack || []),
    ...(ext?.studentPrograms || []),
    ...(ext?.entryPaths || []),
    ...(ext?.peers || []),
    ...(ext?.searchKeywords || []),
    ...(ext?.quickFacts || []),
    ext?.engBlogLabel || "",
  ]
    .join(" ")
    .toLowerCase();
}

function getMatchHint(company, det, ext, q) {
  if (!q || q.length < 2) return null;
  if (company.name.toLowerCase().includes(q)) return null;

  const findInList = (label, list) => {
    const hit = (list || []).find((item) => item.toLowerCase().includes(q));
    return hit ? `${label}: ${hit}` : null;
  };

  return (
    findInList("Product", det?.products) ||
    findInList("Tech stack", ext?.techStack) ||
    findInList("Program", ext?.studentPrograms) ||
    findInList("Peer", ext?.peers) ||
    findInList("Role", company.roleTypes) ||
    findInList("Keyword", ext?.searchKeywords) ||
    (det?.indiaHubs?.toLowerCase().includes(q) ? `Hub match` : null) ||
    (ext?.companyType?.toLowerCase().includes(q) ? `Type: ${ext.companyType}` : null) ||
    (det?.howTheyMakeMoney?.toLowerCase().includes(q) ? `Business model match` : null) ||
    null
  );
}

export function renderCompaniesView(container, { companyId = null, openAskDrawer }) {
  if (!companyId) {
    renderCompanyDirectory(container, { openAskDrawer });
    return;
  }
  const company = COMPANIES.find((c) => c.id === companyId);
  if (!company) {
    container.innerHTML = renderErrorState({
      title: "Company profile not found",
      message: `No company matches "${companyId}" in Project S v3.0.`,
      backHref: "#/companies",
      backLabel: "Back to Dream Companies",
    });
    return;
  }
  renderCompanyDetail(container, company, { openAskDrawer });
}

function renderCompanyDirectory(container, { openAskDrawer }) {
  const drawList = () => {
    const q = filterState.search.trim().toLowerCase();
    const filtered = COMPANIES.filter((c) => {
      if (filterState.focus !== "all" && c.focusArea !== filterState.focus) return false;
      if (filterState.roadmap !== "all" && !c.relatedRoadmapIds.includes(filterState.roadmap)) {
        return false;
      }
      const det = COMPANY_DETAILS[c.id];
      const ext = COMPANY_EXTENDED[c.id];
      if (filterState.hub !== "all") {
        const hubHay = `${det?.indiaHubs || ""} ${(ext?.searchKeywords || []).join(" ")}`.toLowerCase();
        if (!hubHay.includes(filterState.hub.toLowerCase())) return false;
      }
      if (!q) return true;
      return buildSearchBlob(c, det, ext).includes(q);
    });

    const countEl = container.querySelector("#companies-count");
    if (countEl) {
      countEl.textContent = `${filtered.length} of ${COMPANIES.length} draft profiles${
        q ? ` matching "${filterState.search.trim()}"` : ""
      }`;
    }

    container.querySelectorAll("[data-focus-pill]").forEach((btn) => {
      const active = btn.getAttribute("data-focus-pill") === filterState.focus;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    container.querySelectorAll("[data-quick-chip]").forEach((btn) => {
      const active = btn.getAttribute("data-quick-chip").toLowerCase() === q;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const wrap = container.querySelector("#companies-list");
    if (!wrap) return;

    if (filtered.length === 0) {
      wrap.innerHTML = renderEmptyState({
        title: "No companies match your search",
        message: "Try searching another product, city, tech skill (SQL, CUDA, Java), program (GRiD, GSoC), or clearing filters.",
        actionLabel: "Clear filters",
        actionAttr: `id="companies-clear-btn"`,
      });
      wrap.querySelector("#companies-clear-btn")?.addEventListener("click", () => {
        filterState = { search: "", focus: "all", hub: "all", roadmap: "all" };
        container.querySelector("#companies-search").value = "";
        container.querySelector("#companies-focus").value = "all";
        container.querySelector("#companies-hub").value = "all";
        container.querySelector("#companies-roadmap").value = "all";
        drawList();
      });
      return;
    }

    wrap.innerHTML = `<div class="editorial-dir-grid">${filtered
      .map((c) => {
        const careerHref = safeExternalUrl(c.careerUrl);
        const det = COMPANY_DETAILS[c.id];
        const ext = COMPANY_EXTENDED[c.id];
        const matchHint = getMatchHint(c, det, ext, q);
        return `
          <article class="editorial-card">
            <div class="editorial-card-meta">
              <span class="status-tiny-dot is-${escapeHtml(c.reviewStatus)}" aria-hidden="true"></span>
              <span>${escapeHtml(c.focusArea)}</span>
              ${det?.founded ? `<span>·</span><span>${escapeHtml(det.founded.split("•")[0].trim())}</span>` : ""}
              <span>·</span>
              <span>Draft</span>
            </div>
            <h2><a href="#/companies/${escapeHtml(c.id)}" style="color:inherit; text-decoration:none;">${escapeHtml(c.name)}</a></h2>
            ${
              matchHint
                ? `<div style="margin:0.15rem 0 0.2rem;"><span class="badge badge-accent" style="font-size:0.72rem;">${escapeHtml(matchHint)}</span></div>`
                : ""
            }
            <p>${escapeHtml(c.summary)}</p>
            ${
              det?.products?.length
                ? `<p class="small muted" style="margin:0.1rem 0 0;"><strong>Key products:</strong> ${escapeHtml(det.products.slice(0, 4).join(" • "))}</p>`
                : ""
            }
            ${
              ext?.techStack?.length
                ? `<p class="small muted" style="margin:0.1rem 0 0;"><strong>Ecosystem:</strong> ${escapeHtml(ext.techStack.slice(0, 4).join(" · "))}</p>`
                : ""
            }
            <div class="article-links-row" style="margin-top:0.2rem;">
              ${c.relatedRoadmapIds
                .map((rid) => {
                  const rm = ROADMAPS.find((r) => r.id === rid);
                  return rm
                    ? `<a href="#/roadmaps/${escapeHtml(rm.id)}" class="article-quiet-pill" style="font-size:0.73rem; padding:0.2rem 0.56rem;">${escapeHtml(rm.shortTitle)}</a>`
                    : "";
                })
                .join("")}
            </div>
            <div class="editorial-card-foot">
              <a href="#/companies/${escapeHtml(c.id)}" style="font-weight:600;">Explore profile →</a>
              <div style="display:flex; gap:0.55rem; align-items:center;">
                <button type="button" class="msg-act-btn" data-ask-company="${escapeHtml(c.id)}" data-ask-label="${escapeHtml(c.name)}">${ICONS.ask} Ask</button>
                ${
                  careerHref
                    ? `<a href="${escapeHtml(careerHref)}" target="_blank" rel="noopener noreferrer" class="small">Portal ${ICONS.external}</a>`
                    : ""
                }
              </div>
            </div>
          </article>`;
      })
      .join("")}</div>`;

    wrap.querySelectorAll("[data-ask-company]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openAskDrawer({
          type: "company",
          id: btn.getAttribute("data-ask-company"),
          label: btn.getAttribute("data-ask-label"),
        });
      });
    });
  };

  container.innerHTML = `
    <div style="max-width:960px; margin:0 auto;">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Connect Roles to Learning</p>
          <h1>Dream Companies</h1>
          <p class="page-subtitle">
            Search across companies, products, Indian cities, tech stacks, student programs, peers, and domains—linked to official career &amp; engineering portals.
          </p>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="companies-search">Search companies</label>
          <input id="companies-search" class="input" type="search" placeholder="Search company, city, stack, or domain…" value="${escapeHtml(filterState.search)}" />
        </div>
        <label class="sr-only" for="companies-focus">Filter by focus area</label>
        <select id="companies-focus" class="select">
          <option value="all">All focus areas</option>
          ${COMPANY_FOCUS_AREAS.map((f) => `<option value="${escapeHtml(f)}" ${filterState.focus === f ? "selected" : ""}>${escapeHtml(f)}</option>`).join("")}
        </select>
        <label class="sr-only" for="companies-hub">Filter by India city hub</label>
        <select id="companies-hub" class="select">
          <option value="all">All India hubs</option>
          ${INDIA_HUB_OPTIONS.map((h) => `<option value="${escapeHtml(h)}" ${filterState.hub === h ? "selected" : ""}>${escapeHtml(h)}</option>`).join("")}
        </select>
        <label class="sr-only" for="companies-roadmap">Filter by roadmap</label>
        <select id="companies-roadmap" class="select">
          <option value="all">All roadmaps</option>
          ${ROADMAPS.map((r) => `<option value="${escapeHtml(r.id)}" ${filterState.roadmap === r.id ? "selected" : ""}>${escapeHtml(r.shortTitle)}</option>`).join("")}
        </select>
      </div>

      <div class="category-pill-bar" role="group" aria-label="Quick focus area filter">
        <button type="button" class="cat-filter-pill ${filterState.focus === "all" ? "is-active" : ""}" data-focus-pill="all" aria-pressed="${filterState.focus === "all"}">All <span>${COMPANIES.length}</span></button>
        ${COMPANY_FOCUS_AREAS.map((f) => {
          const n = COMPANIES.filter((c) => c.focusArea === f).length;
          return `<button type="button" class="cat-filter-pill ${filterState.focus === f ? "is-active" : ""}" data-focus-pill="${escapeHtml(f)}" aria-pressed="${filterState.focus === f}">${escapeHtml(f)} <span>${n}</span></button>`;
        }).join("")}
      </div>

      <div class="category-pill-bar" role="group" aria-label="Quick search topics" style="margin-top:-0.25rem;">
        <span class="small muted" style="align-self:center; margin-right:0.2rem;">Try searching:</span>
        ${QUICK_SEARCH_CHIPS.map(
          (chip) =>
            `<button type="button" class="cat-filter-pill" data-quick-chip="${escapeHtml(chip)}" aria-pressed="false" style="font-size:0.75rem; padding:0.22rem 0.62rem;">${escapeHtml(chip)}</button>`
        ).join("")}
      </div>

      <p class="result-count" id="companies-count"></p>
      <div id="companies-list"></div>
      ${renderPublicVerifyNote()}
    </div>
  `;

  container.querySelectorAll("[data-focus-pill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.focus = btn.getAttribute("data-focus-pill");
      const sel = container.querySelector("#companies-focus");
      if (sel) sel.value = filterState.focus;
      drawList();
    });
  });

  container.querySelectorAll("[data-quick-chip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-quick-chip");
      const next = filterState.search.trim().toLowerCase() === val.toLowerCase() ? "" : val;
      filterState.search = next;
      const inp = container.querySelector("#companies-search");
      if (inp) inp.value = next;
      drawList();
    });
  });

  container.querySelector("#companies-search")?.addEventListener("input", (e) => {
    filterState.search = e.target.value;
    drawList();
  });
  container.querySelector("#companies-focus")?.addEventListener("change", (e) => {
    filterState.focus = e.target.value;
    drawList();
  });
  container.querySelector("#companies-hub")?.addEventListener("change", (e) => {
    filterState.hub = e.target.value;
    drawList();
  });
  container.querySelector("#companies-roadmap")?.addEventListener("change", (e) => {
    filterState.roadmap = e.target.value;
    drawList();
  });

  drawList();
}

function renderCompanyDetail(container, company, { openAskDrawer }) {
  const careerHref = safeExternalUrl(company.careerUrl);
  const secondaryHref = safeExternalUrl(company.secondarySourceUrl);
  const details = COMPANY_DETAILS[company.id] || null;
  const ext = COMPANY_EXTENDED[company.id] || null;
  const engBlogHref = safeExternalUrl(ext?.engBlogUrl);
  const programHref = safeExternalUrl(ext?.programUrl);
  const internshipMatch = INTERNSHIPS.find((i) => i.companyId === company.id) || null;
  const linkedAlgo = details?.linkedAlgoId ? ALGORITHMS.find((a) => a.id === details.linkedAlgoId) : null;
  const linkedVision = details?.linkedVisionId ? VISION_JOURNEYS.find((v) => v.id === details.linkedVisionId) : null;
  const roadmaps = company.relatedRoadmapIds
    .map((id) => ROADMAPS.find((r) => r.id === id))
    .filter(Boolean);
  const concepts = company.relatedConceptIds
    .map((id) => CONCEPTS.find((c) => c.id === id))
    .filter(Boolean);

  container.innerHTML = `
    <article class="article-wrap">
      <div class="article-meta-bar">
        <nav class="article-crumb" aria-label="Breadcrumb">
          <a href="#/">Home</a><span>/</span><a href="#/companies">Dream Companies</a><span>/</span><span>${escapeHtml(company.name)}</span>
        </nav>
        <div class="btn-row">
          <button type="button" class="article-quiet-pill" id="company-ask-btn">${ICONS.ask} Ask about this</button>
          ${
            careerHref
              ? `<a href="${escapeHtml(careerHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Official Portal ${ICONS.external}</a>`
              : ""
          }
        </div>
      </div>

      <h1 class="article-title">${escapeHtml(company.name)}</h1>
      <p class="article-lead">${escapeHtml(company.summary)}</p>

      <div class="article-tags">
        <span class="article-tag-item">
          <span class="status-tiny-dot is-${escapeHtml(company.reviewStatus)}" aria-hidden="true"></span>
          <strong>Draft</strong>
          <span>(${escapeHtml(formatCheckDate(company.lastCheckedDate, company.reviewStatus))})</span>
        </span>
        <span>·</span>
        <span>${escapeHtml(company.focusArea)}</span>
        ${ext?.companyType ? `<span>·</span><span>${escapeHtml(ext.companyType)}</span>` : ""}
        ${details?.founded ? `<span>·</span><span>${escapeHtml(details.founded)}</span>` : ""}
      </div>

      <div class="article-example" style="border-left-color:#f59e0b; margin-bottom:1.5rem;">
        <strong>Honesty note:</strong> ${escapeHtml(company.trustNote)} ${escapeHtml(company.indiaPresenceNote)}
      </div>

      ${
        details
          ? `
        <div class="v3-insight-grid" style="margin-top:0; margin-bottom:1.5rem;">
          <section class="v3-insight-box">
            <h3>India office hubs to check</h3>
            <p>${escapeHtml(details.indiaHubs)}</p>
          </section>
          <section class="v3-insight-box">
            <h3>Why students target ${escapeHtml(company.name)}</h3>
            <p>${escapeHtml(details.whyStudentsTarget)}</p>
          </section>
        </div>

        <section class="article-section">
          <h2>Flagship products &amp; platforms</h2>
          <div class="article-links-row">
            ${details.products.map((p) => `<span class="badge badge-neutral" style="font-size:0.82rem; padding:0.32rem 0.68rem;">${escapeHtml(p)}</span>`).join("")}
          </div>
        </section>

        ${
          ext?.techStack?.length
            ? `
          <section class="article-section">
            <h2>Common tech stack &amp; ecosystem</h2>
            <p class="small muted" style="margin-bottom:0.45rem;">Publicly known languages, frameworks &amp; infra — NOT a mandatory list for every team.</p>
            <div class="article-links-row">
              ${ext.techStack
                .map(
                  (t) =>
                    `<button type="button" class="article-quiet-pill" data-company-search-jump="${escapeHtml(t)}" style="cursor:pointer;">${escapeHtml(t)}</button>`
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        <section class="article-section">
          <h2>How ${escapeHtml(company.name)} makes money</h2>
          <p>${escapeHtml(details.howTheyMakeMoney)}</p>
        </section>

        ${
          ext?.quickFacts?.length
            ? `
          <section class="article-section">
            <h2>Fast facts for “Why this company?” answers</h2>
            <ul class="detail-list">
              ${ext.quickFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </section>`
            : ""
        }

        <section class="article-section">
          <h2>Key engineering &amp; AI challenges</h2>
          <ul class="detail-list">
            ${details.engineeringThemes.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
        </section>`
          : ""
      }

      ${
        ext
          ? `
        <div class="v3-insight-grid" style="margin-bottom:1.5rem;">
          <section class="v3-insight-box">
            <h3>Student programs to check live</h3>
            <ul class="detail-list" style="margin:0.35rem 0 0; padding-left:1.15rem;">
              ${ext.studentPrograms.map((sp) => `<li>${escapeHtml(sp)}</li>`).join("")}
            </ul>
          </section>
          <section class="v3-insight-box">
            <h3>Common entry pathways</h3>
            <ul class="detail-list" style="margin:0.35rem 0 0; padding-left:1.15rem;">
              ${ext.entryPaths.map((ep) => `<li>${escapeHtml(ep)}</li>`).join("")}
            </ul>
          </section>
        </div>`
          : ""
      }

      <section class="article-section">
        <h2>Example role tracks to check live</h2>
        <ul class="detail-list">
          ${company.roleTypes.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
        </ul>
      </section>

      <section class="article-section">
        <h2>Commonly relevant learning areas</h2>
        <p class="small muted" style="margin-bottom:0.45rem;">General study themes only — NOT official company hiring mandates.</p>
        <ul class="detail-list">
          ${company.exploreSkills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
      </section>

      ${
        details
          ? `
        <section class="article-section">
          <h2>General interview prep focus</h2>
          <div class="article-example" style="border-left-color:var(--accent);">
            ${escapeHtml(details.interviewFocus)}
            <div style="margin-top:0.55rem;">
              <a href="#/basics/interview-hr-company-fit" class="article-quiet-pill">Open HR &amp; Interview Prep →</a>
            </div>
          </div>
        </section>

        <section class="article-section">
          <h2>Portfolio project ideas aligned with this domain</h2>
          <ul class="detail-list">
            ${details.projectIdeas.map((p) => `<li>${renderSafeInlineText(p)}</li>`).join("")}
          </ul>
        </section>`
          : ""
      }

      ${
        ext?.peers?.length || ext?.searchKeywords?.length
          ? `
        <section class="article-section">
          <h2>Explore similar companies &amp; search tags</h2>
          <p class="small muted" style="margin-bottom:0.45rem;">Click any peer or keyword to search matching Dream Companies.</p>
          <div class="article-links-row">
            ${(ext.peers || [])
              .map(
                (peer) =>
                  `<button type="button" class="article-quiet-pill" data-company-search-jump="${escapeHtml(peer)}" style="cursor:pointer;">Peer: ${escapeHtml(peer)}</button>`
              )
              .join("")}
            ${(ext.searchKeywords || [])
              .slice(0, 10)
              .map(
                (kw) =>
                  `<button type="button" class="article-quiet-pill" data-company-search-jump="${escapeHtml(kw)}" style="cursor:pointer;">${escapeHtml(kw)}</button>`
              )
              .join("")}
          </div>
        </section>`
          : ""
      }

      <section class="article-section">
        <h2>Connected roadmaps, doubts &amp; deep dives</h2>
        <div class="article-links-row">
          ${roadmaps.map((r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="article-quiet-pill">${escapeHtml(r.title)} roadmap →</a>`).join("")}
          ${concepts.map((c) => `<a href="#/basics/${escapeHtml(c.id)}" class="article-quiet-pill">${escapeHtml(c.title)}</a>`).join("")}
          ${linkedAlgo ? `<a href="#/algorithms/${escapeHtml(linkedAlgo.id)}" class="article-quiet-pill">Algorithm: ${escapeHtml(linkedAlgo.product)} →</a>` : ""}
          ${linkedVision ? `<a href="#/visions/${escapeHtml(linkedVision.id)}" class="article-quiet-pill">Vision: ${escapeHtml(linkedVision.person)} →</a>` : ""}
          ${internshipMatch ? `<a href="#/internships" class="article-quiet-pill">Check ${escapeHtml(company.name)} internships →</a>` : ""}
        </div>
      </section>

      <section class="article-section">
        <h2>How to verify requirements yourself</h2>
        <ol class="detail-list">
          <li>Open the official careers portal and check active India or remote roles.</li>
          <li>Compare 2–3 real job descriptions side by side for repeated fundamentals.</li>
          <li>Ignore rumor posts for cutoffs, pay, or hiring timelines unless officially sourced.</li>
        </ol>
      </section>

      ${renderPublicVerifyNote(true)}

      <div class="article-source-line">
        <span>Official links</span>
        <div class="source-links">
          ${careerHref ? `<a href="${escapeHtml(careerHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(company.name)} Careers / Site ${ICONS.external}</a>` : ""}
          ${engBlogHref ? `<a href="${escapeHtml(engBlogHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ext.engBlogLabel || "Engineering Blog")} ${ICONS.external}</a>` : ""}
          ${programHref ? `<a href="${escapeHtml(programHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ext.programLabel || "Student Program")} ${ICONS.external}</a>` : ""}
          ${secondaryHref ? `<a href="${escapeHtml(secondaryHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(company.secondarySourceLabel || "Official Learning Portal")} ${ICONS.external}</a>` : ""}
        </div>
      </div>
    </article>
  `;

  container.querySelectorAll("[data-company-search-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const term = btn.getAttribute("data-company-search-jump") || "";
      filterState = { search: term, focus: "all", hub: "all", roadmap: "all" };
      window.location.hash = "#/companies";
    });
  });

  container.querySelector("#company-ask-btn")?.addEventListener("click", () => {
    openAskDrawer({ type: "company", id: company.id, label: company.name });
  });
}
