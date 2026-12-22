import {
  METRICS,
  EXPERIENCES,
  PROJECTS,
  PROMPT_SCENARIOS,
  EDUCATION,
  AWARDS,
  SKILL_GROUPS,
  JOURNEY_NODES,
  FDE_FLOW_DETAILS,
  SKILL_EVIDENCE,
  ASSISTANT_QA,
} from "./data.js?v=20261222e";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============================================================================
   1. RENDER CONTENT FROM DATA
   ============================================================================ */

function renderMetrics() {
  const container = document.getElementById("metrics-grid");
  container.innerHTML = METRICS.map(
    (m, idx) => `
    <article class="metric-card glass glass-interactive reveal reveal-delay-${(idx % 3) + 1}" data-accent="${m.accent}">
      <div>
        <div class="metric-val tabular ${m.raw ? "compact" : ""}">
          ${
            m.raw
              ? `${m.value}`
              : `<span class="count-num" data-target="${m.value}">0</span><span class="suffix">${m.suffix}</span>`
          }
        </div>
        <div class="metric-label">${m.label}</div>
      </div>
      <div class="metric-detail">${m.detail}</div>
    </article>`
  ).join("");
}

const GH_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`;
const LOCK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
const EXT_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`;

function renderLinkPills(links = []) {
  if (!links?.length) return "";
  return links
    .map((l) => {
      const icon = l.kind === "private" ? LOCK_ICON : l.kind === "github" ? GH_ICON : EXT_ICON;
      const cls = l.kind === "demo" ? "link-pill is-demo" : l.kind === "private" ? "link-pill is-private" : "link-pill";
      return `<a class="${cls}" href="${l.url}" target="_blank" rel="noopener noreferrer">${icon}<span>${l.label}</span><span class="link-ext" aria-hidden="true">↗</span></a>`;
    })
    .join("");
}

function renderExperiences() {
  const current = EXPERIENCES.find((e) => e.isCurrent);
  const past = EXPERIENCES.filter((e) => !e.isCurrent);

  const spotlight = document.getElementById("spotlight-container");
  if (current) {
    spotlight.innerHTML = `
      <article class="spotlight-card glass glass-interactive" data-categories="${current.categories.join(" ")}">
        <div>
          <div class="spotlight-badge">
            <span class="status-dot" style="width:6px;height:6px"></span>
            ${current.period} · ${current.tag}
          </div>
          <h3 class="spotlight-company">${current.company}</h3>
          <p class="spotlight-role">${current.role}</p>
          <p class="spotlight-desc">${current.summary}</p>
          <div class="spotlight-tags">
            ${current.highlights.map((h) => `<span class="chip">${h}</span>`).join("")}
          </div>
          <div class="spotlight-actions">
            <button class="text-action" type="button" data-open-exp="${current.id}">
              展开实习详情
              <span aria-hidden="true">→</span>
            </button>
            ${renderLinkPills(current.links)}
          </div>
        </div>

        <div class="workbench-preview">
          <div class="wb-top">
            <span class="wb-title">组织发展智能工作台 · v1.416</span>
            <span>315 文件 · 220 项测试</span>
          </div>
          <div class="wb-grid" id="wb-grid">
            ${current.modules
              .map(
                (mod, idx) => `
              <button class="wb-tile ${idx === 0 ? "active" : ""}" type="button" data-fde-node="${mod.code}">
                <div class="wb-code">${mod.code}</div>
                <div class="wb-name">${mod.name}</div>
                <div class="wb-desc">${mod.desc}</div>
              </button>`
              )
              .join("")}
          </div>
          <div class="wb-flow-box" id="wb-flow-box">
            <strong>${FDE_FLOW_DETAILS["01"].label}</strong>
            <span>${FDE_FLOW_DETAILS["01"].detail}</span>
          </div>
          <div class="wb-note">${current.stack || "React 19 · TypeScript · FastAPI · Node.js · SQLite"}</div>
        </div>
      </article>
    `;
  }

  const grid = document.getElementById("exp-grid");
  grid.innerHTML = past
    .map(
      (exp) => `
      <button class="exp-card glass glass-interactive" type="button" data-open-exp="${exp.id}" data-categories="${exp.categories.join(" ")}">
        <div>
          <div class="exp-top">
            <span class="exp-period tabular">${exp.period}</span>
            <span class="exp-badge">${exp.tag}</span>
          </div>
          <h3 class="exp-company">${exp.company}</h3>
          <p class="exp-role">${exp.role}</p>
          <p class="exp-brief">${exp.brief}</p>
          <div class="exp-chips">
            ${exp.highlights.slice(0, 3).map((h) => `<span class="chip">${h}</span>`).join("")}
          </div>
        </div>
        <div class="exp-foot">
          <span>查看完整拆解</span>
          <span class="exp-arrow" aria-hidden="true">↗</span>
        </div>
      </button>`
    )
    .join("");
}

