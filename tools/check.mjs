// فحص بنك الأسئلة: node tools/check.mjs
import fs from "node:fs"; import vm from "node:vm";
const root = new URL("..", import.meta.url), read = f => fs.readFileSync(new URL(f, root), "utf8");
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
["data/refs.js", "data/arabic.js", "data/english.js", "data/computer.js", "data/arabic-2.js", "data/english-2.js", "data/computer-2.js"].forEach(f => vm.runInContext(read(f), ctx));
const errs = [], seen = new Set(), count = {}; let total = 0;
/* السؤال ثنائي اللغة يُفحص مرتين، مرة لكل لغة. */
const versions = (s, t, o, w) => s.langs ? s.langs.map((_, i) => [t[i], Array.isArray(o[0]) ? o[i] : o, w[i]]) : [[t, o, w]];
const norm = s => s.replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
for (const s of ctx.BANK) for (const t of s.topics) {
  total += t.q.length;
  if (s.langs && [t.title, t.rule, ...t.q.flatMap(q => [q[0], q[2]])].some(v => !Array.isArray(v) || v.length !== 2 || !v[0] || !v[1])) errs.push(`ترجمة ناقصة: ${t.id}`);
  if (!s.areas[t.area]) errs.push(`قسم مجهول: ${t.id}`);
  for (const [text2, opts, why2, ref] of t.q) for (const [text, o, why] of versions(s, text2, opts, why2)) {
    count[s.id] = (count[s.id] || 0) + 1;
    const at = `${s.id}/${t.id}: ${text}`;
    if (o.length !== 4) errs.push(`عدد الخيارات ${o.length}: ${at}`);
    if (new Set(o.map(x => x.trim())).size !== o.length) errs.push(`خيار مكرر: ${at}`);
    if (!why || why.length < 10) errs.push(`شرح ناقص: ${at}`);
    if (ref && !(ref in ctx.REFS)) errs.push(`مرجع مجهول ${ref}: ${at}`);
    const k = s.id + (s.langs ? text.trim() : norm(text)); if (seen.has(k)) errs.push(`سؤال مكرر: ${at}`); seen.add(k);
    if (!(ref ? ctx.REFS[ref] : t.src)) errs.push(`جواب بلا مصدر: ${at}`);
  }
}
console.log(count, "total", total); errs.forEach(e => console.log("✗", e)); process.exit(errs.length ? 1 : 0);
