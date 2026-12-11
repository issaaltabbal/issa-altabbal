/* =========================================================
   Services page: the brand-building offer (2026-12-11)
   Source: Issa's approved proposal master (7 Dec 2026), services-reference
   (rate card 6 Dec 2026) and the consulting services guide (30 Nov 2026).
   Arabic = Libya prices (LYD). English = international prices (USD).
   Edit prices and package contents here only.
   ========================================================= */
const OFFER = {
  intro: {
    ar: {
      k: "الخدمات",
      t: "بناء علامتك التجارية، بنطاق واضح وسعر معروف.",
      d: "ثلاث باقات بنفس طريقة العمل ونفس جودة التصميم. الفرق بينها في عمق الاستراتيجية وعدد التطبيقات. وإن لم تكن متأكدًا مما تحتاجه، ابدأ بجلسة تشخيص.",
      a: "قارن الباقات",
      proof: ["كل الملفات المفتوحة وملكيتها لك", "لا أنتقل إلى مرحلة قبل موافقتك", "السعر ثابت من يوم التوقيع", "اجتماع أسبوعي وتحديث مع كل تسليم"],
    },
    en: {
      k: "Services",
      t: "Building your brand, with a clear scope and a known price.",
      d: "Three packages, one way of working and the same design quality. What changes is the depth of strategy and the number of applications. Not sure what you need yet? Start with a diagnosis session.",
      a: "Compare packages",
      proof: ["All open files, fully yours", "No stage starts before you approve the last", "Price fixed from the day you sign", "A weekly meeting and an update with every delivery"],
    },
  },
  stages: {
    ar: { k: "طريقة العمل", t: "أربع مراحل، في كل باقة.", d: "أبدأ بالفهم، ثم أعطيه شكلًا، ثم أطبّقه حيث يراك عميلك، ثم أسلّمك ما تعمل به من دوني." },
    en: { k: "How I work", t: "Four stages, in every package.", d: "I start by understanding, then give it form, apply it wherever your customer sees you, and hand you everything you need to work without me." },
    list: [
      { ar: ["أفهم", "الاستراتيجية", ["البحث ودراسة السوق", "تحليل المنافسين", "الجمهور المستهدف", "قلب العلامة وتموضعها", "عرض القيمة والرسائل", "شخصية العلامة وصوتها"]],
        en: ["Understand", "Strategy", ["Market research", "Competitor analysis", "Target audience", "Brand essence & positioning", "Value proposition & messaging", "Personality & voice"]] },
      { ar: ["أصمّم", "الهوية البصرية", ["اتجاهات بصرية (Moodboards)", "أفكار الشعار", "نظام الشعار: الرئيسي والأفقي والرمز", "الألوان والخطوط", "الأنماط والعناصر والأيقونات", "أسلوب الصور ونظام التخطيط"]],
        en: ["Design", "Visual identity", ["Visual directions (moodboards)", "Logo concepts", "Logo system: primary, horizontal, symbol", "Colour & typography", "Patterns, elements & icons", "Photography style & layout system"]] },
      { ar: ["أطبّق", "التطبيقات", ["الرقمي: الحسابات والقوالب", "المطبوعات والقرطاسية", "التسويق: العروض والإعلانات", "المكان: اللافتة والواجهة"]],
        en: ["Apply", "Applications", ["Digital: profiles & templates", "Print & stationery", "Marketing: decks & ads", "Place: signage & storefront"]] },
      { ar: ["أسلّم", "الدليل والملفات", ["دليل استخدام الهوية", "كل الملفات المفتوحة بصيغ SVG وPNG وPDF", "جلسة تسليم وشرح الاستخدام"]],
        en: ["Deliver", "Guidelines & files", ["Brand guidelines", "All open files (SVG, PNG, PDF)", "A hand-over session"]] },
    ],
  },
  packages: {
    ar: {
      k: "الباقات", t: "اختر ما يناسب مرحلتك.",
      d: "أوصيك بما يحل مشكلتك، لا بالأغلى. وإن احتجت تطبيقات أكثر أو أقل، أعدّل النطاق في عرضك الخاص.",
      note: "الأسعار معروضة بالدينار الليبي، ومرجعيتها ثابتة بالدولار الأمريكي، لذلك تتغير قيمتها بالدينار حسب سعر الدولار في السوق الليبي. للمشاريع خارج ليبيا أرسل السعر بالدولار.",
      rec: "أوصي بها لأغلب المشاريع", from: "", weeks: "المدة", cta: "اطلب عرضًا لهذه الباقة",
      more: "قارن الباقات بالتفصيل",
    },
    en: {
      k: "Packages", t: "Choose what fits your stage.",
      d: "I recommend what solves your problem, not the most expensive option. Need more or fewer applications? I adjust the scope in your own proposal.",
      note: "Prices in US dollars for projects outside Libya.",
      rec: "My usual recommendation", from: "", weeks: "Timeline", cta: "Request a proposal",
      more: "Compare packages in detail",
    },
    // Order = cheapest → priciest. The page always shows the priciest on the physical right.
    list: [
      { id: "launch", price: { ar: "7,250 د.ل", en: "$1,600" },
        ar: { t: "الانطلاقة", o: "شكل محترف من أول يوم.", who: "لمشروع جديد يحتاج شعارًا وهوية ليبدأ، ويبني الباقي لاحقًا.", w: "3 إلى 4 أسابيع",
          inc: ["هوية بصرية أساسية", "فكرة واحدة للشعار ونظامه الكامل", "الألوان والخطوط والعناصر", "3 تطبيقات أساسية", "دليل استخدام مختصر", "جولتا تعديل"] },
        en: { t: "Launch", o: "A professional look from day one.", who: "For a new business that needs a logo and identity to start, and will build the rest later.", w: "3 to 4 weeks",
          inc: ["Core visual identity", "One logo concept and its full system", "Colours, type and elements", "3 core applications", "Short brand guidelines", "2 revision rounds"] } },
      { id: "distinction", rec: true, price: { ar: "16,000 د.ل", en: "$3,500" },
        ar: { t: "التميّز", o: "علامة تُفهم وتُختار.", who: "لمشروع قائم أو جاد يريد أن يفهمه عميله ويختاره عن قناعة.", w: "6 إلى 8 أسابيع",
          inc: ["الاستراتيجية كاملة", "هوية بصرية موسّعة", "فكرتان للشعار", "6 تطبيقات", "دليل علامة كامل", "جولتا تعديل"] },
        en: { t: "Distinction", o: "A brand people understand and choose.", who: "For an established or serious business that wants customers to understand it and choose it with conviction.", w: "6 to 8 weeks",
          inc: ["Full brand strategy", "Extended visual identity", "Two logo concepts", "6 applications", "Full brand guidelines", "2 revision rounds"] } },
      { id: "leadership", price: { ar: "21,750 د.ل", en: "$4,800" },
        ar: { t: "الريادة", o: "جاهز للإطلاق في كل مكان.", who: "لمشروع يستعد لإطلاق كبير أو توسّع، ويحتاج علامته كاملة في كل نقطة تواصل.", w: "10 إلى 12 أسبوعًا",
          inc: ["الاستراتيجية كاملة", "هوية بصرية موسّعة", "3 أفكار للشعار", "12 تطبيقًا", "شعار متحرك", "دليل علامة كامل", "3 جولات تعديل"] },
        en: { t: "Leadership", o: "Launch-ready everywhere.", who: "For a business preparing a major launch or expansion that needs its brand complete at every touchpoint.", w: "10 to 12 weeks",
          inc: ["Full brand strategy", "Extended visual identity", "Three logo concepts", "12 applications", "Logo animation", "Full brand guidelines", "3 revision rounds"] } },
    ],
    compare: {
      ar: [["الاستراتيجية", "غير مشمولة", "كاملة", "كاملة"], ["الهوية البصرية", "أساسية", "موسّعة", "موسّعة"], ["أفكار الشعار", "1", "2", "3"], ["التطبيقات", "3", "6", "12"], ["دليل العلامة", "مختصر", "كامل", "كامل"], ["شعار متحرك", "—", "—", "مشمول"], ["جولات التعديل", "2", "2", "3"], ["المدة", "3–4 أسابيع", "6–8 أسابيع", "10–12 أسبوعًا"]],
      en: [["Strategy", "Not included", "Full", "Full"], ["Visual identity", "Core", "Extended", "Extended"], ["Logo concepts", "1", "2", "3"], ["Applications", "3", "6", "12"], ["Brand guidelines", "Short", "Full", "Full"], ["Logo animation", "—", "—", "Included"], ["Revision rounds", "2", "2", "3"], ["Timeline", "3–4 weeks", "6–8 weeks", "10–12 weeks"]],
    },
  },
  entry: {
    ar: { k: "قبل أن تقرر", t: "لست متأكدًا بعد؟ ابدأ بخطوة أصغر.", d: "ليست كل مشكلة تحتاج هوية جديدة. هذه الخدمات تحدد المشكلة الحقيقية وحجم التدخل المناسب قبل أن تنفق على الحل الخطأ." },
    pay: {
      ar: ["الدفع مقدّمًا بالكامل عند الحجز، عبر حوالة مصرفية أو واي باي أو إحدى طرق الدفع المتاحة.", "لا تُسترد القيمة إلا في حالة واحدة: إذا اعتذرتُ أنا عن تقديم {x}."],
      en: ["Paid in full in advance when you book, by bank transfer or another available payment method.", "The fee is refunded in one case only: if I cancel {x}."],
    },
    en: { k: "Before you decide", t: "Not sure yet? Start with a smaller step.", d: "Not every problem needs a new identity. These services define the real problem and the right size of intervention before you spend on the wrong solution." },
    list: [
      { id: "consult", main: true, price: { ar: "500 د.ل", en: "$250" },
        ar: { n: "الجلسة", t: "جلسة تشخيص العلامة", d: "جلسة ساعتين مع صاحب القرار، حضوريًا في طرابلس أو عبر الإنترنت، يتبعها تقرير من 4 إلى 6 صفحات خلال 5 أيام عمل.", plus: "تُخصم قيمتها كاملة من مشروع الهوية إذا وقّعت خلال 30 يومًا.", cta: "احجز جلسة تشخيص" },
        en: { n: "the session", t: "Brand Diagnosis Session", d: "A two-hour session with the decision maker, in Tripoli or online, followed by a 4 to 6 page report within 5 working days.", plus: "Fully credited to your identity project if you sign within 30 days.", cta: "Book a diagnosis session" } },
      { id: "audit", price: { ar: "1,200 د.ل", en: "$400" },
        ar: { n: "المراجعة", t: "مراجعة الهوية الحالية", d: "تقييم مكتوب لشعارك ونظامك البصري وحتى 5 نقاط تواصل، مع قائمة إصلاحات مرتبة حسب الأثر.", plus: "تقرير مصوّر من 8 إلى 15 صفحة خلال 7 أيام عمل.", cta: "اطلب مراجعة" },
        en: { n: "the audit", t: "Brand Audit", d: "A written review of your logo, visual system and up to 5 touchpoints, with a list of fixes ranked by impact.", plus: "An illustrated 8 to 15 page report within 7 working days.", cta: "Request an audit" } },
      { id: "workshop", price: { ar: "2,000 د.ل", en: "$650" },
        ar: { n: "الورشة", t: "ورشة التموضع", d: "نصف يوم مع فريق القرار، تنتهي بجملة تموضع ورسائل أساسية متفق عليها.", plus: "وثيقة تموضع من 6 إلى 10 صفحات خلال 7 أيام عمل. اليوم الكامل بـ 3,500 د.ل.", cta: "اطلب الورشة" },
        en: { n: "the workshop", t: "Positioning Workshop", d: "A half day with your decision team that ends with an agreed positioning statement and key messages.", plus: "A 6 to 10 page positioning document within 7 working days. Full day: $1,150.", cta: "Request the workshop" } },
    ],
  },
  terms: {
    ar: { k: "الشروط", t: "واضحة من البداية.",
      list: [["الدفع", "دفعتان: 50% عند التوقيع، و50% عند التسليم."], ["العملة", "مرجعية الأسعار ثابتة بالدولار الأمريكي، وتُحسب بالدينار حسب سعر الدولار في السوق الليبي يوم إصدار العرض."], ["الملكية", "الملفات المفتوحة والملكية كاملة لك بعد الدفعة الثانية."], ["التعديلات", "عددها واضح في كل باقة، والإضافي بـ 10% من سعر المرحلة."], ["منك", "شخص واحد للقرار، ورد خلال 3 أيام عمل."], ["غير مشمول", "الطباعة، والتصوير، وتسجيل العلامة، وتراخيص الخطوط."], ["العرض", "عرض فني ومالي مكتوب لمشروعك، صالح 14 يومًا، وعقد واضح قبل البدء."]] },
    en: { k: "Terms", t: "Clear from the start.",
      list: [["Payment", "Two payments: 50% on signing, 50% on delivery."], ["Ownership", "All open files and full ownership are yours after the second payment."], ["Revisions", "A set number in every package. Extra rounds cost 10% of that stage."], ["From you", "One decision maker, and replies within 3 working days."], ["Not included", "Printing, photography, trademark registration and font licences."], ["Proposal", "A written proposal for your project, valid for 14 days, and a clear contract before we start."]] },
  },
  steps: {
    ar: { k: "كيف نبدأ", t: "ثلاث خطوات.", list: [["مكالمة تعارف مجانية", "15 دقيقة أحدد فيها معك الخدمة الأنسب لمشروعك."], ["عرض مخصّص لمشروعك", "عرض فني ومالي مكتوب، بنطاق وسعر ومدة واضحة."], ["التوقيع ونبدأ", "توقّع العقد وتدفع النصف الأول، ونبدأ بالمرحلة الأولى."]], a: "ابدأ مشروعك" },
    en: { k: "How we start", t: "Three steps.", list: [["A free intro call", "15 minutes to find the right service for your business."], ["A proposal for your project", "A written proposal with a clear scope, price and timeline."], ["Sign and start", "You sign the contract and pay the first half, and we begin stage one."]], a: "Start your project" },
  },
  faq: {
    ar: { k: "أسئلة متكررة", t: "قبل أن تسأل.",
      list: [
        ["لماذا جلسة التشخيص مدفوعة؟", "لأنها عمل حقيقي: تحضير، وجلسة ساعتين، وتقرير مكتوب تملكه وتستطيع تنفيذه مع أي جهة. وإن قررت بناء علامتك معي خلال 30 يومًا، تُخصم قيمتها كاملة."],
        ["هل يمكن تعديل محتوى الباقة؟", "نعم. أضيف أو أحذف تطبيقات حسب حاجتك في عرضك الخاص. لا أقدّم خصومات: الميزانية الأقل تعني نطاقًا أصغر، لا جودة أقل."],
        ["ماذا أستلم في النهاية؟", "دليل استخدام الهوية، وكل الملفات المفتوحة والجاهزة بصيغ SVG وPNG وPDF، وجلسة تسليم تشرح فيها كيف يستعمل فريقك الهوية."],
        ["هل تعمل مع عملاء خارج ليبيا؟", "نعم، عن بعد. عملت مع عملاء في الخليج وأوروبا وأمريكا الشمالية، والسعر خارج ليبيا بالدولار."],
        ["هل تعمل على علامة قائمة؟", "نعم. أحافظ على ما يعرفه الناس عن علامتك وأطوّر ما يعيقها. أبدأ عادة بمراجعة الهوية أو جلسة التشخيص لتحديد حجم التدخل."],
      ] },
    en: { k: "FAQ", t: "Before you ask.",
      list: [
        ["Why is the diagnosis session paid?", "Because it is real work: preparation, a two-hour session and a written report you own and can act on with anyone. If you build your brand with me within 30 days, its full value is credited."],
        ["Can a package be adjusted?", "Yes. I add or remove applications in your own proposal. I don’t give discounts: a smaller budget means a smaller scope, not lower quality."],
        ["What do I receive at the end?", "Brand guidelines, all open, ready-to-use files (SVG, PNG, PDF) and a hand-over session on how your team uses the identity."],
        ["Do you work with clients outside Libya?", "Yes, remotely. I have worked with clients in the Gulf, Europe and North America, priced in US dollars."],
        ["Do you work on existing brands?", "Yes. I keep what people already recognise and fix what holds the brand back, usually starting with an audit or a diagnosis session."],
      ] },
  },
};

