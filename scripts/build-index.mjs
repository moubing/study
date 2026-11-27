// 扫描各分类目录里的 .html，读取 <title>，生成根目录的 index.html（GitHub Pages 首页）。
// 用法：node scripts/build-index.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// 分类的显示顺序和说明；没列出来的目录排在后面，直接用目录名
const SECTIONS = [
  { dir: "algorithm", name: "算法", desc: "LeetCode Hot 100 和笔试题" },
  { dir: "frontend", name: "前端", desc: "JavaScript 与 Vue 原理" },
  { dir: "java", name: "Java 原理", desc: "集合、并发与 JVM" },
  { dir: "java-bagu", name: "Java 八股", desc: "数据库与 Java 基础" },
];

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function parse(dir, file) {
  const html = readFileSync(join(root, dir, file), "utf8");
  const base = file.replace(/\.html$/, "");
  let title = (html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? base).trim();
  let label = base.split("-")[0];
  if (title.startsWith(label + " ·")) title = title.slice(label.length + 2).trim(); // 「笔试 · xxx」
  const m = title.match(/^([A-Z]?\d+)\.\s*(.*)$/);
  if (m) { label = m[1]; title = m[2]; }
  const [name, ...rest] = title.split(/\s*·\s*/);
  return {
    label,
    name: name.trim(),
    tagline: rest.join(" · ").trim(),
    href: `${encodeURIComponent(dir)}/${encodeURIComponent(file)}`,
    num: /^\d+$/.test(label) ? Number(label) : Infinity, // 纯数字题号按数值排，其余排在后面
    base,
  };
}

const dirs = readdirSync(root).filter(
  (d) => !d.startsWith(".") && d !== "scripts" && statSync(join(root, d)).isDirectory(),
);
const ordered = [
  ...SECTIONS.filter((s) => dirs.includes(s.dir)),
  ...dirs.filter((d) => !SECTIONS.some((s) => s.dir === d)).map((d) => ({ dir: d, name: d, desc: "" })),
];

const sections = ordered
  .map((s) => ({
    ...s,
    items: readdirSync(join(root, s.dir))
      .filter((f) => f.endsWith(".html"))
      .map((f) => parse(s.dir, f))
      .sort((a, b) => a.num - b.num || a.base.localeCompare(b.base, "zh-CN")),
  }))
  .filter((s) => s.items.length);

const total = sections.reduce((n, s) => n + s.items.length, 0);

const nav = sections
  .map((s) => `<a href="#${esc(s.dir)}">${esc(s.name)}<span>${s.items.length}</span></a>`)
  .join("\n      ");

const body = sections
  .map(
    (s) => `
  <section id="${esc(s.dir)}">
    <header class="sec-head">
      <h2>${esc(s.name)}</h2>
      ${s.desc ? `<p>${esc(s.desc)}，共 ${s.items.length} 个</p>` : `<p>共 ${s.items.length} 个</p>`}
    </header>
    <ol class="list">
${s.items
  .map(
    (it) => `      <li data-q="${esc((it.label + " " + it.name + " " + it.tagline).toLowerCase())}">
        <a href="${it.href}">
          <span class="no">${esc(it.label)}</span>
          <span class="txt"><span class="name">${esc(it.name)}</span>${
            it.tagline ? `<span class="tag">${esc(it.tagline)}</span>` : ""
          }</span>
        </a>
      </li>`,
  )
  .join("\n")}
    </ol>
  </section>`,
  )
  .join("\n");

const page = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>图解面试题</title>
<meta name="description" content="算法、前端、Java 面试题的动画讲解，打开网页就能播放。">
<!-- 本文件由 scripts/build-index.mjs 生成，不要手改 -->
<style>
:root {
  --paper: #f6f3ea;
  --grid: rgba(40, 70, 120, .10);
  --ink: #1b2233;
  --dim: #6d7486;
  --line: #d9d3c4;
  --hi: #ffd84d;
  --blue: #2c4f8f;
  --serif: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif;
  --sans: "Noto Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 72px; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.6 var(--sans); }
a { color: inherit; text-decoration: none; }
:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; border-radius: 2px; }

