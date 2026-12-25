// فحص بنك الأسئلة: node tools/check.mjs
import fs from "node:fs"; import vm from "node:vm";
const root = new URL("..", import.meta.url), read = f => fs.readFileSync(new URL(f, root), "utf8");
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
["data/refs.js", "data/arabic.js", "data/english.js"].forEach(f => vm.runInContext(read(f), ctx));
const errs = [], seen = new Set(), count = {}; let total = 0;
const norm = s => s.replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
for (const s of ctx.BANK) for (const t of s.topics) {
  if (!s.areas[t.area]) errs.push(`قسم مجهول: ${t.id}`);
  for (const [text, o, why, ref] of t.q) {
    total++; count[s.id] = (count[s.id] || 0) + 1;
    const at = `${s.id}/${t.id}: ${text}`;
    if (o.length !== 4) errs.push(`عدد الخيارات ${o.length}: ${at}`);
    if (new Set(o.map(x => x.trim())).size !== o.length) errs.push(`خيار مكرر: ${at}`);
    if (!why || why.length < 15) errs.push(`شرح ناقص: ${at}`);
    if (ref && !(ref in ctx.REFS)) errs.push(`مرجع مجهول ${ref}: ${at}`);
    const k = s.id + norm(text); if (seen.has(k)) errs.push(`سؤال مكرر: ${at}`); seen.add(k);
    if (!(ref ? ctx.REFS[ref] : t.src)) errs.push(`جواب بلا مصدر: ${at}`);
  }
}
console.log(count, "total", total); errs.forEach(e => console.log("✗", e)); process.exit(errs.length ? 1 : 0);