function renderProjects() {
  const stack = document.getElementById("projects-stack");
  const promptProj = PROJECTS[0];
  const growthProj = PROJECTS[1];

  stack.innerHTML = `
    <!-- Project 1: Prompt Engineering Skill -->
    <article class="project-card glass glass-interactive reveal">
      <div>
        <div class="project-meta">
          <span class="exp-badge">独立开发 · Skill</span>
          <span class="project-period tabular">${promptProj.period}</span>
        </div>
        <h3 class="project-title">${promptProj.title}</h3>
        <p class="project-sub">${promptProj.subtitle}</p>
        <p class="project-summary">${promptProj.summary}</p>
        <div class="project-kpi">
          <strong class="tabular">${promptProj.keyMetric}</strong>
          <span>${promptProj.keyMetricLabel}</span>
        </div>
        <div class="project-tags">
          ${promptProj.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="text-action" type="button" data-open-proj="${promptProj.id}">
            查看架构与评测细节 →
          </button>
          <div class="project-links">${renderLinkPills(promptProj.links)}</div>
        </div>
      </div>

      <div class="lab-panel" aria-label="Prompt 需求澄清交互演示">
        <div class="lab-head">
          <span class="lab-label"><span class="lab-label-dot"></span>交互演示 · 模糊需求 → 结构化指令</span>
          <div class="lab-pills" id="prompt-pills">
            ${PROMPT_SCENARIOS.map(
              (s, i) =>
                `<button class="lab-pill ${i === 0 ? "active" : ""}" type="button" data-scenario="${s.id}">${s.label}</button>`
            ).join("")}
          </div>
        </div>
        <div class="prompt-steps" id="prompt-steps"></div>
      </div>
    </article>

    <!-- Project 2: Growth Compass Copilot -->
    <article class="project-card glass glass-interactive reveal">
      <div>
        <div class="project-meta">
          <span class="exp-badge">独立开发 · Full-stack</span>
          <span class="project-period tabular">${growthProj.period}</span>
        </div>
        <h3 class="project-title">${growthProj.title}</h3>
        <p class="project-sub">${growthProj.subtitle}</p>
        <p class="project-summary">${growthProj.summary}</p>
        <div class="project-kpi">
          <strong class="tabular">${growthProj.keyMetric}</strong>
          <span>${growthProj.keyMetricLabel}</span>
        </div>
        <div class="project-tags">
          ${growthProj.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="text-action" type="button" data-open-proj="${growthProj.id}">
            查看归因与工程细节 →
          </button>
          <div class="project-links">${renderLinkPills(growthProj.links)}</div>
        </div>
      </div>

      <div class="lab-panel" aria-label="A/B Test Lift 与显著性交互计算器">
        <div class="lab-head">
          <span class="lab-label"><span class="lab-label-dot"></span>交互演示 · A/B Lift 与显著性测算</span>
          <span class="project-period tabular">双侧 z/t 检验</span>
        </div>

        <div class="ab-controls">
          <div class="ab-row">
            <div class="ab-row-top">
              <span>对照组转化率 (Baseline)</span>
              <strong class="tabular" id="ab-base-val">2.1%</strong>
            </div>
            <input class="glass-slider" id="ab-base" type="range" min="0.5" max="15" step="0.1" value="2.1" />
          </div>

          <div class="ab-row">
            <div class="ab-row-top">
              <span>实验组转化率 (Variant)</span>
              <strong class="tabular" id="ab-treat-val">3.4%</strong>
            </div>
            <input class="glass-slider" id="ab-treat" type="range" min="0.5" max="18" step="0.1" value="3.4" />
          </div>

          <div class="ab-row">
            <div class="ab-row-top">
              <span>每组样本量 (n)</span>
              <strong class="tabular" id="ab-n-val">5,000</strong>
            </div>
            <input class="glass-slider" id="ab-n" type="range" min="500" max="30000" step="500" value="5000" />
          </div>
        </div>

        <div class="ab-bar-wrap">
          <div class="ab-bar-line">
            <span>对照</span>
            <div class="ab-bar-track"><div class="ab-bar-fill" id="ab-bar-base" style="width:20%"></div></div>
            <span class="tabular" id="ab-bar-base-txt">2.1%</span>
          </div>
          <div class="ab-bar-line">
            <span>实验</span>
            <div class="ab-bar-track"><div class="ab-bar-fill treat" id="ab-bar-treat" style="width:34%"></div></div>
            <span class="tabular" id="ab-bar-treat-txt">3.4%</span>
          </div>
        </div>

        <div class="ab-results">
          <div class="ab-stat">
            <span>相对 Lift</span>
            <strong class="tabular" id="ab-lift">+61.9%</strong>
          </div>
          <div class="ab-stat">
            <span>z 统计量</span>
            <strong class="tabular" id="ab-z">3.96</strong>
          </div>
          <div class="ab-stat">
            <span>p 值</span>
            <strong class="tabular" id="ab-p">&lt;0.001</strong>
          </div>
        </div>

        <div class="ab-verdict" id="ab-verdict">
          <strong id="ab-verdict-title">统计显著 (p &lt; 0.05)</strong>
          <span class="tabular" id="ab-diff">+1.30 pp</span>
        </div>
      </div>
    </article>
  `;

  updatePromptScenario(PROMPT_SCENARIOS[0].id, false);
  initAbCalculator();
}

function updatePromptScenario(id, animate = true) {
  const s = PROMPT_SCENARIOS.find((x) => x.id === id);
  const wrap = document.getElementById("prompt-steps");
  if (!s || !wrap) return;

  const paint = () => {
    wrap.innerHTML = `
      <div class="p-step">
        <span class="p-step-tag">01 · RAW INPUT / 原始需求</span>
        <p class="p-step-text">“${s.raw}”</p>
      </div>
      <div class="p-step">
        <span class="p-step-tag">02 · AMBIGUITY &amp; QUESTIONS / 模糊检测与动态追问</span>
        <ul class="p-step-list">
          ${s.questions.map((q) => `<li>${q}</li>`).join("")}
        </ul>
      </div>
      <div class="p-step">
        <span class="p-step-tag">03 · STRUCTURED PROMPT / 可执行指令输出</span>
        <p class="p-step-text"><strong>${s.structured.role}</strong> · ${s.structured.criteria}</p>
        <code class="p-code">${s.structured.output}</code>
      </div>
    `;
    wrap.classList.remove("switching");
  };

  if (animate) {
    wrap.classList.add("switching");
    setTimeout(paint, 170);
  } else {
    paint();
  }
}

