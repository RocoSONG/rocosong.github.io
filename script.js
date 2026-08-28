/* ============================================================
   宋子昂 · 个人主页 — 交互脚本
   ============================================================ */
(function () {
  'use strict';

  const html = document.documentElement;
  html.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------- 主题切换 ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('sz-theme');
  if (saved === 'dark' || saved === 'light') html.dataset.theme = saved;

  themeBtn.addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    localStorage.setItem('sz-theme', next);
  });

  /* ---------- 页脚年份 ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 滚动进度条 ---------- */
  const progress = document.querySelector('.scroll-progress');
  const nav = document.getElementById('nav');

  function onScroll() {
    const st = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? (st / h) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('scrolled', st > 30);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal 入场动画（IntersectionObserver + 分组错峰） ---------- */
  // 给成组的 .reveal 设置递增延迟
  document.querySelectorAll('.reveal').forEach((el) => {
    const siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > .reveal') : [];
    if (siblings.length > 1) {
      const idx = Array.prototype.indexOf.call(siblings, el);
      el.style.setProperty('--d', (idx * 0.1).toFixed(2) + 's');
    }
  });

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  /* ---------- 数字滚动 ---------- */
  function countUp(numEl, data) {
    const target = parseFloat(data.count) || 0;
    const prefix = data.prefix || '';
    const suffix = data.suffix || '';
    const dur = 1600;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      numEl.textContent = prefix + Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        countUp(e.target.querySelector('.stat-num'), e.target.dataset);
        statObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat').forEach((el) => statObs.observe(el));

  /* ---------- 导航滚动高亮 ---------- */
  const links = Array.from(document.querySelectorAll('.nav-links a'));
  const sectionMap = links.map((l) => document.querySelector(l.getAttribute('href')));
  const spyObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const id = '#' + e.target.id;
        links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionMap.filter(Boolean).forEach((s) => spyObs.observe(s));

  /* ---------- 3D 倾斜卡片 ---------- */
  if (!reduceMotion && !isTouch) {
    document.querySelectorAll('.tilt').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', (px * 6).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-py * 6).toFixed(2) + 'deg');
      });
      el.addEventListener('mouseleave', () => {
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* ---------- 自定义光标 ---------- */
  if (!reduceMotion && !isTouch) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });

    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();

    const hoverSel = 'a, button, .tilt, .pill, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverSel)) {
        dot.classList.add('is-hover');
        ring.classList.add('is-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverSel)) {
        dot.classList.remove('is-hover');
        ring.classList.remove('is-hover');
      }
    });
  }

  /* ---------- 磁性按钮 ---------- */
  if (!reduceMotion && !isTouch) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.28}px, ${dy * 0.28}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- 背景光斑视差 ---------- */
  if (!reduceMotion && !isTouch) {
    const orbs = document.querySelectorAll('.orb');
    let tx = 0, ty = 0;
    window.addEventListener('mousemove', (e) => {
      tx = (e.clientX / window.innerWidth - 0.5);
      ty = (e.clientY / window.innerHeight - 0.5);
    });
    (function parallax() {
      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 14;
        orb.style.transform = `translate(${tx * depth}px, ${ty * depth}px)`;
      });
      requestAnimationFrame(parallax);
    })();
  }
})();
