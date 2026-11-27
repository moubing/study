/* 首页交互。没有依赖，直接在浏览器里跑。 */
(() => {
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, t) => a + (b - a) * t;

const DATA = JSON.parse($("#site-data").textContent);
const SEC = Object.fromEntries(DATA.sections.map((s) => [s.dir, s]));
const ITEM = new Map(DATA.items.map((it) => [it.id, it]));
const TOTAL = DATA.items.length;

/* ════════════ 看过的记录 ════════════ */
const KEY_SEEN = "study:seen", KEY_LAST = "study:last";
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let seen = load(KEY_SEEN, {});
const cards = $$(".card");
const cardById = new Map(cards.map((c) => [c.dataset.id, c]));

function paintSeen() {
  cards.forEach((c) => {
    const on = !!seen[c.dataset.id];
    c.classList.toggle("is-seen", on);
    const b = $(".seen", c);
    b.setAttribute("aria-pressed", on);
    b.title = on ? "取消看过" : "标记为看过";
  });
  $$(".sec").forEach((sec) => {
    const list = $$(".card", sec), n = list.filter((c) => seen[c.dataset.id]).length;
    const ring = $(".ring", sec);
    ring.style.setProperty("--off", 100 - (n / list.length) * 100);
    $(".ring b", sec).textContent = n;
    ring.setAttribute("aria-label", `已看 ${n} / ${list.length}`);
  });
  $("#seen-total").textContent = DATA.items.filter((it) => seen[it.id]).length;
  const last = ITEM.get(load(KEY_LAST, null));
  const resume = $("#resume");
  resume.hidden = !last;
  if (last) {
    resume.href = last.href;
    resume.dataset.id = last.id;
    $(".resume-v", resume).textContent = `${last.label}. ${last.name}`;
  }
}
function markOpened(id) {
  seen[id] = Date.now();
  save(KEY_SEEN, seen);
  save(KEY_LAST, id);
}
cards.forEach((c) => {
  $(".seen", c).addEventListener("click", () => {
    const id = c.dataset.id;
    if (seen[id]) delete seen[id];
    else {
      seen[id] = Date.now();
      c.classList.remove("just-seen"); void c.offsetWidth; c.classList.add("just-seen");
    }
    save(KEY_SEEN, seen);
    paintSeen();
  });
});
$("#clear-seen").addEventListener("click", () => {
  if (!confirm("清空这台设备上的看过记录？")) return;
  seen = {};
  save(KEY_SEEN, seen);
  try { localStorage.removeItem(KEY_LAST); } catch {}
  paintSeen();
});

/* ════════════ 打开题目：一律新标签页 ════════════ */
// 链接本身带 target="_blank"，这里只负责记下“看过”
function idOfLink(a) {
  return a.closest(".card")?.dataset.id || a.dataset.id || DATA.items.find((it) => it.href === a.getAttribute("href"))?.id;
}
function onOpen(e) {
  if (e.type === "auxclick" && e.button !== 1) return;
  const a = e.target.closest("a.card-in, a.mq-item, a#resume, a.pool-link");
  const id = a && idOfLink(a);
  if (!id) return;
  markOpened(id);
  // 等新标签页打开后再刷新，避免卡片在点击瞬间跳动
  setTimeout(paintSeen, 250);
}
document.addEventListener("click", onOpen);
document.addEventListener("auxclick", onOpen);
function openItem(id) {
  const it = ITEM.get(id);
  if (!it) return;
  markOpened(id);
  window.open(it.href, "_blank", "noopener");
  paintSeen();
}
// 其他标签页改了记录、或者切回本页时，重新读一遍
const resync = () => { seen = load(KEY_SEEN, {}); paintSeen(); };
addEventListener("storage", (e) => { if (e.key === KEY_SEEN || e.key === KEY_LAST || e.key === null) resync(); });
addEventListener("pageshow", resync);
document.addEventListener("visibilitychange", () => { if (!document.hidden) resync(); });

/* ════════════ 页内锚点平滑滚动 ════════════ */
function scrollToEl(el, offset = 0) {
  const top = el === document.body ? 0 : el.getBoundingClientRect().top + scrollY - offset;
  scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.id === "resume") return;
  const id = a.getAttribute("href").slice(1);
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  if (el.classList.contains("sec")) {
    // 点分类时，如果当前筛掉了这个分类，先切回全部
    if (el.hidden || state.tab !== "all") { state.tab = "all"; state.tag = null; state.q = q.value = ""; apply(false); }
    scrollToEl(el, 150);
  } else scrollToEl(el, id === "catalog" ? 8 : 0);
});

/* ════════════ 开场 ════════════ */
const introListeners = [];
function introDone() {
  root.classList.add("intro-done");
  introListeners.forEach((f) => f());
}
function runIntro() {
  if (root.classList.contains("no-intro")) { requestAnimationFrame(introDone); return; }
  const loader = $("#loader"), n = $("#loader-n"), bar = $("#loader-bar");
  const t0 = performance.now(), dur = 1100;
  const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1800))]);
  const tick = (now) => {
    const p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
    n.textContent = String(Math.round(e * TOTAL)).padStart(3, "0");
    bar.style.width = e * 100 + "%";
    if (p < 1) requestAnimationFrame(tick);
    else fontsReady.then(() => {
      loader.classList.add("done");
      try { sessionStorage.setItem("study:intro", "1"); } catch {}
      setTimeout(introDone, 380);
      setTimeout(() => loader.remove(), 1000);
    });
  };
  requestAnimationFrame(tick);
}

