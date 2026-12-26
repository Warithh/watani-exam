/* قاعة الامتحان: صفحة الدخول، وشاشة الأسئلة، والمراجعة قبل التسليم، والإنشاء.
   بُنيت على المنشور عن الامتحان: على الحاسوب، بوقت محدد، وبأقسام مرتبة. وليست نسخة من شاشة الوزارة. */
window.Hall = function (A) {
  "use strict";
  const { Q, subject, lang, tx, esc, stem, optHtml, qdir, qlang, LETTERS, show, questions } = A;
  const H = {
    ar: { exam: "الامتحان", form: n => `النموذج ${n}`, random: "نموذج عشوائي", half: "نصف امتحان", sec: (a, b) => `القسم ${a} من ${b}`, q: (a, b) => `السؤال ${a} من ${b}`, cand: "الممتحَن", time: "الوقت الباقي", map: "الأسئلة", other: "English",
      done: "مُجاب", blank: "بلا جواب", flagged: "للمراجعة", now: "الحالي", prev: "السابق", next: "التالي", flag: "علّم للمراجعة", unflag: "أزل العلامة", clear: "امسح الجواب", review: "المراجعة والتسليم", text: "نص القطعة",
      rTitle: "راجع قبل التسليم", rLead: "اضغط رقم أي سؤال لترجع إليه. الوقت ما زال يعمل.", section: "القسم", back: "ارجع إلى الأسئلة", submit: "سلّم الامتحان", full: "ملء الشاشة", essay: "الإنشاء", words: n => `عدد الكلمات: ${n}`,
      sure: n => n ? `بقي ${questions(n)} بلا جواب. بعد التسليم لا يمكنك تغيير أي جواب. هل تسلّم؟` : "بعد التسليم لا يمكنك تغيير أي جواب. هل تسلّم؟", yes: "سلّم الآن", no: "أكمل الحل", close: "إغلاق" },
    en: { exam: "Exam", form: n => `Form ${n}`, random: "Random form", half: "Half exam", sec: (a, b) => `Section ${a} of ${b}`, q: (a, b) => `Question ${a} of ${b}`, cand: "Candidate", time: "Time left", map: "Questions", other: "العربية",
      done: "Answered", blank: "Not answered", flagged: "Flagged", now: "Current", prev: "Previous", next: "Next", flag: "Flag for review", unflag: "Remove flag", clear: "Clear answer", review: "Review and submit", text: "Passage",
      rTitle: "Review before you submit", rLead: "Choose any number to go back to that question. The clock is still running.", section: "Section", back: "Back to the questions", submit: "Submit exam", full: "Full screen", essay: "Essay", words: n => `Words: ${n}`,
      sure: n => (n ? `${n} question${n > 1 ? "s are" : " is"} still unanswered. ` : "") + "You cannot change your answers after you submit. Submit now?", yes: "Submit now", no: "Keep working", close: "Close" }
  };
  const words = t => (t.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;

  /* ---------- النماذج ---------- */
  /* نموذج ثابت: خلط ببذرة ثابتة ثم تقطيع بلا تكرار سؤال بين نموذجين. */
  function seeded(list, seed) {
    let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const areaTopics = (sub, k) => sub.topics.filter(t => t.area === k);
  /* القطعة تبقى مع أسئلتها كلها وبترتيبها. */
  const pool = (sub, k, mix) => { const ts = areaTopics(sub, k); return ts.some(t => t.passage) ? mix(ts).flatMap(t => t.list) : mix(ts.flatMap(t => t.list)); };
  function shares(sub, n) {
    const e = Object.entries(sub.exam.share), out = e.map(([k, v]) => [k, Math.floor(v * n / sub.exam.count)]);
    for (let i = 0, left = n - out.reduce((a, x) => a + x[1], 0); left > 0; i++, left--) out[i % out.length][1]++;
    return out;
  }
  const forms = sub => Math.min(...Object.entries(sub.exam.share).map(([k, v]) => Math.floor(pool(sub, k, x => x).length / v)));
  function paper(sub, n, form) {
    return shares(sub, n).flatMap(([k, v]) => form ? pool(sub, k, x => seeded(x, sub.id + k)).slice((form - 1) * v, form * v) : pool(sub, k, A.shuffle).slice(0, v));
  }

  /* ---------- الدخول ---------- */
  function door(subId, f) {
    const sub = subject(subId); if (!sub) return false;
    const n = +f, form = n >= 1 && n <= forms(sub) ? n : 0, half = f === "half", set = Store.data.set, l = lang(sub), lv = A.level(sub), essay = sub.id === "en" && !half;
    const count = half ? sub.exam.count / 2 : sub.exam.count, min = half ? sub.exam.minutes / 2 : sub.exam.minutes;
    show(`<div class="door wrap"><p class="crumb"><a href="#/s/${sub.id}">${tx(sub.name, "ar")}</a></p>
      <h1>${half ? "نصف امتحان" : form ? "النموذج " + form : "امتحان بأسئلة عشوائية"}</h1>
      <form data-enter="${sub.id}" data-form="${form}" data-half="${half ? 1 : ""}"><div class="dcols"><section class="dbox">
        <dl class="dfacts"><div><dt>الأسئلة</dt><dd>${count}</dd></div><div><dt>الدقائق</dt><dd>${min}</dd></div><div><dt>حد النجاح</dt><dd>${A.passMark(sub)}%</dd></div></dl>
        <table class="dsec"><caption>الأقسام بالترتيب</caption><tbody>${shares(sub, count).map(([k, v]) => `<tr><th scope="row"><bdi>${esc(tx(sub.areas[k], "ar"))}</bdi></th><td>${v}</td></tr>`).join("")}${essay ? `<tr><th scope="row">الإنشاء</th><td>موضوع واحد</td></tr>` : ""}</tbody></table>
        ${sub.exam.note ? `<p class="fine">${sub.exam.note}</p>` : ""}
      </section><section class="dbox">
        <label class="field"><span>اسمك (اختياري)</span><input name="who" maxlength="60" autocomplete="off" value="${esc(set.name || "")}"></label><p class="fine">يظهر في شاشة الامتحان، ويبقى على جهازك.</p>
        ${sub.langs ? A.langSwitch(sub, "لغة الامتحان") : ""}
        ${lv ? `<label class="pick"><span>دراستك واختصاصك</span><select name="level" data-sub="${sub.id}">${sub.exam.levels.map(x => `<option value="${x[0]}" ${x === lv ? "selected" : ""}>${x[1]}: ${x[2]}%</option>`).join("")}</select></label>` : ""}
        ${essay ? `<label class="check"><input type="checkbox" name="essay" checked><span>أضف موضوع الإنشاء ضمن الوقت نفسه</span></label>` : ""}
      </section></div>
      <h2>قبل أن تبدأ</h2><ul class="plain"><li>لا يظهر الجواب الصحيح ولا الشرح إلا بعد التسليم.</li><li>تنقّل بين الأسئلة كما تريد، وعلّم ما تريد الرجوع إليه.</li><li>إذا انتهى الوقت سُلّم الامتحان وحده.</li><li>إذا أُغلقت الصفحة تجد أجوبتك حين تعود، لكن الوقت لا يتوقف.</li></ul>
      <div class="acts"><button class="btn">ابدأ الامتحان</button><a class="btn alt" href="#/s/${sub.id}">رجوع</a></div></form></div>`, "دخول الامتحان");
    return true;
  }

  /* ---------- الشاشة ---------- */
  const secs = s => { const out = []; s.items.forEach((x, i) => { const k = Q.get(x.id).topic.area, z = out[out.length - 1]; if (z && z.k === k) z.to = i; else out.push({ k, from: i, to: i }); }); return out; };
  const state = x => x.pick !== null;
  function map(s, W, sub, big) {
    const l = lang(sub), cell = i => { const x = s.items[i]; return `<button type="button" class="${state(x) ? "done" : ""} ${x.flag ? "later" : ""}" data-jump="${i}" ${i === s.i && !s.review ? 'aria-current="true"' : ""} aria-label="${W.q(i + 1, s.items.length)}، ${state(x) ? W.done : W.blank}${x.flag ? "، " + W.flagged : ""}">${i + 1}</button>`; };
    return secs(s).map(z => { const n = z.to - z.from + 1, d = s.items.slice(z.from, z.to + 1).filter(state).length; return `<section><h3><bdi>${esc(tx(sub.areas[z.k], l))}</bdi><span>${d}/${n}</span></h3><div class="cells">${Array.from({ length: n }, (_, j) => cell(z.from + j)).join("")}</div></section>`; }).join("")
      + (s.essay ? `<section><h3>${W.essay}<span>${words(s.essay.text)}</span></h3><div class="cells"><button type="button" class="wide ${s.essay.text.trim() ? "done" : ""}" data-jump="${s.items.length}" ${s.i === s.items.length && !s.review ? 'aria-current="true"' : ""}>${W.essay}</button></div></section>` : "")
      + (big ? "" : `<ul class="legend"><li><i class="done"></i>${W.done}</li><li><i></i>${W.blank}</li><li><i class="later"></i>${W.flagged}</li></ul>`);
  }
  function draw() {
    const s = Store.data.session, sub = subject(s.sub), l = lang(sub), W = H[l], ui = l === "en" ? "ltr" : "rtl", last = s.items.length + (s.essay ? 1 : 0) - 1;
    const name = s.half ? W.half : s.form ? W.form(s.form) : W.random;
    show(`<div class="hall" dir="${ui}" lang="${l}">
      <header class="hbar"><div class="hname"><strong>${esc(tx(sub.name, l))}</strong><span>${name}</span></div>
        ${s.who ? `<div class="hwho"><span>${W.cand}</span><strong><bdi>${esc(s.who)}</bdi></strong></div>` : ""}
        <div class="hclock"><span>${W.time}</span><strong class="time" id="time" role="timer" aria-label="${W.time}">--:--</strong></div>
        <div class="hacts">${sub.langs ? `<button type="button" data-lang="${l === "en" ? "ar" : "en"}" lang="${l === "en" ? "ar" : "en"}">${W.other}</button>` : ""}${document.fullscreenEnabled ? `<button type="button" data-full>${W.full}</button>` : ""}</div></header>
      ${s.review ? review(s, W, sub) : `<div class="hbody">${s.i >= s.items.length ? essay(s, W) : ask(s, W, sub)}
        <aside class="hmap" id="hmap"><button type="button" class="hclose" data-map>${W.close}</button>${map(s, W, sub)}</aside></div>
      <footer class="hfoot"><button type="button" class="hb" data-go="-1" ${s.i ? "" : "disabled"}>${W.prev}</button><button type="button" class="hb" data-go="1" ${s.i < last ? "" : "disabled"}>${W.next}</button>
        <button type="button" class="hb only" data-map aria-controls="hmap">${W.map}</button><button type="button" class="hb go" data-review>${W.review}</button></footer>`}
    </div>`, tx(sub.name, "ar"));
  }
  function ask(s, W, sub) {
    const it = s.items[s.i], q = Q.get(it.id), t = q.topic, zs = secs(s), zi = zs.findIndex(z => s.i <= z.to), dir = qdir(sub);
    return `<section class="hq"><div class="hsec"><strong><bdi>${esc(tx(sub.areas[zs[zi].k], lang(sub)))}</bdi></strong><span>${W.sec(zi + 1, zs.length + (s.essay ? 1 : 0))}</span></div>
      <div class="hpane ${t.passage ? "split" : ""}">
        ${t.passage ? `<div class="htext" dir="ltr" lang="en" tabindex="0" aria-label="${W.text}"><h2>${esc(t.title)}</h2>${t.passage.split("\n\n").map(p => `<p>${esc(p)}</p>`).join("")}</div>` : ""}
        <div class="hask"><p class="hn">${W.q(s.i + 1, s.items.length)}</p>
          <div dir="${dir}" lang="${qlang(sub)}"><h1 class="stem" id="stem" tabindex="-1">${stem(q)}</h1>
          <div class="hopts" role="radiogroup" aria-labelledby="stem">${it.order.map((k, p) => `<label><input type="radio" name="o" value="${k}" ${it.pick === k ? "checked" : ""}><b>${LETTERS[dir][p]}</b><span class="ot">${optHtml(q, k)}</span></label>`).join("")}</div></div>
          <div class="htools"><button type="button" class="hb" data-flag aria-pressed="${it.flag}">${it.flag ? W.unflag : W.flag}</button><button type="button" class="hb" data-clear ${state(it) ? "" : "disabled"}>${W.clear}</button></div>
        </div></div></section>`;
  }
  const LIMIT = "200–250";
  function essay(s, W) {
    const n = secs(s).length + 1;
    return `<section class="hq"><div class="hsec"><strong>${W.essay}</strong><span>${W.sec(n, n)}</span></div><div class="hpane"><div class="hask" dir="ltr" lang="en">
      <h1 class="stem" id="stem" tabindex="-1">Write an essay about: ${esc(ESSAYS[s.essay.n][0])}</h1><p>Write ${LIMIT} words.</p>
      <label class="sr" for="essay">Your essay</label><textarea id="essay" data-essay rows="14" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(s.essay.text)}</textarea>
      <p class="hcount" id="wc" dir="rtl" lang="ar">${W.words(words(s.essay.text))}</p></div></div></section>`;
  }
  function review(s, W, sub) {
    const blank = s.items.filter(x => !state(x)).length, fl = s.items.filter(x => x.flag).length;
    return `<div class="hrev"><h1 id="stem" tabindex="-1">${W.rTitle}</h1><p>${W.rLead}</p>
      <dl class="hsum"><div><dt>${W.done}</dt><dd>${s.items.length - blank}</dd></div><div class="${blank ? "warn" : ""}"><dt>${W.blank}</dt><dd>${blank}</dd></div><div><dt>${W.flagged}</dt><dd>${fl}</dd></div></dl>
      <div class="hmap big">${map(s, W, sub, true)}</div>
      <div class="acts"><button type="button" class="hb go" data-finish>${W.submit}</button><button type="button" class="hb" data-back>${W.back}</button></div></div>`;
  }
  /* بعد اختيار جواب نحدّث الخريطة وحدها كي يبقى التركيز في مكانه. */
  function mark() {
    const s = Store.data.session, W = H[lang(subject(s.sub))], m = A.$("#hmap"), c = A.$("[data-clear]");
    if (m) m.innerHTML = m.querySelector(".hclose").outerHTML + map(s, W, subject(s.sub));
    if (c) c.disabled = !state(s.items[s.i]);
  }

  /* ---------- الإنشاء ---------- */
  const LINKS = ["first", "second", "finally", "however", "moreover", "in addition", "for example", "because", "therefore", "although", "on the other hand", "in conclusion", "also", "so"];
  /* فحوص آلية بسيطة. لا تعطي درجة، لأن الدرجة تحتاج إلى قارئ. */
  function checks(text) {
    const n = words(text), low = text.toLowerCase(), used = LINKS.filter(w => new RegExp("\\b" + w + "\\b").test(low)), paras = text.split(/\n+/).filter(p => p.trim()).length;
    const starts = text.split(/[.!?]\s+|\n+/).map(x => x.trim()).filter(Boolean).filter(x => /^[a-z]/.test(x)).length, small = (text.match(/\bi\b/g) || []).length, twice = [...text.matchAll(/\b([A-Za-z]+)\s+\1\b/gi)].map(m => m[1]);
    return [[n >= 200 && n <= 250, `${n} كلمة. المطلوب بين 200 و250.`], [paras >= 3, paras >= 3 ? `${paras} فقرات.` : "قسّم الإنشاء إلى مقدمة وعرض وخاتمة، وابدأ كل فقرة في سطر جديد."],
      [used.length >= 3, used.length ? `أدوات الربط: <bdi lang="en">${used.join(", ")}</bdi>${used.length < 3 ? ". أضف غيرها." : "."}` : `لا توجد أدوات ربط مثل <bdi lang="en">however, for example</bdi>.`],
      [!starts && !small, starts || small ? `راجع الحروف الكبيرة: ${starts ? `${starts} من الجمل تبدأ بحرف صغير. ` : ""}${small ? `الضمير <bdi lang="en">I</bdi> يُكتب كبيراً دائماً.` : ""}` : "تبدأ الجمل بحروف كبيرة."], ...(twice.length ? [[false, `كلمة مكررة متتالية: <bdi lang="en">${esc(twice.join(", "))}</bdi>`]] : [])];
  }
  const feedback = (n, text) => `<ul class="checks">${text.trim() ? checks(text).map(([ok, t]) => `<li class="${ok ? "good" : "todo"}"><strong>${ok ? "جيد" : "راجع"}</strong><span>${t}</span></li>`).join("") : `<li class="todo"><strong>راجع</strong><span>لم تكتب شيئاً.</span></li>`}</ul>
    <h3>نقاط تفيدك في هذا الموضوع</h3><ul class="points" dir="ltr" lang="en">${ESSAYS[n][1].map(p => `<li>${esc(p)}</li>`).join("")}</ul>`;
  function essayPage(k) {
    const n = Math.max(0, Math.min(ESSAYS.length - 1, (+k || 1) - 1)), text = Store.data.essays[n] || "";
    show(`<div class="wrap epage"><p class="crumb"><a href="#/s/en">اللغة الإنكليزية</a></p><h1>تدرّب على الإنشاء</h1>
      <label class="pick"><span>الموضوع</span><select data-etopic dir="ltr">${ESSAYS.map((e, i) => `<option value="${i + 1}" ${i === n ? "selected" : ""}>${i + 1}. ${esc(e[0])}</option>`).join("")}</select></label>
      <div class="dcols"><section><label class="field"><span dir="ltr" lang="en">${esc(ESSAYS[n][0])}</span><textarea data-draft="${n}" dir="ltr" lang="en" rows="16" spellcheck="false">${esc(text)}</textarea></label><p class="fine">يُحفظ ما تكتبه على جهازك.</p></section>
      <section><h2>الفحص الآلي</h2><p class="fine">يفحص الطول والشكل فقط ولا يصحح القواعد. اعرض ما كتبته على مدرّسك.</p><div id="efeed">${feedback(n, text)}</div></section></div></div>`, "الإنشاء");
  }

  document.addEventListener("submit", e => {
    const f = e.target.closest("[data-enter]"); if (!f) return; e.preventDefault();
    const sub = subject(f.dataset.enter), half = !!f.dataset.half, form = +f.dataset.form, n = half ? sub.exam.count / 2 : sub.exam.count;
    Store.data.set.name = f.who.value.trim(); Store.save();
    const withEssay = f.essay && f.essay.checked;
    A.begin(() => A.start(sub, paper(sub, n, form), "exam", half ? sub.exam.minutes / 2 : sub.exam.minutes, tx(sub.name, "ar"), { hall: 1, form, half, who: Store.data.set.name, essay: withEssay ? { n: form ? (form - 1) % ESSAYS.length : Math.floor(Math.random() * ESSAYS.length), text: "" } : null }));
  });
  document.addEventListener("input", e => {
    const el = e.target, s = Store.data.session;
    if (el.matches("[data-essay]") && s && s.essay) { s.essay.text = el.value.slice(0, 6000); Store.save(); A.$("#wc").textContent = H.ar.words(words(el.value)); }
    else if (el.matches("[data-draft]")) { Store.data.essays[el.dataset.draft] = el.value.slice(0, 6000); Store.save(); A.$("#efeed").innerHTML = feedback(+el.dataset.draft, el.value); }
  });
  document.addEventListener("change", e => { if (e.target.matches("[data-etopic]")) location.hash = "#/essay/" + e.target.value; });
  document.addEventListener("click", e => {
    const b = e.target.closest(".hall button"); if (!b) return;
    const d = b.dataset, s = Store.data.session, redraw = f => { Store.save(); draw(); A.resume(); scrollTo(0, 0); const x = A.$(f || "#stem"); if (x) x.focus({ preventScroll: true }); };
    if ("review" in d) { s.review = true; redraw(); }
    else if ("back" in d) { s.review = false; redraw(); }
    else if ("clear" in d) { s.items[s.i].pick = null; redraw(); }
    else if ("map" in d) A.$("#hmap").classList.toggle("open");
    else if ("full" in d) { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
  });
  return { forms, paper, door, draw, mark, secs, feedback, essayPage, words, sure: s => { const W = H[lang(subject(s.sub))]; return [W.sure(s.items.filter(x => !state(x)).length), W.yes, W.no]; }, name: (s, l) => s.half ? H[l].half : s.form ? H[l].form(s.form) : H[l].random };
};
