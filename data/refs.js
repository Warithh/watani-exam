/* مصادر أسئلة بعينها، حين لا يغطيها مصدر الموضوع. */
window.REFS = {
  "irab-muannath": ["ويكيبيديا، جمع المؤنث السالم", "https://ar.wikipedia.org/wiki/جمع_المؤنث_السالم"],
  "hal": ["ويكيبيديا، حال (نحو)", "https://ar.wikipedia.org/wiki/حال_(نحو)"],
  "tamyiz": ["ويكيبيديا، تمييز (نحو)", "https://ar.wikipedia.org/wiki/تمييز_(نحو)"],
  "mutlaq": ["ويكيبيديا، مفعول مطلق", "https://ar.wikipedia.org/wiki/مفعول_مطلق"],
  "maah": ["ويكي مصدر، التحفة المكتبية، الباب الحادي عشر", "https://ar.wikisource.org/wiki/التحفة_المكتبية_لتقريب_اللغة_العربية/الباب_الحادي_عشر_في_عوامل_النصب_وفي_المنصوبات_من_الأسماء_والأفعال"],
  "tashbih": ["الجامعة المستنصرية، علم البيان", "https://uomustansiriyah.edu.iq/media/lectures/13/13_2026_03_14!10_03_40_PM.pdf"],
  "qul": ["الجامعة المستنصرية، الميزان الصرفي", "https://uomustansiriyah.edu.iq/media/lectures/13/13_2025_12_27!09_22_28_PM.docx"],
  "wazn": ["جامعة تكريت، معاني صيغ الزوائد", "https://cedh.tu.edu.iq/images/23-5-2025/5معاني_صيغ_الزوائد_المحاضرة_الخامسة_-_م._د._الهام_روكان_عبد.pdf"],
  "akhta-nafid": ["موضوع، الأخطاء الشائعة في اللغة العربية", "https://mawdoo3.com/الأخطاء_الشائعة_في_اللغة_العربية"],
  "akhta-insha": ["موضوع، الأخطاء الشائعة في اللغة العربية", "https://mawdoo3.com/الأخطاء_الشائعة_في_اللغة_العربية"],
  "akhta-qat": ["Arabic for Nerds, Never in Arabic", "https://arabic-for-nerds.com/never-in-arabic/"],
  "akhta-lafit": ["تليجراف مصر، صحّح نطقك", "https://www.egypttelegraph.com/article/34662/صحِّح-نطقَك"],
  "ramad": ["ويكيبيديا، كناية", "https://ar.wikipedia.org/wiki/كناية"],
  "tibaq": ["ويكيبيديا، طباق (بديع)", "https://ar.wikipedia.org/wiki/طباق_(بديع)"],
  "kolera": ["الجامعة المستنصرية، محاضرات الأدب الحديث", "https://uomustansiriyah.edu.iq/media/lectures/9/9_2024_05_13!02_44_24_PM.pdf"],
  "ayn": ["ويكيبيديا، معجم العين", "https://ar.wikipedia.org/wiki/معجم_العين"],
  "tabaqat": ["ويكيبيديا، طبقات فحول الشعراء", "https://ar.wikipedia.org/wiki/طبقات_فحول_الشعراء"],
  "naqaid": ["ويكيبيديا، نقائض", "https://ar.wikipedia.org/wiki/نقائض"],
  "khansa": ["ويكيبيديا، الخنساء", "https://ar.wikipedia.org/wiki/الخنساء"],
  "goodat": ["British Council, Adjectives and prepositions", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/adjectives-prepositions"],
  "sugg": ["Cambridge Dictionary, Suggestions", "https://dictionary.cambridge.org/grammar/british-grammar/suggestions"],
  "perm": ["British Council, Permission", "https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/permission"],
  "invite": ["Cambridge Dictionary, Invitations", "https://dictionary.cambridge.org/grammar/british-grammar/invitations"],
  "advice": ["British Council, Suggestions and obligations", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/suggestions-obligations"],
  "offer": ["Cambridge Dictionary, Offers", "https://dictionary.cambridge.org/us/grammar/british-grammar/offers"],
  "apology": ["British Council, Apologising", "https://learnenglish.britishcouncil.org/skills/speaking/a2-speaking/apologising"],
  "ifiwere": ["Cambridge Dictionary, Would", "https://dictionary.cambridge.org/us/dictionary/english/would"],
  "much": ["Cambridge Dictionary, Much, many, a lot of", "https://dictionary.cambridge.org/us/grammar/british-grammar/much-many-a-lot-of-lots-of-quantifiers"],
  "the": ["Cambridge Dictionary, A/an and the", "https://dictionary.cambridge.org/us/grammar/british-grammar/a-an-and-the"],
  "usedto": ["British Council, Past habits: used to", "https://learnenglish.britishcouncil.org/comment/198360"],
  "neither": ["Cambridge Dictionary, Neither ... nor", "https://dictionary.cambridge.org/grammar/british-grammar/neither-neither-nor-and-not-either"],
  "mind": ["Cambridge Dictionary, Mind", "https://dictionary.cambridge.org/grammar/british-grammar/mind"],
  "joking": ["Cambridge Dictionary, You must be joking", "https://dictionary.cambridge.org/dictionary/english/you-must-be-joking"],
  "congrats": ["Cambridge Dictionary, Congratulations", "https://dictionary.cambridge.org/dictionary/english/congratulations"],
  "howdo": ["Cambridge Dictionary, How do you do?", "https://dictionary.cambridge.org/dictionary/english/how-do-you-do"],
  "welcome": ["Cambridge Dictionary, You're welcome", "https://dictionary.cambridge.org/dictionary/english/you-re-welcome"],
  "passage": ["نص القطعة نفسه", null]
};

/* توسعة البنك: ADD(المادة، معرّف الموضوع، [أسئلة]) أو ADD(المادة، {موضوع جديد}). */
window.ADD = (sub, topic, q) => {
  const s = window.BANK.find(x => x.id === sub);
  if (typeof topic === "object") s.topics.push(topic); else s.topics.find(x => x.id === topic).q.push(...q);
};
