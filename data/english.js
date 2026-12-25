/* بنك الإنكليزية. أول خيار هو الجواب. [question, [answer, ...], explanation, ref?, context?] */
window.BANK = window.BANK || [];
BANK.push({
  id: "en", name: "اللغة الإنكليزية", dir: "ltr",
  exam: { count: 40, minutes: 60, pass: 50, note: "لم نجد مصدراً رسمياً لعدد أسئلة الإنكليزية، فاخترنا 40." },
  areas: { grammar: "القواعد", functions: "وظائف اللغة والمحادثة", reading: "القطع" },
  topics: [
    { id: "cond", area: "grammar", title: "الجمل الشرطية",
      rule: "النوع الأول: if + مضارع بسيط، ثم will + فعل. الثاني: if + ماضٍ بسيط، ثم would + فعل. الثالث: if + had + تصريف ثالث، ثم would have + تصريف ثالث.",
      src: ["Cambridge Dictionary, Conditionals: if", "https://dictionary.cambridge.org/grammar/british-grammar/conditionals-if"],
      q: [
        ["If it rains tomorrow, we ______ the match.", ["will cancel", "cancelled", "would cancel", "had cancelled"], "المطر غداً احتمال حقيقي، فهذا النوع الأول: مضارع بسيط بعد if وwill في الجواب."],
        ["If I ______ you, I would tell the truth.", ["were", "am", "will be", "have been"], "would tell تدل على النوع الثاني، فالفعل بعد if ماضٍ. ونستخدم were في عبارة If I were you."],
        ["If she ______ harder, she would have passed the exam.", ["had studied", "studied", "has studied", "studies"], "would have passed تدل على ماضٍ لم يحدث، فهو النوع الثالث: had مع التصريف الثالث."],
        ["If I had more free time, I ______ a new language.", ["would learn", "will learn", "learned", "would have learned"], "had هنا ماضٍ بسيط لوضع متخيَّل في الحاضر، فالجواب would مع الفعل المجرد."]
      ] },
    { id: "wish", area: "grammar", title: "التمنّي بـ wish",
      rule: "لتمنّي غير الواقع الآن: wish + ماضٍ. وللندم على ما مضى: wish + had + تصريف ثالث.",
      src: ["British Council, Wishes: wish and if only", "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/wishes-wish-if-only"],
      q: [
        ["I wish I ______ swim, but I can't.", ["could", "can", "will", "may"], "الأمنية عن الحاضر، فتتحول can إلى could."],
        ["I failed the test. I wish I ______ more last week.", ["had studied", "study", "have studied", "would study"], "الأمنية عن ماضٍ انتهى، فنستخدم الماضي التام."]
      ] },
    { id: "perfect", area: "grammar", title: "الأزمنة التامة",
      rule: "have/has + تصريف ثالث لما بدأ في الماضي وله صلة بالحاضر. had + تصريف ثالث لحدث سبق حدثاً ماضياً. will have + تصريف ثالث لما سيكتمل قبل وقت في المستقبل.",
      src: ["British Council, Perfect aspect", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/perfect-aspect"],
      q: [
        ["She ______ here since 2015.", ["has lived", "lives", "is living", "lived"], "since تحدد بداية فعل ما زال مستمراً، فنستخدم المضارع التام."],
        ["When I arrived at the station, the train ______ already left.", ["had", "has", "have", "was"], "مغادرة القطار سبقت الوصول، والوصول في الماضي، فنستخدم الماضي التام."],
        ["By next June, she ______ her degree.", ["will have finished", "finished", "has finished", "is finishing"], "By next June تحدد وقتاً في المستقبل سيكتمل الفعل قبله."],
        ["She ______ for the exam all week, so she is tired now.", ["has been studying", "is studying", "studies", "will study"], "النشاط امتد طوال الأسبوع وأثره ظاهر الآن، فنستخدم المضارع التام المستمر."],
        ["We have known each other ______ ten years.", ["for", "since", "from", "during"], "for مع المدة (عشر سنوات)، وsince مع نقطة البداية (سنة 2015)."]
      ] },
    { id: "passive", area: "grammar", title: "المبني للمجهول",
      rule: "be بالزمن المطلوب + التصريف الثالث. وفي المستمر: be + being + التصريف الثالث.",
      src: ["Cambridge Dictionary, Passive: forms", "https://dictionary.cambridge.org/grammar/british-grammar/passive-forms"],
      q: [
        ["English ______ all over the world.", ["is spoken", "speaks", "is speaking", "spoke"], "اللغة لا تتكلم بل يتكلمها الناس: is مع التصريف الثالث spoken."],
        ["The novel ______ by Charles Dickens in 1859.", ["was written", "wrote", "is written", "has written"], "كلمة by تسبق الفاعل الحقيقي، والسنة ماضية، فنستخدم was written."],
        ["The road ______ at the moment, so we have to take another way.", ["is being repaired", "repairs", "is repairing", "was repaired"], "at the moment تدل على المستمر، والطريق يقع عليه الفعل."],
        ["The new laboratory ______ next month.", ["will be opened", "will open it", "opened", "was opened"], "المستقبل المبني للمجهول: will be مع التصريف الثالث."]
      ] },
    { id: "reported", area: "grammar", title: "الكلام المنقول",
      rule: "عند النقل بفعل ماضٍ مثل said يرجع الزمن خطوة إلى الوراء. والسؤال المنقول يأخذ ترتيب الجملة الخبرية.",
      src: ["British Council, Reported speech: questions", "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/reported-speech-questions"],
      q: [
        ["She said, \"I am tired.\" → She said that she ______ tired.", ["was", "is", "has been", "will be"], "يتحول المضارع am إلى ماضٍ was بعد said."],
        ["He asked me where ______.", ["I lived", "did I live", "do I live", "lived I"], "السؤال المنقول بلا فعل مساعد قبل الفاعل: فاعل ثم فعل."],
        ["The teacher asked us ______ we had finished.", ["if", "that", "what", "did"], "أصل السؤال جوابه نعم أو لا، فننقله بـ if أو whether."]
      ] },
    { id: "relative", area: "grammar", title: "ضمائر الوصل",
      rule: "who للأشخاص، which للأشياء والحيوانات، whose للملكية، where للمكان حين لا يبقى حرف جر في آخر الجملة.",
      src: ["Cambridge Dictionary, Relative pronouns", "https://dictionary.cambridge.org/grammar/british-grammar/relative-pronouns"],
      q: [
        ["This is the student ______ father is a famous doctor.", ["whose", "who", "which", "whom"], "الأب أبو الطالب، والعلاقة ملكية."],
        ["The laptop ______ I bought last week has stopped working.", ["which", "who", "whose", "whom"], "الحاسوب شيء، وضمير الأشياء which."],
        ["The engineer ______ designed this bridge is from Najaf.", ["who", "which", "whose", "whom"], "المهندس شخص، وهو فاعل designed."]
      ] },
    { id: "compare", area: "grammar", title: "المقارنة والتفضيل",
      rule: "الصفة القصيرة: er ثم est. والطويلة: more ثم most. وبعد المقارنة than، وقبل التفضيل the.",
      src: ["British Council, Comparative and superlative adjectives", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/comparative-superlative-adjectives"],
      q: [
        ["Ali is ______ of the five brothers.", ["the oldest", "older", "the older", "old"], "المقارنة بين أكثر من اثنين، فنستخدم صيغة التفضيل مع the."],
        ["This exercise is ______ than the previous one.", ["more difficult", "difficulter", "most difficult", "the most difficult"], "than تدل على مقارنة بين اثنين، وdifficult صفة طويلة تأخذ more."],
        ["My marks this year are ______ than last year.", ["better", "gooder", "best", "more good"], "good صفة شاذة: good, better, best."]
      ] },
    { id: "modals", area: "grammar", title: "أفعال الإلزام والنصيحة",
      rule: "should للنصيحة وللسامع أن يختار. must وhave to للإلزام. وإلزام الماضي had to.",
      src: ["British Council, Modals: permission and obligation", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-permission-obligation"],
      q: [
        ["You ______ wear a seatbelt in a car. It's the law.", ["must", "might", "could", "would"], "القانون إلزام لا اختيار فيه."],
        ["You look pale. You ______ see a doctor.", ["should", "used to", "would", "had"], "المتكلم ينصح، وللسامع أن يختار، فنستخدم should."],
        ["I couldn't come yesterday because I ______ work late.", ["had to", "must", "have to", "should"], "لا يُستخدم must للإلزام في الماضي، بل had to."]
      ] },
    { id: "contrast", area: "grammar", title: "although و despite",
      rule: "بعد although تأتي جملة فيها فاعل وفعل. وبعد despite وin spite of يأتي اسم أو فعل بـ ing.",
      src: ["British Council, Contrasting ideas", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/contrasting-ideas-although-despite-others"],
      q: [
        ["______ being tired, she finished her work.", ["Despite", "Although", "Because", "However"], "بعد الفراغ being وليس جملة كاملة، فنستخدم despite."],
        ["______ it was raining, they went for a walk.", ["Although", "Despite", "In spite of", "Because of"], "بعد الفراغ جملة كاملة: it was raining."]
      ] },
    { id: "prep", area: "grammar", title: "حروف الجر مع الوقت",
      rule: "at مع الساعة، on مع اليوم والتاريخ، in مع الشهر والفصل والسنة.",
      src: ["British Council, Prepositions of time: at, in, on", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/prepositions-of-time-at-in-on"],
      q: [
        ["The exam starts ______ 8 o'clock in the morning.", ["at", "in", "on", "to"], "الساعة المحددة تأخذ at."],
        ["I was born ______ 1993.", ["in", "on", "at", "to"], "السنة تأخذ in، مثل الشهر والفصل."],
        ["Our next lecture is ______ Monday.", ["on", "in", "at", "by"], "أيام الأسبوع تأخذ on."],
        ["He is very good ______ playing chess.", ["at", "in", "on", "with"], "نقول good at مع المهارات والقدرات.", "goodat"]
      ] },
    { id: "tags", area: "grammar", title: "السؤال الذيلي",
      rule: "الجملة المثبتة تأخذ ذيلاً منفياً، والمنفية ذيلاً مثبتاً، بالفعل المساعد نفسه.",
      src: ["Cambridge Dictionary, Tags", "https://dictionary.cambridge.org/us/grammar/british-grammar/question-tags"],
      q: [
        ["She is a doctor, ______?", ["isn't she", "is she", "doesn't she", "wasn't she"], "الجملة مثبتة بـ is، فالذيل isn't she."],
        ["We won't be late, ______?", ["will we", "won't we", "are we", "do we"], "الجملة منفية بـ won't، فالذيل مثبت: will we."],
        ["You live in Kufa, ______?", ["don't you", "do you", "aren't you", "didn't you"], "لا يظهر فعل مساعد في المضارع البسيط، فنستخدم do منفياً."]
      ] },
    { id: "quant", area: "grammar", title: "الكميات والأدوات",
      rule: "much وlittle مع ما لا يُعد، many وfew مع ما يُعد. وأسماء الأنهار تأخذ the.",
      src: ["Cambridge Dictionary, Little, a little, few, a few", "https://dictionary.cambridge.org/grammar/british-grammar/little-a-little-few-a-few"],
      q: [
        ["There isn't ______ water in the bottle.", ["much", "many", "few", "a few"], "water لا تُعد، وmuch تناسبها في النفي.", "much"],
        ["Hurry up! We only have ______ minutes left.", ["a few", "a little", "much", "little"], "minutes جمع يُعد، فنستخدم a few."],
        ["______ Euphrates passes near Kufa.", ["The", "A", "An", "Some"], "أسماء الأنهار تسبقها the.", "the"]
      ] },
    { id: "sosuch", area: "grammar", title: "so و such و used to",
      rule: "so قبل صفة أو ظرف وحده. such قبل اسم مع صفته. used to + فعل مجرد لعادة ماضية انتهت.",
      src: ["Cambridge Dictionary, Such or so", "https://dictionary.cambridge.org/grammar/british-grammar/such-or-so"],
      q: [
        ["It was ______ a difficult exam that nobody finished early.", ["such", "so", "very", "too"], "بعد الفراغ اسم مع صفته: a difficult exam."],
        ["The room was ______ cold that we couldn't sleep.", ["so", "such", "such a", "very"], "بعد الفراغ صفة وحدها، وthat تكمل النتيجة."],
        ["Dave ______ in a factory. Now he works in a supermarket.", ["used to work", "uses to work", "is used to work", "used to working"], "عادة في الماضي انتهت: used to مع الفعل المجرد.", "usedto"]
      ] },
    { id: "patterns", area: "grammar", title: "فعل بعد فعل، و neither … nor",
      rule: "enjoy وavoid وmind وadmit يتبعها فعل بـ ing. وwant وhope وdecide يتبعها to مع الفعل المجرد.",
      src: ["Cambridge Dictionary, Verb patterns", "https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing"],
      q: [
        ["I enjoy ______ to the radio in the morning.", ["listening", "to listen", "listen", "listened"], "enjoy يتبعها فعل بـ ing."],
        ["He was tired, so he stopped ______ a rest. Then he went on driving.", ["to have", "having", "have", "had"], "stop to have تعني توقّف كي يستريح. أما stop having فتعني ترك الراحة نفسها."],
        ["______ Ali nor his brother was at the meeting.", ["Neither", "Either", "Both", "Not only"], "nor تأتي مع neither، ومعناهما لا هذا ولا ذاك.", "neither"]
      ] },
    { id: "func", area: "functions", title: "ماذا يفعل المتكلم؟",
      rule: "ابحث عن العبارة المفتاحية: Shall I لعرض المساعدة، Why don't we للاقتراح، Would you mind للطلب، May I للإذن.",
      src: ["British Council, Requests, offers and invitations", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/requests-offers-invitations"],
      q: [
        ["\"Could you possibly speak more slowly, please?\" The speaker is:", ["making a polite request", "making an offer", "giving permission", "refusing"], "Could you مع please طلب مهذب من السامع."],
        ["\"Would you mind closing the window?\" The speaker is:", ["making a request", "making an offer", "giving an opinion", "apologizing"], "العبارة تطلب من السامع أن يغلق النافذة.", "mind"],
        ["\"Shall I carry that heavy bag for you?\" The speaker is:", ["offering help", "asking for help", "giving an order", "complaining"], "Shall I تعني أن المتكلم هو من سيفعل، فهو يعرض المساعدة.", "offer"],
        ["\"Why don't we go for a walk?\" The speaker is:", ["making a suggestion", "asking for a reason", "refusing", "complaining"], "ليست سؤالاً عن السبب، بل اقتراح يشمل المتكلم والسامع.", "sugg"],
        ["\"How about visiting the museum this afternoon?\" The speaker is:", ["making a suggestion", "asking for directions", "refusing an invitation", "asking for permission"], "How about مع اسم أو فعل بـ ing تفيد الاقتراح.", "sugg"],
        ["\"May I use your dictionary, please?\" The speaker is:", ["asking for permission", "giving advice", "making an offer", "giving an order"], "May I طلب إذن رسمي ومهذب.", "perm"],
        ["\"Would you like to join us for dinner?\" The speaker is:", ["inviting someone", "giving an order", "complaining", "refusing"], "Would you like to صيغة الدعوة الرسمية.", "invite"],
        ["\"You should get some sleep before the exam.\" The speaker is:", ["giving advice", "asking for permission", "apologizing", "making an offer"], "should هنا للنصيحة.", "advice"],
        ["\"If I were you, I would take more exercise.\" The speaker is:", ["giving advice", "expressing ability", "making a request", "apologizing"], "المتكلم يضع نفسه مكان السامع لينصحه.", "ifiwere"],
        ["\"I'm terribly sorry for being late. I missed the bus.\" The speaker is:", ["apologizing", "complaining", "refusing", "inviting"], "sorry for مع سبب التأخر اعتذار.", "apology"],
        ["\"You must be joking! That can't be true.\" The speaker is:", ["expressing disbelief", "giving permission", "making a suggestion", "apologizing"], "المتكلم لا يصدّق ما سمعه.", "talk"],
        ["\"Don't worry! I'm sure everything will be fine.\" The speaker is:", ["reassuring someone", "warning someone", "inviting someone", "blaming someone"], "المتكلم يطمئن السامع.", "talk"]
      ] },
    { id: "conv", area: "functions", title: "الرد المناسب",
      rule: "اقرأ الجملة الأولى واسأل: هل هي خبر سار أم سيئ أم دعوة أم اعتذار؟ ثم اختر الرد الذي يناسبها ويحفظ الأدب.",
      src: null,
      q: [
        ["A: \"I've just passed my driving test!\" B: ______", ["Congratulations!", "Never mind!", "I'm sorry to hear that.", "Good luck!"], "الخبر سار وقد تم، فالرد تهنئة. أما Good luck فتقال قبل الامتحان.", "talk"],
        ["A: \"I'm sorry I'm late.\" B: ______", ["That's all right.", "Congratulations!", "You're welcome.", "Yes, please."], "الرد المهذب على الاعتذار يقبله. أما You're welcome فرد على الشكر.", "apology"],
        ["A: \"How do you do?\" B: ______", ["How do you do?", "I do my homework.", "I'm a teacher.", "Yes, I do."], "تحية رسمية عند أول لقاء، ويُرد عليها بمثلها.", "talk"],
        ["A: \"Would you like some more coffee?\" B: ______", ["No, thanks. I've had enough.", "No, I'm not.", "Yes, I like.", "You're welcome."], "نقبل العرض بـ Yes, please ونرفضه بـ No, thanks.", "offer"],
        ["A: \"I've lost my wallet!\" B: ______", ["Oh no! Where did you last see it?", "Well done!", "You're welcome.", "That's great news."], "الخبر سيئ، والرد يبدي الاهتمام ويساعد.", "talk"],
        ["A: \"Can I speak to Dr. Ahmed, please?\" B: ______", ["I'm afraid he isn't available. Can I take a message?", "Yes, you can speak well.", "No, I am not speaking.", "He is a doctor."], "رد هاتفي مهذب حين لا يكون الشخص موجوداً.", "talk"],
        ["A: \"Excuse me. How do I get to the nearest bank?\" B: ______", ["Go straight ahead and turn left.", "By working hard.", "It opens at eight.", "Yes, it is near."], "السؤال عن الطريق، لا عن الموعد أو القرب.", "talk"],
        ["A: \"Let's go swimming this afternoon.\" B: \"______ I have to study.\"", ["I'm afraid I can't.", "That's a great idea!", "I'd love to.", "Yes, let's."], "الجملة التالية تذكر عذراً، فالرد اعتذار عن قبول الاقتراح.", "talk"],
        ["A: \"Thank you for all your help.\" B: ______", ["You're welcome.", "Yes, please.", "Never.", "Congratulations!"], "You're welcome هو الرد المعتاد على الشكر.", "talk"]
      ] },
    { id: "read-shop", area: "reading", title: "The Repair Shop",
      rule: "اقرأ السؤال أولاً، ثم ابحث في القطعة عن الجملة التي تجيب عنه بالتحديد.",
      src: ["نص القطعة نفسه", null],
      passage: "Huda opened a small repair shop near the university two years ago. At first, few people came, because they thought that broken laptops were not worth fixing. Huda decided to change their minds. She put a sign in the window: \"If I can't repair it, you don't pay.\"\n\nThe sign worked. By the end of the first month, students were waiting outside the door before she opened. Most of the laptops only needed a new battery or a good cleaning. Huda also kept the parts of the machines that she could not save, and she used them to repair others.\n\nLast summer she started a free class on Saturdays. She teaches ten students how to open a laptop safely and find a fault. \"I don't want them to depend on me,\" she says. \"I want them to try before they throw something away.\"",
      q: [
        ["Why did few people come to the shop at first?", ["They believed broken laptops were not worth fixing.", "The shop was far from the university.", "The prices were too high.", "Huda did not have a sign."], "في الفقرة الأولى: they thought that broken laptops were not worth fixing."],
        ["What did the sign promise?", ["Customers pay only if the laptop is repaired.", "All repairs are free for students.", "Repairs take one day.", "Old laptops can be exchanged for new ones."], "نص اللافتة: If I can't repair it, you don't pay."],
        ["What did Huda do with laptops she could not save?", ["She used their parts to repair others.", "She sold them to students.", "She threw them away.", "She sent them to the university."], "في الفقرة الثانية: kept the parts … used them to repair others."],
        ["The word \"fault\" in the last paragraph is closest in meaning to:", ["problem", "price", "battery", "lesson"], "الطلاب يفتحون الحاسوب ليجدوا العطل: find a fault."],
        ["What does Huda want her students to do?", ["Try to repair things themselves", "Open their own shops", "Buy new laptops", "Bring her more customers"], "قولها في آخر القطعة: I want them to try before they throw something away."]
      ] },
    { id: "read-library", area: "reading", title: "Library Notice",
      rule: "في الإعلانات ركّز على الأرقام والأيام والاستثناءات، فأغلب الأسئلة عنها.",
      src: ["نص القطعة نفسه", null],
      passage: "NOTICE TO ALL STUDENTS\n\nThe college library will have new opening hours from the first of March. It will open at 8:00 a.m. and close at 6:00 p.m. from Sunday to Wednesday. On Thursdays it will close at 2:00 p.m. The library is closed on Fridays and Saturdays.\n\nStudents may borrow up to three books at a time for two weeks. Dictionaries and maps cannot be taken out of the library. If you return a book late, you will not be able to borrow another one for a week.\n\nThe computer room on the second floor must be booked one day before you need it. Please bring your student card every time you visit.",
      q: [
        ["What time does the library close on Thursdays?", ["2:00 p.m.", "6:00 p.m.", "8:00 a.m.", "It is closed all day."], "On Thursdays it will close at 2:00 p.m."],
        ["How many books can a student borrow at one time?", ["No more than three", "Only two", "One a week", "As many as they like"], "up to three books at a time تعني ثلاثة على الأكثر. أما الأسبوعان فمدة الاستعارة."],
        ["Which of these can only be used inside the library?", ["Maps", "Storybooks", "Student cards", "Late books"], "Dictionaries and maps cannot be taken out of the library."],
        ["What happens if a student returns a book late?", ["They cannot borrow another book for a week.", "They pay for the book.", "They lose their student card.", "They cannot use the computer room."], "you will not be able to borrow another one for a week."],
        ["Sara needs the computer room on Tuesday. When should she book it?", ["On Monday", "On Tuesday morning", "A week before", "She does not need to book."], "يجب الحجز قبل يوم واحد: one day before you need it."]
      ] },
    { id: "read-orchard", area: "reading", title: "Grandfather's Orchard",
      rule: "سؤال الاستنتاج جوابه غير مكتوب حرفياً، لكن في القطعة ما يدل عليه.",
      src: ["نص القطعة نفسه", null],
      passage: "When Karim was a child, he spent every summer at his grandfather's orchard outside the city. He hated it. There was no television, the work began before sunrise, and his hands were always dirty.\n\nHis grandfather never argued with him. Each morning he simply gave Karim one tree to look after. \"This one is yours,\" he said. \"Nobody else will water it.\" Karim complained, but he watered the tree, because he did not want it to die.\n\nYears later, Karim became an engineer and moved abroad. When his grandfather died, the family wanted to sell the land. Karim flew home to sign the papers. He walked to his tree and found it taller than the house, full of fruit. A small piece of wood hung from a branch, with his name on it. He did not sign the papers.",
      q: [
        ["How did Karim feel about the orchard as a child?", ["He disliked it.", "He was proud of it.", "He was afraid of it.", "He wanted to live there."], "He hated it، ثم يذكر الأسباب."],
        ["Why did Karim water the tree?", ["He didn't want it to die.", "His grandfather paid him.", "He enjoyed the work.", "His family forced him."], "because he did not want it to die."],
        ["Why did Karim fly home?", ["To sign the papers for selling the land", "To pick the fruit", "To visit his sick grandfather", "To build a house"], "Karim flew home to sign the papers، والأوراق تخص بيع الأرض."],
        ["What does the piece of wood suggest?", ["His grandfather still thought of the tree as Karim's.", "The tree was for sale.", "Karim had visited recently.", "The tree was dangerous."], "الاسم على الشجرة يعيدنا إلى قول الجد: This one is yours."],
        ["What can we understand from the last sentence?", ["Karim decided not to sell the land.", "Karim forgot his pen.", "The papers were wrong.", "Karim sold the land later."], "رأى الشجرة واسمه عليها، ثم رفض التوقيع على البيع."]
      ] },
    { id: "read-email", area: "reading", title: "An Email from Noor",
      rule: "انتبه لما يعود عليه الضمير (it, they, this)، وارجع إلى الجملة التي قبله.",
      src: ["نص القطعة نفسه", null],
      passage: "Hi Layla,\n\nI'm sorry I couldn't answer your call yesterday. I was on the bus and my phone's battery was almost dead.\n\nYou asked about the English course. I finished it last month and I think you should join. There are only twelve people in each group, so everyone gets a chance to speak. The teacher records the lessons too. This helped me a lot when I was ill and missed a week.\n\nThe only thing I didn't like was the time. The evening class ends at eight, and it was hard to find a bus home. If I were you, I'd choose the morning class.\n\nRegistration closes on the 15th, so don't wait too long. Call me tonight if you want to know more.\n\nNoor",
      q: [
        ["Why didn't Noor answer the call?", ["She was on the bus with a low battery.", "She was in class.", "She was ill.", "She lost her phone."], "I was on the bus and my phone's battery was almost dead."],
        ["What is good about small groups, according to Noor?", ["Everyone gets a chance to speak.", "The course is cheaper.", "The lessons are shorter.", "The teacher is friendlier."], "only twelve people in each group, so everyone gets a chance to speak."],
        ["The word \"This\" in \"This helped me a lot\" refers to:", ["recording the lessons", "missing a week", "the small group", "the bus"], "الجملة التي قبلها: The teacher records the lessons too."],
        ["What does Noor advise Layla to do?", ["Choose the morning class", "Take the evening class", "Wait until next month", "Study at home"], "If I were you, I'd choose the morning class."],
        ["What was the problem with the evening class?", ["It was hard to get home afterwards.", "It was too crowded.", "The teacher was often late.", "It was too expensive."], "it was hard to find a bus home."]
      ] }
  ]
});
