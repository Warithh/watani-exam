# Watani Exam · تدريب الوطني

Practice site for the Iraqi national exam in Arabic and English. Every question has an explanation and a source, and the ones a student misses are kept on the device until they are mastered. It works offline after the first visit and needs no account.

**[Open the site](https://warithh.github.io/watani-exam/)**

![Home page](docs/screenshot.png)

- **Full exam** with a timer: 60 questions for Arabic, 40 for English with reading passages
- **Practice by topic** with the explanation after each question
- **My mistakes:** a question leaves the list after two correct answers in a row

Plain HTML, CSS and JavaScript with no build step. `node tools/check.mjs` rejects any question that has no source.

## بالعربية

تدريب على الامتحان الوطني العراقي في العربية والإنكليزية. لكل سؤال شرح، وما يخطئ فيه الطالب يُحفظ على جهازه حتى يتقنه. يعمل دون إنترنت بعد أول زيارة، وبلا حساب.

- **امتحان كامل** بمؤقت: 60 سؤالاً للعربية، و40 للإنكليزية مع قطع قراءة
- **تدريب حسب الموضوع** يظهر فيه الشرح بعد كل سؤال
- **أخطائي**: يخرج السؤال منها بعد جوابين صحيحين متتاليين
- **القواعد**: خلاصة كل موضوع ورابط شرحه

### التشغيل

```bash
npx serve .
```

لا يحتاج إلى بناء. `node tools/check.mjs` يفحص بنك الأسئلة، و`node tools/bundle.mjs out.html` يجمع الموقع في ملف واحد.

| الملف | المحتوى |
| --- | --- |
| `data/arabic.js`، `data/english.js` | الأسئلة. أول خيار هو الجواب، والموقع يخلط الترتيب |
| `data/refs.js` | مصادر الأجوبة |
| `js/app.js`، `js/store.js` | الصفحات والحفظ على الجهاز |

مشروع مستقل، غير تابع لوزارة التعليم العالي. إن وجدت خطأ في سؤال فافتح Issue واذكر نصه.
