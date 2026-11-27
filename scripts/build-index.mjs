// 扫描各分类目录里的 .html，读取标题和关键词，套用 scripts/index.template.html 生成根目录的 index.html。
// 用法：node scripts/build-index.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

// 分类的显示顺序和说明；没列出来的目录排在后面，直接用目录名
const SECTIONS = [
  { dir: "algorithm", name: "算法", desc: "LeetCode Hot 100 和笔试题" },
  { dir: "frontend", name: "前端", desc: "JavaScript 与 Vue 原理" },
  { dir: "java", name: "Java 原理", desc: "集合、并发与 JVM" },
  { dir: "java-bagu", name: "Java 八股", desc: "数据库与 Java 基础" },
];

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
  (d) => !d.startsWith(".") && d !== "scripts" && statSync(join(root, d)).isDirectory(),
);
const sections = [
  ...SECTIONS.filter((s) => dirs.includes(s.dir)),
  ...dirs.filter((d) => !SECTIONS.some((s) => s.dir === d)).map((d) => ({ dir: d, name: d, desc: "" })),
]
  .map((s) => ({
    ...s,
    items: readdirSync(join(root, s.dir))
      .filter((f) => f.endsWith(".html"))
      .map((f) => parse(s.dir, f))
      .sort((a, b) => a.num - b.num || a.base.localeCompare(b.base, "zh-CN")),
  }))
  .filter((s) => s.items.length);

const all = sections.flatMap((s) => s.items);
const total = all.length;

const tagCounts = TAG_RULES.map(([t]) => [t, all.filter((it) => it.tags.includes(t)).length]).filter(
  ([, n]) => n >= 2,
);

const tabsHtml = [
  `<button type="button" class="tab" data-tab="all" aria-pressed="true">全部<span>${total}</span></button>`,
  ...sections.map(
    (s) =>
      `<button type="button" class="tab" data-tab="${esc(s.dir)}" aria-pressed="false">${esc(s.name)}<span>${s.items.length}</span></button>`,
  ),
].join("\n        ");

const chipsHtml = tagCounts
  .map(
    ([t, n]) =>
      `<button type="button" class="chip" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}<span>${n}</span></button>`,
  )
  .join("\n        ");

const itemHtml = (s, it) => {
  const q = [it.label, it.name, it.tagline, ...it.keywords, ...it.tags].join(" ").toLowerCase();
  const kw = it.keywords
    .slice(0, 3)
    .map((k) => `<span>${esc(k)}</span>`)
    .join("");
  return `      <li data-id="${esc(it.id)}" data-sec="${esc(s.dir)}" data-tags="${esc(it.tags.join("|"))}" data-q="${esc(q)}">
        <a href="${it.href}">
          <span class="no">${esc(it.label)}</span>
          <span class="txt">
            <span class="name">${esc(it.name)}</span>
            ${it.tagline ? `<span class="tagline">${esc(it.tagline)}</span>` : ""}
            ${kw ? `<span class="kw">${kw}</span>` : ""}
          </span>
        </a>
        <button type="button" class="seen" aria-pressed="false" title="标记为看过" aria-label="把「${esc(it.name)}」标记为看过"></button>
      </li>`;
};

const sectionsHtml = sections
  .map(
    (s) => `
  <section id="${esc(s.dir)}" data-sec="${esc(s.dir)}">
    <header class="sec-head">
      <h2>${esc(s.name)}</h2>
      <p class="sec-desc">${esc(s.desc ? `${s.desc}，共 ${s.items.length} 个` : `共 ${s.items.length} 个`)}</p>
      <p class="sec-progress"><span class="bar"><i></i></span><span class="num">已看 0 / ${s.items.length}</span></p>
    </header>
    <ol class="list">
${s.items.map((it) => itemHtml(s, it)).join("\n")}
    </ol>
  </section>`,
  )
  .join("\n");

const rain = all.find((it) => it.id === "algorithm/042-接雨水");

const page = readFileSync(join(here, "index.template.html"), "utf8")
  .replaceAll("{{TOTAL}}", String(total))
  .replace("{{TABS}}", tabsHtml)
  .replace("{{CHIPS}}", chipsHtml)
  .replace("{{SECTIONS}}", sectionsHtml)
  .replace("{{RAIN_HREF}}", rain ? rain.href : "#algorithm");

writeFileSync(join(root, "index.html"), page);
console.log(`index.html 已生成：${sections.length} 个分类，${total} 个页面，${tagCounts.length} 个解法标签`);