/* ════════════ 导航：往下滚收起，往上滚出现 ════════════ */
let lastY = scrollY, scrollVel = 0;
addEventListener("scroll", () => {
  const y = scrollY, dy = y - lastY;
  scrollVel = dy;
  if (y > innerHeight * 0.7 && dy > 6) document.body.classList.add("nav-hidden");
  else if (dy < -6 || y < innerHeight * 0.5) document.body.classList.remove("nav-hidden");
  lastY = y;
}, { passive: true });

/* ════════════ 极光跟随鼠标 ════════════ */
const hero = $(".hero"), aurora = $("#aurora");
if (!reduce) hero.addEventListener("pointermove", (e) => {
  aurora.style.setProperty("--ax", `${(e.clientX / innerWidth - 0.5) * -60}px`);
  aurora.style.setProperty("--ay", `${(e.clientY / innerHeight - 0.5) * -40}px`);
});

/* ════════════ 跑马灯：随滚动加速 ════════════ */
const rows = $$(".mq-row").map((row) => {
  const track = $(".mq-track", row);
  track.innerHTML += track.innerHTML; // 复制一份，首尾接上
  return { row, track, speed: parseFloat(row.dataset.speed), x: 0, hover: 0, w: 0 };
});
let mqVisible = true, boost = 0;
new IntersectionObserver(([e]) => { mqVisible = e.isIntersecting; }).observe($("#marquee"));
rows.forEach((r) => {
  r.row.addEventListener("pointerenter", () => { r.hover = 1; });
  r.row.addEventListener("pointerleave", () => { r.hover = 0; });
});
function marqueeFrame(dt) {
  if (!mqVisible || reduce) return;
  boost = lerp(boost, clamp(Math.abs(scrollVel) * 0.12, 0, 6), 0.08);
  scrollVel *= 0.9;
  const dir = scrollVel < -1 ? -1 : 1;
  rows.forEach((r) => {
    if (!r.w) r.w = r.track.scrollWidth / 2;
    const slow = r.hover ? 0.15 : 1;
    r.x -= r.speed * (1 + boost) * slow * dir * dt * 0.06;
    if (r.x <= -r.w) r.x += r.w;
    if (r.x > 0) r.x -= r.w;
    r.track.style.transform = `translate3d(${r.x}px,0,0)`;
  });
}
addEventListener("resize", () => rows.forEach((r) => { r.w = 0; }));

/* ════════════ 主题：跟随系统 / 浅色 / 深色 ════════════ */
const KEY_THEME = "study:theme";
const sysLight = matchMedia("(prefers-color-scheme: light)");
// 画布用的颜色，CSS 变量管不到 canvas，所以单独列一份
const PALETTE = {
  dark: {
    ink: "232, 237, 249", beam: "122, 240, 255", drop: "160, 230, 255", splash: "180, 240, 255",
    water: [[0, "rgba(122, 240, 255, .78)"], [0.45, "rgba(74, 168, 255, .55)"], [1, "rgba(139, 123, 255, .38)"]],
    surf: "rgba(210, 250, 255, .95)", glow: "rgba(122, 240, 255, .9)",
    barTop: "rgba(232, 237, 249, .30)", barBot: "rgba(232, 237, 249, .06)", barStroke: "rgba(232, 237, 249, .28)", hi: "rgba(255, 255, 255, .55)",
    hoverFill: "rgba(122, 240, 255, .18)", hoverStroke: "rgba(122, 240, 255, .8)",
    label: "rgba(147, 160, 191, .55)", low: "#ff6a3d", tipBg: "rgba(16, 23, 43, .9)", tipOn: "#7af0ff", tipOff: "#e8edf9",
    meta: "#0b1020",
  },
  light: {
    ink: "15, 22, 41", beam: "8, 145, 178", drop: "37, 99, 235", splash: "37, 99, 235",
    water: [[0, "rgba(34, 211, 238, .62)"], [0.45, "rgba(59, 130, 246, .45)"], [1, "rgba(124, 58, 237, .32)"]],
    surf: "rgba(8, 145, 178, .95)", glow: "rgba(8, 145, 178, .4)",
    barTop: "rgba(255, 255, 255, .98)", barBot: "rgba(255, 255, 255, .6)", barStroke: "rgba(15, 22, 41, .2)", hi: "rgba(255, 255, 255, 1)",
    hoverFill: "rgba(8, 145, 178, .1)", hoverStroke: "rgba(8, 145, 178, .75)",
    label: "rgba(77, 88, 115, .75)", low: "#ea580c", tipBg: "rgba(255, 255, 255, .96)", tipOn: "#0e7490", tipOff: "#0f1629",
    meta: "#f2f4f9",
  },
};
const resolvedTheme = () => root.getAttribute("data-theme") === "light" ? "light" : "dark";
let P = PALETTE[resolvedTheme()];
const themeEl = $("#theme"), themeTip = $("#theme-tip");
let themeMode = (() => { try { const m = localStorage.getItem(KEY_THEME); return m === "light" || m === "dark" ? m : "system"; } catch { return "system"; } })();
const onThemeChange = [];
function paintThemeUI() {
  themeEl.dataset.mode = themeMode;
  $$("button", themeEl).forEach((b) => b.setAttribute("aria-checked", b.dataset.mode === themeMode));
  const r = resolvedTheme() === "light" ? "浅色" : "深色";
  themeTip.textContent = themeMode === "system" ? `跟随系统 · 当前${r}` : r;
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = PALETTE[resolvedTheme()].meta;
}
function setResolved(next, from) {
  if (resolvedTheme() === next) return;
  const swap = () => {
    root.setAttribute("data-theme", next);
    P = PALETTE[next];
    onThemeChange.forEach((f) => f());
    paintThemeUI();
  };
  if (from && document.startViewTransition && !reduce && !document.hidden) {
    // 从按钮位置画圆扩散
    const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    root.style.setProperty("--tx", x + "px");
    root.style.setProperty("--ty", y + "px");
    root.style.setProperty("--tr", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
    const vt = document.startViewTransition(swap);
    // 动画被中止（比如页面切到后台）时，颜色照样会切过去，忽略报错即可
    vt.ready.catch(() => {});
    vt.finished.catch(() => {});
  } else if (!reduce) {
    root.classList.add("theme-fade");
    swap();
    setTimeout(() => root.classList.remove("theme-fade"), 450);
  } else swap();
}
function applyThemeMode(mode, from) {
  themeMode = mode;
  try { mode === "system" ? localStorage.removeItem(KEY_THEME) : localStorage.setItem(KEY_THEME, mode); } catch {}
  setResolved(mode === "system" ? (sysLight.matches ? "light" : "dark") : mode, from);
  paintThemeUI();
}
themeEl.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-mode]");
  if (b && b.dataset.mode !== themeMode) applyThemeMode(b.dataset.mode, b);
});
// 单选组的方向键
themeEl.addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const modes = ["system", "light", "dark"];
  const next = modes[(modes.indexOf(themeMode) + (e.key === "ArrowRight" ? 1 : 2)) % 3];
  const b = $(`button[data-mode="${next}"]`, themeEl);
  applyThemeMode(next, b);
  b.focus();
  e.preventDefault();
});
sysLight.addEventListener("change", () => { if (themeMode === "system") { setResolved(sysLight.matches ? "light" : "dark"); paintThemeUI(); } });
// 其他标签页改了主题，这边也跟着变
addEventListener("storage", (e) => {
  if (e.key !== KEY_THEME && e.key !== null) return;
  const m = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "system";
  if (m !== themeMode) applyThemeMode(m);
});
paintThemeUI();