/* Error function approximation for exact-feel normal CDF p-values */
function erf(x) {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

function initAbCalculator() {
  const baseEl = document.getElementById("ab-base");
  const treatEl = document.getElementById("ab-treat");
  const nEl = document.getElementById("ab-n");

  const compute = () => {
    const p1 = parseFloat(baseEl.value) / 100;
    const p2 = parseFloat(treatEl.value) / 100;
    const n = parseInt(nEl.value, 10);

    document.getElementById("ab-base-val").textContent = `${(p1 * 100).toFixed(1)}%`;
    document.getElementById("ab-treat-val").textContent = `${(p2 * 100).toFixed(1)}%`;
    document.getElementById("ab-n-val").textContent = n.toLocaleString("en-US");

    const maxScale = Math.max(p1, p2, 0.05) * 1.18;
    document.getElementById("ab-bar-base").style.width = `${Math.min(100, (p1 / maxScale) * 100)}%`;
    document.getElementById("ab-bar-treat").style.width = `${Math.min(100, (p2 / maxScale) * 100)}%`;
    document.getElementById("ab-bar-base-txt").textContent = `${(p1 * 100).toFixed(1)}%`;
    document.getElementById("ab-bar-treat-txt").textContent = `${(p2 * 100).toFixed(1)}%`;

    const diff = p2 - p1;
    const relLift = p1 > 0 ? (diff / p1) * 100 : 0;
    const pooled = (p1 + p2) / 2;
    const se = Math.sqrt((2 * pooled * (1 - pooled)) / n);
    const z = se > 0 ? diff / se : 0;
    const pVal = Math.max(0, 1 - erf(Math.abs(z) / Math.SQRT2));

    document.getElementById("ab-lift").textContent = `${relLift >= 0 ? "+" : ""}${relLift.toFixed(1)}%`;
    document.getElementById("ab-z").textContent = z.toFixed(2);
    document.getElementById("ab-p").textContent = pVal < 0.001 ? "<0.001" : pVal.toFixed(3);
    document.getElementById("ab-diff").textContent = `${diff >= 0 ? "+" : ""}${(diff * 100).toFixed(2)} pp`;

    const verdict = document.getElementById("ab-verdict");
    const verdictTitle = document.getElementById("ab-verdict-title");
    if (pVal < 0.05 && diff > 0) {
      verdict.classList.remove("neutral");
      verdictTitle.textContent = "正向统计显著 (p < 0.05)，建议灰度放量";
    } else if (pVal < 0.05 && diff < 0) {
      verdict.classList.add("neutral");
      verdictTitle.textContent = "负向统计显著 (p < 0.05)，建议及时回滚";
    } else {
      verdict.classList.add("neutral");
      verdictTitle.textContent = "暂未达到显著性水平 (p ≥ 0.05)，建议继续观察";
    }
  };

  [baseEl, treatEl, nEl].forEach((el) => el.addEventListener("input", compute));
  compute();
}

function renderEducationAndAwards() {
  document.getElementById("edu-grid").innerHTML = EDUCATION.map(
    (edu) => `
    <article class="edu-card glass glass-interactive">
      <div class="edu-top">
        <div>
          <h3 class="edu-school">${edu.school}</h3>
          <p class="edu-major">${edu.degree} · ${edu.major}</p>
        </div>
        <span class="edu-period tabular">${edu.period}</span>
      </div>
      <div class="edu-courses">
        ${edu.courses.map((c) => `<span class="chip">${c}</span>`).join("")}
      </div>
    </article>`
  ).join("");

  document.getElementById("awards-row").innerHTML = AWARDS.map(
    (a) => `
    <article class="award-card glass glass-interactive">
      <span class="award-rank">${a.rank}</span>
      <span class="award-title">${a.title}</span>
      <span class="award-period tabular">${a.period}</span>
    </article>`
  ).join("");
}

function renderSkills() {
  document.getElementById("skills-grid").innerHTML = SKILL_GROUPS.map(
    (g) => `
    <article class="skill-card glass glass-interactive" data-skill-group="${g.id}">
      <div class="skill-head">
        <h3 class="skill-name">${g.name}</h3>
        <span class="skill-count tabular">${g.items.length} 项</span>
      </div>
      <p class="skill-desc">${g.desc}</p>
      <div class="skill-pills">
        ${g.items
          .map((item) => {
            const has = Boolean(SKILL_EVIDENCE[item]);
            return `<button class="skill-pill ${has ? "has-evidence" : ""}" type="button" data-skill-pick="${item}">${item}</button>`;
          })
          .join("")}
      </div>
    </article>`
  ).join("");
}

/* ============================================================================
   2. SLIDE-OVER DETAIL DRAWER
   ============================================================================ */

const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerPanel = document.getElementById("drawer-panel");
const drawerBody = document.getElementById("drawer-body");
const drawerKicker = document.getElementById("drawer-kicker");
let isDrawerOpen = false;
let resumeFluidCanvas = null;
let stopDrawerWheel = null;

function openDrawer({ kicker, title, role, period, summary, bullets, tags, links }) {
  drawerKicker.textContent = kicker;
  drawerBody.innerHTML = `
    <h2 class="drawer-title" id="drawer-title">${title}</h2>
    <p class="drawer-role">${role} · <span class="tabular">${period}</span></p>
    ${links?.length ? `<div class="drawer-links">${renderLinkPills(links)}</div>` : ""}
    <p class="drawer-summary">${summary}</p>
    <div class="drawer-section-label">核心工作与落地拆解</div>
    <div class="drawer-list">
      ${bullets
        .map(
          (b) => `
        <div class="drawer-item">
          <h4>${b.title}</h4>
          <p>${b.desc}</p>
        </div>`
        )
        .join("")}
    </div>
    ${
      tags?.length
        ? `<div class="drawer-section-label">相关能力与工具</div>
           <div class="spotlight-tags">${tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>`
        : ""
    }
  `;
  if (stopDrawerWheel) stopDrawerWheel();
  drawerBody.scrollTop = 0;
  isDrawerOpen = true;
  drawerBackdrop.classList.add("open");
  drawerPanel.classList.add("open");
  drawerBackdrop.setAttribute("aria-hidden", "false");
  drawerPanel.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  if (!isDrawerOpen) return;
  if (stopDrawerWheel) stopDrawerWheel();
  isDrawerOpen = false;
  drawerBackdrop.classList.remove("open");
  drawerPanel.classList.remove("open");
  drawerBackdrop.setAttribute("aria-hidden", "true");
  drawerPanel.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.body.classList.remove("drawer-open");
  if (resumeFluidCanvas) resumeFluidCanvas();
}

document.getElementById("drawer-close").addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});

