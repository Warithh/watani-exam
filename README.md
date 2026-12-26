# Watani Exam · تدريب الوطني

Practice site for the Iraqi national exams: Arabic, English and computer skills. Every question has an explanation and a source, and the ones a student misses are kept on the device until they are mastered. It works offline after the first visit and needs no account.

**[Open the site](https://warithh.github.io/watani-exam/)**

![Home page](docs/screenshot.png)

![Exam hall](docs/exam.png)

- **Computer exam in Arabic or English.** 374 questions on the official syllabus. The student picks the language and can switch in the middle of an exam
- **1,095 questions** and 19 numbered exam forms that never share a question, plus random and half exams
- **Exam hall:** a timed screen with ordered sections, a question map, flags and a review page before submission. No hints until the exam is submitted
- **English essay section** with a word counter and an automatic check of length and form. It is not graded
- **Pass mark by degree and field**, from 50 to 75 percent
- **Practice by topic**, with the explanation after each question
- **My mistakes:** a question leaves the list after two correct answers in a row
- **Progress**, weak topics, search across rules and questions, light and dark themes, keyboard control, and a backup file to move to another device

Plain HTML, CSS and JavaScript with no build step. `node tools/check.mjs` rejects any question that has no source or no translation.

## Designer

Designed and built by **Warith Al-Awadi**, university lecturer and software developer, Engineering Technical College, Najaf. [Website](https://warithh.github.io/lof9x/) · [GitHub](https://github.com/Warithh)

## بالعربية

تدريب على الامتحان الوطني العراقي في العربية والإنكليزية وكفاءة الحاسوب. لكل سؤال شرح ومصدر، وما يخطئ فيه الطالب يُحفظ على جهازه حتى يتقنه. يعمل دون إنترنت بعد أول زيارة، وبلا حساب.

- **امتحان الحاسوب بالعربية أو الإنكليزية:** 374 سؤالاً على المنهج الرسمي، ويمكن تبديل اللغة أثناء الحل
- **1095 سؤالاً و19 نموذجاً مرقماً** لا يتكرر سؤال بينها، مع امتحان عشوائي ونصف امتحان
- **قاعة امتحان:** شاشة بمؤقت وأقسام مرتبة وخريطة أسئلة وعلامات ومراجعة قبل التسليم، ولا يظهر أي جواب قبله
- **قسم إنشاء للإنكليزية** بعدّاد كلمات وفحص آلي للطول والشكل، بلا درجة
- **حد النجاح بحسب الدراسة والاختصاص**
- **تدريب حسب الموضوع** يظهر فيه الشرح بعد كل سؤال
- **أخطائي**: يخرج السؤال منها بعد جوابين صحيحين متتاليين
- **تقدّمي والقواعد والبحث ودليل الامتحان**، مع مظهر فاتح وداكن

### التشغيل

```bash
npx serve .
```

لا يحتاج إلى بناء. `node tools/check.mjs` يفحص بنك الأسئلة، و`node tools/bundle.mjs out.html` يجمع الموقع في ملف واحد.

| الملف | المحتوى |
| --- | --- |
| `data/arabic.js`، `data/english.js` | الأسئلة. أول خيار هو الجواب، والموقع يخلط الترتيب |
| `data/computer.js` | أسئلة الحاسوب ومصادرها، وكل نص فيها `[عربي، إنكليزي]` |
| `data/*-2.js` | توسعة البنك، تضيف أسئلة ومواضيع بالدالة `ADD` |
| `data/refs.js` | مصادر أجوبة العربية والإنكليزية |
| `js/hall.js` | قاعة الامتحان والنماذج والإنشاء |
| `js/app.js`، `js/store.js` | الصفحات والحفظ على الجهاز |

مشروع مستقل، غير تابع لوزارة التعليم العالي. إن وجدت خطأ في سؤال فاضغط «أبلغ عن خطأ» تحته.