/* ════════════ 首屏：接雨水 ════════════ */
const Pool = (() => {
  const cv = $("#pool"), ctx = cv.getContext("2d");
  const ui = $("#pool-ui"), codeEl = $("#pool-code"), totalEl = $("#pool-total");
  const EXAMPLE = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]; // LeetCode 42 的示例
  const EXTRA = [0, 2, 1, 3, 1, 0, 2, 1, 3, 0, 1, 2];
  const S = 6; // 每列水面采样点
  let W = 0, H = 0, G = 52, colStart = 0, n = 0, baseY = 0, rowsMax = 0, uiTop = 0;
  let heights = [], shown = [], water = [], shownW = [], user = false;
  let wy = new Float32Array(0), wv = new Float32Array(0);
  let hover = -1, dragging = false, visible = true, started = false, introAt = 0;
  let drops = [], splashes = [], lastDrop = 0, waterGrad = null, barGrad = null, shownTotal = -1;

  function computeWater() {
    const lm = [], rm = [];
    for (let i = 0; i < n; i++) lm[i] = Math.max(heights[i], i ? lm[i - 1] : 0);
    for (let i = n - 1; i >= 0; i--) rm[i] = Math.max(heights[i], i < n - 1 ? rm[i + 1] : 0);
    water = heights.map((h, i) => Math.min(lm[i], rm[i]) - h);
  }
  function layout() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const inner = $(".hero-in"), ir = inner.getBoundingClientRect(), hr = hero.getBoundingClientRect();
    const left = ir.left - hr.left, right = ir.right - hr.left;
    const wide = W >= 960;
    G = wide ? 52 : W >= 640 ? 44 : 38;
    const x0 = wide ? left + (right - left) * 0.55 : left;
    const prevN = n;
    n = Math.max(5, Math.floor((right - x0) / G));
    colStart = right - n * G;
    if (wide) {
      uiTop = parseFloat(getComputedStyle(inner).paddingTop) + 8;
      baseY = Math.min(H - 150, uiTop + 180 + 9 * G);
      rowsMax = Math.max(4, Math.floor((baseY - uiTop - 60) / G));
    } else {
      baseY = H - 84;
      rowsMax = W >= 640 ? 6 : 5;
      uiTop = baseY - rowsMax * G - 64;
    }
    if (!user || prevN !== n) {
      const scale = rowsMax >= 8 ? 2 : 1;
      const src = EXAMPLE.concat(EXTRA, EXTRA, EXTRA);
      const off = n < EXAMPLE.length ? Math.floor((EXAMPLE.length - n) / 2) : 0;
      const prev = heights;
      heights = Array.from({ length: n }, (_, i) => Math.min(rowsMax, (user && i < prev.length ? prev[i] : src[i + off] * scale)));
    } else heights = heights.map((h) => Math.min(rowsMax, h));
    shown = heights.map((_, i) => shown[i] ?? 0);
    shownW = heights.map((_, i) => shownW[i] ?? 0);
    wy = new Float32Array(n * S + 1); wv = new Float32Array(n * S + 1);
    computeWater();
    ui.style.setProperty("--px", colStart + "px");
    ui.style.setProperty("--py", uiTop + "px");
    ui.style.setProperty("--pw", n * G + "px");
    makeGrads();
    setCode(hover);
    if (reduce) draw();
  }
  function makeGrads() {
    waterGrad = ctx.createLinearGradient(0, baseY - rowsMax * G, 0, baseY);
    P.water.forEach(([o, c]) => waterGrad.addColorStop(o, c));
    barGrad = ctx.createLinearGradient(0, baseY - rowsMax * G, 0, baseY);
    barGrad.addColorStop(0, P.barTop);
    barGrad.addColorStop(1, P.barBot);
  }
  onThemeChange.push(() => { makeGrads(); draw(); kick(); });
  const yOf = (h) => baseY - h * G;
  const colAt = (x) => { const i = Math.floor((x - colStart) / G); return i >= 0 && i < n ? i : -1; };
  function inRegion(e) {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return colAt(x) >= 0 && y > yOf(rowsMax + 0.5) && y < baseY + G * 0.6;
  }
  const surfaceAt = (k) => {
    const i = Math.min(n - 1, Math.floor(k / S));
    return yOf(shown[i] + shownW[i]) + wy[k] * Math.min(1, shownW[i] * 1.5);
  };
  function disturb(x, force) {
    const k = Math.round((x - colStart) / (G / S));
    for (let d = -2; d <= 2; d++) {
      const j = k + d;
      if (j >= 0 && j < wv.length) wv[j] += force * (1 - Math.abs(d) * 0.3);
    }
  }

  /* 代码面板：默认讲公式，悬停时代入这一列的数 */
  const span = (c, t) => `<span class="${c}">${t}</span>`;
  function setCode(i) {
    if (!codeEl) return;
    if (i < 0) {
      codeEl.innerHTML = [
        span("c", "// 每一列能接的水"),
        `${span("v", "water")}[i] ${span("o", "=")} ${span("f", "min")}(leftMax, rightMax) ${span("o", "-")} h[i]`,
        "",
        span("c", "// 把鼠标移到柱子上，或者拖动改高度"),
      ].join("\n");
      return;
    }
    let lmax = 0, rmax = 0;
    for (let j = 0; j <= i; j++) lmax = Math.max(lmax, heights[j]);
    for (let j = i; j < n; j++) rmax = Math.max(rmax, heights[j]);
    const w = water[i];
    codeEl.innerHTML = [
      span("c", `// 第 ${i} 列，高 h[${i}] = ${heights[i]}`),
      `leftMax  ${span("o", "=")} ${span("n", lmax)}   ${span("c", "// 左边最高")}`,
      `rightMax ${span("o", "=")} ${span("n", rmax)}   ${span("c", "// 右边最高")}`,
      `${span("v", "water")}[${i}] ${span("o", "=")} ${span("f", "min")}(${span("n", lmax)}, ${span("n", rmax)}) ${span("o", "-")} ${span("n", heights[i])} ${span("o", "=")} ${span("n", w)}`,
    ].join("\n");
  }

  function step(dt, now) {
    const k = reduce ? 1 : 1 - Math.exp(-dt / 90);
    const since = started ? now - introAt : -1;
    for (let i = 0; i < n; i++) {
      const barReady = reduce || (started && since > i * 55);
      const waterReady = reduce || (started && since > n * 55 + 200 + i * 30);
      const th = barReady ? heights[i] : 0, tw = waterReady ? water[i] : 0;
      shown[i] += (th - shown[i]) * k;
      shownW[i] += (tw - shownW[i]) * k;
      if (Math.abs(th - shown[i]) < 0.001) shown[i] = th;
      if (Math.abs(tw - shownW[i]) < 0.001) shownW[i] = tw;
    }
    if (reduce) return;
    // 水面：弹簧 + 向两边传播；没有水的地方清零，相当于墙
    const N = wy.length, SPREAD = 0.16;
    for (let j = 0; j < N; j++) { wv[j] += -0.022 * wy[j]; wv[j] *= 0.982; wy[j] += wv[j]; }
    for (let p = 0; p < 2; p++) {
      for (let j = 1; j < N; j++) { const d = SPREAD * (wy[j] - wy[j - 1]); wv[j - 1] += d; wv[j] -= d; }
    }
    for (let j = 0; j < N; j++) {
      const i = Math.min(n - 1, Math.floor(j / S));
      if (shownW[i] < 0.02) { wy[j] = 0; wv[j] = 0; }
      wy[j] = clamp(wy[j], -14, 14);
    }
    // 雨滴
    if (started && visible && now - lastDrop > 70) {
      lastDrop = now;
      drops.push({ x: colStart + Math.random() * n * G, y: -20 - Math.random() * 80, vy: 7 + Math.random() * 4 });
    }
    drops = drops.filter((d) => {
      d.vy += 0.35; d.y += d.vy;
      const i = colAt(d.x);
      if (i < 0) return d.y < H;
      const kk = Math.round((d.x - colStart) / (G / S));
      const hasWater = shownW[i] > 0.05;
      const surf = hasWater ? surfaceAt(kk) : yOf(shown[i]);
      if (d.y >= surf) {
        if (hasWater) disturb(d.x, 1.6);
        for (let s = 0; s < 3; s++) splashes.push({ x: d.x, y: surf, vx: (Math.random() - 0.5) * 3, vy: -1.5 - Math.random() * 2.5, life: 1, c: hasWater ? 1 : 0 });
        return false;
      }
      return true;
    });
    splashes = splashes.filter((s) => { s.vy += 0.25; s.x += s.vx; s.y += s.vy; s.life -= 0.04; return s.life > 0; });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // 悬停列的光束
    if (hover >= 0) {
      const x = colStart + hover * G;
      const g = ctx.createLinearGradient(0, yOf(rowsMax + 1), 0, baseY);
      g.addColorStop(0, `rgba(${P.beam}, 0)`);
      g.addColorStop(1, `rgba(${P.beam}, .13)`);
      ctx.fillStyle = g;
      ctx.fillRect(x, yOf(rowsMax + 1), G, (rowsMax + 1) * G);
    }
    // 雨
    ctx.lineCap = "round";
    drops.forEach((d) => {
      const g = ctx.createLinearGradient(d.x, d.y - d.vy * 2.4, d.x, d.y);
      g.addColorStop(0, `rgba(${P.drop}, 0)`);
      g.addColorStop(1, `rgba(${P.drop}, .45)`);
      ctx.strokeStyle = g; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(d.x, d.y - d.vy * 2.4); ctx.lineTo(d.x, d.y); ctx.stroke();
    });
    // 水
    for (let i = 0; i < n; i++) {
      if (shownW[i] < 0.01) continue;
      const x0 = colStart + i * G, bottom = yOf(shown[i]);
      ctx.beginPath();
      ctx.moveTo(x0, bottom);
      for (let s = 0; s <= S; s++) ctx.lineTo(x0 + (s * G) / S, surfaceAt(i * S + s));
      ctx.lineTo(x0 + G, bottom);
      ctx.closePath();
      ctx.fillStyle = waterGrad;
      ctx.fill();
    }
    ctx.save();
    ctx.shadowColor = P.glow; ctx.shadowBlur = 14;
    ctx.strokeStyle = P.surf; ctx.lineWidth = 2;
    for (let i = 0; i < n; i++) {
      if (shownW[i] < 0.01) continue;
      const x0 = colStart + i * G;
      ctx.beginPath();
      for (let s = 0; s <= S; s++) (s ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + (s * G) / S, surfaceAt(i * S + s));
      ctx.stroke();
    }
    ctx.restore();
    // 柱子：磨砂玻璃
    for (let i = 0; i < n; i++) {
      if (shown[i] < 0.01) continue;
      const x = colStart + i * G + 3, w = G - 6, top = yOf(shown[i]), h = shown[i] * G;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, top, w, h, [8, 8, 2, 2]) : ctx.rect(x, top, w, h);
      ctx.fillStyle = barGrad; ctx.fill();
      if (i === hover) { ctx.fillStyle = P.hoverFill; ctx.fill(); }
      ctx.strokeStyle = i === hover ? P.hoverStroke : P.barStroke;
      ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = P.hi;
      ctx.fillRect(x + 8, top + 1, w - 16, 1.5);
    }
    // 水花
    splashes.forEach((s) => {
      ctx.fillStyle = s.c ? `rgba(${P.splash}, ${s.life * 0.8})` : `rgba(${P.ink}, ${s.life * 0.5})`;
      ctx.fillRect(s.x - 1, s.y - 1, 2, 2);
    });
    // 地面
    const gl = ctx.createLinearGradient(colStart - 30, 0, colStart + n * G + 30, 0);
    gl.addColorStop(0, `rgba(${P.ink}, 0)`);
    gl.addColorStop(0.1, `rgba(${P.ink}, .5)`);
    gl.addColorStop(0.9, `rgba(${P.ink}, .5)`);
    gl.addColorStop(1, `rgba(${P.ink}, 0)`);
    ctx.fillStyle = gl;
    ctx.fillRect(colStart - 30, baseY, n * G + 60, 1.5);
    // 刻度：列号
    ctx.fillStyle = P.label;
    ctx.font = `11px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let i = 0; i < n; i++) ctx.fillText(i, colStart + i * G + G / 2, baseY + 10);

    if (hover >= 0) annotate(hover);

    const t = Math.round(shownW.reduce((a, b) => a + b, 0));
    if (t !== shownTotal) { shownTotal = t; totalEl.textContent = t; }
  }

  function annotate(i) {
    let li = 0, ri = n - 1;
    for (let j = 0; j <= i; j++) if (heights[j] >= heights[li]) li = j;
    for (let j = n - 1; j >= i; j--) if (heights[j] >= heights[ri]) ri = j;
    const cx = (j) => colStart + j * G + G / 2;
    const low = Math.min(heights[li], heights[ri]);
    ctx.save();
    [[li, heights[li]], [ri, heights[ri]]].forEach(([j, h]) => {
      if (j === i) return;
      const isLow = h === low;
      ctx.strokeStyle = isLow ? P.low : `rgba(${P.ink}, .45)`;
      ctx.lineWidth = isLow ? 2 : 1.5;
      ctx.setLineDash(isLow ? [] : [4, 6]);
      if (isLow) { ctx.shadowColor = P.low; ctx.shadowBlur = 12; }
      ctx.beginPath(); ctx.moveTo(cx(j), yOf(h)); ctx.lineTo(cx(i), yOf(h)); ctx.stroke();
      ctx.shadowBlur = 0; ctx.setLineDash([]);
      ctx.fillStyle = isLow ? P.low : `rgba(${P.ink}, .6)`;
      ctx.beginPath(); ctx.arc(cx(j), yOf(h), isLow ? 4.5 : 3.5, 0, Math.PI * 2); ctx.fill();
    });
    const w = water[i];
    const msg = w > 0 ? `接 ${w} 格` : heights[i] >= low ? "最高处，接不住" : "接不住";
    ctx.font = `700 13px ${getComputedStyle(document.body).fontFamily}`;
    const tw = ctx.measureText(msg).width + 22;
    const x = clamp(cx(i) - tw / 2, colStart, colStart + n * G - tw);
    const y = yOf(Math.max(heights[i] + w, low)) - 44;
    ctx.fillStyle = P.tipBg;
    ctx.strokeStyle = w > 0 ? P.hoverStroke : `rgba(${P.ink}, .25)`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, tw, 28, 14) : ctx.rect(x, y, tw, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = w > 0 ? P.tipOn : P.tipOff;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(msg, x + tw / 2, y + 14.5);
    ctx.restore();
  }

  let last = 0, raf = 0;
  function frame(now) {
    raf = 0;
    const dt = Math.min(48, now - (last || now)); last = now;
    step(dt, now);
    draw();
    marqueeFrame(dt);
    if (!reduce && (visible || mqVisible) && !document.hidden) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function setFrom(e) {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const i = colAt(x);
    if (i < 0) return;
    const h = clamp(Math.round((baseY - y) / G), 0, rowsMax);
    if (heights[i] !== h) {
      heights[i] = h; user = true; computeWater(); setCode(i);
      disturb(colStart + i * G + G / 2, (h - shown[i]) * 3);
    }
  }
  let lastPX = 0;
  hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button") || !inRegion(e)) return;
    dragging = true;
    cv.setPointerCapture?.(e.pointerId);
    setFrom(e); kick();
  });
  hero.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect();
    const inside = inRegion(e) && !e.target.closest("a, button");
    const h = inside || dragging ? colAt(e.clientX - r.left) : -1;
    if (dragging) setFrom(e);
    if (h !== hover) { hover = h; setCode(h); }
    // 鼠标划过水面带起波纹
    const i = colAt(e.clientX - r.left);
    if (i >= 0 && shownW[i] > 0.05) {
      const k = Math.round((e.clientX - r.left - colStart) / (G / S));
      const sy = surfaceAt(clamp(k, 0, wy.length - 1));
      if (Math.abs(e.clientY - r.top - sy) < 40) disturb(e.clientX - r.left, clamp((e.clientX - lastPX) * 0.12, -4, 4));
    }
    lastPX = e.clientX;
    if (reduce) draw();
    cursorPool = inside || dragging;
  });
  const stop = () => { dragging = false; };
  addEventListener("pointerup", stop);
  addEventListener("pointercancel", stop);
  hero.addEventListener("pointerleave", () => { if (!dragging) { hover = -1; setCode(-1); cursorPool = false; if (reduce) draw(); } });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(hero);
  new IntersectionObserver(([e]) => { if (e.isIntersecting) kick(); }).observe($("#marquee"));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  let rt = 0;
  new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { layout(); kick(); }); }).observe(hero);
  layout();
  return {
    start() { started = true; introAt = performance.now(); kick(); if (reduce) { step(16, introAt); draw(); } },
    kick,
  };
})();
introListeners.push(() => Pool.start());

/* ════════════ 卡片：倾斜、聚光、进场 ════════════ */
if (finePointer && !reduce) {
  const main = $("#main");
  main.addEventListener("pointermove", (e) => {
    const a = e.target.closest(".card-in");
    if (!a) return;
    const r = a.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    a.style.setProperty("--mx", `${x}px`);
    a.style.setProperty("--my", `${y}px`);
    a.style.setProperty("--rx", `${(0.5 - y / r.height) * 7}deg`);
    a.style.setProperty("--ry", `${(x / r.width - 0.5) * 9}deg`);
  });
  main.addEventListener("pointerout", (e) => {
    const a = e.target.closest(".card-in");
    if (a && !a.contains(e.relatedTarget)) { a.style.setProperty("--rx", "0deg"); a.style.setProperty("--ry", "0deg"); }
  });
}
const revealIO = new IntersectionObserver((entries) => {
  const enter = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
  enter.forEach((e, i) => {
    e.target.style.setProperty("--d", `${Math.min(i * 0.045, 0.4)}s`);
    e.target.classList.add("in");
    revealIO.unobserve(e.target);
  });
}, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
if (!reduce) $$(".card, .reveal-up").forEach((el) => revealIO.observe(el));
else $$(".card, .reveal-up").forEach((el) => el.classList.add("in"));

/* ════════════ 分类、解法、搜索（带 FLIP 动画） ════════════ */
const state = { tab: "all", tag: null, q: "" };
const params = new URLSearchParams(location.search);
if (params.get("tab") && SEC[params.get("tab")]) state.tab = params.get("tab");
if (params.get("tag") && $(`.chip[data-tag="${CSS.escape(params.get("tag"))}"]`)) state.tag = params.get("tag");
if (params.get("q")) state.q = params.get("q");
const q = $("#q");
q.value = state.q;

$$(".card-name, .card-tagline").forEach((el) => { el.dataset.text = el.textContent; });
const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function highlight(el, words) {
  const text = el.dataset.text;
  if (!words.length) { if (el.innerHTML !== escHtml(text)) el.textContent = text; return; }
  const lower = text.toLowerCase(), marks = new Array(text.length).fill(false);
  words.forEach((w) => { let i = lower.indexOf(w); while (i >= 0) { marks.fill(true, i, i + w.length); i = lower.indexOf(w, i + w.length); } });
  let html = "", open = false;
  for (let i = 0; i < text.length; i++) {
    if (marks[i] !== open) { html += marks[i] ? "<mark>" : "</mark>"; open = marks[i]; }
    html += escHtml(text[i]);
  }
  el.innerHTML = html + (open ? "</mark>" : "");
}

const tabInd = $(".tab-ind");
function moveTabInd() {
  const t = $(`.tab[data-tab="${state.tab}"]`);
  if (!t) return;
  tabInd.style.width = t.offsetWidth + "px";
  tabInd.style.transform = `translateX(${t.offsetLeft}px)`;
}

function apply(animate = true) {
  const words = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const doFlip = animate && !reduce;
  const first = new Map();
  if (doFlip) cards.forEach((c) => { if (!c.hidden) first.set(c, c.getBoundingClientRect()); });

  let shown = 0;
  cards.forEach((c) => {
    const ok = (state.tab === "all" || c.dataset.sec === state.tab)
      && (!state.tag || c.dataset.tags.split("|").includes(state.tag))
      && words.every((w) => c.dataset.q.includes(w));
    c.hidden = !ok;
    if (ok) { shown++; $$(".card-name, .card-tagline", c).forEach((el) => highlight(el, words)); }
  });
  $$(".sec").forEach((s) => { s.hidden = !$$(".card", s).some((c) => !c.hidden); });
  $$(".tab").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === state.tab));
  $$(".chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tag === state.tag));
  $("#chips").hidden = !(state.tab === "all" || state.tab === "algorithm");
  const filtered = state.tab !== "all" || state.tag || words.length;
  $("#count").textContent = filtered ? `${shown} 个` : "";
  $("#empty").hidden = shown > 0;
  moveTabInd();

  if (doFlip) {
    let entering = 0;
    cards.forEach((c) => {
      if (c.hidden) return;
      const r = c.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) { c.classList.add("in"); return; }
      const f = first.get(c);
      if (f) {
        const dx = f.left - r.left, dy = f.top - r.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.16,1,.3,1)" });
      } else {
        c.classList.add("in");
        c.animate([{ opacity: 0, transform: "translateY(24px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: Math.min(entering++ * 35, 350), easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
      }
    });
  }

  const p = new URLSearchParams();
  if (state.tab !== "all") p.set("tab", state.tab);
  if (state.tag) p.set("tag", state.tag);
  if (state.q.trim()) p.set("q", state.q.trim());
  const s = p.toString();
  history.replaceState(null, "", (s ? "?" + s : location.pathname) + location.hash);
}
// 筛选时如果已经滚过了列表开头，就先回到列表开头
function toCatalogTop() {
  const cat = $("#catalog");
  const top = cat.getBoundingClientRect().top + scrollY;
  if (scrollY > top + 10) scrollTo({ top, behavior: "auto" });
}
$$(".tab").forEach((b) => b.addEventListener("click", () => {
  state.tab = b.dataset.tab;
  if (state.tab !== "all" && state.tab !== "algorithm") state.tag = null;
  toCatalogTop(); apply();
}));
$$(".chip").forEach((b) => b.addEventListener("click", () => {
  state.tag = state.tag === b.dataset.tag ? null : b.dataset.tag;
  toCatalogTop(); apply();
}));
let qt = 0;
q.addEventListener("input", () => { clearTimeout(qt); qt = setTimeout(() => { state.q = q.value; apply(); }, 90); });
q.addEventListener("keydown", (e) => { if (e.key === "Escape") { q.value = ""; state.q = ""; apply(); q.blur(); } });
$("#reset").addEventListener("click", () => { state.tab = "all"; state.tag = null; state.q = q.value = ""; apply(); });
addEventListener("resize", moveTabInd);
document.fonts?.ready.then(moveTabInd);

/* ════════════ 随机来一题 ════════════ */
const slot = $("#random .slot");
let rolling = false;
$("#random").addEventListener("click", () => {
  if (rolling) return;
  let pool = cards.filter((c) => !c.hidden);
  if (!pool.length) pool = cards;
  const fresh = pool.filter((c) => !seen[c.dataset.id]);
  const from = fresh.length ? fresh : pool;
  const pick = from[Math.floor(Math.random() * from.length)];
  const label = (c) => { const it = ITEM.get(c.dataset.id); return `${it.label}. ${it.name}`; };
  $$(".card.picked").forEach((c) => c.classList.remove("picked"));
  const land = () => {
    slot.textContent = label(pick);
    rolling = false;
    pick.classList.add("in", "picked");
    const r = pick.getBoundingClientRect();
    scrollTo({ top: r.top + scrollY - (innerHeight - r.height) / 2, behavior: reduce ? "auto" : "smooth" });
    $(".card-in", pick).focus({ preventScroll: true });
    setTimeout(() => pick.classList.remove("picked"), 4200);
    setTimeout(() => { slot.textContent = "再来一题"; }, 2000);
  };
  if (reduce) return land();
  rolling = true;
  let t = 0, delay = 36;
  const spin = () => {
    slot.textContent = label(pool[Math.floor(Math.random() * pool.length)]);
    t += delay; delay *= 1.15;
    if (t < 950) setTimeout(spin, delay); else land();
  };
  spin();
});

/* ════════════ 搜索面板 Ctrl+K ════════════ */
const cmdk = $("#cmdk"), cq = $("#cmdk-q"), clist = $("#cmdk-list");
let cItems = [], cSel = 0, lastFocus = null;
function cmdkSearch(text) {
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) {
    const recent = Object.entries(seen).sort((a, b) => b[1] - a[1]).map(([id]) => ITEM.get(id)).filter(Boolean).slice(0, 5);
    const unseen = DATA.items.filter((it) => !seen[it.id]);
    const picks = [];
    while (picks.length < 5 && unseen.length) picks.push(unseen.splice(Math.floor(Math.random() * unseen.length), 1)[0]);
    return [...(recent.length ? [{ group: "最近看过" }, ...recent] : []), ...(picks.length ? [{ group: "随便看看" }, ...picks] : [])];
  }
  return DATA.items
    .map((it, idx) => {
      const name = it.name.toLowerCase(), label = it.label.toLowerCase();
      const hay = [label, name, it.tagline, ...it.keywords, ...it.tags, SEC[it.sec]?.name ?? ""].join(" ").toLowerCase();
      if (!words.every((w) => hay.includes(w))) return null;
      let score = 0;
      words.forEach((w) => {
        if (label === w) score += 100;
        if (name.startsWith(w)) score += 40;
        else if (name.includes(w)) score += 20;
        else score += 4;
      });
      return { it, score, idx };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .slice(0, 40)
    .map((r) => r.it);
}
function cmdkRender() {
  const res = cmdkSearch(cq.value);
  cItems = res.filter((r) => !r.group);
  cSel = 0;
  if (!cItems.length) { clist.innerHTML = `<li class="cmdk-none">没有找到「${escHtml(cq.value.trim())}」，换个题号或关键词试试</li>`; return; }
  let k = 0;
  clist.innerHTML = res.map((r) => {
    if (r.group) return `<li class="cmdk-group" role="presentation">// ${r.group}</li>`;
    const s = SEC[r.sec] || {};
    const i = k++;
    return `<li class="cmdk-item" role="option" id="cmdk-${i}" data-i="${i}" aria-selected="${i === 0}" style="--c1:${s.c1};--c2:${s.c2}">
      <span class="cmdk-no">${escHtml(r.label)}</span>
      <span><span class="cmdk-name">${escHtml(r.name)}</span><span class="cmdk-tag">${escHtml(r.tagline || r.keywords.join(" / "))}</span></span>
      <span class="cmdk-sec">${escHtml(s.name || r.sec)}</span>
    </li>`;
  }).join("");
  cq.setAttribute("aria-activedescendant", "cmdk-0");
}
function cmdkSelect(i) {
  if (!cItems.length) return;
  cSel = (i + cItems.length) % cItems.length;
  $$(".cmdk-item", clist).forEach((el) => el.setAttribute("aria-selected", +el.dataset.i === cSel));
  const el = $(`#cmdk-${cSel}`);
  el?.scrollIntoView({ block: "nearest" });
  cq.setAttribute("aria-activedescendant", `cmdk-${cSel}`);
}
function cmdkOpen() {
  if (!cmdk.hidden) return;
  lastFocus = document.activeElement;
  cmdk.hidden = false;
  cq.value = "";
  cmdkRender();
  cq.focus();
  document.body.style.overflow = "hidden";
}
function cmdkClose() {
  cmdk.hidden = true;
  document.body.style.overflow = "";
  lastFocus?.focus?.({ preventScroll: true });
}
function cmdkGo(i) {
  const it = cItems[i];
  if (!it) return;
  cmdkClose();
  openItem(it.id);
}
cq.addEventListener("input", cmdkRender);
cq.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); cmdkSelect(cSel + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); cmdkSelect(cSel - 1); }
  else if (e.key === "Enter") { e.preventDefault(); cmdkGo(cSel); }
  else if (e.key === "Escape") { e.preventDefault(); cmdkClose(); }
});
clist.addEventListener("pointermove", (e) => { const li = e.target.closest(".cmdk-item"); if (li && +li.dataset.i !== cSel) cmdkSelect(+li.dataset.i); });
clist.addEventListener("click", (e) => { const li = e.target.closest(".cmdk-item"); if (li) cmdkGo(+li.dataset.i); });
cmdk.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) cmdkClose(); });
$("#open-cmdk").addEventListener("click", cmdkOpen);
addEventListener("keydown", (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmdk.hidden ? cmdkOpen() : cmdkClose(); }
  else if (e.key === "/" && !typing && cmdk.hidden) { e.preventDefault(); cmdkOpen(); }
});