/* Inertial silky wheel scrolling inside drawer for Windows discrete mouse wheels (trackpads stay 100% native) */
(() => {
  let target = 0;
  let current = 0;
  let raf = null;

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  };
  stopDrawerWheel = stop;

  const tick = () => {
    const diff = target - current;
    if (Math.abs(diff) < 0.6) {
      drawerBody.scrollTop = target;
      stop();
      return;
    }
    current += diff * 0.24;
    drawerBody.scrollTop = current;
    raf = requestAnimationFrame(tick);
  };

  drawerBody.addEventListener(
    "wheel",
    (e) => {
      if (prefersReducedMotion || e.ctrlKey) return;
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * drawerBody.clientHeight : e.deltaY;
      // Only smooth discrete mouse-wheel ticks; leave trackpad micro-deltas 100% native
      if (Math.abs(delta) < 48) {
        stop();
        return;
      }
      e.preventDefault();
      const maxScroll = Math.max(0, drawerBody.scrollHeight - drawerBody.clientHeight);
      if (!raf) current = drawerBody.scrollTop;
      target = Math.max(0, Math.min(maxScroll, (raf ? target : drawerBody.scrollTop) + delta * 1.12));
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: false }
  );

  drawerBody.addEventListener("pointerdown", stop, { passive: true });
  drawerBody.addEventListener("touchstart", stop, { passive: true });
})();

/* Delegate click events */
document.addEventListener("click", (e) => {
  const expTrigger = e.target.closest("[data-open-exp]");
  if (expTrigger) {
    const exp = EXPERIENCES.find((x) => x.id === expTrigger.dataset.openExp);
    if (exp) {
      openDrawer({
        kicker: exp.isCurrent ? "CURRENT INTERNSHIP" : "INTERNSHIP CASE STUDY",
        title: exp.company,
        role: exp.role,
        period: exp.period,
        summary: exp.summary,
        bullets: exp.bullets,
        tags: exp.skills,
        links: exp.links,
      });
    }
    return;
  }

  const projTrigger = e.target.closest("[data-open-proj]");
  if (projTrigger) {
    const proj = PROJECTS.find((x) => x.id === projTrigger.dataset.openProj);
    if (proj) {
      openDrawer({
        kicker: "INDEPENDENT PROJECT",
        title: proj.title,
        role: proj.subtitle,
        period: proj.period,
        summary: proj.summary,
        bullets: proj.bullets,
        tags: proj.tags,
        links: proj.links,
      });
    }
    return;
  }

  const scenarioBtn = e.target.closest("[data-scenario]");
  if (scenarioBtn) {
    document.querySelectorAll("#prompt-pills .lab-pill").forEach((b) => b.classList.remove("active"));
    scenarioBtn.classList.add("active");
    updatePromptScenario(scenarioBtn.dataset.scenario, true);
    return;
  }

  const copyTrigger = e.target.closest("[data-copy]");
  if (copyTrigger) {
    copyText(copyTrigger.dataset.copy, copyTrigger.dataset.copyLabel || "已复制到剪贴板");
    return;
  }

  const fdeNodeBtn = e.target.closest("[data-fde-node]");
  if (fdeNodeBtn) {
    const code = fdeNodeBtn.dataset.fdeNode;
    const info = FDE_FLOW_DETAILS[code];
    if (info) {
      document.querySelectorAll("#wb-grid .wb-tile").forEach((b) => b.classList.toggle("active", b === fdeNodeBtn));
      const box = document.getElementById("wb-flow-box");
      if (box) {
        box.style.opacity = "0.35";
        setTimeout(() => {
          box.innerHTML = `<strong>${info.label}</strong><span>${info.detail}</span>`;
          box.style.opacity = "1";
        }, 120);
      }
    }
    return;
  }

  const skillPick = e.target.closest("[data-skill-pick]");
  if (skillPick) {
    const skillName = skillPick.dataset.skillPick;
    const ev = SKILL_EVIDENCE[skillName];
    document.querySelectorAll(".skill-pill").forEach((p) => p.classList.toggle("selected", p === skillPick));
    const bar = document.getElementById("skill-evidence-bar");
    if (bar) {
      if (ev?.length) {
        bar.hidden = false;
        bar.innerHTML = `
          <div class="skill-evidence-left">
            <span><strong>${skillName}</strong> 已应用于：</span>
            ${ev
              .map((item) => {
                if (item.type === "url") return `<a class="ev-chip" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label} ↗</a>`;
                if (item.type === "exp") return `<button class="ev-chip" type="button" data-open-exp="${item.id}">${item.label} →</button>`;
                return `<button class="ev-chip" type="button" data-open-proj="${item.id}">${item.label} →</button>`;
              })
              .join("")}
          </div>
          <button class="cmd-esc" type="button" id="clear-skill-ev">收起</button>
        `;
      } else {
        bar.hidden = false;
        bar.innerHTML = `<div class="skill-evidence-left"><strong>${skillName}</strong> 已融入日常项目分析与工程实践中。</div><button class="cmd-esc" type="button" id="clear-skill-ev">收起</button>`;
      }
    }
    return;
  }

  if (e.target.closest("#clear-skill-ev")) {
    const bar = document.getElementById("skill-evidence-bar");
    if (bar) bar.hidden = true;
    document.querySelectorAll(".skill-pill.selected").forEach((p) => p.classList.remove("selected"));
  }
});

