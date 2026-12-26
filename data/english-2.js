/* توسعة بنك الإنكليزية. أول خيار هو الجواب. الأسئلة مكتوبة لهذا الموقع. */
(function () {
  const C = "https://dictionary.cambridge.org/grammar/british-grammar/", W = "https://dictionary.cambridge.org/dictionary/english/";
  Object.assign(REFS, {
    "each": ["Cambridge Dictionary, Each", C + "each"], "every": ["Cambridge Dictionary, Every", C + "every"], "everyone": ["Cambridge Dictionary, Everyone", C + "everyone"],
    "both": ["Cambridge Dictionary, Both", C + "both"], "too": ["Cambridge Dictionary, Too", C + "too"], "enough": ["Cambridge Dictionary, Word order: enough", C + "word-order-enough"],
    "ctime": ["Cambridge Dictionary, Conjunctions: time", C + "conjunctions-time"], "ccause": ["Cambridge Dictionary, Conjunctions: causes, reasons, results and purpose", C + "conjunctions-causes-reasons-results-and-purpose"],
    "pastcont": ["Cambridge Dictionary, Past continuous or past simple?", C + "past-continuous"],
    "requests": ["Cambridge Dictionary, Requests", C + "requests"], "polite": ["Cambridge Dictionary, Politeness", C + "politeness"], "please": ["Cambridge Dictionary, Please and thank you", C + "please-and-thank-you"],
    "w-refuse": ["Cambridge Dictionary, refuse", W + "refuse"], "w-complain": ["Cambridge Dictionary, complain", W + "complain"], "w-warn": ["Cambridge Dictionary, warn", W + "warn"],
    "w-agree": ["Cambridge Dictionary, agree", W + "agree"], "w-disagree": ["Cambridge Dictionary, disagree", W + "disagree"], "w-promise": ["Cambridge Dictionary, promise", W + "promise"],
    "w-thank": ["Cambridge Dictionary, thank", W + "thank"], "w-remind": ["Cambridge Dictionary, remind", W + "remind"], "w-introduce": ["Cambridge Dictionary, introduce", W + "introduce"],
    "w-preference": ["Cambridge Dictionary, preference", W + "preference"], "w-regret": ["Cambridge Dictionary, regret", W + "regret"], "w-prohibit": ["Cambridge Dictionary, prohibit", W + "prohibit"],
    "w-sympathy": ["Cambridge Dictionary, sympathy", W + "sympathy"], "w-opinion": ["Cambridge Dictionary, opinion", W + "opinion"], "w-instruct": ["Cambridge Dictionary, instruct", W + "instruct"],
    "w-ability": ["Cambridge Dictionary, ability", W + "ability"], "w-certain": ["Cambridge Dictionary, certain", W + "certain"], "w-predict": ["Cambridge Dictionary, predict", W + "predict"],
    "w-encourage": ["Cambridge Dictionary, encourage", W + "encourage"], "w-obligation": ["Cambridge Dictionary, obligation", W + "obligation"], "w-surprise": ["Cambridge Dictionary, surprise", W + "surprise"],
    "w-clarify": ["Cambridge Dictionary, clarify", W + "clarify"], "w-accept": ["Cambridge Dictionary, accept", W + "accept"], "w-wish": ["Cambridge Dictionary, wish", W + "wish"],
    "w-bless": ["Cambridge Dictionary, bless you", W + "bless-you"], "w-help": ["Cambridge Dictionary, help", W + "help"], "w-luck": ["Cambridge Dictionary, luck", W + "luck"],
    "w-hold": ["Cambridge Dictionary, hold the line", W + "hold-the-line"], "w-pardon": ["Cambridge Dictionary, pardon", W + "pardon"], "w-mindq": ["Cambridge Dictionary, never mind", W + "never-mind"],
    "w-course": ["Cambridge Dictionary, of course", W + "of-course"], "w-same": ["Cambridge Dictionary, same", W + "same"], "w-afraid": ["Cambridge Dictionary, I'm afraid", W + "afraid"],
    "w-pleased": ["Cambridge Dictionary, pleased", W + "pleased"], "w-soon": ["Cambridge Dictionary, well", W + "well"], "w-far": ["Cambridge Dictionary, far", W + "far"],
    "w-often": ["Cambridge Dictionary, often", W + "often"], "w-like": ["Cambridge Dictionary, like", W + "like"], "w-long": ["Cambridge Dictionary, long", W + "long"], "w-cost": ["Cambridge Dictionary, cost", W + "cost"],
    "w-so": ["Cambridge Dictionary, so", W + "so"], "w-neither": ["Cambridge Dictionary, neither", W + "neither"], "w-size": ["Cambridge Dictionary, size", W + "size"], "w-message": ["Cambridge Dictionary, message", W + "message"],
    "w-delay": ["Cambridge Dictionary, delay", W + "delay"],
    "w-praise": ["Cambridge Dictionary, praise", W + "praise"],
    "w-direction": ["Cambridge Dictionary, direction", W + "direction"],
    "w-possibility": ["Cambridge Dictionary, possibility", W + "possibility"],
    "w-comfort": ["Cambridge Dictionary, comfort", W + "comfort"],
    "w-spell": ["Cambridge Dictionary, spell", W + "spell"],
    "w-dislike": ["Cambridge Dictionary, dislike", W + "dislike"],
    "w-how": ["Cambridge Dictionary, how", W + "how"],
    "w-ago": ["Cambridge Dictionary, ago", W + "ago"],
    "w-at": ["Cambridge Dictionary, at", W + "at"],
    "w-tall": ["Cambridge Dictionary, tall", W + "tall"],
    "w-by": ["Cambridge Dictionary, by", W + "by"],
    "w-which": ["Cambridge Dictionary, which", W + "which"],
    "w-old": ["Cambridge Dictionary, old", W + "old"],
    "w-need": ["Cambridge Dictionary, need", W + "need"],
    "w-feel": ["Cambridge Dictionary, feel", W + "feel"],
    "w-due": ["Cambridge Dictionary, due", W + "due"],
    "w-return": ["Cambridge Dictionary, return", W + "return"]
  });

  ADD("en", "cond", [
    ["If you heat ice, it ______.", ["melts", "melted", "would melt", "had melted"], "حقيقة ثابتة دائماً: مضارع بسيط بعد if ومضارع بسيط في الجواب."],
    ["If I ______ the answer, I would tell you. Unfortunately, I don't know it.", ["knew", "know", "have known", "will know"], "المتكلم لا يعرف الجواب الآن، فالوضع متخيَّل: النوع الثاني، وبعد if ماضٍ بسيط."],
    ["We would have arrived on time if we ______ the earlier train.", ["had caught", "caught", "catch", "would catch"], "would have arrived تدل على ماضٍ لم يحدث، فبعد if يأتي had مع التصريف الثالث."],
    ["You won't pass the exam ______ you study.", ["unless", "if", "because", "so"], "unless تعني if not: لن تنجح إذا لم تدرس."],
    ["What ______ if you lost your passport abroad?", ["would you do", "will you do", "did you do", "have you done"], "lost ماضٍ بعد if لوضع متخيَّل، فالجواب would مع الفعل المجرد."]
  ]);
  ADD("en", "wish", [
    ["I wish it ______ so hot today. I can't go out.", ["weren't", "isn't", "won't be", "hasn't been"], "الجو حار الآن والمتكلم يتمنى عكسه، فيأتي بعد wish فعل ماضٍ."],
    ["He regrets selling his car. He wishes he ______ it.", ["hadn't sold", "didn't sell", "doesn't sell", "hasn't sold"], "الندم على فعل مضى: wish ثم had not مع التصريف الثالث."],
    ["I wish I ______ more languages, but I only speak Arabic.", ["spoke", "speak", "have spoken", "will speak"], "أمنية عن الحاضر، فالفعل بعد wish ماضٍ بسيط."]
  ]);
  ADD("en", "perfect", [
    ["I ______ my keys, so I can't open the door.", ["have lost", "was losing", "lose", "had been losing"], "الفقدان حدث في الماضي ونتيجته حاضرة الآن، فنستخدم المضارع التام."],
    ["______ you ever visited Babylon?", ["Have", "Did", "Do", "Are"], "ever مع التصريف الثالث visited سؤال عن تجربة حتى الآن، فالفعل المساعد Have."],
    ["He has worked as an engineer ______ 2010.", ["since", "for", "during", "in"], "since قبل نقطة البداية (2010)، وfor قبل المدة."],
    ["The film had already started when we ______ the cinema.", ["reached", "have reached", "reach", "will reach"], "had started حدث سبق الوصول، والوصول نفسه ماضٍ بسيط."],
    ["How long ______ English?", ["have you been learning", "are you learning", "do you learn", "you learned"], "How long تسأل عن مدة بدأت في الماضي وما زالت مستمرة، فنستخدم المضارع التام المستمر."]
  ]);
  ADD("en", "passive", [
    ["Thousands of cars ______ in this factory every year.", ["are made", "make", "are making", "have made"], "السيارات تُصنع ولا تصنع، وevery year عادة: are مع التصريف الثالث."],
    ["The letters ______ yesterday morning.", ["were sent", "sent", "are sent", "have sent"], "yesterday ماضٍ والرسائل مفعول بها: were مع التصريف الثالث."],
    ["This medicine must ______ in a cool place.", ["be kept", "keep", "is kept", "be keeping"], "بعد must في المبني للمجهول: be مع التصريف الثالث."],
    ["The results ______ yet.", ["haven't been announced", "haven't announced", "didn't announce", "aren't announcing"], "yet مع المضارع التام، والنتائج تُعلَن: have been مع التصريف الثالث."],
    ["The old bridge ______ by the flood last winter.", ["was destroyed", "destroyed", "is destroyed", "has destroyed"], "by the flood تذكر الفاعل، وlast winter ماضٍ: was مع التصريف الثالث."]
  ]);
  ADD("en", "reported", [
    ["Ali said, \"I will call you.\" → Ali said that he ______ me.", ["would call", "will call", "calls", "has called"], "عند نقل الكلام بفعل ماضٍ تتحول will إلى would."],
    ["She asked me, \"Are you ready?\" → She asked me ______.", ["if I was ready", "if was I ready", "are you ready", "that I was ready"], "سؤال جوابه نعم أو لا يُنقل بـ if، ثم يأتي الفاعل قبل الفعل."],
    ["The doctor told him ______ smoking.", ["to stop", "stop", "stopping", "stopped"], "الأمر المنقول: tell + شخص + to + الفعل المجرد."],
    ["\"Don't touch the wires,\" he said to us. → He told us ______ the wires.", ["not to touch", "to not touching", "don't touch", "didn't touch"], "النهي المنقول: not قبل to ثم الفعل المجرد."],
    ["He said, \"I bought a new phone.\" → He said that he ______ a new phone.", ["had bought", "buys", "has bought", "would buy"], "الماضي البسيط يرجع خطوة في الكلام المنقول فيصير ماضياً تاماً."]
  ]);
  ADD("en", "relative", [
    ["That is the house ______ I was born.", ["where", "which", "who", "whose"], "where تعود على مكان حدث فيه الفعل."],
    ["Do you remember the day ______ we first met?", ["when", "where", "which", "who"], "when تعود على زمان."],
    ["The woman ______ bag was stolen called the police.", ["whose", "who", "which", "that"], "الحقيبة ملك للمرأة، وwhose هي ضمير الوصل للملكية."],
    ["My brother, ______ lives in Basra, is a teacher.", ["who", "that", "which", "whose"], "جملة إضافية بين فاصلتين عن شخص: who، ولا تصلح that بعد الفاصلة."],
    ["He passed the exam, ______ made his parents happy.", ["which", "what", "that", "who"], "which بعد الفاصلة تعود هنا على الجملة كلها."]
  ]);
  ADD("en", "compare", [
    ["Baghdad is ______ than Najaf.", ["bigger", "more big", "the biggest", "as big"], "صفة قصيرة: نضيف er- ونضاعف الحرف الأخير، وبعدها than."],
    ["This is the ______ book I have ever read.", ["most interesting", "more interesting", "interestingest", "interesting"], "صفة طويلة مع the وever: صيغة التفضيل most."],
    ["Your car is as ______ as mine.", ["fast", "faster", "fastest", "more fast"], "بين as وas تبقى الصفة على أصلها."],
    ["The traffic today is ______ than it was yesterday.", ["worse", "bad", "worst", "more bad"], "bad صفة شاذة: bad ثم worse ثم worst."],
    ["The more you practise, ______ you become.", ["the better", "better", "the best", "the good"], "تركيب the + مقارنة، the + مقارنة: كلما زاد هذا زاد ذاك."]
  ]);
  ADD("en", "modals", [
    ["You ______ pay now. You can pay next week.", ["don't have to", "mustn't", "can't", "shouldn't have"], "don't have to تعني أن الفعل غير لازم، أما mustn't فتعني أنه ممنوع."],
    ["You ______ use your phone during the exam. It is not allowed.", ["mustn't", "don't have to", "needn't", "may"], "mustn't للمنع."],
    ["When I was five, I ______ already read.", ["could", "can", "must", "should"], "could للقدرة في الماضي."],
    ["Do you ______ wear a uniform at your school?", ["have to", "must to", "should", "ought"], "مع Do في السؤال نستخدم have to، وmust لا تأخذ do ولا to."]
  ]);
  ADD("en", "contrast", [
    ["In spite of ______ hard, he failed the test.", ["studying", "he studied", "study", "to study"], "بعد in spite of يأتي اسم أو فعل مع ing."],
    ["She is very rich, ______ she lives in a small house.", ["but", "despite", "because", "so"], "but تربط جملتين متعارضتين، وdespite لا تأتي بعدها جملة كاملة."],
    ["______ the heavy traffic, we arrived early.", ["Despite", "Although", "Because", "Even"], "the heavy traffic اسم وليس جملة، فنستخدم Despite."],
    ["He went to work ______ he was ill.", ["even though", "in spite of", "despite", "because of"], "بعدها جملة كاملة (he was ill) والمعنى تعارض: even though."]
  ]);
  ADD("en", "prep", [
    ["The shop is closed ______ Friday mornings.", ["on", "in", "at", "for"], "on مع الأيام وأجزائها المحددة: on Friday mornings."],
    ["We usually travel ______ summer.", ["in", "on", "at", "by"], "in مع الفصول والأشهر والسنوات."],
    ["The streets are quiet ______ night.", ["at", "in", "on", "by the"], "العبارة الثابتة هي at night."],
    ["My birthday is ______ 14 March.", ["on", "in", "at", "since"], "on مع التاريخ الذي فيه يوم."]
  ]);
  ADD("en", "tags", [
    ["He can swim, ______?", ["can't he", "can he", "doesn't he", "isn't he"], "جملة مثبتة فيها can، فالذيل منفي بالفعل نفسه: can't he."],
    ["They didn't call you, ______?", ["did they", "didn't they", "do they", "have they"], "الجملة منفية بـ didn't، فالذيل مثبت: did they."],
    ["Your father has finished work, ______?", ["hasn't he", "has he", "isn't he", "didn't he"], "الفعل المساعد has والجملة مثبتة، فالذيل hasn't he."],
    ["You weren't at home last night, ______?", ["were you", "weren't you", "did you", "was you"], "الجملة منفية بـ weren't، فالذيل مثبت: were you."]
  ]);
  ADD("en", "quant", [
    ["How ______ students are there in your class?", ["many", "much", "long", "often"], "students اسم معدود جمع، فنسأل بـ How many.", "much"],
    ["Could you give me ______ advice, please?", ["some", "an", "many", "a few"], "advice غير معدود، فلا يأخذ an ولا many، ونقول some advice.", "much"],
    ["There are too ______ cars in the city centre.", ["many", "much", "little", "lot of"], "cars معدود جمع، فنقول too many.", "much"],
    ["He has very ______ money, so he can't buy it.", ["little", "few", "many", "a few"], "money غير معدود، والمعنى قليل لا يكفي: little."],
    ["Only ______ people came, so the meeting was cancelled.", ["a few", "a little", "much", "little"], "people معدود جمع: a few، وa little لغير المعدود."]
  ]);
  ADD("en", "sosuch", [
    ["They are ______ kind people that everyone likes them.", ["such", "so", "very", "too"], "kind people صفة مع اسم، فنستخدم such."],
    ["He speaks ______ quickly that I can't understand him.", ["so", "such", "very", "such a"], "quickly ظرف بلا اسم بعده، فنستخدم so."]
  ]);
  ADD("en", "patterns", [
    ["Would you mind ______ the door?", ["opening", "to open", "open", "opened"], "بعد mind يأتي الفعل مع ing."],
    ["She decided ______ medicine.", ["to study", "studying", "study", "studied"], "بعد decide يأتي to مع الفعل المجرد."],
    ["He avoided ______ my question.", ["answering", "to answer", "answer", "answered"], "بعد avoid يأتي الفعل مع ing."],
    ["My parents let me ______ out with my friends.", ["go", "to go", "going", "went"], "بعد let وشخص يأتي الفعل المجرد بلا to."],
    ["I hope ______ you again soon.", ["to see", "seeing", "see", "saw"], "بعد hope يأتي to مع الفعل المجرد."],
    ["They made him ______ for the broken window.", ["pay", "to pay", "paying", "paid"], "بعد make وشخص في المبني للمعلوم يأتي الفعل المجرد بلا to."]
  ]);

  ADD("en", { id: "present", area: "grammar", title: "المضارع البسيط والمستمر", rule: "المضارع البسيط للعادات والحقائق الثابتة. والمستمر (am/is/are + ing) لما يحدث الآن أو لوضع مؤقت. أفعال مثل know وlike وwant لا تأتي عادة في المستمر.", src: ["Cambridge Dictionary, Present simple or present continuous?", C + "present-simple-or-present-continuous"], q: [
    ["Please be quiet. The baby ______.", ["is sleeping", "sleeps", "slept", "has slept"], "الفعل يحدث الآن في لحظة الكلام، فنستخدم المضارع المستمر."],
    ["Water ______ at 100 degrees Celsius.", ["boils", "is boiling", "boiled", "has boiled"], "حقيقة علمية ثابتة، فنستخدم المضارع البسيط."],
    ["My father usually ______ coffee in the morning.", ["drinks", "is drinking", "drink", "drinking"], "usually تدل على عادة، والفاعل مفرد غائب فيأخذ الفعل s."],
    ["I ______ what you mean now.", ["understand", "am understanding", "understanding", "understands"], "understand فعل ذهني لا يأتي عادة في المستمر ولو كان المعنى الآن."],
    ["She normally works in Najaf, but this month she ______ in Karbala.", ["is working", "works", "worked", "work"], "this month وضع مؤقت يخالف العادة، فنستخدم المضارع المستمر."],
    ["______ your sister speak French?", ["Does", "Do", "Is", "Has"], "المضارع البسيط مع مفرد غائب: السؤال بـ Does والفعل مجرد."],
    ["My brother ______ like fish.", ["doesn't", "don't", "isn't", "hasn't"], "النفي مع مفرد غائب: doesn't ثم الفعل المجرد."]
  ] });
  ADD("en", { id: "past", area: "grammar", title: "الماضي البسيط والمستمر", rule: "الماضي المستمر (was/were + ing) للحدث الطويل الذي كان جارياً في الخلفية. والماضي البسيط للحدث الذي قطعه أو للأحداث المتتابعة.", src: ["Cambridge Dictionary, Past continuous or past simple?", C + "past-continuous"], q: [
    ["I ______ dinner when the lights went out.", ["was cooking", "cook", "am cooking", "have cooked"], "الطبخ كان جارياً حين انقطع الضوء، فهو ماضٍ مستمر."],
    ["While they were playing, it ______ to rain.", ["started", "was starting", "starts", "has started"], "بداية المطر حدث قصير قطع اللعب، فهو ماضٍ بسيط."],
    ["What ______ at nine o'clock last night?", ["were you doing", "was you doing", "are you doing", "have you done"], "سؤال عن فعل جارٍ في لحظة محددة من الماضي، فنستخدم الماضي المستمر."],
    ["He opened the door, ______ in and sat down.", ["came", "was coming", "comes", "has come"], "أحداث متتابعة في الماضي، فكلها ماضٍ بسيط."],
    ["We ______ to London two years ago.", ["went", "have gone", "were going", "go"], "ago تحدد وقتاً انتهى، فنستخدم الماضي البسيط."],
    ["She ______ at the party last Friday.", ["wasn't", "weren't", "isn't", "didn't"], "last Friday ماضٍ والفاعل مفرد: wasn't."]
  ] });
  ADD("en", { id: "future", area: "grammar", title: "المستقبل بعد أدوات الزمن", rule: "بعد when وas soon as وuntil وbefore وafter لا نستخدم will، بل المضارع، ولو كان المعنى مستقبلاً.", src: REFS.ctime, q: [
    ["I will call you as soon as I ______ home.", ["get", "will get", "got", "would get"], "بعد as soon as نستخدم المضارع البسيط مع أن المعنى مستقبل."],
    ["Wait here until I ______ back.", ["come", "will come", "came", "would come"], "بعد until نستخدم المضارع لا will."],
    ["When she ______, we will start the meeting.", ["arrives", "will arrive", "arrived", "would arrive"], "بعد when في معنى المستقبل نستخدم المضارع، وwill تبقى في الجملة الأخرى."],
    ["Turn off the lights before you ______.", ["leave", "will leave", "left", "would leave"], "بعد before نستخدم المضارع في الكلام عن المستقبل."]
  ] });
  ADD("en", { id: "agree", area: "grammar", title: "مطابقة الفعل للفاعل", rule: "بعد every وeach وeveryone وneither of يأتي فعل مفرد. وبعد both فعل جمع.", src: REFS.every, q: [
    ["Every student ______ to bring an ID card.", ["has", "have", "are", "having"], "every مع اسم مفرد وفعل مفرد: has."],
    ["Everyone ______ ready to start.", ["is", "are", "were", "be"], "everyone تأخذ فعلاً مفرداً ولو كان معناها الجميع.", "everyone"],
    ["Each of the rooms ______ its own bathroom.", ["has", "have", "are having", "were having"], "each of مع جمع تأخذ عادة فعلاً مفرداً.", "each"],
    ["Both of my brothers ______ engineers.", ["are", "is", "was", "be"], "both تعني الاثنين معاً، فالفعل جمع.", "both"],
    ["Neither of the answers ______ correct.", ["is", "were being", "have been", "be"], "في الأسلوب الفصيح تأخذ neither of فعلاً مفرداً: is.", "neither"]
  ] });
  ADD("en", { id: "articles", area: "grammar", title: "أدوات التعريف والتنكير: a, an, the", rule: "نختار a أو an بحسب الصوت لا الحرف. ونستخدم a/an عند ذكر الشيء أول مرة، وthe حين يعرفه السامع أو حين لا يوجد غيره.", src: ["British Council, Articles: a, an, the", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the"], q: [
    ["She is ______ honest woman.", ["an", "a", "the", "no article"], "حرف h في honest لا يُنطق، فالكلمة تبدأ بصوت علّة: an."],
    ["He studies at ______ university in Baghdad.", ["a", "an", "one of", "many"], "university تبدأ بصوت /j/ لا بصوت علّة، فنقول a."],
    ["I bought a book and a pen. ______ book was expensive.", ["The", "A", "An", "Some"], "الكتاب ذُكر من قبل فصار معروفاً: The."],
    ["______ sun rises in the east.", ["The", "A", "An", "Every"], "الشمس واحدة ومعروفة للجميع، فنستخدم The."],
    ["I'll be back in ______ hour.", ["an", "a", "the", "some"], "حرف h في hour لا يُنطق، فنقول an hour."]
  ] });
  ADD("en", { id: "causative", area: "grammar", title: "have something done", rule: "have + الشيء + التصريف الثالث: حين يفعل شخص آخر الشيء لنا بطلب منا.", src: ["Cambridge Dictionary, Have something done", C + "have-something-done"], q: [
    ["I can't repair the car myself. I'm going to have it ______.", ["repaired", "repair", "repairing", "to repair"], "شخص آخر سيصلح السيارة لي: have + شيء + تصريف ثالث."],
    ["She ______ at the hairdresser's yesterday.", ["had her hair cut", "cut her hair herself", "had cut hair", "has her hair cutting"], "الحلاق هو من قص الشعر: had + her hair + cut."],
    ["We are having our house ______ next month.", ["painted", "paint", "painting", "to paint"], "عمال سيصبغون البيت لنا، فنستخدم التصريف الثالث painted."],
    ["You should have your eyes ______.", ["tested", "test", "testing", "to test"], "الطبيب يفحص العين لك: have + your eyes + tested."]
  ] });
  ADD("en", { id: "tooenough", area: "grammar", title: "too و enough", rule: "too قبل الصفة ومعناها أكثر من اللازم. وenough بعد الصفة وقبل الاسم.", src: REFS.too, q: [
    ["This coffee is ______ hot to drink.", ["too", "enough", "such", "so much"], "too + صفة + to: حرارته أكثر مما يمكن شربه."],
    ["He isn't ______ to drive. He is only fifteen.", ["old enough", "enough old", "too old", "so old"], "enough تأتي بعد الصفة.", "enough"],
    ["There are ______ mistakes in this report. Please write it again.", ["too many", "too much", "too", "enough"], "mistakes معدود جمع: too many."],
    ["You put ______ salt in the soup.", ["too much", "too many", "too", "enough of"], "salt غير معدود: too much."],
    ["Is she ______ to lift that box?", ["strong enough", "enough strong", "too strong for", "strongly enough of"], "الصفة أولاً ثم enough ثم to.", "enough"]
  ] });
  ADD("en", { id: "eding", area: "grammar", title: "الصفات المنتهية بـ ed و ing", rule: "الصفة مع ing تصف الشيء الذي يسبب الشعور، ومع ed تصف شعور الشخص.", src: ["Cambridge Dictionary, Adjectives and adjective phrases: typical errors", C + "adjectives-and-adjective-phrases-typical-errors"], q: [
    ["The lecture was so ______ that I nearly fell asleep.", ["boring", "bored", "bore", "boredom"], "المحاضرة تسبب الملل، فنستخدم boring."],
    ["I am very ______ in history.", ["interested", "interesting", "interest", "interestingly"], "هذا شعور الشخص، فنستخدم interested."],
    ["It was an ______ match. We enjoyed every minute.", ["exciting", "excited", "excite", "excitement"], "المباراة هي سبب الحماس: exciting."],
    ["She felt ______ when she forgot his name.", ["embarrassed", "embarrassing", "embarrass", "embarrassment"], "feel مع شعور الشخص: embarrassed."]
  ] });
  ADD("en", { id: "reflexive", area: "grammar", title: "الضمائر المنعكسة", rule: "نستخدم myself وyourself وغيرهما حين يكون الفاعل والمفعول شخصاً واحداً، أو لتوكيد الفاعل.", src: ["Cambridge Dictionary, Pronouns: reflexive", C + "pronouns-reflexive-myself-themselves-etc"], q: [
    ["Be careful with that knife. You will cut ______.", ["yourself", "you", "your", "yours"], "الفاعل والمفعول شخص واحد: yourself."],
    ["The children made the cake ______.", ["themselves", "theirselves", "them", "their own"], "توكيد للفاعل الجمع: themselves، ولا توجد كلمة theirselves في الفصيح."],
    ["He looked at ______ in the mirror.", ["himself", "hisself", "his", "he"], "هو من نظر وهو من نُظر إليه: himself."],
    ["We enjoyed ______ at the party.", ["ourselves", "us", "our", "ourself"], "enjoy oneself تعني قضى وقتاً ممتعاً، ومع we نقول ourselves."]
  ] });
  ADD("en", { id: "link", area: "grammar", title: "أدوات السبب والغرض", rule: "because قبل جملة، وbecause of قبل اسم. وto أو in order to قبل فعل، وso that قبل جملة، لبيان الغرض. وso للنتيجة.", src: REFS.ccause, q: [
    ["The flight was cancelled ______ the bad weather.", ["because of", "because", "so", "so that"], "the bad weather اسم وليس جملة، فنستخدم because of."],
    ["She stayed at home ______ she was ill.", ["because", "because of", "so that", "despite"], "she was ill جملة تبيّن السبب: because."],
    ["I went to the library ______ a book.", ["to borrow", "for borrow", "borrowing for", "so borrow"], "نبيّن الغرض بـ to مع الفعل المجرد."],
    ["He spoke slowly ______ everyone could understand him.", ["so that", "because of", "in order to", "so as"], "بعدها جملة فيها could وتبيّن الغرض: so that."],
    ["It was raining, ______ we took a taxi.", ["so", "because", "although", "unless"], "أخذ التاكسي نتيجة المطر: so."]
  ] });
  ADD("en", { id: "deduce", area: "grammar", title: "الاستنتاج عن الماضي", rule: "must have + تصريف ثالث: متأكد أن الشيء حدث. can't have: متأكد أنه لم يحدث. might أو could أو may have: ربما حدث.", src: ["British Council, Modals: deductions about the past", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past"], q: [
    ["The ground is wet. It ______ last night.", ["must have rained", "can't have rained", "should rain", "must rain"], "الأرض المبللة دليل قوي على حدث ماضٍ: must have مع التصريف الثالث."],
    ["He ______ the email. He has no internet at home.", ["can't have read", "must have read", "must read", "should have read"], "عدم وجود الإنترنت دليل على أنه لم يقرأها: can't have."],
    ["I don't know where Sara is. She ______ the bus.", ["might have missed", "must miss", "can't miss", "missing"], "المتكلم غير متأكد، فيستخدم might have مع التصريف الثالث."]
  ] });
  ADD("en", { id: "phrasal", area: "grammar", title: "الأفعال المركّبة", rule: "فعل مع كلمة مثل up أو off أو after، ومعناه في الغالب لا يُفهم من أجزائه، فاحفظه وحدة واحدة.", src: ["Cambridge Dictionary, Phrasal verbs and multi-word verbs", C + "phrasal-verbs-and-multi-word-verbs"], q: [
    ["Who ______ the children when you are at work?", ["looks after", "looks for", "looks up", "looks out"], "look after تعني يعتني بـ، وlook for تعني يبحث عن.", "p-lookafter"],
    ["I don't know this word. I'll ______ in the dictionary.", ["look it up", "look after it", "look up to it", "look it after"], "look up تعني يبحث عن معلومة في معجم، والضمير it يأتي في الوسط.", "p-lookup"],
    ["The meeting was ______ until next week.", ["put off", "put on", "put out", "put up"], "put off تعني أجّل.", "p-putoff"],
    ["My grandfather ______ smoking ten years ago.", ["gave up", "gave in", "gave back", "gave away"], "give up تعني ترك عادة.", "p-giveup"],
    ["It's cold outside. ______ your coat.", ["Put on", "Put off", "Take off", "Take after"], "put on تعني البس، وعكسها take off.", "p-puton"],
    ["Our car ______ on the way to Basra, so we called a mechanic.", ["broke down", "broke up", "broke into", "broke out"], "break down تعني تعطّل.", "p-breakdown"],
    ["I'm really ______ seeing you next week.", ["looking forward to", "looking after", "looking into", "looking down on"], "look forward to تعني يتطلع بسرور إلى، وبعدها اسم أو فعل مع ing.", "p-forward"],
    ["Please ______ this form with your name and address.", ["fill in", "fall in", "find out", "feel like"], "fill in تعني يملأ استمارة.", "p-fillin"],
    ["We have ______ sugar. Can you buy some?", ["run out of", "run into", "run after", "run over"], "run out of تعني نفد منا الشيء.", "p-runout"]
  ] });
  Object.assign(REFS, Object.fromEntries([["lookafter", "look after", "look-after"], ["lookup", "look up", "look-up"], ["putoff", "put off", "put-off"], ["giveup", "give up", "give-up"], ["puton", "put on", "put-on"], ["breakdown", "break down", "break-down"], ["forward", "look forward to", "look-forward-to"], ["fillin", "fill in", "fill-in"], ["runout", "run out", "run-out"]].map(([k, n, u]) => ["p-" + k, ["Cambridge Dictionary, " + n, W + u]])));

  /* وظائف اللغة */
  ADD("en", "func", [
    ["\"I'm afraid I can't lend you my car.\" The speaker is:", ["refusing a request", "making a promise", "asking for help", "giving directions"], "I'm afraid I can't رفض مهذب لطلب.", "w-refuse"],
    ["\"This soup is cold, and I've been waiting for an hour!\" The speaker is:", ["complaining", "thanking", "apologizing", "inviting"], "المتكلم يقول إن الخدمة غير مرضية، وهذه شكوى.", "w-complain"],
    ["\"Watch out! There's a car coming.\" The speaker is:", ["warning someone", "making an offer", "expressing regret", "asking for permission"], "Watch out تنبيه إلى خطر.", "w-warn"],
    ["\"You're absolutely right. I think so too.\" The speaker is:", ["agreeing", "refusing", "complaining", "suggesting"], "المتكلم يشارك غيره الرأي، وهذه موافقة.", "w-agree"],
    ["\"I'm sorry, but I don't see it that way.\" The speaker is:", ["disagreeing politely", "accepting an invitation", "giving permission", "offering help"], "I don't see it that way اختلاف مهذب في الرأي.", "w-disagree"],
    ["\"I'll definitely pay you back tomorrow. You have my word.\" The speaker is:", ["making a promise", "giving advice", "making a complaint", "asking a favour"], "You have my word تعني أعدك.", "w-promise"],
    ["\"It was very kind of you to help me.\" The speaker is:", ["thanking someone", "warning someone", "refusing help", "asking for advice"], "المتكلم يعبّر عن امتنانه لمساعدة حصل عليها.", "w-thank"],
    ["\"Don't forget to lock the door when you leave.\" The speaker is:", ["reminding someone", "apologizing", "expressing surprise", "making a guess"], "Don't forget to تذكير بفعل مطلوب.", "w-remind"],
    ["\"Sami, this is my colleague, Dr Zainab.\" The speaker is:", ["introducing someone", "inviting someone", "describing a place", "giving a warning"], "المتكلم يعرّف شخصاً بآخر أول مرة.", "w-introduce"],
    ["\"I'd rather have tea than coffee.\" The speaker is:", ["expressing a preference", "making a complaint", "giving an order", "apologizing"], "I'd rather … than تعني أفضّل هذا على ذاك.", "w-preference"],
    ["\"I shouldn't have shouted at him.\" The speaker is:", ["expressing regret", "giving permission", "making an offer", "making a plan"], "shouldn't have مع التصريف الثالث ندم على فعل مضى.", "w-regret"],
    ["\"You are not allowed to park here.\" The speaker is:", ["stating a prohibition", "asking permission", "making a suggestion", "expressing sympathy"], "not allowed to تعني أن الفعل ممنوع.", "w-prohibit"],
    ["\"I'm so sorry to hear about your loss.\" The speaker is:", ["expressing sympathy", "making a complaint", "admitting a mistake", "refusing an offer"], "العبارة مواساة لمن فقد عزيزاً، وليست اعتذاراً عن خطأ.", "w-sympathy"],
    ["\"In my view, the exam was fair.\" The speaker is:", ["giving an opinion", "giving an order", "making a request", "making a promise"], "In my view تعني في رأيي.", "w-opinion"],
    ["\"First, switch on the machine. Then press the green button.\" The speaker is:", ["giving instructions", "expressing doubt", "making an apology", "asking for information"], "First وThen مع أفعال الأمر: خطوات تشغيل.", "w-instruct"],
    ["\"I can type sixty words a minute.\" The speaker is:", ["describing an ability", "asking permission", "giving advice", "making a suggestion"], "can هنا تعني القدرة على الفعل.", "w-ability"],
    ["\"There's no doubt that he will win.\" The speaker is:", ["expressing certainty", "expressing doubt", "making a request", "refusing an offer"], "There's no doubt تعني أن المتكلم متأكد.", "w-certain"],
    ["\"I think it will snow tomorrow.\" The speaker is:", ["making a prediction", "making an offer", "expressing regret", "giving permission"], "المتكلم يتوقع ما سيحدث غداً.", "w-predict"],
    ["\"Come on, you can do it! Don't give up.\" The speaker is:", ["encouraging someone", "criticizing someone", "refusing something", "asking for directions"], "العبارة تشجيع على الاستمرار.", "w-encourage"],
    ["\"All passengers must show their tickets.\" The speaker is:", ["stating an obligation", "making a suggestion", "asking a favour", "making a guess"], "must تعني أن الفعل واجب.", "w-obligation"],
    ["\"Really? I had no idea he was a pilot!\" The speaker is:", ["expressing surprise", "giving advice", "making a promise", "giving permission"], "I had no idea مع Really تدل على المفاجأة.", "w-surprise"],
    ["\"Sorry, what do you mean by 'soon'?\" The speaker is:", ["asking for clarification", "making an apology for a mistake", "refusing politely", "offering help"], "المتكلم يطلب توضيح كلمة لم يفهم قصدها، وSorry هنا تمهيد مهذب.", "w-clarify"],
    ["\"I'd love to come. What time shall I be there?\" The speaker is:", ["accepting an invitation", "declining an invitation", "making a complaint", "giving directions"], "I'd love to come قبول للدعوة.", "w-accept"],
    ["\"I hope you have a wonderful trip.\" The speaker is:", ["wishing someone well", "asking for information", "making a complaint", "giving a warning"], "المتكلم يتمنى للمسافر رحلة سعيدة.", "w-wish"],
    ["\"Could you tell me how to get to the station?\" The speaker is:", ["asking for directions", "offering a lift", "giving directions", "making a suggestion"], "how to get to سؤال عن الطريق بطلب مهذب.", "requests"],
    ["\"Can I give you a hand with those boxes?\" The speaker is:", ["offering help", "asking for help", "asking permission to leave", "giving an order"], "give you a hand تعني أساعدك، والسؤال عرض للمساعدة.", "offer"],
    ["\"Is it all right if I leave early today?\" The speaker is:", ["asking for permission", "giving permission", "making an offer", "giving advice"], "Is it all right if I طلب إذن.", "perm"],
    ["\"Let's take a short break.\" The speaker is:", ["making a suggestion", "stating a rule", "expressing regret", "asking for permission"], "Let's اقتراح يشمل المتكلم ومن معه.", "sugg"],
    ["\"You ought to see a dentist about that tooth.\" The speaker is:", ["giving advice", "making a promise", "asking permission", "expressing surprise"], "ought to مثل should للنصيحة.", "advice"],
    ["Which sentence is the most polite request?", ["Could you possibly help me, please?", "Help me.", "I want you to help me.", "You must help me."], "could وpossibly وplease تخفف الطلب، أما الأمر المباشر فقد يبدو غير مهذب.", "polite"],
    ["Which sentence is an invitation?", ["Would you like to have lunch with us on Friday?", "Do you like fish?", "You should eat more fruit.", "I had lunch at two."], "Would you like to دعوة، وDo you like سؤال عن الذوق.", "invite"],
    ["Which sentence gives advice?", ["You'd better take an umbrella.", "May I take your umbrella?", "I took an umbrella.", "Thanks for the umbrella."], "You'd better تعني من الأفضل لك.", "advice"],
    ["Which sentence is an apology?", ["I'm really sorry, it was my fault.", "It's not my problem.", "Well done!", "What a pity you can't come."], "sorry مع it was my fault اعتذار عن خطأ.", "apology"],
    ["Which sentence refuses an offer politely?", ["No, thank you. I'm fine.", "Give me another one.", "Yes, please.", "Why not?"], "No, thank you رفض مهذب للعرض.", "please"],
    ["Which sentence shows that something is not necessary?", ["You needn't bring any food.", "You mustn't bring any food.", "You must bring some food.", "You can't bring any food."], "needn't تعني غير لازم، وmustn't تعني ممنوع.", "w-neednt"],
    ["\"I'm not sure that's a good idea.\" The speaker is:", ["expressing doubt", "giving an order", "making a promise", "thanking someone"], "I'm not sure تعبير عن الشك.", "w-doubt"],
    ["\"Congratulations on your new job!\" The speaker is:", ["congratulating someone", "comforting someone", "warning someone", "correcting someone"], "التهنئة على خبر سعيد.", "congrats"],
    ["\"What a beautiful garden!\" The speaker is:", ["expressing admiration", "asking a question", "making a complaint", "giving directions"], "What a مع صفة واسم أسلوب تعجب يعبّر عن الإعجاب.", "w-admire"],
    ["\"If you touch that again, I'll call the police.\" The speaker is:", ["making a threat", "making an offer", "giving permission", "expressing thanks"], "المتكلم يتوعد بعقوبة إن تكرر الفعل.", "w-threat"]
  ]);
  Object.assign(REFS, { "w-neednt": ["Cambridge Dictionary, need", W + "need"], "w-doubt": ["Cambridge Dictionary, doubt", W + "doubt"], "w-admire": ["Cambridge Dictionary, admiration", W + "admiration"], "w-threat": ["Cambridge Dictionary, threat", W + "threat"],
    "w-check": ["Cambridge Dictionary, bill", W + "bill"], "w-direct": ["Cambridge Dictionary, directions", W + "direction"], "w-matter": ["Cambridge Dictionary, matter", W + "matter"], "w-wonder": ["Cambridge Dictionary, wonder", W + "wonder"], "w-job": ["Cambridge Dictionary, do", W + "do"], "w-weather": ["Cambridge Dictionary, weather", W + "weather"], "w-speak": ["Cambridge Dictionary, speak", W + "speak"], "w-borrow": ["Cambridge Dictionary, borrow", W + "borrow"], "w-return": ["Cambridge Dictionary, return", W + "return"], "w-book": ["Cambridge Dictionary, book", W + "book"], "w-hurt": ["Cambridge Dictionary, hurt", W + "hurt"], "w-time": ["Cambridge Dictionary, time", W + "time"], "w-who": ["Cambridge Dictionary, who", W + "who"], "w-whose": ["Cambridge Dictionary, whose", W + "whose"] });

  /* المحادثة */
  ADD("en", "conv", [
    ["A: \"How far is the airport from here?\" B: ______", ["About ten kilometres.", "About ten dinars.", "Since ten o'clock.", "Ten times."], "How far سؤال عن المسافة.", "w-far"],
    ["A: \"How often do you go to the gym?\" B: ______", ["Twice a week.", "For two hours.", "Two kilometres.", "At two o'clock."], "How often سؤال عن عدد المرات.", "w-often"],
    ["A: \"What does your brother do?\" B: ______", ["He's a pharmacist.", "He's watching TV.", "He's very tall.", "He's fine, thanks."], "What does he do سؤال عن المهنة، لا عن الفعل الجاري الآن.", "w-job"],
    ["A: \"What does your sister look like?\" B: ______", ["She's tall with dark hair.", "She likes music.", "She's a nurse.", "She's at home."], "look like سؤال عن الشكل، وليس عما تحب.", "w-like"],
    ["A: \"How long does the film last?\" B: ______", ["About two hours.", "Two metres.", "Twice.", "Last week."], "How long هنا سؤال عن المدة.", "w-long"],
    ["A: \"How much does this shirt cost?\" B: ______", ["Twenty thousand dinars.", "Two shirts.", "It's blue.", "Medium, please."], "How much مع cost سؤال عن السعر.", "w-cost"],
    ["A: \"I'm very hungry.\" B: ______", ["So am I.", "So do I.", "Neither am I.", "So I have."], "الجملة مثبتة بفعل am، فالموافقة So am I.", "w-so"],
    ["A: \"I don't like horror films.\" B: ______", ["Neither do I.", "So do I.", "Neither am I.", "I do so."], "الجملة منفية بـ don't، فالموافقة Neither do I.", "w-neither"],
    ["A: \"I love swimming.\" B: ______", ["So do I.", "So am I.", "Neither do I.", "So I love."], "الجملة مثبتة بمضارع بسيط، فالموافقة So do I.", "w-so"],
    ["A: \"What's the matter?\" B: ______", ["I've got a headache.", "It's on the table.", "It's Monday.", "Yes, it matters."], "What's the matter تعني ما المشكلة؟", "w-matter"],
    ["A: \"Can I help you?\" B: ______ (in a shop)", ["Yes, I'm looking for a jacket.", "Yes, you can swim.", "No, I can't help.", "You're welcome."], "البائع يعرض المساعدة، والزبون يذكر ما يبحث عنه.", "offer"],
    ["A: \"What size do you take?\" B: ______", ["Medium.", "Blue.", "Cotton.", "Cash."], "size سؤال عن القياس.", "w-size"],
    ["Waiter: \"Are you ready to order?\" Customer: ______", ["Yes, I'll have the grilled chicken, please.", "Yes, I'm a good cook.", "No, it's out of order.", "It was delicious."], "النادل يسأل إن كان الزبون مستعداً للطلب، وI'll have صيغة الطلب.", "requests"],
    ["A customer has finished eating and wants to pay. He says: ______", ["Could I have the bill, please?", "Could I have the menu, please?", "Is this table free?", "I'd like to book a table."], "the bill هي ورقة الحساب في المطعم.", "w-check"],
    ["Caller: \"Good morning. Can I speak to Mr Hasan?\" Receptionist: \"______\"", ["I'm sorry, he's not in at the moment. Can I take a message?", "I'm sorry, you are not Mr Hasan.", "Yes, he speaks English.", "Goodbye, Mr Hasan."], "إذا كان الشخص غير موجود نعرض أخذ رسالة منه.", "w-message"],
    ["On the phone: \"______ a moment, please. I'll see if she's here.\"", ["Hold the line", "Hang up", "Cut the line", "Ring off"], "hold the line تعني انتظر ولا تغلق الخط.", "w-hold"],
    ["On the phone: \"Hello, ______ is Omar. Can I speak to Ali, please?\"", ["this", "I", "he", "here"], "نعرّف أنفسنا في الهاتف بـ This is، لا بـ I am here.", "w-speak"],
    ["A: \"Excuse me, how do I get to the museum?\" B: ______", ["Go straight on and turn left at the bank.", "It opens at nine.", "It's very interesting.", "I went there last year."], "السؤال عن الطريق، والجواب خطوات الوصول.", "w-direct"],
    ["A: \"I've got my final exam tomorrow.\" B: ______", ["Good luck!", "Well done!", "Never mind.", "Cheers up!"], "Good luck لمن سيمتحن، وWell done لمن انتهى بنجاح.", "w-luck"],
    ["A: \"I've failed my driving test again.\" B: ______", ["Oh, I'm sorry to hear that.", "Congratulations!", "You're welcome.", "The same to you."], "الخبر محزن، فالرد المناسب مواساة.", "w-sympathy"],
    ["A: \"Have a nice weekend!\" B: ______", ["Thanks, you too.", "Yes, I have.", "No, I haven't.", "Not at all."], "نرد على التمني بمثله: you too.", "w-same"],
    ["A: \"Atishoo!\" B: ______", ["Bless you!", "Cheers!", "Well done!", "Help yourself!"], "Bless you تُقال لمن عطس.", "w-bless"],
    ["A: \"May I have another biscuit?\" B: ______", ["Of course. Help yourself.", "Yes, you must.", "Don't mention it.", "Never mind."], "Help yourself تعني تفضّل وخذ بنفسك.", "w-help"],
    ["A: \"I'm sorry, I've broken your cup.\" B: ______", ["Never mind. It was an old one.", "You're welcome.", "Yes, please.", "Congratulations."], "Never mind تعني لا تهتم للأمر.", "w-mindq"],
    ["A: \"Do you mind if I sit here?\" B: ______ (you agree)", ["No, not at all. Go ahead.", "Yes, I do. Please sit.", "Yes, I mind it.", "No, you can't."], "Do you mind تعني هل يضايقك، فالموافقة تكون بـ No.", "mind"],
    ["A: \"Could you help me with this bag?\" B: ______", ["Of course.", "Yes, you could.", "You're welcome.", "I could."], "Of course موافقة على الطلب.", "w-course"],
    ["A: \"Nice to meet you.\" B: ______", ["Nice to meet you, too.", "Yes, it is.", "I'm nice, thanks.", "See you."], "نرد على عبارة التعارف بمثلها مع too.", "w-pleased"],
    ["A: \"Shall we go to the cinema tonight?\" B: ______", ["Good idea. What's on?", "Yes, we went.", "No, I didn't.", "It was great."], "Shall we اقتراح لم يحدث بعد، والرد قبول له.", "sugg"],
    ["A: \"Would you like to come to my graduation party?\" B: ______", ["I'd love to, thank you.", "Yes, I like.", "I'm like you.", "Yes, I came."], "الدعوة بـ Would you like to نقبلها بـ I'd love to.", "invite"],
    ["A: \"Can you lend me some money?\" B: ______", ["I'm afraid I can't. I haven't got any.", "Yes, I borrow.", "No, thank you.", "You're welcome."], "I'm afraid I can't رفض مهذب للطلب مع ذكر السبب.", "w-afraid"],
    ["A: \"I've got a bad cold.\" B: ______", ["Get well soon.", "Good for you.", "Same to you.", "Well done."], "Get well soon تُقال للمريض.", "w-soon"],
    ["A: \"What's the weather like today?\" B: ______", ["It's sunny and warm.", "I like the weather.", "It's Tuesday.", "Yes, it does."], "What's … like سؤال عن الوصف، فالجواب وصف الجو.", "w-weather"],
    ["A: \"Whose is this umbrella?\" B: ______", ["It's mine.", "It's me.", "It's my.", "It's black."], "Whose سؤال عن المالك، وmine ضمير ملكية يأتي وحده.", "w-whose"],
    ["A: \"Who told you the news?\" B: ______", ["Huda did.", "Huda told.", "I told Huda.", "Yes, she did."], "Who تسأل عن الفاعل، والجواب المختصر: الفاعل ثم did.", "w-who"],
    ["A: \"Can I borrow your pen?\" B: ______", ["Sure, here you are.", "Sure, here I am.", "Yes, you borrow.", "I haven't borrowed it."], "Here you are تُقال عند تسليم الشيء.", "w-borrow"],
    ["A shop assistant asks: \"What's wrong with it?\" The customer wants to return a radio. He says: ______", ["It doesn't work.", "It isn't working hard.", "It has no job.", "It's fine."], "doesn't work مع الأجهزة تعني معطّل.", "w-return"],
    ["A: \"I'd like to book a double room for two nights.\" Who is A speaking to?", ["A hotel receptionist", "A librarian", "A doctor", "A taxi driver"], "حجز غرفة لليلتين يكون مع موظف استقبال الفندق.", "w-book"],
    ["\"Where does it hurt? Take a deep breath, please.\" Who is speaking?", ["A doctor", "A waiter", "A pilot", "A shop assistant"], "السؤال عن مكان الألم وطلب النفس العميق كلام طبيب.", "w-hurt"],
    ["A: \"Do you have the time, please?\" B: ______", ["Yes, it's half past four.", "Yes, I'm free.", "No, I'm busy.", "Yes, two times."], "Do you have the time تعني كم الساعة، أما Do you have time فتعني هل أنت متفرغ.", "w-time"],
    ["A: \"Sorry? I didn't catch your name.\" A wants B to: ______", ["repeat the name", "change the name", "write a letter", "go away"], "I didn't catch تعني لم أسمع جيداً، فهو يطلب الإعادة.", "w-pardon"],
    ["A: \"The bus is late again.\" B: \"______ It's always late on Mondays.\"", ["No wonder.", "Not at all.", "Good luck.", "Bless you."], "No wonder تعني لا عجب، والجملة بعدها تفسر السبب.", "w-wonder"],
    ["Announcer: \"The 10:15 train to Basra is delayed by thirty minutes.\" When will it leave?", ["At 10:45", "At 9:45", "At 10:15", "At 10:30"], "delayed تعني تأخر: 10:15 مع 30 دقيقة تساوي 10:45.", "w-delay"],
    ["A: \"Thanks for the lift.\" B: ______", ["Don't mention it.", "Yes, I lifted.", "Same here.", "Help yourself."], "Don't mention it رد على الشكر مثل You're welcome.", "please"],
    ["A: \"Have you ever eaten sushi?\" B: ______", ["No, never.", "No, ever.", "Yes, I ate never.", "Yes, I do."], "Have you ever نجيب عنه بـ No, never أو Yes, I have.", "perf-ever"],
    ["A: \"Why don't we meet at six?\" B: ______", ["Six is a bit early. How about seven?", "Because we don't.", "I don't know why.", "At the café, yes we did."], "Why don't we اقتراح وليس سؤالاً عن السبب، والرد اقتراح بديل.", "sugg"]
  ]);
  REFS["perf-ever"] = ["Cambridge Dictionary, ever", W + "ever"];

  /* قطع مكتوبة لهذا الموقع */
  const read = (id, title, passage, q) => ADD("en", { id, area: "reading", title, passage, rule: "اقرأ الأسئلة أولاً، ثم ابحث عن دليل كل جواب في القطعة. الأسئلة عن المعنى تحتاج إلى قراءة الجملة كاملة.", src: null, q: q.map(x => [x[0], x[1], x[2], "passage"]) });
  read("read-sleep", "Why Students Need Sleep", "Many students believe that studying all night before an exam will help them get higher marks. In fact, it often does the opposite. While we sleep, the brain sorts the information of the day and stores the important parts. A student who does not sleep may read more pages, but he or she will probably remember fewer of them.\n\nLack of sleep also affects attention. A tired student reads a question twice, misses small words such as \"not\", and makes mistakes that have nothing to do with knowledge.\n\nTeachers therefore suggest a simple plan: divide the material over several days, stop studying an hour before bed, and keep the phone in another room. The plan sounds easy, yet few students follow it, because it requires them to begin early.", [
    ["What is the main idea of the passage?", ["Sleep helps students learn and do well in exams.", "Exams should be held in the evening.", "Phones help students sleep.", "Students should read more pages."], "القطعة كلها تشرح أثر النوم في التذكر والانتباه في الامتحان."],
    ["What does the brain do during sleep?", ["It stores important information.", "It stops working completely.", "It forgets everything.", "It reads new pages."], "النص: the brain sorts the information of the day and stores the important parts."],
    ["Why might a tired student miss the word \"not\"?", ["Because attention becomes weaker.", "Because the word is difficult.", "Because the exam is long.", "Because he has not studied."], "النص يذكر أن قلة النوم affects attention ثم يعطي هذا المثال."],
    ["The word \"it\" in \"it requires them to begin early\" refers to:", ["the plan", "the phone", "the exam", "the brain"], "الجملة تبدأ بـ The plan sounds easy، والضمير يعود إلى الخطة."],
    ["Why do few students follow the plan?", ["They have to start early.", "Teachers do not explain it.", "It is expensive.", "They have no phones."], "النص: because it requires them to begin early."]
  ]);
  read("read-marsh", "A Boat in the Marshes", "Abbas has guided visitors through the marshes of southern Iraq for twelve years. He starts work before sunrise, because the birds are active at that time and the air is still cool. His wooden boat is long and narrow, so it can pass between the tall reeds.\n\nHis father was a fisherman, and Abbas learned from him how to read the water. \"A visitor sees one lake,\" he says. \"I see twenty roads.\"\n\nIn dry years the water falls and some of these roads disappear. When that happened four years ago, Abbas sold two of his three boats and worked in a shop in the city. He returned as soon as the water rose. The shop paid better, he admits, but he could not get used to a ceiling above his head.", [
    ["Why does Abbas start work before sunrise?", ["To see the birds while it is cool", "To avoid other guides", "To catch fish for his shop", "To arrive in the city early"], "النص: the birds are active at that time and the air is still cool."],
    ["What does Abbas mean by \"I see twenty roads\"?", ["He knows many ways through the water.", "There are new streets near the lake.", "He has twenty boats.", "The visitors are lost."], "roads هنا ممرات الماء بين القصب، وهو يعرفها والزائر لا يراها."],
    ["How many boats did Abbas have after the dry year?", ["One", "Two", "Three", "None"], "كان لديه ثلاثة وباع اثنين، فبقي واحد."],
    ["Why did he work in a shop?", ["The water was too low for his boats.", "He disliked visitors.", "His father asked him to.", "He wanted to live indoors."], "انخفض الماء واختفت الممرات، فذهب إلى المدينة."],
    ["What does the last sentence suggest?", ["He prefers life outdoors to more money.", "The shop had no ceiling.", "He was paid badly in the shop.", "He plans to return to the shop."], "الأجر في المحل أفضل، لكنه لم يعتد السقف فوق رأسه، أي يفضّل العمل في الهواء الطلق."]
  ]);
  read("read-course", "Evening Course Notice", "COMPUTER SKILLS FOR BEGINNERS\n\nThe course runs for six weeks, from 5 October to 13 November. Classes are on Mondays and Wednesdays from 5:00 to 7:00 p.m. in Lab 3.\n\nThe fee is 60,000 dinars. Students of the college pay half. The fee includes the course book, but you must bring your own flash drive.\n\nThere are twenty places only. To register, visit the Student Office before 1 October with a photo and a copy of your ID card. You cannot register by phone or email.\n\nA certificate is given to students who attend at least ten of the twelve classes and pass the final test.", [
    ["How much does a student of the college pay?", ["30,000 dinars", "60,000 dinars", "120,000 dinars", "Nothing"], "الرسم 60,000 وطلبة الكلية يدفعون النصف: 30,000."],
    ["What must students bring to the course?", ["A flash drive", "The course book", "A laptop", "A certificate"], "النص: you must bring your own flash drive، والكتاب مشمول بالرسم."],
    ["How can someone register?", ["By going to the Student Office", "By phone", "By email", "On the first day in Lab 3"], "التسجيل في Student Office، والهاتف والبريد غير مقبولين."],
    ["Ahmed missed three classes. Will he get a certificate?", ["No, he attended only nine classes.", "Yes, he attended enough classes.", "Yes, if he pays more.", "No, because the course is full."], "المطلوب عشرة من اثني عشر، وغياب ثلاثة يعني حضور تسعة فقط."],
    ["How many hours of class are there each week?", ["Four", "Two", "Six", "Twelve"], "يومان في الأسبوع وكل درس ساعتان، فالمجموع أربع ساعات."]
  ]);
  read("read-coffee", "The Unplanned Discovery", "Not every useful product was planned. In many laboratories, people looking for one thing have found another. What matters is not luck alone, but noticing that something strange has happened and asking why.\n\nImagine two researchers who both find that a glue they have made is too weak. The first writes \"failed\" in her notebook and throws the glue away. The second also writes \"failed\", but adds a question: \"What could a weak glue be good for?\" Months later, she uses it to make paper notes that can be removed without damage.\n\nBoth researchers had the same luck. Only one of them was curious. For this reason, good teachers do not simply correct a wrong result. They ask their students to describe it first.", [
    ["What is the writer's main point?", ["Curiosity turns unexpected results into discoveries.", "Discoveries depend only on luck.", "Weak glue is always useless.", "Notebooks are no longer needed."], "الجملة المحورية: Both had the same luck. Only one of them was curious."],
    ["How were the two researchers similar?", ["Both made a glue that was too weak.", "Both threw the glue away.", "Both made paper notes.", "Both were teachers."], "النص: both find that a glue they have made is too weak."],
    ["What did the second researcher do differently?", ["She asked how the glue could be used.", "She made a stronger glue.", "She did not write anything.", "She asked her teacher."], "أضافت سؤالاً: What could a weak glue be good for?"],
    ["The word \"removed\" is closest in meaning to:", ["taken off", "written on", "bought", "broken"], "notes that can be removed أي يمكن نزعها بلا ضرر."],
    ["Why do good teachers ask students to describe a wrong result?", ["So that they notice what happened", "So that they feel sorry", "To give them lower marks", "To save time"], "الفكرة في القطعة أن الاكتشاف يبدأ بملاحظة الشيء الغريب والسؤال عنه."]
  ]);
  read("read-letter", "A Letter to the Editor", "Dear Editor,\n\nI was glad to read your article about the new park on River Street. However, I would like to add something that it did not mention. The park has three gates, and all of them have steps. My mother uses a wheelchair, so she can look at the park but cannot enter it.\n\nI wrote to the city council in March and again in May. The first letter was not answered. The reply to the second said that a ramp was \"under study\". A ramp two metres long does not need a year of study.\n\nI am not asking for anything special. A park that some people cannot enter is not really public.\n\nYours faithfully,\nHanan Kareem", [
    ["Why did Hanan write this letter?", ["To point out that wheelchair users cannot enter the park", "To thank the council for a ramp", "To say that the park is too small", "To advertise her article"], "المشكلة أن البوابات الثلاث فيها درج، وأمها على كرسي متحرك."],
    ["How many times had she written to the council?", ["Twice", "Once", "Three times", "Never"], "كتبت في آذار ثم في أيار."],
    ["What happened to her first letter?", ["Nobody replied.", "The council agreed.", "It was lost by her mother.", "It was printed."], "النص: The first letter was not answered."],
    ["How does Hanan feel about the council's reply?", ["Dissatisfied", "Delighted", "Proud", "Frightened"], "تقول إن منحدراً طوله متران لا يحتاج إلى سنة دراسة، وهذا اعتراض."],
    ["What does she mean by \"not really public\"?", ["A public park should be open to everyone.", "The park belongs to a company.", "The park is closed at night.", "Visitors must pay."], "المكان العام لا يكون عاماً إذا لم يستطع بعض الناس دخوله."]
  ]);
  read("read-solar", "Power from the Roof", "Three years ago, the Saleh family put solar panels on the roof of their bakery. They did not do it to protect the environment. They did it because the electricity went off every afternoon and the dough was ruined.\n\nThe panels were expensive, and for the first year Mr Saleh wondered whether he had made a mistake. Summer dust covered them, and they produced much less power than the company had promised. Then his daughter, who studies engineering, began to clean them every week. The power rose by a quarter.\n\nToday the bakery works all afternoon, and two neighbouring shops have bought panels too. Mr Saleh gives them one piece of advice, and it is not about the price. \"Buy a long brush,\" he says.", [
    ["Why did the family buy solar panels?", ["Power cuts were spoiling their dough.", "They wanted to protect the environment.", "A neighbour advised them.", "The panels were cheap."], "النص ينفي سبب البيئة ويذكر أن الكهرباء كانت تنقطع فيفسد العجين."],
    ["What was the problem in the first year?", ["Dust reduced the power.", "There was not enough sun.", "The roof was too small.", "The bakery was closed."], "النص: Summer dust covered them, and they produced much less power."],
    ["Who solved the problem?", ["Mr Saleh's daughter", "The company", "The neighbours", "An electrician"], "ابنته بدأت تنظفها كل أسبوع فارتفعت الطاقة."],
    ["What does \"The power rose by a quarter\" mean?", ["It increased by 25%.", "It increased four times.", "It fell by 25%.", "It stayed the same."], "a quarter تعني الربع، أي 25%، وrose تعني ازداد."],
    ["Why does Mr Saleh say \"Buy a long brush\"?", ["Because panels must be kept clean", "Because brushes are cheap", "Because the bakery is dirty", "Because he sells brushes"], "الفرشاة لتنظيف الألواح من الغبار، وهذا ما رفع إنتاجها."]
  ]);

  /* مواضيع المقال */
  window.ESSAYS = [
    ["The advantages and disadvantages of social media", ["What social media is and how common it is", "Two advantages, each with an example", "Two disadvantages, each with an example", "Your opinion and one piece of advice"]],
    ["Why did you choose your field of study?", ["Your field and when you chose it", "The people or events that influenced you", "What you want to do after graduation", "How your study can help your country"]],
    ["Online learning and classroom learning", ["What each one means", "How online learning is better", "How the classroom is better", "Which one you prefer and why"]],
    ["The importance of reading", ["Why people read", "How reading improves language and thinking", "Why some people read less today", "How to build the habit"]],
    ["How can we protect the environment in our city?", ["The main problem in your city", "What individuals can do", "What the government can do", "What will happen if we act now"]],
    ["The role of technology in education", ["Tools that students use today", "How they help teachers and students", "The problems they cause", "How to use them well"]],
    ["A person who has influenced your life", ["Who the person is", "What the person did", "What you learned", "How it changed you"]],
    ["Living in a big city or in a village", ["A short description of both", "Good points of the city", "Good points of the village", "Your choice and the reason"]],
    ["The importance of scientific research", ["What scientific research is", "How it solves real problems", "Difficulties that researchers face", "What would help them"]],
    ["Healthy habits for students", ["Why health matters for study", "Food and sleep", "Exercise and free time", "A simple plan to follow"]],
    ["Unemployment among graduates", ["The size of the problem", "Its main causes", "Its effect on young people", "Possible solutions"]],
    ["The English language in postgraduate study", ["Why English is needed", "Reading and writing research", "Common difficulties", "How to improve"]]
  ];
  /* توسعة ثانية: تكفي سبعة نماذج بلا تكرار */
  ADD("en", "func", [
    ["\"Would you mind if I opened the window?\" The speaker is:", ["asking for permission", "making an offer", "giving advice", "refusing"], "Would you mind if I سؤال مهذب قبل أن يفعل المتكلم شيئاً، فهو يطلب الإذن.", "mind"],
    ["\"You can borrow my notes if you like.\" The speaker is:", ["making an offer", "asking for permission", "making a request", "complaining"], "if you like تترك الاختيار للسامع، والمتكلم يعرض ملاحظاته عليه.", "offer"],
    ["\"I'd stay away from that dog. It bites.\" The speaker is:", ["warning someone", "inviting someone", "thanking someone", "apologizing"], "ينبّه المتكلم السامع إلى خطر: الكلب يعضّ.", "w-warn"],
    ["\"What about taking the train instead?\" The speaker is:", ["making a suggestion", "asking for directions", "complaining", "refusing"], "What about + فعل مع ing صيغة اقتراح.", "sugg"],
    ["\"I won't tell anyone. I give you my word.\" The speaker is:", ["making a promise", "giving advice", "asking a favour", "making a complaint"], "give you my word معناها أعدك.", "w-promise"],
    ["\"Thanks, but I've already eaten.\" The speaker is:", ["refusing an offer politely", "accepting an offer", "complaining", "asking for food"], "الشكر ثم but ثم السبب: رفض مهذب للطعام.", "w-refuse"],
    ["\"Excuse me, this isn't what I ordered.\" The speaker is:", ["complaining", "paying a compliment", "apologizing", "inviting someone"], "الزبون يشتكي لأن الطلب خطأ.", "w-complain"],
    ["\"I wish I had listened to my father.\" The speaker is:", ["expressing regret", "making a promise", "giving permission", "making a request"], "wish مع had والتصريف الثالث ندم على شيء مضى.", "w-regret"],
    ["\"You mustn't smoke in the hospital.\" The speaker is:", ["stating a prohibition", "making a suggestion", "offering help", "expressing sympathy"], "mustn't تعني أن الفعل ممنوع.", "w-prohibit"],
    ["\"Could you give me a hand, please?\" The speaker is:", ["asking for help", "offering help", "saying goodbye", "giving permission"], "give me a hand معناها ساعدني.", "requests"],
    ["\"I'm afraid that's not how I see it.\" The speaker is:", ["disagreeing politely", "expressing fear", "agreeing", "asking for advice"], "I'm afraid هنا للتهذيب لا للخوف، والمتكلم يخالف الرأي.", "w-disagree"],
    ["\"Well done! Your project is excellent.\" The speaker is:", ["praising someone", "warning someone", "refusing something", "asking for information"], "Well done عبارة مدح على عمل جيد.", "w-praise"],
    ["\"Turn left at the traffic lights, then go straight on.\" The speaker is:", ["giving directions", "asking for directions", "making an apology", "making a complaint"], "يصف المتكلم الطريق إلى مكان.", "w-direction"],
    ["\"He might be at the library, but I'm not sure.\" The speaker is:", ["expressing possibility", "expressing certainty", "giving an order", "making a promise"], "might وnot sure تدلان على احتمال لا على يقين.", "w-possibility"],
    ["\"I'd be delighted to come to your wedding.\" The speaker is:", ["accepting an invitation", "refusing an invitation", "making an invitation", "complaining"], "delighted تعني سعيد جداً، فالمتكلم قبل الدعوة.", "w-accept"],
    ["\"There, there. Don't cry. It's only a small cut.\" The speaker is:", ["comforting someone", "threatening someone", "congratulating someone", "asking for permission"], "يهدّئ المتكلم شخصاً يبكي.", "w-comfort"],
    ["\"How do you spell your surname?\" The speaker is:", ["asking for information", "giving an opinion", "making an offer", "refusing"], "يسأل عن تهجئة اسم العائلة، وهذه معلومة.", "w-spell"],
    ["\"I can't stand loud music.\" The speaker is:", ["expressing dislike", "expressing an ability", "making a request", "giving advice"], "can't stand معناها لا أطيق، ولا علاقة لها بالوقوف.", "w-dislike"],
    ["Which sentence is a suggestion?", ["Let's meet after the lecture.", "We met after the lecture.", "Did you meet after the lecture?", "They never meet after lectures."], "Let's + فعل مجرد صيغة اقتراح.", "sugg"],
    ["Which sentence asks for permission?", ["Could I leave early, please?", "Could you leave, please?", "You may leave now.", "He left early."], "Could I يطلب بها المتكلم الإذن لنفسه، وCould you طلب من السامع.", "perm"]
  ]);
  ADD("en", "conv", [
    ["A: \"Would you mind opening the door?\" B: ______", ["Not at all.", "Yes, please.", "You're welcome.", "Yes, it is."], "معنى السؤال: هل يزعجك؟ فالموافقة تكون بالنفي: Not at all.", "mind"],
    ["A: \"Let's go for a walk.\" B: ______", ["That's a good idea.", "Yes, we do.", "No, it isn't.", "I'm walked."], "Let's اقتراح، ونوافق عليه بـ That's a good idea.", "sugg"],
    ["A: \"How was your trip?\" B: ______", ["It was wonderful, thanks.", "By bus.", "Next week.", "Yes, I did."], "How was تسأل عن الرأي في الرحلة، لا عن وسيلتها أو موعدها.", "w-how"],
    ["A: \"How long have you been waiting?\" B: ______", ["For twenty minutes.", "Since twenty minutes.", "Twenty minutes ago.", "At twenty past."], "نذكر المدة مع for. أما since فمع نقطة البداية.", "w-long"],
    ["A: \"When did you arrive?\" B: ______", ["Two hours ago.", "For two hours.", "In two hours.", "Since two hours."], "When مع الماضي البسيط جوابها وقت مضى: ago.", "w-ago"],
    ["A: \"What time does the pharmacy open?\" B: ______", ["At nine.", "On nine.", "For nine hours.", "Nine times."], "نستخدم at مع الساعة.", "w-at"],
    ["A: \"I can't speak French.\" B: ______", ["Neither can I.", "So can I.", "Neither do I.", "Neither I can."], "الموافقة على النفي: Neither + الفعل المساعد نفسه + الفاعل.", "w-neither"],
    ["A: \"I've finished my homework.\" B: ______", ["So have I.", "So am I.", "So I have done.", "Neither have I."], "الموافقة على الإثبات: So + الفعل المساعد نفسه have + الفاعل.", "w-so"],
    ["A: \"Would you rather have tea or juice?\" B: ______", ["Juice, please.", "Yes, please.", "Yes, I would.", "No, I'm not."], "السؤال اختيار بين شيئين، فلا يُجاب بنعم أو لا.", "w-preference"],
    ["A: \"How tall is your brother?\" B: ______", ["He's one metre eighty.", "He's eighteen.", "He's an engineer.", "He's very kind."], "How tall تسأل عن الطول.", "w-tall"],
    ["A: \"What was the film like?\" B: ______", ["It was really exciting.", "Yes, I like films.", "At the cinema.", "It was at eight."], "What was it like? تطلب وصف الشيء، وlike هنا ليست بمعنى يحب.", "w-like"],
    ["A: \"How are you getting to the airport?\" B: ______", ["By taxi.", "At six.", "For a week.", "To Istanbul."], "How هنا تسأل عن وسيلة النقل، ونذكرها مع by.", "w-by"],
    ["A: \"Which bus goes to Kufa?\" B: ______", ["Number 12.", "At 12.", "Twelve dinars.", "For 12 minutes."], "Which bus تسأل عن تعيين الحافلة، والجواب رقمها.", "w-which"],
    ["A: \"Can I pay by card?\" B: ______", ["I'm afraid we only take cash.", "Yes, you paid.", "It's a nice card.", "Yes, I pay."], "I'm afraid تخفف الاعتذار: لا نقبل إلا النقد.", "w-afraid"],
    ["A: \"How old is this building?\" B: ______", ["It's about a hundred years old.", "It's a hundred metres.", "A hundred people.", "In a hundred years."], "How old تسأل عن العمر.", "w-old"],
    ["A: \"Must I finish this today?\" B: ______", ["No, you needn't.", "No, you mustn't.", "Yes, you needn't.", "Yes, you mustn't."], "needn't تعني ليس ضرورياً. أما mustn't فتعني ممنوع.", "w-need"],
    ["Doctor: \"How do you feel today?\" Patient: ______", ["Much better, thank you.", "I'm a patient.", "It's Tuesday.", "Yes, I feel."], "سؤال عن الصحة، والجواب يصف الحال.", "w-feel"],
    ["Caller: \"Could you ask her to call me back?\" B: ______", ["Certainly. I'll tell her.", "Yes, she called.", "No, I'm not her.", "She is a caller."], "المتصل يترك طلباً، والجواب المناسب وعد بإيصاله.", "w-message"],
    ["Librarian: \"This book is due back on Sunday.\" The student must:", ["return the book by Sunday", "buy the book on Sunday", "read it only on Sunday", "collect it on Sunday"], "due back معناها آخر موعد للإرجاع.", "w-due"],
    ["Passenger: \"A return ticket to Basra, please.\" The passenger wants to:", ["go to Basra and come back", "go to Basra only", "give a ticket back", "change a ticket"], "return ticket تذكرة ذهاب وإياب.", "w-return"]
  ]);
  read("read-job", "A Job Advertisement", "Part-time assistant wanted. The Green Page Bookshop needs an assistant for the evening shift, from 4 p.m. to 9 p.m., Sunday to Thursday.\n\nYou will help customers find books, arrange the shelves and answer the phone. Experience in a shop is useful but not necessary, because we give one week of training. You must speak good Arabic and some English, as many of our customers are foreign students.\n\nPay is 15,000 dinars a day, and assistants get a 20 percent discount on all books. To apply, send your CV to the manager, Mrs Rana, before 10 March. Please do not phone. We will call only the people we want to interview.", [
    ["How many hours does the assistant work each day?", ["Five", "Four", "Nine", "Twenty"], "من 4 إلى 9 مساءً خمس ساعات."],
    ["What is NOT necessary for this job?", ["Experience in a shop", "Good Arabic", "Some English", "A CV"], "«useful but not necessary» عن الخبرة، لأن المكتبة تعطي أسبوع تدريب."],
    ["Why must the assistant speak some English?", ["Many customers are foreign students.", "The manager does not speak Arabic.", "The training is in English.", "All the books are in English."], "«as many of our customers are foreign students»، وas هنا بمعنى لأن."],
    ["How should people apply?", ["By sending a CV", "By phoning Mrs Rana", "By visiting the shop on 10 March", "By buying a book"], "«send your CV to the manager»، والإعلان يطلب عدم الاتصال."],
    ["Huda applied, but nobody called her. What does this mean?", ["She was not chosen for an interview.", "She should phone the shop.", "She got the job.", "The shop has closed."], "المكتبة تتصل فقط بمن تريد مقابلتهم."]
  ]);
  read("read-key", "The Brass Key", "When Yusuf's family moved to the old house, he found a small brass key behind the kitchen door. It did not fit any lock. His mother told him to throw it away, but he kept it in his desk.\n\nYears later, Yusuf was repairing the wall of the storeroom when a brick came loose. Behind it was a locked metal box. His hands shook as he ran to his desk.\n\nThere was no gold in the box. There were forty letters, tied with a blue ribbon, from a soldier to his wife. Yusuf read the wife's name on the first one and stopped. It was the name of the old woman who sold bread at the end of the street.\n\nThat evening he knocked on her door with the box under his arm.", [
    ["What did Yusuf's mother tell him to do with the key?", ["Throw it away", "Keep it in his desk", "Try it on every lock", "Give it to a neighbour"], "«His mother told him to throw it away»، لكنه احتفظ به."],
    ["Why did Yusuf run to his desk?", ["To get the key", "To hide the box", "To write a letter", "To find his mother"], "المفتاح محفوظ في المكتب، والصندوق مقفل."],
    ["What was in the box?", ["Letters", "Gold", "A blue shirt", "Another key"], "«There were forty letters»، والنص ينفي وجود الذهب."],
    ["Who was most probably the soldier's wife?", ["The old woman who sold bread", "Yusuf's mother", "Yusuf's sister", "A woman in another city"], "الاسم على الرسالة هو اسم بائعة الخبز نفسه."],
    ["Why did Yusuf knock on the door that evening?", ["To give the letters to the old woman", "To buy some bread", "To ask for a key", "To sell the box"], "حمل الصندوق إلى صاحبة الرسائل، فالمقصود إعادتها إليها."]
  ]);
  read("read-notes", "Yellow Pages", "Many students believe that a page covered in yellow is a page they have learned. They read a chapter with a highlighter in their hand and feel that the work is done. The next day, they remember the colour better than the facts.\n\nA slower method works better. Close the book after each section and write down, in your own words, what it said. The gaps in your notes show you exactly what to read again. It is uncomfortable, because you see how much you have missed, and this is why many people give it up.\n\nHighlighting is not useless. It helps you find a line again. But finding a line and knowing it are two different things.", [
    ["What does the writer want to show?", ["Writing what you remember works better than only highlighting.", "Students should never use colours.", "Books should have shorter sections.", "Reading quickly is the best way to learn."], "الفقرة الثانية تفضّل الكتابة من الذاكرة على التلوين."],
    ["The word \"gaps\" is closest in meaning to:", ["missing parts", "long sentences", "bright colours", "page numbers"], "الفراغات في ملاحظاتك هي الأجزاء التي لم تتذكرها."],
    ["Why do many people stop using the slower method?", ["It shows them how much they have missed.", "It costs too much.", "Their teachers do not allow it.", "It needs a highlighter."], "«you see how much you have missed, and this is why many people give it up»."],
    ["According to the writer, what is highlighting good for?", ["Finding a line again", "Remembering facts", "Writing in your own words", "Finishing a chapter quickly"], "«It helps you find a line again»."],
    ["What should you do right after reading a section?", ["Close the book and write what it said", "Highlight the important lines", "Read the next section", "Copy the section from the book"], "«Close the book after each section and write down, in your own words, what it said»."]
  ]);
  read("read-trip", "A Trip to the Museum", "Dear students,\n\nOur trip to the City Museum is on Tuesday. The bus leaves the main gate at 7:30 a.m., not at 8:00 as I wrote last week. It will not wait for anyone who is late.\n\nThe tour lasts two hours. You may take photographs in the garden but not inside the building. Please leave large bags at home, since there is nowhere to keep them. After the tour we will have lunch in the garden, so bring your own food and water.\n\nThose who cannot come must tell me by Sunday. There are ten students on the waiting list who would be glad to have a place.\n\nDr Salma", [
    ["What has changed since last week?", ["The time the bus leaves", "The day of the trip", "The length of the tour", "The museum"], "«at 7:30 a.m., not at 8:00 as I wrote last week»."],
    ["Where can the students take photographs?", ["In the garden", "In every room", "Only near the main gate", "Nowhere"], "التصوير مسموح في الحديقة وممنوع داخل المبنى."],
    ["Why should students leave large bags at home?", ["There is no place to keep them.", "The bus is too small.", "The museum sells bags.", "Lunch is provided."], "«since there is nowhere to keep them»، وsince هنا بمعنى لأن."],
    ["What must the students bring?", ["Food and water", "A camera", "A ticket", "A large bag"], "«bring your own food and water»."],
    ["Why does Dr Salma want to know by Sunday who cannot come?", ["So that other students can take their places", "So that the bus can wait for them", "So that she can change the day", "So that they can pay less"], "هناك عشرة طلاب على قائمة الانتظار."]
  ]);
})();
