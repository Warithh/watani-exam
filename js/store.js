/* الحفظ على الجهاز. إن منع المتصفح التخزين بقي كل شيء في الذاكرة حتى يُغلق الموقع. */
(function () {
  "use strict";
  const KEY = "watani.v1";
  const empty = () => ({ stats: {}, wrong: {}, exams: [], session: null });
  let data = empty();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === "object") data = Object.assign(empty(), saved);
  } catch (e) { /* نبدأ من جديد */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* التخزين غير متاح */ }
  }

  window.Store = {
    get data() { return data; },
    save,
    /* يُحذف السؤال من الأخطاء بعد جوابين صحيحين متتاليين. */
    record(id, correct) {
      const s = data.stats[id] || (data.stats[id] = { n: 0, ok: 0 });
      s.n++; if (correct) s.ok++;
      if (!correct) data.wrong[id] = { streak: 0 };
      else if (data.wrong[id] && ++data.wrong[id].streak >= 2) delete data.wrong[id];
      save();
    },
    addExam(row) { data.exams.unshift(row); data.exams = data.exams.slice(0, 20); save(); },
    reset() { data = empty(); save(); }
  };
})();
