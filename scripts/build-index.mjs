// 生成 GitHub Pages 首页：
//   1. 扫描各分类目录里的 .html，读取标题、一句话思路和片头关键词
//   2. 套用 scripts/index.template.html 生成根目录 index.html
//   3. 按页面实际用到的字，把 Maple Mono NF CN 子集化到 assets/fonts/（需要本机装了这个字体）
//   4. 更新 README.md 里 <!-- catalog:start --> 和 <!-- catalog:end --> 之间的题目目录
// 用法：cd scripts && npm i（只需一次）&& node build-index.mjs
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

// 分类的显示顺序、说明和配色；没列出来的目录排在后面
const SECTIONS = [
  { dir: "algorithm", name: "算法", desc: "LeetCode Hot 100 和笔试题", c1: "#4aa8ff", c2: "#7af0ff" },
  { dir: "frontend", name: "前端", desc: "JavaScript 与 Vue 原理", c1: "#42d392", c2: "#c4f07a" },
  { dir: "java", name: "Java 原理", desc: "集合、并发、JVM 与 Spring", c1: "#ff6a3d", c2: "#ffd84d" },
  { dir: "java-bagu", name: "Java 八股", desc: "数据库与 Java 基础", c1: "#8b7bff", c2: "#ff7ac6" },
];
const DEFAULT_COLORS = { c1: "#c0c8e0", c2: "#ffffff" };

// 算法题的解法标签：按标题、一句话思路和关键词匹配。少于 2 道题的标签不显示。
const TAG_RULES = [
  ["双指针", (s) => /双指针|快慢指针|三指针|两个指针|Floyd/.test(s)],
  ["滑动窗口", (s) => /滑动窗口/.test(s)],
  ["二分查找", (s) => /二分/.test(s)],
  ["回溯", (s) => /回溯/.test(s)],
  ["动态规划", (s) => /动态规划|DP|背包/.test(s)],
  ["贪心", (s) => /贪心/.test(s)],
  ["链表", (s) => /链表|结点|dummy|哑节点/.test(s)],
  ["二叉树", (s) => /树|Trie/.test(s)],
  ["BFS / DFS", (s) => /BFS|DFS|深度优先|按层/.test(s)],
  ["栈与队列", (s) => /栈|队列/.test(s)],
  ["哈希表", (s) => /哈希|Map|Set|LRU/.test(s)],
  ["前缀和", (s) => /前缀和|前后缀/.test(s)],
  ["矩阵与网格", (s) => /矩阵|网格/.test(s)],
  ["排序", (s) => /(^| )排序( |$)|归并排序|快速选择|桶排序/.test(s)],
];

// 关键词里这些是每集都有的技术说明，不当关键词显示
const NOISE = /^(JavaScript|Java|中文配音|JDK \d+|.*实测)$/;

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function parse(dir, file) {
  const html = readFileSync(join(root, dir, file), "utf8");
  const base = file.replace(/\.html$/, "");
  let title = (html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? base).trim();
  let label = base.split("-")[0];
  if (title.startsWith(label + " ·")) title = title.slice(label.length + 2).trim(); // 「笔试 · xxx」
  const m = title.match(/^([A-Z]?\d+)\.\s*(.*)$/);
  if (m) { label = m[1]; title = m[2]; }
  const [name, ...rest] = title.split(/\s*·\s*/);
  const tagline = rest.join("，").trim();

  // 片头说明第一行，例如「滑动窗口 · Set 判重 · JavaScript · 中文配音 · <span id="dur">」
  const intro = html.match(/<div id="start">[\s\S]*?<p>([^<]*)/)?.[1] ?? "";
  const keywords = intro.split(/\s*·\s*/).map((s) => s.trim()).filter((s) => s && !NOISE.test(s));

  const hay = [name, tagline, ...keywords].join(" ");
  const tags = dir === "algorithm" ? TAG_RULES.filter(([, test]) => test(hay)).map(([t]) => t) : [];

  return {
    id: `${dir}/${base}`,
    sec: dir,
    label,
    name: name.trim(),
    tagline,
    keywords,
    tags,
    href: `${encodeURIComponent(dir)}/${encodeURIComponent(file)}`,
    num: /^\d+$/.test(label) ? Number(label) : Infinity, // 纯数字题号按数值排，其余排在后面
    base,
  };
}

const dirs = readdirSync(root).filter(
  (d) => !d.startsWith(".") && !["scripts", "assets", "node_modules"].includes(d) && statSync(join(root, d)).isDirectory(),
);
const sections = [
  ...SECTIONS.filter((s) => dirs.includes(s.dir)),
  ...dirs.filter((d) => !SECTIONS.some((s) => s.dir === d)).map((d) => ({ dir: d, name: d, desc: "", ...DEFAULT_COLORS })),
]
  .map((s) => ({
    ...s,
    items: readdirSync(join(root, s.dir))
      .filter((f) => f.endsWith(".html"))
      .map((f) => parse(s.dir, f))
      .sort((a, b) => a.num - b.num || a.base.localeCompare(b.base, "zh-CN")),
  }))
  .filter((s) => s.items.length);