/* ============================================================================
   3. MORPHING PILL SEGMENTED CONTROLS & NAV CAPSULE
   ============================================================================ */

function moveThumb(container, thumb, activeBtn) {
  if (!container || !thumb || !activeBtn) return;
  const cRect = container.getBoundingClientRect();
  const bRect = activeBtn.getBoundingClientRect();
  thumb.style.width = `${bRect.width}px`;
  thumb.style.transform = `translateX(${bRect.left - cRect.left}px)`;
}

function initSegmentedFilters() {
  // Experience filter
  const expWrap = document.getElementById("exp-filter");
  const expThumb = document.getElementById("seg-thumb");
  const expBtns = Array.from(expWrap.querySelectorAll(".seg-btn"));

  const applyExpFilter = (btn) => {
    expBtns.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
    moveThumb(expWrap, expThumb, btn);

    const filter = btn.dataset.filter;
    const spotlightCard = document.querySelector("#spotlight-container .spotlight-card");
    if (spotlightCard) {
      const cats = spotlightCard.dataset.categories.split(" ");
      spotlightCard.style.display = filter === "all" || cats.includes(filter) ? "" : "none";
    }
    document.querySelectorAll("#exp-grid .exp-card").forEach((card) => {
      const cats = card.dataset.categories.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !cats.includes(filter));
    });
  };

  expBtns.forEach((btn) => btn.addEventListener("click", () => applyExpFilter(btn)));
  requestAnimationFrame(() => moveThumb(expWrap, expThumb, expBtns[0]));

  // Skills filter
  const skillWrap = document.getElementById("skill-filter");
  const skillThumb = document.getElementById("skill-seg-thumb");
  const skillBtns = Array.from(skillWrap.querySelectorAll(".seg-btn"));

  const applySkillFilter = (btn) => {
    skillBtns.forEach((b) => b.classList.toggle("active", b === btn));
    moveThumb(skillWrap, skillThumb, btn);
    const id = btn.dataset.skill;
    document.querySelectorAll(".skill-card").forEach((card) => {
      card.classList.toggle("dimmed", id !== "all" && card.dataset.skillGroup !== id);
    });
  };

  skillBtns.forEach((btn) => btn.addEventListener("click", () => applySkillFilter(btn)));
  requestAnimationFrame(() => moveThumb(skillWrap, skillThumb, skillBtns[0]));

  window.addEventListener("resize", () => {
    moveThumb(expWrap, expThumb, expWrap.querySelector(".seg-btn.active"));
    moveThumb(skillWrap, skillThumb, skillWrap.querySelector(".seg-btn.active"));
    syncNavThumb();
  });
}

const navLinksWrap = document.getElementById("nav-links");
const navThumb = document.getElementById("nav-thumb");
const navLinks = Array.from(navLinksWrap.querySelectorAll(".nav-link"));
const scrollLine = document.getElementById("nav-scroll-line");

function syncNavThumb() {
  const active = navLinksWrap.querySelector(".nav-link.active") || navLinks[0];
  moveThumb(navLinksWrap, navThumb, active);
}

function initScrollSpy() {
  const sections = navLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    scrollLine.style.transform = `scaleX(${progress})`;

    let currentId = sections[0]?.id;
    const probe = scrollTop + window.innerHeight * 0.34;
    for (const sec of sections) {
      if (sec.offsetTop <= probe) currentId = sec.id;
    }

    if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      currentId = "contact";
    }

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });
    syncNavThumb();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  requestAnimationFrame(() => {
    syncNavThumb();
    onScroll();
  });
}

/* ============================================================================
   4. LIQUID GLASS SPECULAR GLARE, TILT & MAGNETIC BUTTONS
   ============================================================================ */

function initPointerEffects() {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

  let pointerRaf = null;
  let lastX = 0;
  let lastY = 0;
  const interactiveCards = Array.from(document.querySelectorAll(".glass-interactive"));

  document.addEventListener("pointermove", (e) => {
    if (isDrawerOpen) return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (pointerRaf) return;
    pointerRaf = requestAnimationFrame(() => {
      pointerRaf = null;
      if (isDrawerOpen) return;
      for (let i = 0; i < interactiveCards.length; i++) {
        const card = interactiveCards[i];
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > window.innerHeight + 60) continue;
        card.style.setProperty("--mx", `${lastX - rect.left}px`);
        card.style.setProperty("--my", `${lastY - rect.top}px`);
      }
    });
  }, { passive: true });

  // Gentle 3D refractive tilt on Hero lens card
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1100px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Magnetic subtle pull on primary/glass buttons
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ============================================================================
   5. SCROLL REVEAL & COUNT-UP NUMBERS
   ============================================================================ */