function renderOffer() {
  const L = lang, o = OFFER;
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const head = (c, cls = "") => `<p class="eyebrow eyebrow--sm">${esc(c.k)}</p><h2 class="h-lg ${cls}">${esc(c.t)}</h2>${c.d ? `<p class="lead offer__lead">${esc(c.d)}</p>` : ""}`;

  const i = o.intro[L];
  set("offerIntro", `<div class="container"><p class="eyebrow">${esc(i.k)}</p><h1 class="offer__title">${esc(i.t)}</h1><p class="lead offer__lead">${esc(i.d)}</p>
    <div class="hero__actions"><a class="btn btn--primary" href="#packages">${esc(i.a)} <i class="arr arr--down">↓</i></a><button class="btn btn--ghost" data-open-contact="consult">${t("cta.diagnose")} <i class="arr">↗</i></button></div>
    <ul class="offer__proof">${i.proof.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`);

  const s = o.stages;
  set("offerStages", `<div class="container">${head(s[L])}<ol class="stages">${s.list.map((st, n) => { const c = st[L]; return `<li class="stage"><span class="stage__n">0${n + 1} · ${esc(c[0])}</span><h3>${esc(c[1])}</h3><ul>${c[2].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></li>`; }).join("")}</ol></div>`);

  const p = o.packages, pc = p[L];
  // RTL grids place the first item on the right, so reverse in Arabic to keep the priciest on the physical right.
  const pk = L === "ar" ? [...p.list].reverse() : p.list;
  set("packages", `<div class="container">${head(pc)}<div class="pkgs">${pk.map((x) => { const c = x[L]; return `<article class="pkg${x.rec ? " pkg--rec" : ""}">
      ${x.rec ? `<span class="pkg__badge">${esc(pc.rec)}</span>` : ""}
      <h3 class="pkg__t">${esc(c.t)}</h3><p class="pkg__o">${esc(c.o)}</p>
      <strong class="pkg__price">${esc(x.price[L])}</strong>
      <p class="pkg__who">${esc(c.who)}</p>
      <ul class="pkg__inc">${c.inc.map((y) => `<li>${esc(y)}</li>`).join("")}</ul>
      <p class="pkg__w"><span>${esc(pc.weeks)}</span> ${esc(c.w)}</p>
      <button class="btn ${x.rec ? "btn--primary" : "btn--ghost"} btn--sm btn--block" data-open-contact="project" data-preselect="identity">${esc(pc.cta)} <i class="arr">↗</i></button>
    </article>`; }).join("")}</div>
    <p class="pkgs__note">${esc(pc.note)}</p>
    <details class="compare"><summary>${esc(pc.more)} <i aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 5.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg></i></summary><div class="compare__wrap"><table><thead><tr><th></th>${pk.map((x) => `<th class="${x.rec ? "is-rec" : ""}">${esc(x[L].t)}</th>`).join("")}</tr></thead><tbody>
      ${p.compare[L].map((r) => { const cells = L === "ar" ? [r[3], r[2], r[1]] : [r[1], r[2], r[3]]; const recIdx = pk.findIndex((x) => x.rec); return `<tr><th>${esc(r[0])}</th>${cells.map((v, n) => `<td class="${n === recIdx ? "is-rec" : ""}">${esc(v)}</td>`).join("")}</tr>`; }).join("")}
      <tr class="compare__price"><th>${L === "ar" ? "السعر" : "Price"}</th>${pk.map((x) => `<td class="${x.rec ? "is-rec" : ""}">${esc(x.price[L])}</td>`).join("")}</tr></tbody></table></div></details></div>`);

  const e = o.entry;
  set("offerEntry", `<div class="container">${head(e[L])}<div class="entry">${e.list.map((x) => { const c = x[L]; return `<article class="entry__card${x.main ? " entry__card--main" : ""}"><h3>${esc(c.t)}</h3><strong class="entry__price">${esc(x.price[L])}</strong><p class="entry__d">${esc(c.d)}</p><details class="entry__more"><summary>${L === "ar" ? "عرض المزيد" : "Show more"} <i aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 5.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg></i></summary><ul><li>${esc(c.plus)}</li>${e.pay[L].map((t) => `<li>${esc(t.replace("{x}", c.n))}</li>`).join("")}</ul></details><button class="btn ${x.main ? "btn--primary" : "btn--ghost"} btn--sm" data-open-contact="${x.id === "consult" ? "consult" : "project"}" data-preselect="${x.id === "consult" ? "consult" : "rebrand"}">${esc(c.cta)} <i class="arr">↗</i></button></article>`; }).join("")}</div></div>`);

  const tm = o.terms[L], st2 = o.steps[L];
  set("offerTerms", `<div class="container offer__split"><div>${head(tm)}<dl class="terms">${tm.list.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl></div>
    <div>${head(st2)}<ol class="steps">${st2.list.map((r, n) => `<li><span>${n + 1}</span><div><b>${esc(r[0])}</b><p>${esc(r[1])}</p></div></li>`).join("")}</ol><button class="btn btn--primary" data-open-contact="project">${esc(st2.a)} <i class="arr">↗</i></button></div></div>`);

  const f = o.faq[L];
  set("offerFaq", `<div class="container">${head(f)}<div class="faq">${f.list.map((r) => `<details><summary>${esc(r[0])}<i>+</i></summary><p>${esc(r[1])}</p></details>`).join("")}</div></div>`);
}
renderOffer();
