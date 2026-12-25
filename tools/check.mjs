// فحص البنك وكتابة قائمة المراجعة: node tools/check.mjs
import fs from "node:fs"; import vm from "node:vm";
const root = new URL("..", import.meta.url), read = f => fs.readFileSync(new URL(f, root), "utf8");
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
["data/refs.js", "data/arabic.js", "data/english.js"].forEach(f => vm.runInContext(read(f), ctx));
const errs = [], pend = [], seen = new Set(), count = {}; let total = 0;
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
    if (!(ref ? ctx.REFS[ref] : t.src)) pend.push([s.name, t.title, text, o[0], why]);
  }
}
fs.writeFileSync(new URL("docs/review.md", root), `# أسئلة تنتظر المراجعة\n\nعددها ${pend.length} من ${total}. الموقع يكتب تحت كل واحد منها أنه لم يُوثَّق بعد. حين تتأكد من سؤال، ضع مصدره في \`data/refs.js\`.\n\n` +
  pend.map(([a, b, q, r, w], i) => `${i + 1}. **${q}**\n   - الموضوع: ${a}، ${b}\n   - الجواب: ${r}\n   - الشرح: ${w}\n`).join("\n"));
console.log(count, "total", total, "pending", pend.length); errs.forEach(e => console.log("✗", e)); process.exit(errs.length ? 1 : 0);
