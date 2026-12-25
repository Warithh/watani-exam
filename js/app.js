(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const main = $("#main");
  const LETTERS = { rtl: ["أ", "ب", "ج", "د"], ltr: ["A", "B", "C", "D"] };
  const nf = new Intl.NumberFormat("en");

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
    t.sub = sub; T.set(sub.id + "/" + t.id, t);
    t.list = t.q.map(row => {
      const [text, options, why, ref] = row;
      const src = ref ? REFS[ref] : t.src;
      const q = { id: sub.id + "-" + t.id + "-" + hash(text), text, options, why, src: src || null, topic: t, sub };
      Q.set(q.id, q);
      return q;
    });
  }));
  const subject = id => BANK.find(s => s.id === id);
  const all = sub => sub.topics.flatMap(t => t.list);

  /* ---------- أدوات ---------- */
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* الشرح عربي وفيه كلمات إنكليزية: نعزلها حتى لا يختلط ترتيب السطر. */
  const mixed = v => esc(v).replace(/[A-Za-z][A-Za-z0-9 ,.'’…:\/+()-]*[A-Za-z0-9…]|[A-Za-z]/g, m => `<bdi lang="en">${m}</bdi>`);
  const blanks = v => v.replace(/_{3,}/g, '<span class="gap"><span class="sr">فراغ</span></span>');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const count = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n % 100 >= 3 && n % 100 <= 10) ? n + " " + few : n + " " + many;
  const questions = n => count(n, "سؤال واحد", "سؤالان", "أسئلة", "سؤالاً");
  const clock = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  const wrongIds = subId => Object.keys(Store.data.wrong).filter(id => Q.has(id) && (!subId || Q.get(id).sub.id === subId));

  function show(html) {
    main.innerHTML = html;
    const n = wrongIds().length;
    $("#mcount").textContent = n ? nf.format(n) : "";
  }
  function top() { window.scrollTo(0, 0); }

  /* ---------- اختيار الأسئلة ---------- */
  /* أسئلة القطعة الواحدة تبقى متجاورة وبترتيبها. */
  function pick(topics, n) {
    const plain = shuffle(topics.filter(t => !t.passage).flatMap(t => t.list));
    const reading = shuffle(topics.filter(t => t.passage));
    if (!plain.length) return reading.flatMap(t => t.list).slice(0, n);
    const out = [];
    const quota = reading.length ? Math.max(5, Math.round(n / 4)) : 0;
    reading.forEach(t => { if (out.length + t.list.length <= quota) out.push(...t.list); });
    return plain.slice(0, n - out.length).concat(out);
  }

  function start(sub, qs, mode, minutes, title) {
    Store.data.session = {
      sub: sub.id, mode, title, i: 0,
      items: qs.map(q => ({ id: q.id, order: shuffle(q.options.map((_, k) => k)), pick: null, flag: false })),
      ends: minutes ? Date.now() + minutes * 60000 : null, minutes: minutes || null, started: Date.now()
    };
    Store.save();
    location.hash = "#/run";
    if (route() === "run") render();
  }

  /* ---------- الرئيسية ---------- */
  function home() {
    const s = Store.data.session;
    const live = s && !s.done;
    show(`
      <section class="intro">
        <h1>تدرّب على الامتحان الوطني، وافهم كل جواب</h1>
        <p>أسئلة في العربية والإنكليزية مع شرح لكل جواب. ما تخطئ فيه يُحفظ لك لتعود إليه. بلا حساب، ويعمل دون إنترنت بعد أول زيارة.</p>
      </section>
      ${live ? `<section class="resume"><p>لديك ${s.mode === "exam" ? "امتحان" : "تدريب"} لم يكتمل: <strong>${esc(s.title)}</strong>، أجبت عن ${s.items.filter(x => x.pick !== null).length} من ${s.items.length}.</p><a class="btn" href="#/run">أكمل</a></section>` : ""}
      <div class="papers">${BANK.map(paper).join("")}</div>
      ${history()}
      <footer class="foot"><p>موقع تدريب مستقل، غير تابع لوزارة التعليم العالي. الحجز والمواعيد في <a href="https://inpt.rdd.edu.iq">بوابة الاختبارات الوطنية</a>.</p></footer>`);
  }
  function paper(sub) {
    const list = all(sub);
    const seen = list.filter(q => Store.data.stats[q.id]).length;
    const w = wrongIds(sub.id).length;
    return `<section class="paper" aria-labelledby="h-${sub.id}">
      <h2 id="h-${sub.id}">${sub.name}</h2>
      <p class="spec">${questions(sub.exam.count)} في ${sub.exam.minutes} دقيقة${sub.exam.note ? `. <span class="small">${sub.exam.note}</span>` : ""}</p>
      <div class="meter" role="img" aria-label="تدربت على ${seen} من ${list.length}"><span style="width:${(seen / list.length * 100).toFixed(1)}%"></span></div>
      <p class="small">تدربت على ${seen} من ${list.length}</p>
      <div class="acts">
        <button class="btn" data-exam="${sub.id}">ابدأ امتحاناً كاملاً</button>
        <a class="btn alt" href="#/practice/${sub.id}">تدرّب على موضوع</a>
        ${w ? `<button class="btn red" data-fix="${sub.id}">راجع أخطاءك (${w})</button>` : ""}
      </div></section>`;
  }
  function history() {
    const ex = Store.data.exams;
    if (!ex.length) return "";
    return `<section class="hist"><h2>امتحاناتك السابقة</h2><ul>${ex.slice(0, 5).map(e =>
      `<li><span>${esc(subject(e.sub).name)}</span><span>${new Date(e.at).toLocaleDateString("ar-IQ-u-nu-latn", { day: "numeric", month: "long" })}</span><strong class="${e.pct >= 50 ? "ok" : "no"}">${e.pct}%</strong></li>`).join("")}</ul></section>`;
  }

  /* ---------- التدريب ---------- */
  function practice(subId) {
    const sub = subject(subId);
    if (!sub) return home();
    show(`<a class="back" href="#/">الرئيسية</a><h1>تدريب ${sub.name}</h1>
      <p class="lead">يظهر الجواب وشرحه بعد كل سؤال، ولا يوجد مؤقت.</p>
      <button class="btn" data-mix="${sub.id}">20 سؤالاً من كل المواضيع</button>
      ${Object.entries(sub.areas).map(([k, name]) => `<h2>${name}</h2><ul class="topics">${sub.topics.filter(t => t.area === k).map(t => {
        const n = t.list.length, ok = t.list.filter(q => (Store.data.stats[q.id] || {}).ok && !Store.data.wrong[q.id]).length;
        return `<li><button data-topic="${sub.id}/${t.id}"><span class="tt" ${t.passage ? 'dir="ltr" lang="en"' : ""}>${esc(t.title)}</span><span class="small">${ok ? `أتقنت ${ok} من ${n}` : questions(n)}</span></button></li>`;
      }).join("")}</ul>`).join("")}`);
  }

  /* ---------- الحل ---------- */
  let ticker = null;
  function run() {
    const s = Store.data.session;
    if (!s || !s.items.every(x => Q.has(x.id))) { Store.data.session = null; Store.save(); location.replace("#/"); return; }
    if (s.done) return result();
    const it = s.items[s.i], q = Q.get(it.id), t = q.topic, dir = q.sub.dir;
    const study = s.mode === "study", open = study && it.pick !== null;
    const done = s.items.filter(x => x.pick !== null).length;
    show(`<div class="run">
      <div class="bar">
        <span class="pos">${s.i + 1} <span>من ${s.items.length}</span></span>
        ${s.ends ? `<span class="time" id="time" role="timer">--:--</span>` : `<span class="small">${esc(s.title)}</span>`}
        <button class="link" data-finish>${study ? "إنهاء" : "تسليم"}</button>
      </div>
      ${sheet(s)}
      <article class="q" dir="${dir}" lang="${q.sub.id}">
        ${t.passage ? `<details class="passage" open><summary>${esc(t.title)}</summary><div>${t.passage.split("\n\n").map(p => `<p>${esc(p)}</p>`).join("")}</div></details>` : ""}
        <h1 class="stem" id="stem" tabindex="-1">${blanks(esc(q.text))}</h1>
        <div class="opts" role="radiogroup" aria-labelledby="stem">${it.order.map((k, pos) => {
          const cls = open ? (k === 0 ? "right" : k === it.pick ? "wrong" : "") : "";
          return `<label class="opt ${cls}"><input type="radio" name="o" value="${k}" ${it.pick === k ? "checked" : ""} ${open ? "disabled" : ""}><span class="bub">${LETTERS[dir][pos]}</span><span class="ot">${esc(q.options[k])}</span>${open && k === 0 ? '<span class="tag">الصحيح</span>' : open && k === it.pick ? '<span class="tag">جوابك</span>' : ""}</label>`;
        }).join("")}</div>
      </article>
      <div id="why" aria-live="polite">${open ? why(q, it.pick === 0) : ""}</div>
      <div class="step">
        <button class="btn alt" data-go="-1" ${s.i ? "" : "disabled"}>السابق</button>
        ${study ? "" : `<button class="btn alt flag" data-flag aria-pressed="${it.flag}">${it.flag ? "أُجّل" : "أجّله"}</button>`}
        ${s.i < s.items.length - 1 ? `<button class="btn" data-go="1">التالي</button>` : `<button class="btn" data-finish>${study ? "عرض النتيجة" : "تسليم"}</button>`}
      </div>
      <p class="small center">أجبت عن ${done} من ${s.items.length}</p>
    </div>`);
    clearInterval(ticker);
    if (s.ends) { tick(); ticker = setInterval(tick, 500); }
    const cur = $(".sheet [aria-current]");
    if (cur) cur.parentElement.scrollLeft += cur.getBoundingClientRect().left - cur.parentElement.getBoundingClientRect().left - cur.parentElement.clientWidth / 2;
  }
  function sheet(s) {
    return `<div class="sheet" aria-label="ورقة الإجابة">${s.items.map((x, i) => {
      const c = [x.pick !== null ? "done" : "", x.flag ? "later" : ""];
      if (s.mode === "study" && x.pick !== null) c.push(x.pick === 0 ? "right" : "wrong");
      return `<button class="${c.join(" ").trim()}" data-jump="${i}" ${i === s.i ? 'aria-current="true"' : ""} aria-label="السؤال ${i + 1}${x.pick !== null ? "، أُجيب" : ""}${x.flag ? "، مؤجل" : ""}">${i + 1}</button>`;
    }).join("")}</div>`;
  }
  function why(q, ok) {
    return `<div class="why ${ok ? "good" : "bad"}"><h2>${ok ? "جوابك صحيح" : "الجواب: "}${ok ? "" : `<bdi>${esc(q.options[0])}</bdi>`}</h2><p>${mixed(q.why)}</p>${source(q)}</div>`;
  }
  function source(q) {
    if (!q.src) return `<p class="src pend">لم يُوثَّق هذا الجواب بمصدر بعد.</p>`;
    return q.src[1] ? `<p class="src">المصدر: <a href="${esc(encodeURI(decodeURI(q.src[1])))}" target="_blank" rel="noopener"><bdi>${esc(q.src[0])}</bdi></a></p>` : "";
  }
  function tick() {
    const s = Store.data.session, el = $("#time");
    if (!s || !s.ends || s.done || !el) return clearInterval(ticker);
    const left = Math.max(0, Math.ceil((s.ends - Date.now()) / 1000));
    el.textContent = clock(left);
    el.classList.toggle("low", left <= 300);
    if (!left) finish(true);
  }
  function choose(k) {
    const s = Store.data.session, it = s.items[s.i];
    if (s.mode === "study") {
      if (it.pick !== null) return;
      it.pick = k; Store.record(it.id, k === 0); run();
      const w = $("#why"); if (w.getBoundingClientRect().bottom > innerHeight) w.scrollIntoView({ block: "nearest" });
    } else {
      it.pick = k; Store.save();
      const b = $(`[data-jump="${s.i}"]`); b.classList.add("done");
      $(".run > .center").textContent = `أجبت عن ${s.items.filter(x => x.pick !== null).length} من ${s.items.length}`;
    }
  }
  function go(i) {
    const s = Store.data.session;
    s.i = Math.max(0, Math.min(s.items.length - 1, i)); Store.save(); run(); top();
    $("#stem").focus({ preventScroll: true });
  }
  function finish(auto) {
    const s = Store.data.session;
    if (!s || s.done) return;
    clearInterval(ticker);
    if (!auto && s.mode === "exam") {
      const left = s.items.filter(x => x.pick === null).length;
      if (left && !confirm(`بقي ${questions(left)} بلا جواب. هل تسلّم الآن؟`)) { ticker = setInterval(tick, 500); return; }
    }
    if (s.mode === "exam") {
      s.items.forEach(x => Store.record(x.id, x.pick === 0));
      Store.addExam({ sub: s.sub, at: Date.now(), pct: score(s).pct });
    }
    s.done = true; s.auto = !!auto; s.took = Math.round((Math.min(Date.now(), s.ends || Infinity) - s.started) / 1000);
    Store.save(); result(); top();
  }
  function score(s) {
    const base = s.mode === "exam" ? s.items : s.items.filter(x => x.pick !== null);
    const ok = base.filter(x => x.pick === 0).length;
    return { ok, n: base.length, pct: base.length ? Math.round(ok / base.length * 100) : 0 };
  }

  /* ---------- النتيجة ---------- */
  function result() {
    const s = Store.data.session, sub = subject(s.sub), r = score(s);
    if (!r.n) { show(`<h1>لم تُجب عن أي سؤال</h1><a class="btn" href="#/">الرئيسية</a>`); return; }
    const by = new Map();
    s.items.forEach(x => {
      if (s.mode !== "exam" && x.pick === null) return;
      const t = Q.get(x.id).topic, v = by.get(t) || { ok: 0, n: 0 };
      v.n++; if (x.pick === 0) v.ok++; by.set(t, v);
    });
    const rows = [...by].sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    const bad = s.items.filter(x => x.pick !== 0 && (s.mode === "exam" || x.pick !== null));
    const pass = r.pct >= sub.exam.pass;
    show(`<section class="score">
        <p class="stamp ${pass ? "ok" : "no"}">${r.pct}%</p>
        <div><h1>${s.auto ? "انتهى الوقت. " : ""}${r.ok} صحيحة من ${r.n}</h1>
        ${s.mode === "exam" ? `<p>${pass ? "تجاوزت" : "لم تبلغ"} حد النجاح في هذا التدريب، وهو ${sub.exam.pass}%. استغرقت ${clock(s.took)}.</p>` : ""}</div>
      </section>
      <div class="acts">${bad.length ? `<button class="btn red" data-redo>أعد حل ما أخطأت فيه (${bad.length})</button>` : ""}<a class="btn alt" href="#/">الرئيسية</a></div>
      <h2>نتيجتك حسب الموضوع</h2>
      <ul class="bytopic">${rows.map(([t, v]) => `<li><a href="#/rules/${sub.id}/${t.id}"><bdi>${esc(t.title)}</bdi></a><span class="meter" aria-hidden="true"><span style="width:${v.ok / v.n * 100}%"></span></span><span>${v.ok} من ${v.n}</span></li>`).join("")}</ul>
      ${bad.length ? `<h2>أخطاؤك مع الشرح</h2>${bad.map(x => card(Q.get(x.id), x.pick)).join("")}` : `<p class="lead">لا أخطاء. جرّب موضوعاً لم تتدرب عليه بعد.</p>`}`);
  }
  function card(q, pick) {
    return `<article class="miss"><div dir="${q.sub.dir}" lang="${q.sub.id}">${q.topic.passage ? `<p class="small">${esc(q.topic.title)}</p>` : ""}<p class="stem">${blanks(esc(q.text))}</p>
      ${pick === undefined ? "" : pick === null ? `<p class="mine" dir="rtl" lang="ar">لم تُجب</p>` : `<p class="mine"><span class="sr">جوابك: </span><s>${esc(q.options[pick])}</s></p>`}
      <p class="ans"><span class="sr">الصحيح: </span>${esc(q.options[0])}</p></div><p class="ex">${mixed(q.why)}</p>${source(q)}</article>`;
  }

  /* ---------- الأخطاء ---------- */
  function mistakes() {
    const ids = wrongIds();
    show(`<a class="back" href="#/">الرئيسية</a><h1>أخطائي</h1>${ids.length ? `<p class="lead">يخرج السؤال من هنا حين تجيب عنه صحيحاً مرتين متتاليتين.</p>` +
      BANK.map(sub => { const l = wrongIds(sub.id); return l.length ? `<h2>${sub.name}</h2><button class="btn red" data-fix="${sub.id}">تدرّب على ${questions(l.length)}</button>${l.map(id => card(Q.get(id))).join("")}` : ""; }).join("") +
      `<p class="reset"><button class="link" data-reset>امسح كل تقدّمي من هذا الجهاز</button></p>` : `<p class="lead">لا توجد أخطاء محفوظة. حين تخطئ في سؤال ستجده هنا مع شرحه.</p><a class="btn" href="#/">ابدأ التدريب</a>`}`);
  }

  /* ---------- القواعد ---------- */
  function rules(focus) {
    show(`<a class="back" href="#/">الرئيسية</a><h1>القواعد في سطرين</h1><p class="lead">خلاصة كل موضوع تجيء منه الأسئلة، مع رابط للشرح الموسّع.</p>
      ${BANK.map(sub => `<h2>${sub.name}</h2>${sub.topics.map(t => `<section class="rule" id="r-${sub.id}-${t.id}"><h3><bdi>${esc(t.title)}</bdi></h3><p>${mixed(t.rule)}</p>
        <p class="ract"><button class="link" data-topic="${sub.id}/${t.id}">تدرّب</button>${t.src && t.src[1] ? `<a href="${esc(encodeURI(decodeURI(t.src[1])))}" target="_blank" rel="noopener">الشرح الموسّع</a>` : ""}</p></section>`).join("")}`).join("")}`);
    if (focus) { const el = document.getElementById("r-" + focus); if (el) { el.classList.add("hit"); el.scrollIntoView({ block: "center" }); } }
  }

  /* ---------- الأحداث ---------- */
  main.addEventListener("change", e => { if (e.target.name === "o") choose(+e.target.value); });
  main.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset, s = Store.data.session;
    const begin = fn => { if (s && !s.done && s.items.some(x => x.pick !== null) && !confirm("لديك حل لم يكتمل. هل تتركه وتبدأ من جديد؟")) return; fn(); };
    if (d.exam) begin(() => { const u = subject(d.exam); start(u, pick(u.topics, u.exam.count), "exam", u.exam.minutes, u.name); });
    else if (d.mix) begin(() => { const u = subject(d.mix); start(u, pick(u.topics, 20), "study", 0, u.name); });
    else if (d.topic) begin(() => { const t = T.get(d.topic); start(t.sub, t.passage ? t.list : shuffle(t.list), "study", 0, t.title); });
    else if (d.fix) begin(() => { const u = subject(d.fix); start(u, wrongIds(u.id).map(id => Q.get(id)), "study", 0, "مراجعة الأخطاء"); });
    else if ("redo" in d) start(subject(s.sub), s.items.filter(x => x.pick !== 0 && (s.mode === "exam" || x.pick !== null)).map(x => Q.get(x.id)), "study", 0, "مراجعة الأخطاء");
    else if (d.go) go(s.i + +d.go);
    else if (d.jump) go(+d.jump);
    else if ("flag" in d) { const it = s.items[s.i]; it.flag = !it.flag; Store.save(); run(); $("[data-flag]").focus(); }
    else if ("finish" in d) finish(false);
    else if ("reset" in d && confirm("سيُمسح تقدّمك وأخطاؤك ونتائجك من هذا الجهاز ولا يمكن استرجاعها. هل تتابع؟")) { Store.reset(); mistakes(); }
  });

  const route = () => location.hash.replace(/^#\/?/, "").split("/")[0];
  function render() {
    clearInterval(ticker);
    const p = location.hash.replace(/^#\/?/, "").split("/");
    document.body.dataset.page = p[0] || "home";
    if (p[0] === "practice") practice(p[1]);
    else if (p[0] === "run") run();
    else if (p[0] === "mistakes") mistakes();
    else if (p[0] === "rules") rules(p[2] ? p[1] + "-" + p[2] : "");
    else home();
  }
  addEventListener("hashchange", () => { top(); render(); });
  render();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
})();