const secOf = Object.fromEntries(sections.map((s) => [s.dir, s]));
const all = sections.flatMap((s) => s.items);
const total = all.length;
const colorVars = (s) => `--c1:${s.c1};--c2:${s.c2}`;

const tagCounts = TAG_RULES.map(([t]) => [t, all.filter((it) => it.tags.includes(t)).length]).filter(([, n]) => n >= 2);

/* ── 各块 HTML ── */
const navLinks = sections.map((s) => `<a href="#${esc(s.dir)}" style="${colorVars(s)}">${esc(s.name)}</a>`).join("");

const tabsHtml = [
  `<button type="button" class="tab" data-tab="all" aria-pressed="true">全部<span>${total}</span></button>`,
  ...sections.map(
    (s) => `<button type="button" class="tab" data-tab="${esc(s.dir)}" aria-pressed="false" style="${colorVars(s)}">${esc(s.name)}<span>${s.items.length}</span></button>`,
  ),
].join("");

const chipsHtml = tagCounts
  .map(([t, n]) => `<button type="button" class="chip" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}<span>${n}</span></button>`)
  .join("");

const ARROW = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
const CHECK = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;

const cardHtml = (s, it) => {
  const q = [it.label, it.name, it.tagline, ...it.keywords, ...it.tags].join(" ").toLowerCase();
  const kw = it.keywords.slice(0, 3).map((k) => `<span>${esc(k)}</span>`).join("");
  return `<li class="card" data-id="${esc(it.id)}" data-sec="${esc(s.dir)}" data-tags="${esc(it.tags.join("|"))}" data-q="${esc(q)}">
<a class="card-in" href="${it.href}" target="_blank" rel="noopener">
<span class="card-spot" aria-hidden="true"></span>
<span class="card-top"><span class="card-no">${esc(it.label)}</span><span class="card-go">${ARROW}</span></span>
<span class="card-name">${esc(it.name)}</span>
${it.tagline ? `<span class="card-tagline">${esc(it.tagline)}</span>` : ""}
${kw ? `<span class="card-kw">${kw}</span>` : ""}
</a>
<button type="button" class="seen" aria-pressed="false" aria-label="把「${esc(it.name)}」标记为看过">${CHECK}</button>
</li>`;
};

const sectionsHtml = sections
  .map(
    (s) => `
<section class="sec" id="${esc(s.dir)}" data-sec="${esc(s.dir)}" style="${colorVars(s)}">
  <header class="sec-head">
    <h2 class="sec-title reveal-up"><span>${esc(s.name)}</span><sup>${s.items.length}</sup></h2>
    <div class="sec-meta">
      ${s.desc ? `<p class="sec-desc">${esc(s.desc)}</p>` : ""}
      <div class="ring" role="img" aria-label="已看 0 / ${s.items.length}">
        <svg viewBox="0 0 48 48" aria-hidden="true"><circle class="ring-bg" cx="24" cy="24" r="20"/><circle class="ring-fg" cx="24" cy="24" r="20" pathLength="100"/></svg>
        <span class="ring-txt">已看 <b>0</b> / ${s.items.length}</span>
      </div>
    </div>
  </header>
  <ol class="grid">
${s.items.map((it) => cardHtml(s, it)).join("\n")}
  </ol>
</section>`,
  )
  .join("\n");

// 跑马灯：上面一行放算法题，下面一行放其他分类，不够长就补算法题
const mqItem = (it) =>
  `<a class="mq-item" href="${it.href}" target="_blank" rel="noopener" style="${colorVars(secOf[it.sec])}" tabindex="-1"><span class="mq-no">${esc(it.label)}</span>${esc(it.name)}</a><span class="mq-sep" aria-hidden="true">✦</span>`;
const algo = all.filter((it) => it.sec === "algorithm");
const others = all.filter((it) => it.sec !== "algorithm");
const half = Math.ceil(algo.length / 2);
const rowA = algo.slice(0, half);
const rowB = [...others, ...algo.slice(half)];
const marquee = (row) => row.map(mqItem).join("");

const data = all.map(({ id, sec, label, name, tagline, href, tags, keywords }) => ({ id, sec, label, name, tagline, href, tags, keywords }));
const secData = sections.map(({ dir, name, c1, c2 }) => ({ dir, name, c1, c2 }));
const rain = all.find((it) => it.id === "algorithm/042-接雨水");

/* ── 静态资源版本号：内容变了才变，浏览器缓存才会更新 ── */
const assetsDir = join(root, "assets");
const fontsDir = join(assetsDir, "fonts");
mkdirSync(fontsDir, { recursive: true });
const hashOf = (...files) => {
  const h = createHash("sha1");
  files.forEach((f) => existsSync(f) && h.update(readFileSync(f)));
  return h.digest("hex").slice(0, 8);
};

