/* الحفظ على الجهاز. إن منع المتصفح التخزين بقي كل شيء في الذاكرة حتى يُغلق الموقع. */
(function () {
  "use strict";
  const KEY = "watani.v1";
  const empty = () => ({ stats: {}, wrong: {}, saved: {}, days: {}, exams: [], forms: {}, essays: {}, session: null, set: { lang: "ar", level: {} } });
  let data = empty();
  const plain = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old && typeof old === "object") {
      data = Object.assign(empty(), old);
      data.set = Object.assign(empty().set, plain(old.set));
    }
  } catch (e) { /* نبدأ من جديد */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* التخزين غير متاح */ }
  }
  const day = d => { d = d || new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-"); };
  const int = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

  window.Store = {
    get data() { return data; },
    save, day,
    /* يُحذف السؤال من الأخطاء بعد جوابين صحيحين متتاليين. */
    record(id, correct) {
      const s = data.stats[id] || (data.stats[id] = { n: 0, ok: 0 });
      s.n++; if (correct) s.ok++;
      if (!correct) data.wrong[id] = { streak: 0 };
      else if (data.wrong[id] && ++data.wrong[id].streak >= 2) delete data.wrong[id];
      data.days[day()] = (data.days[day()] || 0) + 1;
      save();
    },
    star(id) { if (data.saved[id]) delete data.saved[id]; else data.saved[id] = 1; save(); return !!data.saved[id]; },
    addExam(row) { data.exams.unshift(row); data.exams = data.exams.slice(0, 30); save(); },
    streak() {
      const d = new Date(); let n = 0;
      if (!data.days[day(d)]) d.setDate(d.getDate() - 1);
      while (data.days[day(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    /* لا يُقبل من الملف المستورد إلا ما نعرف شكله، وتُحوَّل القيم إلى أرقام. */
    restore(file, knownQ, knownS) {
      const f = plain(file), next = empty();
      if (!f.stats || !Array.isArray(f.exams)) return false;
      for (const [id, v] of Object.entries(plain(f.stats))) if (knownQ(id)) { const n = int(plain(v).n, 1e6); next.stats[id] = { n, ok: int(plain(v).ok, n) }; }
      for (const [id, v] of Object.entries(plain(f.wrong))) if (knownQ(id)) next.wrong[id] = { streak: int(plain(v).streak, 1) };
      for (const id of Object.keys(plain(f.saved))) if (knownQ(id)) next.saved[id] = 1;
      for (const [d, n] of Object.entries(plain(f.days))) if (/^\d{4}-\d\d-\d\d$/.test(d)) next.days[d] = int(n, 1e6);
      next.exams = f.exams.map(plain).filter(e => knownS(e.sub)).slice(0, 30).map(e => ({ sub: e.sub, at: int(e.at, 8e15), pct: int(e.pct, 100), pass: int(e.pass || 50, 100), form: int(e.form, 99) }));
      for (const [k, v] of Object.entries(plain(f.forms))) { const m = /^([a-z]+)-\d{1,2}$/.exec(k); if (m && knownS(m[1])) next.forms[k] = int(v, 100); }
      for (const [k, v] of Object.entries(plain(f.essays))) if (/^\d{1,2}$/.test(k) && typeof v === "string") next.essays[k] = v.slice(0, 6000);
      next.set = data.set; data = next; save();
      return true;
    },
    reset() { const set = data.set; data = empty(); data.set = set; save(); }
  };
})();