function animateCount(el) {
  const target = parseFloat(el.dataset.target);
  if (Number.isNaN(target)) return;
  if (prefersReducedMotion) {
    el.textContent = String(target);
    return;
  }
  const duration = 1100;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3.2);
    el.textContent = Math.round(target * eased).toString();
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = String(target);
  };
  requestAnimationFrame(step);
}

function initObservers() {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".count-num").forEach((n) => {
          if (!n.dataset.counted) {
            n.dataset.counted = "1";
            animateCount(n);
          }
        });
        revealObs.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
}

/* ============================================================================
   6. AMBIENT FLUID GLASS CANVAS (LOW-SATURATION PEARLESCENT ORBS)
   ============================================================================ */

function initFluidCanvas() {
  const canvas = document.getElementById("fluid-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  // Soft ambient blurred orbs look identical at 1x while cutting GPU fill rate by 4x on HiDPI
  const dpr = 1;
  let rafId = null;

  const mouse = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };
  const ripples = [];

  const orbs = [
    { x: 0.18, y: 0.22, r: 0.42, vx: 0.00018, vy: 0.00012, phase: 0.2, kind: "blue" },
    { x: 0.80, y: 0.20, r: 0.40, vx: -0.00014, vy: 0.00015, phase: 1.8, kind: "sage" },
    { x: 0.62, y: 0.72, r: 0.46, vx: -0.00012, vy: -0.00010, phase: 3.1, kind: "sand" },
    { x: 0.25, y: 0.78, r: 0.38, vx: 0.00015, vy: -0.00012, phase: 4.5, kind: "lilac" },
  ];

  const getPalette = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) {
      return {
        bg: "#0d1016",
        blue: "rgba(92, 126, 160, 0.22)",
        sage: "rgba(86, 128, 118, 0.19)",
        sand: "rgba(138, 122, 104, 0.13)",
        lilac: "rgba(116, 116, 152, 0.16)",
      };
    }
    return {
      bg: "#f9fbff",
      blue: "rgba(146, 200, 255, 0.42)",
      sage: "rgba(150, 224, 208, 0.34)",
      sand: "rgba(250, 226, 198, 0.34)",
      lilac: "rgba(202, 196, 252, 0.26)",
    };
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    mouse.tx = e.clientX / Math.max(1, width);
    mouse.ty = e.clientY / Math.max(1, height);
  }, { passive: true });

  // Gentle pearlescent water-glass ripple when clicking empty background space
  document.addEventListener("click", (e) => {
    if (isDrawerOpen || prefersReducedMotion) return;
    if (e.target.closest("button, a, input, aside, .glass, .nav-capsule, .cmd-modal, .ask-panel")) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 10, alpha: 0.34 });
    if (ripples.length > 5) ripples.shift();
  });

  const render = (time) => {
    rafId = null;
    const pal = getPalette();
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    mouse.x += (mouse.tx - mouse.x) * 0.035;
    mouse.y += (mouse.ty - mouse.y) * 0.035;

    const minDim = Math.max(width, height);
    const t = time * 0.00028;

    for (const o of orbs) {
      const ox = (o.x + Math.sin(t + o.phase) * 0.065 + (mouse.x - 0.5) * 0.05) * width;
      const oy = (o.y + Math.cos(t * 0.9 + o.phase) * 0.055 + (mouse.y - 0.5) * 0.04) * height;
      const radius = o.r * minDim;

      const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
      grad.addColorStop(0, pal[o.kind]);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ox, oy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle expanding glass ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 4.2;
      rp.alpha *= 0.962;
      if (rp.alpha < 0.012) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? `rgba(170, 200, 232, ${rp.alpha.toFixed(3)})`
          : `rgba(88, 146, 198, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    if (!prefersReducedMotion && !isDrawerOpen && !document.hidden) {
      rafId = requestAnimationFrame(render);
    }
  };

  resumeFluidCanvas = () => {
    if (!rafId && !prefersReducedMotion && !isDrawerOpen && !document.hidden) {
      rafId = requestAnimationFrame(render);
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && resumeFluidCanvas) resumeFluidCanvas();
  });

  rafId = requestAnimationFrame(render);
}

/* ============================================================================
   7. THEME TOGGLE, CLIPBOARD & TOAST
   ============================================================================ */

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-text").textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    showToast(label);
  }
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const sun = document.getElementById("theme-icon-sun");
  const moon = document.getElementById("theme-icon-moon");

  const apply = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    sun.style.display = theme === "light" ? "" : "none";
    moon.style.display = theme === "dark" ? "" : "none";
    try {
      localStorage.setItem("za-theme", theme);
    } catch {
      /* ignore */
    }
  };

  let saved = "light";
  try {
    saved = localStorage.getItem("za-theme") || "light";
  } catch {
    /* ignore */
  }
  apply(saved);

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    apply(next);
    showToast(next === "dark" ? "已切换至静夜墨玻" : "已切换至极昼雾玻");
  });
}

function initFontToggle() {
  const btn = document.getElementById("font-toggle");
  const label = document.getElementById("font-toggle-label");
  if (!btn || !label) return;

  const apply = (mode) => {
    document.documentElement.setAttribute("data-font", mode);
    label.textContent = mode === "kai" ? "楷" : "宋";
    try {
      localStorage.setItem("za-font", mode);
    } catch {
      /* ignore */
    }
  };

  let saved = "song";
  try {
    saved = localStorage.getItem("za-font") || "song";
  } catch {
    /* ignore */
  }
  apply(saved);

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-font");
    const next = current === "kai" ? "song" : "kai";
    apply(next);
    showToast(next === "kai" ? "已切换为温润楷体" : "已切换为典雅宋体");
    requestAnimationFrame(() => {
      syncNavThumb();
    });
  });
}

document.getElementById("print-btn").addEventListener("click", () => {
  window.print();
});

/* ============================================================================
   8. HERO INTERACTIVE LENS DECK (此刻 / 轨迹 / 名片)
   ============================================================================ */

function initLensDeck() {
  const tabsWrap = document.getElementById("lens-tabs");
  const label = document.getElementById("lens-label");
  if (!tabsWrap) return;

  const labels = { now: "PROFILE · NOW", journey: "TIMELINE · 22—27", card: "WALLET · ID" };
  tabsWrap.querySelectorAll(".lens-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.lens;
      tabsWrap.querySelectorAll(".lens-tab").forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      document.querySelectorAll("[data-lens-pane]").forEach((pane) => {
        pane.classList.toggle("active", pane.dataset.lensPane === key);
      });
      if (label) label.textContent = labels[key] || "PROFILE";
    });
  });

  // Render interactive journey timeline
  const rail = document.getElementById("journey-rail");
  const detail = document.getElementById("journey-detail");
  if (!rail || !detail) return;

  const showNode = (idx) => {
    const n = JOURNEY_NODES[idx];
    if (!n) return;
    rail.querySelectorAll(".journey-node").forEach((b, i) => b.classList.toggle("active", i === idx));
    detail.innerHTML = `
      <div class="journey-detail-head">
        <h3>${n.title}</h3>
        <span>${n.year}</span>
      </div>
      <p class="journey-detail-sub">${n.sub}</p>
      <p class="journey-detail-note">${n.note}</p>
    `;
  };

  rail.innerHTML = JOURNEY_NODES.map(
    (n, i) =>
      `<button class="journey-node ${i === JOURNEY_NODES.length - 1 ? "active" : ""}" type="button" data-j-idx="${i}">
        <span class="jy">${n.year}</span>
        <span class="jt">${n.title}</span>
      </button>`
  ).join("");

  rail.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-j-idx]");
    if (btn) showNode(parseInt(btn.dataset.jIdx, 10));
  });
  showNode(JOURNEY_NODES.length - 1);
}

/* ============================================================================
   9. SPOTLIGHT COMMAND PALETTE (⌘K / Ctrl+K / /)
   ============================================================================ */

let openCommandPalette = () => {};

function initCommandPalette() {
  const trigger = document.getElementById("cmd-trigger");
  const backdrop = document.getElementById("cmd-backdrop");
  const modal = document.getElementById("cmd-modal");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const closeBtn = document.getElementById("cmd-close");
  if (!modal || !input || !list) return;

  const items = [
    ...EXPERIENCES.map((e) => ({
      title: `${e.company} · ${e.role}`,
      sub: e.period,
      group: e.isCurrent ? "当前实习" : "实习经历",
      run: () => openDrawer({ kicker: e.isCurrent ? "CURRENT INTERNSHIP" : "INTERNSHIP CASE STUDY", title: e.company, role: e.role, period: e.period, summary: e.summary, bullets: e.bullets, tags: e.skills, links: e.links }),
    })),
    ...PROJECTS.map((p) => ({
      title: p.title,
      sub: p.subtitle,
      group: "独立项目",
      run: () => openDrawer({ kicker: "INDEPENDENT PROJECT", title: p.title, role: p.subtitle, period: p.period, summary: p.summary, bullets: p.bullets, tags: p.tags, links: p.links }),
    })),
    { title: "打开在线 Demo · 增长罗盘 Northstar", sub: "rocosong.github.io/northstar/", group: "外链", run: () => window.open("https://rocosong.github.io/northstar/", "_blank", "noopener") },
    { title: "访问 GitHub · @RocoSONG", sub: "github.com/RocoSONG", group: "外链", run: () => window.open("https://github.com/RocoSONG", "_blank", "noopener") },
    { title: "打开「问问我」互动名片助手", sub: "快捷了解经历、项目与联系信息", group: "交互", run: () => openAskPanel() },
    { title: "切换字体（宋体 / 楷体）", sub: "即时切换中文字体风格", group: "外观", run: () => document.getElementById("font-toggle")?.click() },
    { title: "切换主题（极昼雾玻 / 静夜墨玻）", sub: "即时切换浅色 / 深色玻璃主题", group: "外观", run: () => document.getElementById("theme-toggle")?.click() },
    { title: "复制邮箱", sub: "sza20040918@outlook.com", group: "联系", run: () => copyText("sza20040918@outlook.com", "邮箱已复制到剪贴板") },
    { title: "复制手机号", sub: "15173318729", group: "联系", run: () => copyText("15173318729", "手机号已复制到剪贴板") },
    ...["experience", "projects", "education", "skills", "contact"].map((id) => ({
      title: `跳转到「${{ experience: "实习与实践经历", projects: "独立项目与交互实验", education: "教育背景与荣誉", skills: "技能与能力图谱", contact: "联系方式" }[id]}」`,
      sub: `#${id}`,
      group: "导航",
      run: () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
    })),
  ];

  let filtered = items;
  let activeIdx = 0;

  const renderList = () => {
    if (!filtered.length) {
      list.innerHTML = `<div class="cmd-empty">没有找到匹配项，试试搜索 “FDE”、“Agent” 或 “增长”</div>`;
      return;
    }
    list.innerHTML = filtered
      .map(
        (it, i) => `
      <button class="cmd-item ${i === activeIdx ? "active" : ""}" type="button" data-cmd-i="${i}">
        <div>
          <div class="cmd-item-title">${it.title}</div>
          <div class="cmd-item-sub">${it.sub}</div>
        </div>
        <span class="cmd-item-group">${it.group}</span>
      </button>`
      )
      .join("");
  };

  const close = () => {
    backdrop.classList.remove("open");
    modal.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-hidden", "true");
  };

  openCommandPalette = () => {
    input.value = "";
    filtered = items;
    activeIdx = 0;
    renderList();
    backdrop.classList.add("open");
    modal.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => input.focus(), 40);
  };

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    filtered = q ? items.filter((it) => `${it.title} ${it.sub} ${it.group}`.toLowerCase().includes(q)) : items;
    activeIdx = 0;
    renderList();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIdx = filtered.length ? (activeIdx + 1) % filtered.length : 0;
      renderList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = filtered.length ? (activeIdx - 1 + filtered.length) % filtered.length : 0;
      renderList();
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      const fn = filtered[activeIdx].run;
      close();
      fn();
    }
  });

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-i]");
    if (!btn) return;
    const item = filtered[parseInt(btn.dataset.cmdI, 10)];
    if (item) {
      close();
      item.run();
    }
  });

  trigger?.addEventListener("click", openCommandPalette);
  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.classList.contains("open")) close();
      else openCommandPalette();
    } else if (e.key === "Escape" && modal.classList.contains("open")) {
      close();
    } else if (e.key === "/" && !modal.classList.contains("open") && document.activeElement?.tagName !== "INPUT") {
      e.preventDefault();
      openCommandPalette();
    }
  });
}