let page = readFileSync(join(here, "index.template.html"), "utf8")
  .replaceAll("{{TOTAL}}", String(total))
  .replace("{{NAV_LINKS}}", navLinks)
  .replace("{{TABS}}", tabsHtml)
  .replace("{{CHIPS}}", chipsHtml)
  .replace("{{SECTIONS}}", sectionsHtml)
  .replace("{{MARQUEE_A}}", marquee(rowA))
  .replace("{{MARQUEE_B}}", marquee(rowB))
  .replace("{{RAIN_HREF}}", rain ? rain.href : "#algorithm")
  .replace("{{DATA}}", JSON.stringify({ items: data, sections: secData }).replace(/</g, "\\u003c"));

/* ── 字体子集：只保留页面里出现的字 ── */
// Maple Mono NF CN（SIL OFL 1.1，https://github.com/subframe7536/maple-font），从本机字体目录读取
const FONT_DIRS = ["C:/Windows/Fonts", join(process.env.LOCALAPPDATA ?? "", "Microsoft/Windows/Fonts")];
const FACES = [
  { out: "maple-400.woff2", src: "MapleMono-NF-CN-Regular.ttf" },
  { out: "maple-700.woff2", src: "MapleMono-NF-CN-Bold.ttf" },
  { out: "maple-800.woff2", src: "MapleMono-NF-CN-ExtraBold.ttf" },
  { out: "maple-400i.woff2", src: "MapleMono-NF-CN-Italic.ttf" },
];
function fontFile(name) {
  const p = FONT_DIRS.map((d) => join(d, name)).find((f) => existsSync(f));
  if (!p) throw new Error(`找不到字体 ${name}，请先安装 Maple Mono NF CN`);
  return readFileSync(p);
}
const textChars = (s) => s.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, "");
const jsStrings = readFileSync(join(assetsDir, "home.js"), "utf8").match(/["'`][^"'`]*["'`]/g)?.join("") ?? "";
let latin = "";
for (let i = 32; i < 127; i++) latin += String.fromCharCode(i);
const charset = [...new Set(textChars(page) + data.map((d) => d.name + d.tagline + d.keywords.join("")).join("") + jsStrings + latin + "，。、：；！？「」（）《》…—·✦→←↑↓×")].join("");
const charsetKey = createHash("sha1").update(charset).digest("hex").slice(0, 8);
const stampFile = join(fontsDir, ".charset");

if (!existsSync(stampFile) || readFileSync(stampFile, "utf8") !== charsetKey) {
  const { default: subsetFont } = await import("subset-font");
  for (const f of FACES) {
    writeFileSync(join(fontsDir, f.out), await subsetFont(fontFile(f.src), charset, { targetFormat: "woff2" }));
  }
  writeFileSync(stampFile, charsetKey);
  console.log("字体子集已更新");
}

const v = hashOf(join(assetsDir, "home.css"), join(assetsDir, "home.js"), ...FACES.map((f) => join(fontsDir, f.out)));
page = page.replaceAll("{{V}}", v);

writeFileSync(join(root, "index.html"), page);
console.log(`index.html 已生成：${sections.length} 个分类，${total} 个页面，${tagCounts.length} 个解法标签`);

// README.md 里两个标记之间的题目目录也一起重新生成，标记外的内容不动
const SITE = "https://moubing.github.io/study/";
const README = join(root, "README.md");
const MARK_A = "<!-- catalog:start -->", MARK_B = "<!-- catalog:end -->";
const md = (s) => String(s).replace(/\|/g, "\\|").replace(/</g, "&lt;");
if (existsSync(README)) {
  const text = readFileSync(README, "utf8");
  const a = text.indexOf(MARK_A), b = text.indexOf(MARK_B);
  if (a < 0 || b < a) console.warn("README.md 里没找到目录标记，跳过");
  else {
    const catalog = [
      `共 **${total}** 题，点题名直接在线播放。`,
      "",
      ...sections.map((s) => [
        "<details>",
        `<summary><b>${md(s.name)}</b> · ${s.items.length} 题${s.desc ? ` · ${md(s.desc)}` : ""}</summary>`,
        "",
        "| 题号 | 题目 | 一句话思路 |",
        "| --: | --- | --- |",
        ...s.items.map((it) => `| ${md(it.label)} | [${md(it.name)}](${SITE}${it.href}) | ${md(it.tagline)} |`),
        "",
        "</details>",
      ].join("\n")),
    ].join("\n");
    const next = text.slice(0, a + MARK_A.length) + "\n" + catalog + "\n" + text.slice(b);
    if (next !== text) { writeFileSync(README, next); console.log("README.md 目录已更新"); }
  }
}