.hero {
  background-color: var(--paper);
  background-image: linear-gradient(var(--grid) 1.5px, transparent 1.5px),
                    linear-gradient(90deg, var(--grid) 1.5px, transparent 1.5px);
  background-size: 44px 44px;
  border-bottom: 1.5px solid var(--ink);
}
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 28px; }
.hero .wrap { padding-top: clamp(48px, 9vw, 104px); padding-bottom: clamp(32px, 5vw, 56px); }
h1 {
  margin: 0; font: 900 clamp(44px, 8vw, 92px)/1.05 var(--serif); letter-spacing: .02em;
}
h1 mark {
  background: linear-gradient(transparent 58%, var(--hi) 58%, var(--hi) 92%, transparent 92%);
  color: inherit; padding: 0 .06em;
}
.lead { margin: 20px 0 0; max-width: 34em; font-size: clamp(16px, 1.8vw, 19px); color: #3a4256; }

.bar {
  position: sticky; top: 0; z-index: 3; background: rgba(246, 243, 234, .94);
  backdrop-filter: blur(6px); border-bottom: 1px solid var(--line);
}
.bar .wrap { display: flex; align-items: center; gap: 8px 22px; flex-wrap: wrap; min-height: 56px; padding-top: 8px; padding-bottom: 8px; }
.bar nav { display: flex; gap: 4px 20px; flex-wrap: wrap; }
.bar nav a { font-weight: 700; padding: 4px 0; }
.bar nav a span { margin-left: 5px; color: var(--dim); font-weight: 400; font-size: 13px; font-variant-numeric: tabular-nums; }
.bar nav a:hover { color: var(--blue); }
.search { margin-left: auto; position: relative; }
.search input {
  width: min(260px, 70vw); font: inherit; font-size: 15px; color: var(--ink);
  background: #fff; border: 1.5px solid var(--ink); border-radius: 3px; padding: 6px 10px;
}
.search input::placeholder { color: #9a9fae; }

section { padding: 44px 0 8px; }
.sec-head { display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; border-bottom: 1.5px solid var(--ink); padding-bottom: 10px; }
.sec-head h2 { margin: 0; font: 900 30px/1.2 var(--serif); }
.sec-head p { margin: 0; color: var(--dim); font-size: 14px; }

.list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); column-gap: 36px; }
.list li { border-bottom: 1px solid var(--line); }
.list a { display: grid; grid-template-columns: 3.6em 1fr; gap: 12px; padding: 13px 0 12px; }
.no { font-weight: 700; color: var(--blue); font-variant-numeric: tabular-nums; padding-top: 1px; }
.name {
  font-weight: 700; font-size: 17px;
  background: linear-gradient(var(--hi), var(--hi)) no-repeat 0 88% / 0 42%;
  transition: background-size .22s ease-out;
}
.list a:hover .name, .list a:focus-visible .name { background-size: 100% 42%; }
.tag { display: block; color: var(--dim); font-size: 14px; margin-top: 2px; }
.list li[hidden], section[hidden] { display: none; }

.empty { display: none; padding: 48px 0; color: var(--dim); }
.empty.show { display: block; }
footer { margin-top: 56px; border-top: 1px solid var(--line); color: var(--dim); font-size: 13px; }
footer .wrap { padding-top: 20px; padding-bottom: 36px; }

@media (max-width: 560px) {
  .wrap { padding: 0 18px; }
  .search { margin-left: 0; width: 100%; }
  .search input { width: 100%; }
  .list { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .name { transition: none; }
}
</style>
</head>
<body>
<header class="hero">
  <div class="wrap">
    <h1>图解<mark>面试题</mark></h1>
    <p class="lead">${total} 道题，每道题是一段动画讲解，打开网页就能播放。从算法题到 Java、前端原理，看清每一步是怎么跑的。</p>
  </div>
</header>
<div class="bar">
  <div class="wrap">
    <nav>
      ${nav}
    </nav>
    <label class="search">
      <input id="q" type="search" placeholder="搜索题号或关键词" autocomplete="off" aria-label="搜索题号或关键词">
    </label>
  </div>
</div>
<main class="wrap">
${body}
  <p class="empty" id="empty">没有匹配的题目。换个关键词试试，比如题号或者「链表」。</p>
</main>
<footer>
  <div class="wrap">源码在 <a href="https://github.com/moubing/study" style="text-decoration:underline">github.com/moubing/study</a></div>
</footer>
<script>
const q = document.getElementById("q");
const empty = document.getElementById("empty");
q.addEventListener("input", () => {
  const words = q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);
  let shown = 0;
  document.querySelectorAll("main section").forEach((sec) => {
    let n = 0;
    sec.querySelectorAll("li").forEach((li) => {
      const hit = words.every((w) => li.dataset.q.includes(w));
      li.hidden = !hit;
      if (hit) n++;
    });
    sec.hidden = n === 0;
    shown += n;
  });
  empty.classList.toggle("show", shown === 0);
});
</script>
</body>
</html>
`;

writeFileSync(join(root, "index.html"), page);
console.log(`index.html 已生成：${sections.length} 个分类，${total} 个页面`);