/* ============================================================================
   10. FLOATING "问问我" MINI-AGENT CONSOLE
   ============================================================================ */

let openAskPanel = () => {};

function initAskAssistant() {
  const fab = document.getElementById("ask-fab");
  const panel = document.getElementById("ask-panel");
  const closeBtn = document.getElementById("ask-close");
  const promptsWrap = document.getElementById("ask-prompts");
  const stream = document.getElementById("ask-stream");
  if (!fab || !panel || !promptsWrap || !stream) return;

  let typingTimer = null;

  const setOpen = (state) => {
    panel.classList.toggle("open", state);
    panel.setAttribute("aria-hidden", state ? "false" : "true");
    fab.setAttribute("aria-expanded", state ? "true" : "false");
  };

  openAskPanel = () => setOpen(true);

  promptsWrap.innerHTML = ASSISTANT_QA.map(
    (qa) => `<button class="ask-chip" type="button" data-qa="${qa.id}">${qa.prompt}</button>`
  ).join("");

  const playAnswer = (qa) => {
    if (typingTimer) clearInterval(typingTimer);
    const u = document.createElement("div");
    u.className = "ask-msg-user";
    u.textContent = qa.prompt;
    stream.appendChild(u);

    const b = document.createElement("div");
    b.className = "ask-msg-bot";
    const textEl = document.createElement("div");
    b.appendChild(textEl);
    stream.appendChild(b);
    stream.scrollTop = stream.scrollHeight;

    const full = qa.answer;
    if (prefersReducedMotion) {
      textEl.textContent = full;
      appendActions(b, qa.actions);
      return;
    }

    let i = 0;
    typingTimer = setInterval(() => {
      i += 3;
      textEl.textContent = full.slice(0, i);
      stream.scrollTop = stream.scrollHeight;
      if (i >= full.length) {
        clearInterval(typingTimer);
        typingTimer = null;
        textEl.textContent = full;
        appendActions(b, qa.actions);
        stream.scrollTop = stream.scrollHeight;
      }
    }, 16);
  };

  const appendActions = (parent, actions = []) => {
    if (!actions.length) return;
    const row = document.createElement("div");
    row.className = "ask-actions-row";
    actions.forEach((a) => {
      if (a.type === "url") {
        const el = document.createElement("a");
        el.className = "ask-act-btn";
        el.href = a.url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.textContent = a.label;
        row.appendChild(el);
      } else {
        const el = document.createElement("button");
        el.className = "ask-act-btn";
        el.type = "button";
        el.textContent = a.label;
        el.addEventListener("click", () => {
          if (a.type === "exp") {
            const exp = EXPERIENCES.find((x) => x.id === a.id);
            if (exp) openDrawer({ kicker: exp.isCurrent ? "CURRENT INTERNSHIP" : "INTERNSHIP CASE STUDY", title: exp.company, role: exp.role, period: exp.period, summary: exp.summary, bullets: exp.bullets, tags: exp.skills, links: exp.links });
          } else if (a.type === "scroll") {
            document.getElementById(a.target)?.scrollIntoView({ behavior: "smooth" });
            setOpen(false);
          } else if (a.type === "palette") {
            setOpen(false);
            openCommandPalette();
          } else if (a.type === "copy") {
            copyText(a.value, a.msg || "已复制");
          }
        });
        row.appendChild(el);
      }
    });
    parent.appendChild(row);
  };

  promptsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qa]");
    if (!btn) return;
    const qa = ASSISTANT_QA.find((x) => x.id === btn.dataset.qa);
    if (qa) playAnswer(qa);
  });

  fab.addEventListener("click", () => setOpen(!panel.classList.contains("open")));
  closeBtn?.addEventListener("click", () => setOpen(false));
}

/* ============================================================================
   BOOT
   ============================================================================ */

renderMetrics();
renderExperiences();
renderProjects();
renderEducationAndAwards();
renderSkills();

initFontToggle();
initThemeToggle();
initFluidCanvas();
initSegmentedFilters();
initScrollSpy();
initObservers();
initPointerEffects();
initLensDeck();
initCommandPalette();
initAskAssistant();
