(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const main = $("#main");
  const LETTERS = { rtl: ["أ", "ب", "ج", "د"], ltr: ["A", "B", "C", "D"] };
  const REPO = "https://github.com/Warithh/watani-exam";
  const PORTAL = "https://inpt.rdd.edu.iq";

  /* نصوص صفحات الحل بلغتين، لأن امتحان الحاسوب يُحل بالعربية أو بالإنكليزية. */
  const WORDS = {
    ar: {
      of: "من", end: "إنهاء", submit: "تسليم", sheet: "ورقة الإجابة", right: "الصحيح", yours: "جوابك", prev: "السابق", next: "التالي", later: "أجّله", isLater: "مؤجّل", result: "عرض النتيجة",
      star: "احفظ السؤال", starred: "محفوظ", done: (a, b) => `أجبت عن ${a} من ${b}`, good: "جوابك صحيح", bad: "الجواب: ", src: "المصدر", report: "أبلغ عن خطأ", q: "السؤال", answered: "أُجيب",
      keys: "من لوحة المفاتيح: 1 إلى 4 للاختيار، والسهمان للتنقل، وF للتأجيل.", blank: "لم تُجب", timeUp: "انتهى الوقت.", score: (a, b) => `${a} صحيحة من ${b}`,
      pass: p => `تجاوزت حد النجاح الذي اخترته، وهو ${p}%.`, fail: p => `لم تبلغ حد النجاح الذي اخترته، وهو ${p}%.`, took: t => `استغرقت ${t}.`,
      redo: n => `أعد حل ما أخطأت فيه (${n})`, home: "الرئيسية", again: "امتحان جديد", share: "شارك النتيجة", by: "نتيجتك حسب الموضوع", mistakes: "أخطاؤك مع الشرح", none: "لا أخطاء. جرّب موضوعاً لم تتدرب عليه بعد.",
      zero: "لم تُجب عن أي سؤال", time: "الوقت الباقي", other: "English", review: "مراجعة"
    },
    en: {
      of: "of", end: "Finish", submit: "Submit", sheet: "Answer sheet", right: "Correct", yours: "Your answer", prev: "Back", next: "Next", later: "Flag", isLater: "Flagged", result: "See result",
      star: "Save question", starred: "Saved", done: (a, b) => `${a} of ${b} answered`, good: "Correct", bad: "Answer: ", src: "Source", report: "Report a mistake", q: "Question", answered: "answered",
      keys: "Keyboard: 1 to 4 to choose, arrows to move, F to flag.", blank: "Not answered", timeUp: "Time is up.", score: (a, b) => `${a} correct out of ${b}`,
      pass: p => `You reached the pass mark you chose, ${p}%.`, fail: p => `You did not reach the pass mark you chose, ${p}%.`, took: t => `Time taken: ${t}.`,
      redo: n => `Retry your mistakes (${n})`, home: "Home", again: "New exam", share: "Share result", by: "Your result by topic", mistakes: "Your mistakes, explained", none: "No mistakes. Try a topic you have not practised yet.",
      zero: "You did not answer any question", time: "Time left", other: "العربية", review: "Review"
    }
  };

  const icon = {
    home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M12 6.5C10 5 7.5 4.5 4 4.5v13.5c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4.5c-3.5 0-6 .5-8 2zm0 0V20"/>',
    redo: '<path d="M5 12a7 7 0 1 1 2.200 5.100M5 12V7m0 5h5"/>',
    chart: '<path d="M5 20v-7m7 7V5m7 15v-10"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8.5v.1"/>',
    star: '<path d="m12 4.5 2.300 4.800 5.200.7-3.800 3.600.9 5.200-4.600-2.5-4.600 2.5.9-5.200L4.5 10l5.200-.7z"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg>`;

  /* ---------- البنك ---------- */
  const Q = new Map();
  const T = new Map();
  /* معرّف ثابت مشتق من نص السؤال، حتى لا يضيع تقدّم الطالب إذا أُعيد ترتيب البنك. */
  function hash(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  BANK.forEach(sub => sub.topics.forEach(t => {
    t.sub = sub; t.key = sub.id + "/" + t.id; T.set(t.key, t);
    t.list = t.q.map(([text, options, why, ref]) => {
      const src = ref ? REFS[ref] : t.src;
      const id = sub.id + "-" + t.id + "-" + hash(Array.isArray(text) ? text[1] : text);
      const q = { id, text, options, why, src: src || null, topic: t, sub };
      Q.set(id, q);
      return q;
    });
  }));
  const subject = id => BANK.find(s => s.id === id);
  const all = sub => sub.topics.flatMap(t => t.list);

  /* ---------- اللغة ---------- */
  const lang = sub => sub.langs ? Store.data.set.lang : "ar";
  const tx = (v, l) => Array.isArray(v) ? v[l === "en" ? 1 : 0] : v;
  const qdir = sub => sub.langs ? (lang(sub) === "en" ? "ltr" : "rtl") : sub.dir;
  const qlang = sub => sub.langs ? lang(sub) : sub.id;
  const option = (q, k) => Array.isArray(q.options[0]) ? tx(q.options, lang(q.sub))[k] : q.options[k];

  /* ---------- أدوات ---------- */
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* نعزل الكلمات الإنكليزية والصيغ داخل السطر العربي حتى لا يختلط ترتيبه. */
  const mixed = v => {
    let out = "", last = 0;
    for (const m of v.matchAll(/[A-Za-z][A-Za-z0-9 ,.'’…:\/+()-]*[A-Za-z0-9…]|[A-Za-z]/g)) { out += esc(v.slice(last, m.index)) + `<bdi lang="en">${esc(m[0])}</bdi>`; last = m.index + m[0].length; }
    return out + esc(v.slice(last));
  };
  function runs(v) {
    let out = "", last = 0;
    for (const m of v.matchAll(/[=#$@^*&%<A-Za-z0-9\u200e."][\x20-\x7e×\u200e]*/g)) {
      let s = m[0].replace(/[\s,;:]+$/, "").replace(/([^.])\.$/, "$1");
      let open = 0, cut = -1;
      for (let i = 0; i < s.length; i++) { if (s[i] === "(") open++; else if (s[i] === ")" && --open < 0) { cut = i; break; } }
      if (cut >= 0) s = s.slice(0, cut);
      else if (open > 0) s = s.slice(0, s.lastIndexOf("("));
      s = s.trimEnd();
      if (!s) continue;
      out += esc(v.slice(last, m.index)) + `<bdi dir="ltr" lang="en">${esc(s)}</bdi>`;
      last = m.index + s.length;
    }
    return out + esc(v.slice(last));
  }
  const blanks = v => v.replace(/_{3,}/g, '<span class="gap"><span class="sr">فراغ</span></span>');
  const stem = q => { const l = lang(q.sub), v = tx(q.text, l); return blanks(q.sub.langs && l === "ar" ? runs(v) : esc(v)); };
  const optHtml = (q, k) => { const v = option(q, k); return q.sub.langs ? (/[\u0600-\u06ff]/.test(v) ? runs(v) : `<bdi dir="ltr" lang="en">${esc(v)}</bdi>`) : esc(v); };
  const prose = (sub, v) => { const l = lang(sub), t = tx(v, l); return sub.langs ? (l === "ar" ? runs(t) : esc(t)) : mixed(t); };
  const title = t => { const l = lang(t.sub), v = tx(t.title, l); return `<bdi>${t.sub.langs && l === "ar" ? runs(v) : esc(v)}</bdi>`; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const count = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n % 100 >= 3 && n % 100 <= 10) ? n + " " + few : n + " " + many;
  const questions = n => count(n, "سؤال واحد", "سؤالان", "أسئلة", "سؤالاً");
  const clock = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  const date = at => new Date(at).toLocaleDateString("ar-IQ-u-nu-latn", { day: "numeric", month: "long" });
  const link = u => esc(encodeURI(decodeURI(u)));
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const ids = (box, subId) => Object.keys(Store.data[box]).filter(id => Q.has(id) && (!subId || Q.get(id).sub.id === subId));
  const mastered = q => (Store.data.stats[q.id] || {}).ok && !Store.data.wrong[q.id];
  const level = sub => { const l = sub.exam.levels; return l ? l.find(x => x[0] === Store.data.set.level[sub.id]) || l[0] : null; };
  const passMark = sub => { const l = level(sub); return l ? l[2] : sub.exam.pass; };
  const meter = (a, b) => `<span class="meter" aria-hidden="true"><span style="width:${b ? (a / b * 100).toFixed(1) : 0}%"></span></span>`;

  function show(html, name) {
    main.innerHTML = html;
    const n = ids("wrong").length;
    document.querySelectorAll("[data-count]").forEach(e => { e.textContent = n || ""; });
    document.title = name ? name + " | تدريب الوطني" : "تدريب الوطني: العربية والإنكليزية والحاسوب";
  }
  const top = () => window.scrollTo(0, 0);

  /* نافذة تأكيد بدل نافذة المتصفح. */
  function ask(text, yes, no) {
    const d = $("#ask");
    d.dir = /[\u0600-\u06ff]/.test(text) ? "rtl" : "ltr";
    d.innerHTML = `<form method="dialog"><p>${esc(text)}</p><div class="acts"><button class="btn" value="yes">${esc(yes)}</button><button class="btn alt" value="no">${esc(no || "رجوع")}</button></div></form>`;
    d.returnValue = "";
    d.showModal();
    return new Promise(ok => d.addEventListener("close", () => ok(d.returnValue === "yes"), { once: true }));
  }
  let toastTimer;
  function toast(text) {
    const t = $("#toast"); t.textContent = text; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  /* ---------- اختيار الأسئلة ---------- */
  /* في التدريب نخلط الأقسام، وتبقى أسئلة القطعة متجاورة في الآخر. */
  const shuffleAreas = qs => shuffle(qs.filter(q => !q.topic.passage)).concat(qs.filter(q => q.topic.passage));
  const fresh = sub => shuffle(all(sub).filter(q => !q.topic.passage && !Store.data.stats[q.id])).slice(0, 20);

  function start(sub, qs, mode, minutes, name, more) {
    if (!qs.length) return;
    Store.data.session = {
      sub: sub.id, mode, title: name, i: 0, pass: passMark(sub),
      items: qs.map(q => ({ id: q.id, order: shuffle([0, 1, 2, 3]), pick: null, flag: false })),
      ends: minutes ? Date.now() + minutes * 60000 : null, minutes: minutes || null, started: Date.now()
    };
    Object.assign(Store.data.session, more);
    Store.save();
    location.hash = "#/run";
    if (route()[0] === "run") { render(); top(); }
  }

  const hall = Hall({ $, Q, subject, lang, tx, esc, stem, optHtml, qdir, qlang, LETTERS, show, questions, shuffle, level, passMark, langSwitch: (s, n) => langSwitch(s, n), begin: f => begin(f), start, resume: () => resume() });

  /* ---------- الرئيسية ---------- */
  function home() {
    const s = Store.data.session, live = s && !s.done && subject(s.sub);
    const total = Q.size;
    show(`
      <section class="hero"><div class="wrap">
        <div class="pitch">
          <h1>استعد للامتحان الوطني، وافهم كل جواب</h1>
          <p>${questions(total)} في العربية والإنكليزية والحاسوب، وقاعة امتحان بمؤقت وأقسام مرتبة. بعد التسليم تجد شرح كل جواب ومصدره.</p>
          ${live ? `<a class="btn" href="#/run">أكمل ${s.mode === "exam" ? "امتحانك" : "تدريبك"}: ${tx(live.name, "ar")}، السؤال ${Math.min(s.i + 1, s.items.length)} من ${s.items.length}</a>` : `<a class="btn" href="#/exam/pc">ادخل قاعة الامتحان</a>`}
          <p class="fine">مجاني، بلا حساب، ويعمل دون إنترنت بعد أول زيارة.</p>
        </div>
        ${daily()}
      </div></section>
      <div class="wrap">
        <section class="subs"><h2>اختر الامتحان</h2>${BANK.slice().sort((a, b) => (b.id === "pc") - (a.id === "pc")).map(subRow).join("")}</section>
        <section class="two">
          <div><h2>كم درجة تحتاج؟</h2><p>حد النجاح يختلف بحسب الدراسة والاختصاص. اختر حالتك في صفحة الامتحان، فتُحسب نتيجتك عليها.</p><a href="#/guide">حدود النجاح ومفردات المنهج</a></div>
          <div><h2>نسيت قاعدة؟</h2><form class="find" data-find><label class="sr" for="hq">ابحث في القواعد والأسئلة</label><input id="hq" type="search" placeholder="مثل: المنادى، COUNTIF، wish" autocomplete="off"><button class="btn">ابحث</button></form></div>
        </section>
      </div>`);
  }
  const areaBars = sub => `<ul class="abars">${Object.entries(sub.areas).map(([k, n]) => { const q = sub.topics.filter(t => t.area === k).flatMap(t => t.list), m = q.filter(mastered).length; return `<li><span><bdi>${esc(tx(n, "ar"))}</bdi></span>${meter(m, q.length)}<span class="num">${pct(m, q.length)}%</span></li>`; }).join("")}</ul>`;
  function subRow(sub) {
    const list = all(sub), seen = list.filter(q => Store.data.stats[q.id]).length, w = ids("wrong", sub.id).length, f = hall.forms(sub);
    return `<article class="sub">
      <div><h3><a href="#/s/${sub.id}">${tx(sub.name, "ar")}</a></h3><p>${questions(sub.exam.count)} في ${sub.exam.minutes} دقيقة${sub.langs ? "، بالعربية أو الإنكليزية" : sub.id === "en" ? "، مع الإنشاء" : ""}</p>
        <p><strong>${questions(list.length)}</strong> و${count(f, "نموذج واحد", "نموذجان", "نماذج", "نموذجاً")}${seen ? `، تدربت على ${seen}` : ""}</p>${w ? `<p><a href="#/mistakes">${count(w, "خطأ واحد", "خطآن", "أخطاء", "خطأً")} للمراجعة</a></p>` : ""}</div>
      <div>${areaBars(sub)}</div>
      <div class="sacts"><a class="btn" href="#/exam/${sub.id}" aria-label="ادخل امتحان ${tx(sub.name, "ar")}">ادخل الامتحان</a><a class="btn alt" href="#/s/${sub.id}" aria-label="تدرّب على ${tx(sub.name, "ar")}">تدرّب</a></div>
    </article>`;
  }

  /* سؤال اليوم: ورقة إجابة صغيرة تُحل من الصفحة الأولى. */
  let dailyPick = null;
  function dailyQ() {
    const list = [...Q.values()].filter(q => !q.topic.passage);
    const d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
    return list[(d * 97) % list.length];
  }
  function daily() {
    const q = dailyQ(), dir = qdir(q.sub), order = [2, 0, 3, 1], open = dailyPick !== null;
    return `<div class="paper" id="daily">
      <div class="ticks" aria-hidden="true">${"<i></i>".repeat(9)}</div>
      <p class="ptitle">سؤال اليوم <span>${tx(q.sub.name, "ar")}</span></p>
      <div dir="${dir}" lang="${qlang(q.sub)}"><p class="stem" id="dq">${stem(q)}</p>
      <div class="opts" role="group" aria-labelledby="dq">${order.map((k, i) => `<button class="opt ${open ? (k === 0 ? "right" : k === dailyPick ? "wrong" : "") : ""}" data-daily="${k}" ${open ? "disabled" : ""}><span class="bub">${LETTERS[dir][i]}</span><span class="ot">${optHtml(q, k)}</span></button>`).join("")}</div></div>
      <div aria-live="polite">${open ? `<div class="after"><p dir="${q.sub.langs && lang(q.sub) === "en" ? "ltr" : "rtl"}"><strong>${dailyPick === 0 ? "صحيح." : "ليس هذا."}</strong> ${prose(q.sub, q.why)}</p><button class="link" data-topic="${q.topic.key}">تدرّب على هذا الموضوع</button></div>` : ""}</div>
    </div>`;
  }

  /* ---------- صفحة المادة ---------- */
  function subjectPage(id) {
    const sub = subject(id);
    if (!sub) return home();
    const l = lang(sub), lv = level(sub), nf = hall.forms(sub), w = ids("wrong", id).length, left = fresh(sub).length;
    const list = all(sub), ok = list.filter(mastered).length;
    show(`<section class="band"><div class="wrap">
        <h1>${tx(sub.name, "ar")}</h1>
        <p>${questions(sub.exam.count)} في ${sub.exam.minutes} دقيقة. أتقنت ${ok} من ${list.length} في البنك.</p>
        <div class="setup">
          ${sub.langs ? `<fieldset class="seg"><legend>لغة الامتحان</legend>${[["ar", "العربية"], ["en", "English"]].map(([k, n]) => `<label><input type="radio" name="lang" value="${k}" ${l === k ? "checked" : ""}><span lang="${k}">${n}</span></label>`).join("")}</fieldset>` : ""}
          ${lv ? `<label class="pick"><span>دراستك واختصاصك</span><select name="level" data-sub="${id}">${sub.exam.levels.map(x => `<option value="${x[0]}" ${x === lv ? "selected" : ""}>${x[1]}: ${x[2]}%</option>`).join("")}</select></label>` : ""}
        </div>
        ${sub.exam.note ? `<p class="fine">${sub.exam.note}</p>` : ""}
        <div class="acts"><a class="btn" href="#/exam/${id}">امتحان بأسئلة عشوائية</a><a class="btn alt" href="#/exam/${id}/half">نصف امتحان: ${sub.exam.count / 2} سؤالاً في ${sub.exam.minutes / 2} دقيقة</a></div>
      </div></section>
      <div class="wrap">
        <h2>نماذج الامتحان</h2><p class="lead">لكل نموذج أسئلته، ولا يتكرر سؤال بين نموذجين. تُحفظ أعلى نتيجة لك في كل واحد.</p>
        <ul class="forms">${Array.from({ length: nf }, (_, i) => { const best = Store.data.forms[id + "-" + (i + 1)]; return `<li><a href="#/exam/${id}/${i + 1}"><strong>النموذج ${i + 1}</strong>${best === undefined ? `<span>لم تحله بعد</span>` : `<span class="${best >= passMark(sub) ? "ok" : "no"}">أعلى نتيجة ${best}%</span>`}</a></li>`; }).join("")}</ul>
        <h2>تدرّب بلا مؤقت</h2><p class="lead">يظهر الجواب وشرحه بعد كل سؤال.</p>
        <div class="acts"><button class="btn alt" data-mix="${id}">20 سؤالاً متنوعاً</button>${left ? `<button class="btn alt" data-fresh="${id}">${left === 20 ? "20 سؤالاً" : questions(left)} لم ترها من قبل</button>` : ""}${id === "en" ? `<a class="btn alt" href="#/essay">تدرّب على الإنشاء</a>` : ""}${w ? `<button class="btn red" data-fix="${id}">راجع أخطاءك (${w})</button>` : ""}</div>
        <div class="areas">${Object.entries(sub.areas).map(([k, name]) => `<section><h3><bdi>${esc(tx(name, l))}</bdi></h3><ul class="topics">${sub.topics.filter(t => t.area === k).map(t => {
          const n = t.list.length, m = t.list.filter(mastered).length;
          return `<li><button data-topic="${t.key}"><span class="tt">${title(t)}</span>${meter(m, n)}<span class="num">${m}/${n}</span></button></li>`;
        }).join("")}</ul></section>`).join("")}</div>
      </div>`, tx(sub.name, "ar"));
  }

  /* ---------- الحل ---------- */
  let ticker = null;
  function run() {
    const s = Store.data.session;
    /* سؤال حُذف في تحديث للبنك: يخرج وحده، ويبقى باقي الامتحان. */
    if (s && !s.items.every(x => Q.has(x.id))) { const gone = s.items.filter((x, i) => i < s.i && !Q.has(x.id)).length; s.items = s.items.filter(x => Q.has(x.id)); s.i = Math.min(s.i - gone, s.items.length - (s.essay ? 0 : 1)); }
    if (!s || !subject(s.sub) || !s.items.length) { Store.data.session = null; Store.save(); location.replace("#/"); return; }
    if (s.done) return result();
    if (s.hall) { hall.draw(); return resume(); }
    const it = s.items[s.i], q = Q.get(it.id), t = q.topic, dir = qdir(q.sub), l = lang(q.sub), W = WORDS[l], ui = l === "en" ? "ltr" : "rtl";
    const study = s.mode === "study", open = study && it.pick !== null;
    show(`<div class="run wrap" dir="${ui}" lang="${l}">
      <div class="bar">
        <button class="btn alt small" data-finish>${study ? W.end : W.submit}</button>
        <span class="pos"><b>${s.i + 1}</b> ${W.of} ${s.items.length}</span>
        ${s.ends ? `<span class="time" id="time" role="timer" aria-label="${W.time}">--:--</span>` : ""}
        ${q.sub.langs ? `<button class="link" data-lang="${l === "en" ? "ar" : "en"}" lang="${l === "en" ? "ar" : "en"}">${W.other}</button>` : ""}
      </div>
      <aside class="side"><h2>${W.sheet}</h2>${sheet(s, W)}<p class="fine" id="done">${doneText(s, W)}</p><p class="fine keys">${W.keys}</p></aside>
      <div class="work">
        <article class="q" dir="${dir}" lang="${qlang(q.sub)}">
          ${t.passage ? `<details class="passage" open><summary>${esc(t.title)}</summary><div>${t.passage.split("\n\n").map(p => `<p>${esc(p)}</p>`).join("")}</div></details>` : ""}
          <h1 class="stem" id="stem" tabindex="-1">${stem(q)}</h1>
          <div class="opts" role="radiogroup" aria-labelledby="stem">${it.order.map((k, pos) => {
            const cls = open ? (k === 0 ? "right" : k === it.pick ? "wrong" : "") : "";
            return `<label class="opt ${cls}"><input type="radio" name="o" value="${k}" ${it.pick === k ? "checked" : ""} ${open ? "disabled" : ""}><span class="bub">${LETTERS[dir][pos]}</span><span class="ot">${optHtml(q, k)}</span>${open && k === 0 ? `<span class="tag">${W.right}</span>` : open && k === it.pick ? `<span class="tag">${W.yours}</span>` : ""}</label>`;
          }).join("")}</div>
        </article>
        <div id="why" aria-live="polite">${open ? why(q, it.pick === 0) : ""}</div>
        <div class="tools">${study ? "" : `<button class="link" data-flag aria-pressed="${it.flag}">${it.flag ? W.isLater : W.later}</button>`}${starBtn(q)}</div>
        <div class="step">
          <button class="btn alt" data-go="-1" ${s.i ? "" : "disabled"}>${W.prev}</button>
          ${s.i < s.items.length - 1 ? `<button class="btn" data-go="1">${W.next}</button>` : `<button class="btn" data-finish>${study ? W.result : W.submit}</button>`}
        </div>
      </div>
    </div>`, tx(q.sub.name, "ar"));
    resume();
    const cur = $(".sheet [aria-current]"), box = cur && cur.parentElement;
    if (box && box.scrollWidth > box.clientWidth) box.scrollLeft += cur.getBoundingClientRect().left - box.getBoundingClientRect().left - box.clientWidth / 2;
  }
  function resume() { clearInterval(ticker); if (Store.data.session.ends) { tick(); ticker = setInterval(tick, 500); } }
  const doneText = (s, W) => W.done(s.items.filter(x => x.pick !== null).length, s.items.length);
  const starBtn = q => { const on = !!Store.data.saved[q.id], W = WORDS[lang(q.sub)]; return `<button class="link star" data-star="${q.id}" aria-pressed="${on}">${svg("star")}${on ? W.starred : W.star}</button>`; };
  function sheet(s, W) {
    return `<div class="sheet">${s.items.map((x, i) => {
      const c = [x.pick !== null ? "done" : "", x.flag ? "later" : ""];
      if (s.mode === "study" && x.pick !== null) c.push(x.pick === 0 ? "right" : "wrong");
      return `<button class="${c.join(" ").trim()}" data-jump="${i}" ${i === s.i ? 'aria-current="true"' : ""} aria-label="${W.q} ${i + 1}${x.pick !== null ? ", " + W.answered : ""}${x.flag ? ", " + W.isLater : ""}">${i + 1}</button>`;
    }).join("")}</div>`;
  }
  function why(q, ok) {
    const W = WORDS[lang(q.sub)];
    return `<div class="why ${ok ? "good" : "bad"}"><h2>${ok ? W.good : W.bad + `<bdi>${optHtml(q, 0)}</bdi>`}</h2><p>${prose(q.sub, q.why)}</p>${source(q)}</div>`;
  }
  function source(q) {
    const W = WORDS[lang(q.sub)], l = lang(q.sub);
    const issue = `${REPO}/issues/new?title=${encodeURIComponent("خطأ في سؤال")}&body=${encodeURIComponent(tx(q.text, l) + "\n\n" + q.id + "\n\n")}`;
    return `<p class="src">${q.src && q.src[1] ? `${W.src}: <a href="${link(q.src[1])}" target="_blank" rel="noopener"><bdi>${esc(q.src[0])}</bdi></a> ` : ""}<a class="report" href="${esc(issue)}" target="_blank" rel="noopener">${W.report}</a></p>`;
  }
  function tick() {
    const s = Store.data.session, el = $("#time");
    if (!s || !s.ends || s.done || !el) return clearInterval(ticker);
    const left = Math.max(0, Math.ceil((s.ends - Date.now()) / 1000));
    el.textContent = clock(left);
    el.classList.toggle("low", left <= 300);
    if (!left) { if ($("#ask").open) $("#ask").close("no"); finish(true); }
  }
  function choose(k) {
    const s = Store.data.session, it = s.items[s.i];
    if (!it) return;
    if (s.hall) { it.pick = k; Store.save(); return hall.mark(); }
    if (s.mode === "study") {
      if (it.pick !== null) return;
      it.pick = k; Store.record(it.id, k === 0); run();
      const w = $("#why"); if (w.getBoundingClientRect().bottom > innerHeight - 80) w.scrollIntoView({ block: "center" });
    } else {
      it.pick = k; Store.save();
      $(`[data-jump="${s.i}"]`).classList.add("done");
      $("#done").textContent = doneText(s, WORDS[lang(subject(s.sub))]);
    }
  }
  function go(i) {
    const s = Store.data.session;
    s.i = Math.max(0, Math.min(s.items.length - (s.essay ? 0 : 1), i)); s.review = false; Store.save(); run(); top();
    $("#stem").focus({ preventScroll: true });
  }
  async function finish(auto) {
    const s = Store.data.session;
    if (!s || s.done) return;
    if (!auto && s.hall) {
      if (!await ask(...hall.sure(s)) || s.done) return;
    } else if (!auto && s.mode === "exam") {
      const left = s.items.filter(x => x.pick === null).length;
      const en = lang(subject(s.sub)) === "en";
      if (left && !await ask(en ? `${left} question${left > 1 ? "s are" : " is"} still unanswered. Submit now?` : `بقي ${questions(left)} بلا جواب. هل تسلّم الآن؟`, en ? "Submit" : "سلّم الآن", en ? "Keep working" : "أكمل الحل")) return;
      if (s.done) return;
    }
    clearInterval(ticker);
    if (s.mode === "exam") {
      s.items.forEach(x => Store.record(x.id, x.pick === 0));
      Store.addExam({ sub: s.sub, at: Date.now(), pct: score(s).pct, pass: s.pass || subject(s.sub).exam.pass, form: s.form || 0 });
      if (s.form) { const k = s.sub + "-" + s.form; Store.data.forms[k] = Math.max(Store.data.forms[k] || 0, score(s).pct); }
      if (document.fullscreenElement) document.exitFullscreen();
    }
    s.done = true; s.auto = !!auto; s.took = Math.round((Math.min(Date.now(), s.ends || Infinity) - s.started) / 1000);
    Store.save(); result(); top();
  }
  function score(s) {
    const base = s.mode === "exam" ? s.items : s.items.filter(x => x.pick !== null);
    const ok = base.filter(x => x.pick === 0).length;
    return { ok, n: base.length, pct: pct(ok, base.length) };
  }

  /* ---------- النتيجة ---------- */
  function result() {
    const s = Store.data.session, sub = subject(s.sub), r = score(s), l = lang(sub), W = WORDS[l], ui = l === "en" ? "ltr" : "rtl";
    document.body.dataset.page = "result";
    if (!r.n) { show(`<div class="wrap" dir="${ui}"><h1>${W.zero}</h1><a class="btn" href="#/s/${sub.id}">${W.home}</a></div>`); return; }
    const by = new Map();
    s.items.forEach(x => {
      if (s.mode !== "exam" && x.pick === null) return;
      const t = Q.get(x.id).topic, v = by.get(t) || { ok: 0, n: 0 };
      v.n++; if (x.pick === 0) v.ok++; by.set(t, v);
    });
    const rows = [...by].sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    const bad = s.items.filter(x => x.pick !== 0 && (s.mode === "exam" || x.pick !== null));
    const mark = s.pass || sub.exam.pass, pass = r.pct >= mark;
    show(`<div dir="${ui}" lang="${l}">
      <section class="band"><div class="wrap score">
        <p class="stamp ${pass ? "ok" : "no"}">${r.pct}<small>%</small></p>
        <div><h1>${s.auto ? W.timeUp + " " : ""}${W.score(r.ok, r.n)}</h1>
        ${s.mode === "exam" ? `<p>${pass ? W.pass(mark) : W.fail(mark)} ${W.took(clock(s.took))}</p>` : ""}
        <div class="acts">${bad.length ? `<button class="btn" data-redo>${W.redo(bad.length)}</button>` : `<a class="btn" href="#/s/${sub.id}">${W.again}</a>`}<button class="btn alt" data-share>${W.share}</button><a class="btn alt" href="#/">${W.home}</a></div></div>
      </div></section>
      <div class="wrap">
        ${s.hall ? report(s, sub, l) : ""}
        <h2>${W.by}</h2>
        <ul class="bytopic">${rows.map(([t, v]) => `<li><a href="#/rules/${t.key}">${title(t)}</a>${meter(v.ok, v.n)}<span class="num">${v.ok}/${v.n}</span></li>`).join("")}</ul>
        ${bad.length ? `<h2>${W.mistakes}</h2><div class="cards">${bad.map(x => card(Q.get(x.id), x.pick)).join("")}</div>` : `<p class="lead">${W.none}</p>`}
      </div></div>`, "النتيجة");
  }
  /* كشف التدريب: بيانات المحاولة ونتيجة كل قسم والإنشاء. */
  function report(s, sub, l) {
    const en = l === "en", row = (a, b) => `<div><dt>${a}</dt><dd><bdi>${b}</bdi></dd></div>`;
    return `<section class="slip"><h2>${en ? "Practice report" : "كشف التدريب"}</h2><dl class="rfacts">${s.who ? row(en ? "Candidate" : "الممتحَن", esc(s.who)) : ""}${row(en ? "Exam" : "الامتحان", esc(tx(sub.name, l)) + (en ? ", " : "، ") + hall.name(s, l))}${row(en ? "Date" : "التاريخ", new Date(s.started).toLocaleDateString(en ? "en-GB" : "ar-IQ-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }))}${row(en ? "Pass mark" : "حد النجاح", s.pass + "%")}</dl>
      <ul class="bytopic">${hall.secs(s).map(z => { const x = s.items.slice(z.from, z.to + 1), ok = x.filter(i => i.pick === 0).length; return `<li><strong><bdi>${esc(tx(sub.areas[z.k], l))}</bdi></strong>${meter(ok, x.length)}<span class="num">${ok}/${x.length}</span></li>`; }).join("")}</ul>
      <p class="fine">${en ? "This is a practice result, not an official document." : "نتيجة تدريب، وليست وثيقة رسمية."}</p></section>
      ${s.essay ? `<section dir="rtl" lang="ar"><h2>الإنشاء</h2><p class="lead">لا يدخل الإنشاء في النسبة، لأن تقديره يحتاج إلى قارئ. هذا فحص آلي للطول والشكل.</p><p dir="ltr" lang="en"><strong>${esc(ESSAYS[s.essay.n][0])}</strong></p>${s.essay.text.trim() ? `<div class="mytext" dir="ltr" lang="en">${esc(s.essay.text)}</div>` : ""}${hall.feedback(s.essay.n, s.essay.text)}</section>` : ""}`;
  }
  function card(q, mine) {
    const l = lang(q.sub), W = WORDS[l], ui = l === "en" ? "ltr" : "rtl";
    return `<article class="miss" dir="${ui}"><div dir="${qdir(q.sub)}" lang="${qlang(q.sub)}">${q.topic.passage ? `<p class="fine">${esc(q.topic.title)}</p>` : ""}<p class="stem">${stem(q)}</p>
      ${mine === undefined ? "" : mine === null ? `<p class="mine" dir="${ui}" lang="${l}">${W.blank}</p>` : `<p class="mine"><span class="sr">${W.yours}: </span><s>${optHtml(q, mine)}</s></p>`}
      <p class="ans"><span class="sr">${W.right}: </span>${optHtml(q, 0)}</p></div><p class="ex">${prose(q.sub, q.why)}</p>${source(q)}<div class="tools">${starBtn(q)}</div></article>`;
  }

  /* ---------- الأخطاء والمحفوظ ---------- */
  function mistakes(tab) {
    const box = tab === "saved" ? "saved" : "wrong", list = ids(box);
    show(`<div class="wrap"><h1>${box === "saved" ? "الأسئلة المحفوظة" : "أخطائي"}</h1>
      <nav class="tabs" aria-label="المراجعة"><a href="#/mistakes" ${box === "wrong" ? 'aria-current="page"' : ""}>أخطائي (${ids("wrong").length})</a><a href="#/mistakes/saved" ${box === "saved" ? 'aria-current="page"' : ""}>المحفوظة (${ids("saved").length})</a></nav>
      ${list.length ? `<p class="lead">${box === "wrong" ? "يخرج السؤال من هنا حين تجيب عنه صحيحاً مرتين متتاليتين." : "أسئلة علّمتها بالنجمة لتعود إليها."}</p>` + BANK.map(sub => {
        const m = ids(box, sub.id);
        return m.length ? `<section><h2>${tx(sub.name, "ar")}</h2><button class="btn" data-${box === "wrong" ? "fix" : "kept"}="${sub.id}">تدرّب على ${questions(m.length)}</button><div class="cards">${m.map(id => card(Q.get(id))).join("")}</div></section>` : "";
      }).join("") : `<p class="lead">${box === "wrong" ? "لا توجد أخطاء محفوظة. حين تخطئ في سؤال ستجده هنا مع شرحه." : "لم تحفظ أي سؤال بعد. اضغط «احفظ السؤال» أسفل أي سؤال."}</p><a class="btn" href="#/">ابدأ التدريب</a>`}</div>`, "أخطائي");
  }

  /* ---------- القواعد والبحث ---------- */
  const norm = v => v.toLowerCase().replace(/[\u064b-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  function rules(subId, topicId) {
    const sub = subject(subId) || BANK[0];
    show(`<div class="wrap"><h1>القواعد</h1>
      <form class="find" data-live role="search"><label class="sr" for="rq">ابحث في القواعد والأسئلة</label><input id="rq" type="search" placeholder="ابحث في القواعد والأسئلة" autocomplete="off" value="${esc(query)}"></form>
      <div id="found"></div></div>`, "القواعد");
    fill(sub);
    if (topicId) { const el = document.getElementById("r-" + topicId); if (el) { el.classList.add("hit"); el.scrollIntoView({ block: "center" }); } }
  }
  let query = "";
  function rule(t) {
    const l = lang(t.sub);
    return `<section class="rule" id="r-${t.id}" ${l === "en" ? 'dir="ltr" lang="en"' : ""}><h3>${title(t)}</h3><p>${prose(t.sub, t.rule)}</p>
      <p class="ract"><button class="link" data-topic="${t.key}">${l === "en" ? "Practise" : "تدرّب"}</button>${t.src && t.src[1] ? `<a href="${link(t.src[1])}" target="_blank" rel="noopener">${l === "en" ? "Read more" : "الشرح الموسّع"}</a>` : ""}</p></section>`;
  }
  function fill(sub) {
    const box = $("#found"), w = norm(query.trim()).split(/\s+/).filter(Boolean);
    if (!w.length) {
      box.innerHTML = `<nav class="tabs" aria-label="المواد">${BANK.map(b => `<a href="#/rules/${b.id}" ${b === sub ? 'aria-current="page"' : ""}>${tx(b.name, "ar")}</a>`).join("")}</nav>${sub.langs ? langSwitch(sub) : ""}
        ${Object.entries(sub.areas).map(([k, n]) => `<h2><bdi>${esc(tx(n, lang(sub)))}</bdi></h2><div class="rules">${sub.topics.filter(t => t.area === k).map(rule).join("")}</div>`).join("")}`;
      return;
    }
    const hit = v => { const s = norm([v].flat(3).join(" ")); return w.every(x => s.includes(x)); };
    const ts = [...T.values()].filter(t => !t.passage && hit([t.title, t.rule])), qs = [...Q.values()].filter(q => hit([q.text, q.options, q.why]));
    box.innerHTML = `<p class="lead" role="status">${ts.length + qs.length ? `وجدنا ${count(ts.length, "قاعدة واحدة", "قاعدتين", "قواعد", "قاعدة")} و${questions(qs.length)}.` : "لا نتائج. جرّب كلمة أقصر أو مرادفاً."}</p>
      <div class="rules">${ts.map(rule).join("")}</div><div class="cards">${qs.slice(0, 30).map(q => card(q)).join("")}</div>${qs.length > 30 ? `<p class="fine">تظهر أول 30 نتيجة. أضف كلمة لتضييق البحث.</p>` : ""}`;
  }
  const langSwitch = (sub, name) => `<fieldset class="seg"><legend>${name || "لغة العرض"}</legend>${[["ar", "العربية"], ["en", "English"]].map(([k, n]) => `<label><input type="radio" name="lang" value="${k}" ${lang(sub) === k ? "checked" : ""}><span lang="${k}">${n}</span></label>`).join("")}</fieldset>`;

  /* ---------- التقدّم ---------- */
  function progress() {
    const st = Store.data.stats, used = [...Q.values()].filter(q => st[q.id]);
    const n = used.reduce((a, q) => a + st[q.id].n, 0), ok = used.reduce((a, q) => a + st[q.id].ok, 0), streak = Store.streak();
    const weak = [...T.values()].map(t => { const u = t.list.filter(q => st[q.id]); return { t, n: u.reduce((a, q) => a + st[q.id].n, 0), ok: u.reduce((a, q) => a + st[q.id].ok, 0) }; })
      .filter(x => x.n >= 3 && x.ok / x.n < 0.8).sort((a, b) => a.ok / a.n - b.ok / b.n).slice(0, 6);
    const ex = Store.data.exams.filter(e => subject(e.sub));
    show(`<div class="wrap"><h1>تقدّمي</h1>
      ${n ? `<dl class="facts"><div><dt>أجوبة سجّلتها</dt><dd>${n}</dd></div><div><dt>نسبة الصحيح</dt><dd>${pct(ok, n)}%</dd></div><div><dt>أيام متتالية</dt><dd>${streak}</dd></div></dl>` : `<p class="lead">لا توجد أجوبة بعد. حل امتحاناً أو موضوعاً واحداً وستظهر أرقامك هنا.</p>`}
      <h2>ما أتقنته</h2><ul class="bytopic">${BANK.map(s => { const l = all(s), m = l.filter(mastered).length; return `<li><a href="#/s/${s.id}">${tx(s.name, "ar")}</a>${meter(m, l.length)}<span class="num">${m}/${l.length}</span></li>`; }).join("")}</ul>
      ${weak.length ? `<h2>مواضيع تحتاج إلى مراجعة</h2><ul class="bytopic">${weak.map(x => `<li><button class="link" data-topic="${x.t.key}">${title(x.t)}</button>${meter(x.ok, x.n)}<span class="num">${pct(x.ok, x.n)}%</span></li>`).join("")}</ul>` : ""}
      ${ex.length ? `<h2>امتحاناتك</h2><ul class="bytopic exams">${ex.map(e => `<li><span>${tx(subject(e.sub).name, "ar")}<small>${e.form ? `النموذج ${e.form}، ` : ""}${date(e.at)}</small></span>${meter(+e.pct, 100)}<strong class="num ${e.pct >= (e.pass || 50) ? "ok" : "no"}">${+e.pct}%</strong></li>`).join("")}</ul>` : ""}
      <h2>بياناتك</h2><p class="lead">كل شيء محفوظ على هذا الجهاز وحده. لنقله إلى جهاز آخر احفظ نسخة ثم افتحها هناك.</p>
      <div class="acts"><button class="btn alt" data-export>احفظ نسخة</button><label class="btn alt">افتح نسخة<input class="sr" type="file" accept="application/json,.json" data-import></label><button class="btn red" data-reset>امسح تقدّمي</button></div></div>`, "تقدّمي");
  }

  /* ---------- دليل الامتحان ---------- */
  function guide() {
    const S = { nin: ["جامعة نينوى", "https://uoninevah.edu.iq/cc/en/الاختبار-الوطني/"], naj: ["الجامعة الإسلامية في النجف", "https://iunajaf.edu.iq/en/application-details-for-the-national-examinations/"], diy: ["دراسة باحثين من جامعة ديالى عن الاختبار (2024)", "https://diamondopen.com/journals/index.php/ijsfle/article/download/739/295"], nah: ["جامعة النهرين", "https://cc.nahrainuniv.edu.iq/المنهاج/"] };
    const a = k => `<a href="${link(S[k][1])}" target="_blank" rel="noopener">${S[k][0]}</a>`;
    const pc = subject("pc"), ar = subject("ar");
    const table = (cap, rows) => `<table><caption>${cap}</caption><thead><tr><th scope="col">الدراسة</th><th scope="col">حد النجاح</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[1]}</th><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;
    show(`<div class="wrap guide"><h1>دليل الامتحان الوطني</h1>
      <p class="lead">جمعنا هذه المعلومات من مواقع الجامعات. قد تتغير بين دورة وأخرى، فراجع <a href="${PORTAL}" target="_blank" rel="noopener">بوابة الاختبارات الوطنية</a> قبل الحجز.</p>
      <h2>شكل الامتحان</h2>
      <ul class="plain"><li><strong>الحاسوب:</strong> 40 سؤالاً في 60 دقيقة. تذكر جامعة النهرين أن الاختبار كله بالإنكليزية، فتدرّب بها قبل موعدك ولو بدأت بالعربية.</li><li><strong>العربية:</strong> 60 سؤالاً في 60 دقيقة.</li><li><strong>الإنكليزية:</strong> 40 سؤالاً في ساعة: 10 للقواعد، و10 للقطع، و10 لوظائف اللغة، و10 للمحادثة، مع كتابة إنشاء. هذا وصف الامتحان في ${a("diy")}.</li></ul>
      <h2>قاعة الامتحان في الموقع</h2><p>بنيناها على ما هو منشور: امتحان على الحاسوب بوقت محدد وأقسام مرتبة. لم نجد صورة منشورة لشاشة الامتحان الرسمية، فقد يختلف شكل الأزرار وأماكنها في القاعة.</p>
      <h2>حدود النجاح</h2><div class="tables">${table("الحاسوب", pc.exam.levels)}${table("العربية", ar.exam.levels)}</div>
      <h2>منهج الحاسوب</h2><p>خمسة محاور، ونوزع الأسئلة عليها بالتساوي لأن الوزن الرسمي لكل محور غير منشور.</p>
      <dl class="syll"><div><dt>أساسيات الحاسوب و<bdi>Windows 10</bdi></dt><dd>أنواع الحواسيب ومكوناتها، والحماية والفيروسات، ورخص البرامج، وأنظمة التشغيل، وسطح المكتب والنوافذ، ولوحة التحكم، وتثبيت البرامج وإزالتها، والملفات والمجلدات.</dd></div>
      <div><dt><bdi>Word 2016</bdi></dt><dd>إنشاء المستند وتحريره، وتنسيق النص والفقرات، وإعداد الصفحة، والتدقيق الإملائي، والطباعة.</dd></div>
      <div><dt><bdi>PowerPoint 2016</bdi></dt><dd>الواجهة وطرائق التصميم، وأنواع الشرائح وإضافتها وتكرارها وإخفاؤها، والعناصر داخل الشريحة، والعرض النهائي.</dd></div>
      <div><dt><bdi>Excel 2016</bdi></dt><dd>الواجهة والتحرير، والدوال، والتنسيق، والإعدادات والطباعة.</dd></div>
      <div><dt>الإنترنت والبريد</dt><dd>الشبكات والويب، وإعدادات المتصفح، ومحركات البحث، والبريد الإلكتروني، وحماية الحاسوب، ومقدمة في الذكاء الاصطناعي.</dd></div></dl>
      <h2>من أين جاءت الأسئلة؟</h2><p>كتبناها على مفردات المنهج، ولم ننقلها من ملازم أو بنوك أسئلة لها أصحاب. تحت كل جواب رابط إلى مصدره. وإن وجدت خطأ فاضغط «أبلغ عن خطأ» تحت السؤال.</p>
      <h2>المصادر</h2><p>${a("nin")}، و${a("naj")}، و${a("nah")}، و${a("diy")}.</p></div>`, "دليل الامتحان");
  }

  /* ---------- الأحداث ---------- */
  main.addEventListener("change", e => {
    const el = e.target;
    if (el.name === "o") choose(+el.value);
    else if (el.name === "lang") { Store.data.set.lang = el.value; Store.save(); render(); const r = $(`input[name=lang][value=${el.value}]`); if (r) r.focus(); }
    else if (el.name === "level") { Store.data.set.level[el.dataset.sub] = el.value; Store.save(); }
    else if (el.matches("[data-import]") && el.files[0]) {
      const file = el.files[0];
      file.text().then(async t => {
        let d = null; try { d = JSON.parse(t); } catch (x) { /* ليس ملفنا */ }
        if (!d || !d.stats || !Array.isArray(d.exams)) return toast("هذا الملف ليس نسخة من تدريب الوطني.");
        if (!await ask("ستحل النسخة محل التقدّم الموجود على هذا الجهاز. هل تتابع؟", "افتح النسخة")) return;
        toast(Store.restore(d, id => Q.has(id), id => !!subject(id)) ? "استُرجع تقدّمك." : "تعذّرت قراءة الملف."); progress();
      });
      el.value = "";
    }
  });
  main.addEventListener("submit", e => {
    e.preventDefault();
    if (e.target.matches("[data-find]")) { query = $("#hq").value; location.hash = "#/rules"; }
  });
  main.addEventListener("input", e => { if (e.target.id === "rq") { query = e.target.value; fill(subject(route()[1]) || BANK[0]); } });
  async function begin(fn) { const s = Store.data.session; if (s && !s.done && s.items.some(x => x.pick !== null) && !await ask("لديك حل لم يكتمل. هل تتركه وتبدأ من جديد؟", "ابدأ من جديد")) return; fn(); }
  main.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset, s = Store.data.session;
    const name = u => tx(u.name, "ar");
    if (d.mix) begin(() => { const u = subject(d.mix); start(u, shuffleAreas(hall.paper(u, 20, 0)), "study", 0, name(u)); });
    else if (d.fresh) begin(() => { const u = subject(d.fresh); start(u, fresh(u), "study", 0, name(u)); });
    else if (d.topic) begin(() => { const t = T.get(d.topic); start(t.sub, t.passage ? t.list : shuffle(t.list), "study", 0, tx(t.title, "ar")); });
    else if (d.fix || d.kept) begin(() => { const u = subject(d.fix || d.kept); start(u, ids(d.fix ? "wrong" : "saved", u.id).map(id => Q.get(id)), "study", 0, "مراجعة"); });
    else if (d.daily) { dailyPick = +d.daily; $("#daily").outerHTML = daily(); }
    else if (d.lang) { Store.data.set.lang = d.lang; Store.save(); run(); $("[data-lang]").focus(); }
    else if (d.star) { Store.star(d.star); b.outerHTML = starBtn(Q.get(d.star)); $(`[data-star="${d.star}"]`).focus(); }
    else if ("redo" in d) start(subject(s.sub), s.items.filter(x => x.pick !== 0 && (s.mode === "exam" || x.pick !== null)).map(x => Q.get(x.id)), "study", 0, "مراجعة");
    else if (d.go) go(s.i + +d.go);
    else if (d.jump) go(+d.jump);
    else if ("flag" in d) flag();
    else if ("finish" in d) finish(false);
    else if ("share" in d) share();
    else if ("export" in d) {
      const u = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({}, Store.data, { session: null }))], { type: "application/json" }));
      const x = Object.assign(document.createElement("a"), { href: u, download: `watani-${Store.day()}.json` }); x.click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    }
    else if ("reset" in d && await ask("سيُمسح تقدّمك وأخطاؤك ونتائجك من هذا الجهاز ولا يمكن استرجاعها. هل تتابع؟", "امسح كل شيء")) { Store.reset(); progress(); }
  });
  function flag() { const s = Store.data.session, it = s.items[s.i]; if (!it || s.review) return; it.flag = !it.flag; Store.save(); run(); $("[data-flag]").focus(); }
  async function share() {
    const s = Store.data.session, sub = subject(s.sub), r = score(s);
    const text = lang(sub) === "en" ? `I scored ${r.pct}% in ${tx(sub.name, "en")} practice.` : `حصلت على ${r.pct}% في تدريب ${tx(sub.name, "ar")} للامتحان الوطني.`;
    const url = location.protocol.startsWith("http") ? location.href.split("#")[0] : "";
    try {
      if (navigator.share) await navigator.share({ text, url });
      else { await navigator.clipboard.writeText((text + " " + url).trim()); toast("نُسخت النتيجة."); }
    } catch (x) { if (x.name !== "AbortError") toast("تعذّرت المشاركة من هذا المتصفح."); }
  }
  addEventListener("keydown", e => {
    const s = Store.data.session;
    if (route()[0] !== "run" || !s || s.done || e.ctrlKey || e.altKey || e.metaKey || $("#ask").open || s.review || e.target.matches("textarea")) return;
    const radio = e.target.name === "o";
    if (/^[1-4]$/.test(e.key)) { const r = document.querySelectorAll("input[name=o]")[e.key - 1]; if (r && !r.disabled) { r.checked = true; r.focus(); choose(+r.value); } }
    else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !radio) { const ltr = lang(subject(s.sub)) === "en"; go(s.i + ((e.key === "ArrowRight") === ltr ? 1 : -1)); }
    else if (e.code === "KeyF" && s.mode === "exam") flag();
    else return;
    e.preventDefault();
  });

  /* المظهر: يتبع الجهاز ما لم يختر الطالب غيره. */
  const themeBtn = $("#theme"), dark = matchMedia("(prefers-color-scheme: dark)");
  function paint() {
    let t = null; try { t = localStorage.getItem("watani.theme"); } catch (e) { /* لا تخزين */ }
    const on = t ? t === "dark" : dark.matches;
    document.documentElement.dataset.theme = on ? "dark" : "light";
    themeBtn.setAttribute("aria-label", on ? "المظهر الفاتح" : "المظهر الداكن");
    $("meta[name=theme-color]").content = on ? "#1b1b1f" : "#ffc933";
  }
  themeBtn.addEventListener("click", () => { try { localStorage.setItem("watani.theme", document.documentElement.dataset.theme === "dark" ? "light" : "dark"); } catch (e) { /* لا تخزين */ } paint(); });
  dark.addEventListener("change", paint);
  paint();

  document.querySelectorAll("[data-icon]").forEach(e => e.insertAdjacentHTML("afterbegin", svg(e.dataset.icon)));
  const route = () => location.hash.replace(/^#\/?/, "").split("/");
  function render() {
    clearInterval(ticker);
    if ($("#ask").open) $("#ask").close("no");
    const p = route();
    if (p[0] !== "rules") query = p[0] ? "" : query;
    const s = Store.data.session;
    document.body.dataset.page = p[0] === "run" && s && !s.done ? (s.hall ? "hall" : "run") : p[0] || "home";
    document.querySelectorAll("[data-nav]").forEach(a => { if (a.dataset.nav === (p[0] === "s" ? "" : p[0])) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (p[0] === "s" || p[0] === "practice") subjectPage(p[1]);
    else if (p[0] === "run") run();
    else if (p[0] === "exam") { if (!hall.door(p[1], p[2])) home(); }
    else if (p[0] === "essay") hall.essayPage(p[1]);
    else if (p[0] === "mistakes") mistakes(p[1]);
    else if (p[0] === "rules") rules(p[1], p[2]);
    else if (p[0] === "progress") progress();
    else if (p[0] === "guide") guide();
    else home();
  }
  addEventListener("hashchange", () => { top(); render(); });
  render();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
})();
