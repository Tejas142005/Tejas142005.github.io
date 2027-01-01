// ============================================================================
// TEJAS PORTFOLIO — INTERACTIVE RENDERER
// Pure vanilla JS (zero build step, zero runtime dependencies).
// Reads all editable content from window.PORTFOLIO_DATA in data.js.
// ============================================================================

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightSQL(raw) {
    // Single-pass tokenizer avoids corrupting HTML entities or injected spans
    const tokenRe = /(--[^\n]*|#[^\n]*|'[^']*'|"[^"]*"|\b(?:SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|JOIN|LEFT JOIN|INNER JOIN|USING|ON|AS|WITH|AND|OR|CASE|WHEN|THEN|ELSE|END|DESC|ASC|DISTINCT|ROUND|SUM|AVG|COUNT|MIN|MAX|COALESCE|DATE_TRUNC|TO_CHAR|FIRST_VALUE|OVER|PARTITION BY|RETURN|VAR|CALCULATE|DATEADD|DIVIDE|BLANK|MONTH|import|def|print|from)\b|\b\d+(?:\.\d+)?\b)/g;
    let out = "";
    let lastIndex = 0;
    let match;
    while ((match = tokenRe.exec(raw)) !== null) {
      out += esc(raw.slice(lastIndex, match.index));
      const tok = match[0];
      if (tok.startsWith("--") || tok.startsWith("#")) {
        out += `<span class="sql-cmt">${esc(tok)}</span>`;
      } else if (tok.startsWith("'") || tok.startsWith('"')) {
        out += `<span class="sql-str">${esc(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="sql-num">${esc(tok)}</span>`;
      } else {
        out += `<span class="sql-kw">${esc(tok)}</span>`;
      }
      lastIndex = tokenRe.lastIndex;
    }
    out += esc(raw.slice(lastIndex));
    return out;
  }

  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || "Copied to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg || "Copied to clipboard");
    }
  }

  // ---------- Theme Toggle ----------
  const themeToggle = $("#theme-toggle");
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("tejas-theme", next); } catch {}
  });

  // ---------- Mobile Menu ----------
  const mobileBtn = $("#mobile-menu-btn");
  const mobileNav = $("#mobile-nav");
  mobileBtn?.addEventListener("click", () => {
    const open = !mobileNav.hidden;
    mobileNav.hidden = open;
    mobileBtn.setAttribute("aria-expanded", String(!open));
  });
  $$("#mobile-nav a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Hydrate Profile & Sections ----------
  const p = DATA.profile;
  document.title = `${p.name} — ${p.role} Portfolio`;
  $("#brand-name").textContent = p.brandName || p.name;
  $("#hero-availability").textContent = p.availability;
  $("#hero-subheadline").textContent = p.subheadline;
  $("#hero-location").textContent = p.location;
  $("#hero-github").href = p.github;
  if (p.linkedin) {
    $("#hero-linkedin").href = p.linkedin;
    $("#contact-linkedin").href = p.linkedin;
    $("#hero-linkedin").hidden = false;
    $("#contact-linkedin").hidden = false;
  } else {
    $("#hero-linkedin").hidden = true;
    $("#contact-linkedin").hidden = true;
  }
  $("#contact-email").textContent = p.email;
  $("#contact-location").textContent = p.location;
  $("#contact-github").href = p.github;
  $("#footer-name").textContent = p.name;
  $("#footer-github").href = p.github;
  $("#footer-year").textContent = String(new Date().getFullYear());

  // Highlight last part of headline with gradient if period-separated
  const words = p.headline.split(" ");
  if (words.length >= 4) {
    const splitAt = Math.ceil(words.length / 2);
    const first = esc(words.slice(0, splitAt).join(" "));
    const second = esc(words.slice(splitAt).join(" "));
    $("#hero-headline").innerHTML = `${first} <span class="gradient-text">${second}</span>`;
  } else {
    $("#hero-headline").textContent = p.headline;
  }

  // Resume header CTA & dedicated Resume PDF section wiring
  const resumeBtn = $("#resume-btn");
  if (p.resumeUrl) {
    resumeBtn.href = "#resume";
    resumeBtn.textContent = "Resume PDF";
    const openBtn = $("#resume-open-btn");
    const dlBtn = $("#resume-download-btn");
    const pdfObj = $("#resume-pdf-object");
    const pdfIframe = $("#resume-pdf-iframe");
    const inlineLink = $("#resume-inline-link");
    if (openBtn) openBtn.href = p.resumeUrl;
    if (dlBtn) {
      dlBtn.href = p.resumeUrl;
      dlBtn.setAttribute("download", p.resumeDownloadName || "Tejas_Thotam_Resume.pdf");
    }
    if (pdfObj) pdfObj.setAttribute("data", `${p.resumeUrl}#view=FitH`);
    if (pdfIframe) pdfIframe.src = `${p.resumeUrl}#view=FitH`;
    if (inlineLink) inlineLink.href = p.resumeUrl;
  }

  // Highlights
  $("#highlights-grid").innerHTML = DATA.highlights
    .map(
      (h) => `
      <div class="highlight-card">
        <div class="highlight-label">${esc(h.label)}</div>
        <div class="highlight-value">${esc(h.value)}</div>
        <div class="highlight-note">${esc(h.note)}</div>
      </div>`
    )
    .join("");

  // About & Competencies
  $("#about-title").textContent = p.aboutTitle;
  $("#about-paragraphs").innerHTML = p.aboutParagraphs
    .map((para) => `<p>${esc(para)}</p>`)
    .join("");

  const langList = $("#languages-list");
  if (langList && Array.isArray(p.languages)) {
    langList.innerHTML = p.languages.map((l) => `<span class="lang-pill">${esc(l)}</span>`).join("");
  }

  // Education & Academic Qualifications
  const eduList = $("#education-list");
  if (eduList && Array.isArray(DATA.education)) {
    eduList.innerHTML = DATA.education
      .map(
        (ed) => `
        <article class="edu-card ${ed.highlight ? "edu-highlight" : ""}">
          <div class="edu-top">
            <span class="edu-year">${esc(ed.year)}</span>
            <span class="edu-score">${esc(ed.score)}</span>
          </div>
          <h3 class="edu-degree">${esc(ed.degree)}</h3>
          <p class="edu-institution">${esc(ed.institution)}</p>
          ${ed.note ? `<p class="edu-note">${esc(ed.note)}</p>` : ""}
        </article>`
      )
      .join("");
  }

  $("#process-list").innerHTML = DATA.processSteps
    .map(
      (step) => `
      <article class="process-card">
        <div class="process-step">CORE ${esc(step.step)}</div>
        <h3>${esc(step.title)}</h3>
        <p>${esc(step.description)}</p>
      </article>`
    )
    .join("");

  // ---------- Hero Interactive Chart ----------
  let activeHeroMetric = "revenue";
  let showHeroSQL = false;

  function renderHeroChart(metricKey) {
    const ds = DATA.heroDashboard[metricKey];
    if (!ds) return;
    $("#hero-kpi-value").textContent = ds.kpi;
    $("#hero-kpi-delta").textContent = ds.delta;
    $("#hero-kpi-period").textContent = ds.period;
    $("#hero-sql-code").innerHTML = highlightSQL(ds.sql);

    const W = 420, H = 192, padL = 28, padR = 16, padT = 20, padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxV = Math.max(...ds.values) * 1.12;
    const minV = 0;

    const points = ds.values.map((v, i) => {
      const x = padL + (i / (ds.values.length - 1)) * plotW;
      const y = padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
      return { x, y, v, label: ds.labels[i] };
    });

    const gradId = `heroGrad-${metricKey}`;
    const lineD = points.map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
    const areaD = `${lineD} L${points[points.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

    const gridLines = [0, 0.5, 1]
      .map((f) => {
        const y = (padT + plotH - f * plotH).toFixed(1);
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 4" />`;
      })
      .join("");

    const xLabels = points
      .map((pt) => `<text x="${pt.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--text-muted)" font-family="var(--font-mono)">${esc(pt.label)}</text>`)
      .join("");

    const circles = points
      .map((pt) => {
        const valText = ds.unit === "$K"
          ? `$${pt.v}K`
          : ds.unit === "₹L"
          ? `₹${pt.v}L`
          : `${pt.v}%`;
        return `<circle class="hero-pt" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="5" fill="var(--surface)" stroke="var(--accent-blue)" stroke-width="2.5" data-label="${esc(pt.label)}" data-val="${esc(valText)}" style="cursor:pointer" />`;
      })
      .join("");

    const container = $("#hero-chart");
    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(ds.label)} chart">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-blue)" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="var(--accent-blue)" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaD}" fill="url(#${gradId})" />
        <path d="${lineD}" fill="none" stroke="var(--accent-blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${xLabels}
        ${circles}
      </svg>
      <div class="chart-tooltip" id="hero-tooltip"></div>`;

    const tooltip = $("#hero-tooltip", container);
    const wrap = $("#hero-chart-wrap");
    $$(".hero-pt", container).forEach((dot) => {
      dot.addEventListener("mouseenter", () => {
        const rect = dot.getBoundingClientRect();
        const wrapRect = wrap.getBoundingClientRect();
        tooltip.textContent = `${dot.dataset.label}: ${dot.dataset.val}`;
        tooltip.style.left = `${rect.left - wrapRect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - wrapRect.top}px`;
        tooltip.classList.add("visible");
        dot.setAttribute("r", "7");
      });
      dot.addEventListener("mouseleave", () => {
        tooltip.classList.remove("visible");
        dot.setAttribute("r", "5");
      });
    });
  }

  $$(".dash-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeHeroMetric = btn.dataset.metric;
      $$(".dash-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderHeroChart(activeHeroMetric);
    });
  });

  $("#hero-sql-toggle")?.addEventListener("click", (e) => {
    showHeroSQL = !showHeroSQL;
    e.currentTarget.setAttribute("aria-pressed", String(showHeroSQL));
    e.currentTarget.textContent = showHeroSQL ? "View Chart" : "View SQL";
    $("#hero-chart-wrap").hidden = showHeroSQL;
    $("#hero-sql-wrap").hidden = !showHeroSQL;
    $("#hero-chart-hint").textContent = showHeroSQL ? "Illustrative warehouse SQL" : "Hover points to inspect";
  });

  renderHeroChart(activeHeroMetric);

  // ---------- Skills Matrix ----------
  const skillCategories = ["All", ...new Set(DATA.skills.map((s) => s.category))];
  let activeSkillCat = "All";

  function renderSkillFilters() {
    $("#skill-filters").innerHTML = skillCategories
      .map(
        (cat) =>
          `<button type="button" class="pill-btn ${cat === activeSkillCat ? "active" : ""}" data-cat="${esc(cat)}" role="tab" aria-selected="${cat === activeSkillCat}">${esc(cat)}</button>`
      )
      .join("");

    $$("#skill-filters .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillCat = btn.dataset.cat;
        renderSkillFilters();
        renderSkills();
      });
    });
  }

  function renderSkills() {
    const items = activeSkillCat === "All"
      ? DATA.skills
      : DATA.skills.filter((s) => s.category === activeSkillCat);

    $("#skills-grid").innerHTML = items
      .map(
        (s) => `
        <article class="skill-card">
          <div class="skill-top">
            <span class="skill-name">${esc(s.name)}</span>
          </div>
          <p class="skill-detail">${esc(s.detail)}</p>
          <span class="skill-cat-pill">${esc(s.category)}</span>
        </article>`
      )
      .join("");
  }

  renderSkillFilters();
  renderSkills();

  // ---------- SVG Thumbnail Chart Generator ----------
  function buildProjectChartSVG(project, isLarge = false) {
    const W = isLarge ? 640 : 400;
    const H = isLarge ? 210 : 146;
    const padX = 24, padY = 20, padB = 26;

    if (project.chartType === "bars") {
      const vals = project.chartSeries;
      const max = Math.max(...vals, 1);
      const innerW = W - padX * 2;
      const innerH = H - padY - padB;
      const gap = innerW * 0.04;
      const barW = (innerW - gap * (vals.length - 1)) / vals.length;
      const bars = vals
        .map((v, i) => {
          const bh = (v / max) * innerH;
          const x = padX + i * (barW + gap);
          const y = padY + innerH - bh;
          const fill = i % 2 === 0 ? "var(--accent-blue)" : "var(--accent-teal)";
          return `
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="5" fill="${fill}" opacity="0.9"/>
            <text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">${esc(project.chartLabels[i] || "")}</text>`;
        })
        .join("");
      return `<svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Bar chart preview for ${esc(project.title)}">${bars}</svg>`;
    }

    if (project.chartType === "heatmap") {
      const matrix = project.chartSeries;
      const rows = matrix.length;
      const cols = matrix[0].length;
      const innerW = W - padX * 2 - 28;
      const innerH = H - padY - padB;
      const cw = innerW / cols;
      const ch = innerH / rows;
      let cells = "";
      matrix.forEach((row, r) => {
        cells += `<text x="${padX}" y="${(padY + r * ch + ch / 2 + 4).toFixed(1)}" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">${esc(project.chartLabels[r] || "")}</text>`;
        row.forEach((v, c) => {
          const opacity = Math.max(0.18, v / 100);
          cells += `<rect x="${(padX + 26 + c * cw + 2).toFixed(1)}" y="${(padY + r * ch + 2).toFixed(1)}" width="${(cw - 4).toFixed(1)}" height="${(ch - 4).toFixed(1)}" rx="4" fill="var(--accent-teal)" fill-opacity="${opacity.toFixed(2)}"/>`;
          if (isLarge) {
            cells += `<text x="${(padX + 26 + c * cw + cw / 2).toFixed(1)}" y="${(padY + r * ch + ch / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="10" fill="${v > 75 ? "#ffffff" : "var(--text)"}" font-family="var(--font-mono)">${v}%</text>`;
          }
        });
      });
      return `<svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Cohort retention heatmap for ${esc(project.title)}">${cells}</svg>`;
    }

    if (project.chartType === "funnel") {
      const vals = project.chartSeries;
      const max = Math.max(...vals, 1);
      const innerW = W - padX * 2 - 74;
      const innerH = H - padY * 1.4;
      const rh = innerH / vals.length;
      const rows = vals
        .map((v, i) => {
          const bw = Math.max(24, (v / max) * innerW);
          const x = padX + 68 + (innerW - bw) / 2;
          const y = padY * 0.7 + i * rh + 3;
          const fill = i === vals.length - 1 ? "var(--accent-teal)" : "var(--accent-blue)";
          return `
            <text x="${padX}" y="${(y + rh * 0.56).toFixed(1)}" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">${esc(project.chartLabels[i] || "")}</text>
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(10, rh - 8).toFixed(1)}" rx="5" fill="${fill}" fill-opacity="${(1 - i * 0.14).toFixed(2)}"/>
            <text x="${(x + bw / 2).toFixed(1)}" y="${(y + (rh - 8) / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#ffffff" font-family="var(--font-mono)">${v}%</text>`;
        })
        .join("");
      return `<svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Funnel chart for ${esc(project.title)}">${rows}</svg>`;
    }

    // Default: line/area trend
    const vals = project.chartSeries;
    const max = Math.max(...vals) * 1.15;
    const innerW = W - padX * 2;
    const innerH = H - padY - padB;
    const pts = vals.map((v, i) => ({
      x: padX + (i / (vals.length - 1)) * innerW,
      y: padY + innerH - (v / max) * innerH,
      label: project.chartLabels[i] || ""
    }));
    const d = pts.map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
    const area = `${d} L${pts[pts.length - 1].x.toFixed(1)},${(padY + innerH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padY + innerH).toFixed(1)} Z`;
    const gradId = `pg-${project.id}-${isLarge ? "lg" : "sm"}`;
    const labels = pts
      .map((pt) => `<text x="${pt.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">${esc(pt.label)}</text>`)
      .join("");
    const dots = pts
      .map((pt) => `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${isLarge ? 4.5 : 3.2}" fill="var(--surface)" stroke="var(--accent-blue)" stroke-width="2"/>`)
      .join("");

    return `
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Trend line chart for ${esc(project.title)}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-blue)" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="var(--accent-blue)" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <path d="${area}" fill="url(#${gradId})"/>
        <path d="${d}" fill="none" stroke="var(--accent-blue)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>`;
  }

  // ---------- Projects Grid, Filters & Search ----------
  const projectCats = ["All", ...new Set(DATA.projects.map((pr) => pr.category))];
  let activeProjCat = "All";
  let searchQuery = "";

  function renderProjectFilters() {
    $("#project-filters").innerHTML = projectCats
      .map(
        (cat) =>
          `<button type="button" class="pill-btn ${cat === activeProjCat ? "active" : ""}" data-cat="${esc(cat)}" role="tab" aria-selected="${cat === activeProjCat}">${esc(cat)}</button>`
      )
      .join("");

    $$("#project-filters .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjCat = btn.dataset.cat;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const q = searchQuery.trim().toLowerCase();
    const list = DATA.projects.filter((pr) => {
      const catOk = activeProjCat === "All" || pr.category === activeProjCat;
      const textBlob = `${pr.title} ${pr.summary} ${pr.tags.join(" ")} ${pr.category}`.toLowerCase();
      return catOk && (!q || textBlob.includes(q));
    });

    const grid = $("#projects-grid");
    const empty = $("#projects-empty");
    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    grid.innerHTML = list
      .map(
        (pr) => `
        <button type="button" class="project-card" data-project-id="${esc(pr.id)}">
          <div class="project-visual">
            ${pr.isSample ? `<span class="sample-badge">Starter Template</span>` : ""}
            ${buildProjectChartSVG(pr, false)}
          </div>
          <div class="project-body">
            <div class="project-meta">
              <div class="project-tags">
                ${pr.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
              </div>
              <span class="project-metric">${esc(pr.metricHighlight)}</span>
            </div>
            <h3 class="project-title">${esc(pr.title)}</h3>
            <p class="project-summary">${esc(pr.summary)}</p>
            <span class="project-cta">Inspect Case Study & Code →</span>
          </div>
        </button>`
      )
      .join("");

    $$(".project-card", grid).forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId, card));
    });
  }

  $("#project-search")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  renderProjectFilters();
  renderProjects();

  // ---------- Case Study Modal ----------
  const modal = $("#project-modal");
  let lastFocused = null;
  let currentModalCode = "";

  function openModal(projectId, triggerEl) {
    const pr = DATA.projects.find((item) => item.id === projectId);
    if (!pr) return;
    lastFocused = triggerEl || document.activeElement;
    currentModalCode = pr.codeSnippet;

    $("#modal-title").textContent = pr.title;
    $("#modal-badges").innerHTML = [
      ...pr.tags.map((t) => `<span class="tag">${esc(t)}</span>`),
      pr.isSample ? `<span class="tag" style="color:var(--accent-amber);border-color:rgba(217,119,6,0.35)">Starter Template — Replace in data.js</span>` : ""
    ].join("");
    $("#modal-chart").innerHTML = buildProjectChartSVG(pr, true);
    $("#modal-problem").textContent = pr.problem;
    $("#modal-approach").textContent = pr.approach;
    $("#modal-insights").innerHTML = pr.insights.map((line) => `<li>${esc(line)}</li>`).join("");
    $("#modal-code-lang").textContent = `${pr.codeLang} Snippet`;
    $("#modal-code").innerHTML = highlightSQL(pr.codeSnippet);

    const links = [];
    if (pr.repoUrl) {
      links.push(`<a class="btn btn-sm btn-primary" href="${esc(pr.repoUrl)}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>`);
    }
    if (pr.demoUrl) {
      links.push(`<a class="btn btn-sm btn-secondary" href="${esc(pr.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Dashboard ↗</a>`);
    }
    $("#modal-links").innerHTML = links.join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  $("#modal-close")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  $("#modal-copy-code")?.addEventListener("click", () => copyText(currentModalCode, "Code snippet copied"));

  // ---------- Interactive SQL Playground ----------
  let activeSqlId = DATA.sqlPlayground[0]?.id;

  function renderSqlLab() {
    const item = DATA.sqlPlayground.find((q) => q.id === activeSqlId) || DATA.sqlPlayground[0];
    if (!item) return;

    $("#sql-tabs").innerHTML = DATA.sqlPlayground
      .map(
        (q) =>
          `<button type="button" class="pill-btn ${q.id === item.id ? "active" : ""}" data-sql-id="${esc(q.id)}" role="tab" aria-selected="${q.id === item.id}">${esc(q.label)}</button>`
      )
      .join("");

    $$("#sql-tabs .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSqlId = btn.dataset.sqlId;
        renderSqlLab();
      });
    });

    $("#sql-lab-title").textContent = `${item.id}.sql`;
    $("#sql-lab-desc").textContent = item.description;
    $("#sql-lab-code").innerHTML = highlightSQL(item.query);
    $("#sql-row-count").textContent = `${item.rows.length} rows`;

    const thead = `<thead><tr>${item.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>`;
    const tbody = `<tbody>${item.rows
      .map(
        (row, rIdx) =>
          `<tr>${row
            .map((cell, cIdx) => {
              if (cIdx === item.barColumnIndex && item.barValues) {
                const w = Number(item.barValues[rIdx] || 0);
                return `<td><div class="inline-bar-wrap"><span>${esc(cell)}</span><span class="inline-bar"><span style="width:${w}%"></span></span></div></td>`;
              }
              return `<td>${esc(cell)}</td>`;
            })
            .join("")}</tr>`
      )
      .join("")}</tbody>`;
    $("#sql-result-table").innerHTML = `<table class="data-table">${thead}${tbody}</table>`;
  }

  $("#sql-copy-btn")?.addEventListener("click", () => {
    const item = DATA.sqlPlayground.find((q) => q.id === activeSqlId);
    if (item) copyText(item.query, "SQL query copied");
  });

  renderSqlLab();

  // ---------- Contact Actions ----------
  $("#copy-email-btn")?.addEventListener("click", () => {
    copyText(p.email, "Email address copied");
  });

  $("#contact-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = $("#form-status");
    status.classList.remove("error");

    const name = $("#sender-name").value.trim();
    const email = $("#sender-email").value.trim();
    const message = $("#sender-message").value.trim();

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.classList.add("error");
      status.textContent = "Please fill in your name, a valid email address, and a message.";
      return;
    }

    if (p.contactFormEndpoint) {
      status.textContent = "Sending message...";
      try {
        const res = await fetch(p.contactFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (!res.ok) throw new Error("Request failed");
        status.textContent = "Thanks! Your message has been sent.";
        e.target.reset();
        showToast("Message sent");
      } catch {
        status.classList.add("error");
        status.textContent = "Could not send right now. Please email directly instead.";
      }
      return;
    }

    // Zero-backend fallback: opens user's default mail client with pre-filled draft
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${p.email}?subject=${subject}&body=${body}`;
    status.textContent = `Opening your email draft to ${p.email}. (Connect a free Formspree URL in data.js for direct form submission.)`;
  });
})();