/* ════════════ 磁吸按钮 ════════════ */
if (finePointer && !reduce) {
  $$(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${dx * 0.22}px ${dy * 0.32}px`;
    });
    el.addEventListener("pointerleave", () => { el.style.translate = "0 0"; });
  });
}

/* ════════════ 自定义光标 ════════════ */
let cursorPool = false;
if (finePointer && !reduce) {
  const cur = $("#cursor"), dot = $(".cursor-dot", cur), ring = $(".cursor-ring", cur), lab = $(".cursor-label", cur);
  let mx = -100, my = -100, rx = -100, ry = -100, on = false;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    if (!on) { on = true; document.body.classList.add("has-cursor"); rx = mx; ry = my; loop(); }
    cur.classList.remove("is-hidden");
    const t = e.target;
    if (!t.closest?.(".hero")) cursorPool = false;
    const card = t.closest?.(".card-in, .cmdk-item, .mq-item");
    let mode = "";
    if (card) mode = "card";
    else if (cursorPool) mode = "drag";
    else if (t.closest?.("a, button, .chip, .tab, label")) mode = "link";
    cur.classList.toggle("is-card", mode === "card");
    cur.classList.toggle("is-drag", mode === "drag");
    cur.classList.toggle("is-link", mode === "link");
    if (mode === "card") {
      const sec = SEC[card.closest(".card")?.dataset.sec] || null;
      cur.style.setProperty("--cursor-bg", sec ? `linear-gradient(135deg, ${sec.c1}, ${sec.c2})` : "");
      lab.textContent = card.classList.contains("mq-item") || card.classList.contains("cmdk-item") ? "打开" : "播放";
    } else if (mode === "drag") { cur.style.setProperty("--cursor-bg", "linear-gradient(135deg, #7af0ff, #4aa8ff)"); lab.textContent = "拖动"; }
  });
  document.addEventListener("mouseleave", () => cur.classList.add("is-hidden"));
  function loop() {
    rx = lerp(rx, mx, 0.2); ry = lerp(ry, my, 0.2);
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  }
}

/* ════════════ 启动 ════════════ */
apply(false);
paintSeen();
runIntro();
})();
