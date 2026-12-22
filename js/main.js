/* =========================================================
   Issa Altabbal — Website script
   ---------------------------------------------------------
   1) Edit CONFIG below to connect the contact forms and socials.
   2) Edit DATA to change projects, services, testimonials…
   ========================================================= */

const CONFIG = {
  // Where "Send Request" goes. Put a Formspree / Getform / Basin endpoint here
  // (e.g. "https://formspree.io/f/xxxxxxx") to receive submissions by email automatically.
  // If left empty, the visitor gets buttons to send the request by Email or WhatsApp instead.
  formEndpoint: "",
  // Web3Forms access key (free, from web3forms.com). When set, every request is emailed to you automatically.
  web3formsKey: "6799771b-2e85-4d53-b710-5b24639f64cb",
  // Latest Instagram posts: paste the JSON feed URL from behold.so here (e.g. "https://feeds.behold.so/XXXX").
  // Empty = the section shows a "Follow on Instagram" link instead of posts.
  // CRM (Google Sheets via Apps Script): paste the Web app URL ending in /exec. Empty = forms with data-crm fall back to email (Web3Forms).
  crmUrl: "",
  instagramFeed: "https://feeds.behold.so/Ymdl2LqyLMOvfrWDpQab",
  instagramProfile: "https://www.instagram.com/issa.altabbal/",
  email: "",              // e.g. "hello@yourdomain.com"
  whatsapp: "218918667616",           // international format, digits only, e.g. "9627XXXXXXXX"
  socials: {
    instagram: "https://www.instagram.com/issa.altabbal/",
    behance: "https://www.behance.net/issaaltabbal",
    linkedin: "",
    whatsapp: "",         // auto-filled from CONFIG.whatsapp if empty
  },
};

/* ---------------------------------------------------------
   CONTENT
   --------------------------------------------------------- */
const ICONS = {
  strategy: '<svg viewBox="0 0 52 52" fill="none" stroke="#f9c62f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="44" height="34" rx="3" fill="rgba(249,198,47,.15)"/><path d="M10 34c6 0 6-10 14-10s8-8 16-8" stroke-dasharray="3 4"/><path d="m11 14 6 6M17 14l-6 6M35 30l6 6M41 30l-6 6"/><circle cx="40" cy="16" r="3" fill="#f9c62f"/><path d="M14 42v6M38 42v6"/></svg>',
  identity: '<svg viewBox="0 0 52 52" fill="none" stroke="#f9c62f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14V6h8M40 6h8v8M48 38v8h-8M12 46H4v-8"/><path d="M8 26s7-12 18-12 18 12 18 12-7 12-18 12S8 26 8 26Z" fill="rgba(249,198,47,.15)"/><circle cx="26" cy="26" r="7"/><path d="m22 26 4-4 4 4-4 4z" fill="#f9c62f"/></svg>',
  rebrand: '<svg viewBox="0 0 52 52" fill="none" stroke="#f9c62f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="34" width="9" height="12" fill="rgba(249,198,47,.25)"/><rect x="21" y="26" width="9" height="20" fill="rgba(249,198,47,.45)"/><rect x="36" y="18" width="9" height="28" fill="#f9c62f"/><path d="M6 26 18 16l8 5L44 6"/><path d="M36 6h8v8"/></svg>',
  packaging: '<svg viewBox="0 0 52 52" fill="none" stroke="#f9c62f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h12v26H7zM25 12h8v6l4 4v24H21V22l4-4z" fill="rgba(249,198,47,.2)"/><path d="M37 26h9v20h-9" fill="#f9c62f"/><path d="M9 14h8v6H9zM25 30h12"/></svg>',
  campaign: '<svg viewBox="0 0 52 52" fill="none" stroke="#f9c62f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h40v12H6z" fill="rgba(249,198,47,.2)"/><path d="M10 8V4M18 8V4M26 8V4M34 8V4M42 8V4"/><path d="M8 46c0-14 10-22 24-22h14M8 40c0-10 8-16 18-16M14 46c0-10 8-16 18-16h14M20 46c0-6 6-10 12-10h14"/></svg>',
  consult: '<svg viewBox="0 0 52 52" fill="none" stroke="#f9c62f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="10" r="5" fill="rgba(249,198,47,.3)"/><circle cx="37" cy="10" r="5" fill="#f9c62f"/><path d="M8 34V22a7 7 0 0 1 14 0v6M30 28v-6a7 7 0 0 1 14 0v12"/><path d="M4 34h44M12 34v12M40 34v12M22 40h8" /></svg>',
};

const RECEIVE_ICONS = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 2 7 9l5 13 5-13z"/><path d="M7 9h10M12 2v7"/><circle cx="12" cy="22" r=".5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
];

const DATA = {
  // Interactive map — x/y = % position on assets/img/map.png, count = projects delivered there.
  // Add a country: copy a line, set its position, names and count.
  map: [
    { x: 51.6, y: 39.6, count: 100, home: true, en: ["Libya", "Home base · North Africa"], ar: ["ليبيا", "المقر الرئيسي · شمال أفريقيا"] },
    { x: 60.1, y: 44.5, count: 5, en: ["United Arab Emirates", "The Gulf"], ar: ["الإمارات", "الخليج العربي"] },
    { x: 48.7, y: 27.3, count: 1, en: ["France", "Europe"], ar: ["فرنسا", "أوروبا"] },
    { x: 18, y: 31.5, count: 2, en: ["United States", "North America"], ar: ["الولايات المتحدة", "أمريكا الشمالية"] },
    // Added 2026-12-01 from Issa's list. No project count given yet: leave count out (the card then shows the country only).
    { x: 46.8, y: 31.2, count: 1, en: ["Spain", "Europe"], ar: ["إسبانيا", "أوروبا"] },
    { x: 47.4, y: 23.6, count: 2, en: ["United Kingdom", "Europe"], ar: ["بريطانيا", "أوروبا"] },
    { x: 57.8, y: 35.6, en: ["Iraq", "Middle East"], ar: ["العراق", "الشرق الأوسط"] },
    { x: 19.5, y: 20.5, en: ["Canada", "North America"], ar: ["كندا", "أمريكا الشمالية"] },
    { x: 51.2, y: 17.5, count: 1, en: ["Sweden", "Europe"], ar: ["السويد", "أوروبا"] },
    { x: 52.6, y: 33.3, count: 2, en: ["Malta", "Europe"], ar: ["مالطا", "أوروبا"] },
  ],
  clients: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"],
  partners: [
    { img: "p1", name: "Legacy" }, { img: "p2", name: "Sumuw" }, { img: "p3", name: "Toucan Studio" },
    { img: "p4", name: "iWings" }, { img: "p5", name: "Nitro" }, { img: "p6", name: "Dana" },
  ],
// "The real problem" — three signs a business has outgrown its brand
problems: [
  { en: ["Your business evolved. Your identity didn’t.", "You’ve grown, added services and reached bigger clients — but your brand still looks like the day you started."],
    ar: ["مشروعك تطوّر… وهويتك بقيت كما هي", "كبرت، وأضفت خدمات، ووصلت لعملاء أكبر، لكن علامتك ما زالت تشبه يوم البداية."] },
  { en: ["Clients compare you on price, not value.", "When your brand doesn’t show your real level, people judge you by the cheapest offer in the market."],
    ar: ["عملاؤك يقارنونك بالسعر لا بالقيمة", "عندما لا تعكس علامتك مستواك الحقيقي، يقيسك الناس بأرخص عرض في السوق."] },
  { en: ["Every touchpoint says something different.", "Your page, your store, your profile and your packaging each tell a different story — so none of them builds trust."],
    ar: ["كل منصة تقول شيئاً مختلفاً", "صفحتك ومحلك وملفك التعريفي وتغليفك… كل واحد يحكي قصة مختلفة، فلا يبني أيٌّ منها الثقة."] },
],
// "How I think" chain
chain: [
  { en: ["Better Thinking", "Understand the business and the real problem first."], ar: ["تفكير أفضل", "أفهم المشروع والمشكلة الحقيقية أولاً."] },
  { en: ["Better Decisions", "Positioning, priorities and direction — chosen on purpose."], ar: ["قرارات أفضل", "تموضع وأولويات واتجاه… أختارها معك عن قصد."] },
  { en: ["Better Brands", "A clear identity system that reflects your real strength."], ar: ["علامات أقوى", "نظام هوية واضح يعكس قوتك الحقيقية."] },
  { en: ["Better Businesses", "More trust, better clients and room to grow."], ar: ["أعمال أفضل", "ثقة أكبر، وعملاء أنسب، ومساحة للنمو."] },
],
// Main service paths. Prices: Arabic version = Libya (LYD), English version = international (USD).
paths: [
  { id: "identity", main: true,
    en: { k: "You’re starting something new", t: "Build a New Brand", d: "I build your brand on clear decisions: strategy, visual identity and a system that grows with you.", price: "From $1,600" },
    ar: { k: "تبدأ مشروعاً جديداً", t: "بناء علامة جديدة", d: "أبني علامتك على قرارات واضحة: استراتيجية، وهوية بصرية، ونظام يكبر مع مشروعك.", price: "تبدأ من 7,250 د.ل" } },
  { id: "rebrand", main: true,
    en: { k: "Your business outgrew its brand", t: "Develop an Existing Brand", d: "I keep what people already recognise and fix what holds you back: audit, repositioning and a rebuilt identity.", price: "Custom scope & quote" },
    ar: { k: "مشروعك سبق علامته", t: "تطوير علامة قائمة", d: "أحافظ على ما يعرفه الناس عنك، وأصلح ما يعيقك: تدقيق، وإعادة تموضع، وإعادة بناء للهوية.", price: "نطاق وسعر مخصّصان" } },
  { id: "consult",
    en: { k: "You’re not sure yet", t: "Diagnosis Session", d: "A paid, focused session and the safest first step. Not every problem needs a new design: I define the real problem and the right direction with you before anything is designed.", price: "$250 per session" },
    ar: { k: "لست متأكداً بعد", t: "جلسة تشخيص", d: "جلسة مدفوعة ومركّزة، وهي أقل الخطوات مخاطرة للبداية. ليست كل مشكلة تحتاج تصميماً جديداً: أحدد معك المشكلة الحقيقية والاتجاه الصحيح قبل أي تصميم.", price: "500 د.ل للجلسة" } },
  { id: "campaign",
    en: { k: "You have an event coming", t: "Event & Conference Identity", d: "Complete visual identities for events and conferences, from key visual to every printed and digital asset.", price: "Custom scope & quote" },
    ar: { k: "لديك فعالية قادمة", t: "هوية الفعاليات والمؤتمرات", d: "هويات متكاملة للفعاليات والمؤتمرات، من التصميم الرئيسي حتى كل المطبوعات والمواد الرقمية.", price: "نطاق وسعر مخصّصان" } },
],
fit: {
  yes: {
    en: ["Run an established business whose look doesn’t match its real strength", "Are starting a project and see your brand as an investment, not a cost", "Make decisions and are ready to invest in growth", "Value strategic thinking, not the number of design files"],
    ar: ["لديك مشروع قائم وناجح، لكن ظهوره لا يعكس قوته الحقيقية", "تبدأ مشروعاً وتعرف أن العلامة استثمار وليست تكلفة", "صاحب قرار ومستعد للاستثمار في نمو مشروعك", "تقدّر التفكير الاستراتيجي، لا عدد ملفات التصميم"],
  },
  no: {
    en: ["Just need “a quick logo” and nothing more", "Compare offers by price and file count only", "Aren’t ready to collaborate or make decisions"],
    ar: ["تحتاج «لوجو وخلاص» فقط", "تقارن العروض بالسعر وعدد الملفات فقط", "غير مستعد للتعاون أو لاتخاذ القرار"],
  },
},
  services: [
    { id: "strategy", icon: "strategy",
      en: { t: "Brand Strategy", d: "Defining brand positioning, direction, messaging, and personality to create a stronger and more focused brand presence.",
        long: "Strategy is the foundation everything else stands on. Together we define who the brand is for, what it stands for, and how it should sound — so every design decision has a reason behind it.",
        list: ["Brand positioning", "Audience & competitor research", "Brand personality & tone of voice", "Messaging framework", "Naming direction", "Brand story"] },
      ar: { t: "استراتيجية العلامة", d: "تحديد تموضع العلامة واتجاهها ورسائلها وشخصيتها لبناء حضور أقوى وأكثر تركيزاً.",
        long: "الاستراتيجية هي الأساس الذي يقوم عليه كل شيء. نحدد معاً لمن العلامة، وبماذا تؤمن، وكيف تتحدث — ليكون لكل قرار تصميمي سبب واضح.",
        list: ["تموضع العلامة", "دراسة الجمهور والمنافسين", "شخصية العلامة ونبرة الصوت", "إطار الرسائل", "اتجاه التسمية", "قصة العلامة"] } },
    { id: "identity", icon: "identity",
      en: { t: "Brand Identity Design", d: "Building complete visual identity systems including logos, typography, color systems, and brand assets that create consistency across every touchpoint.",
        long: "A complete visual system built to be recognised and to scale — from the logo to the smallest touchpoint, all governed by clear guidelines.",
        list: ["Logo & variations", "Color system", "Typography", "Graphic elements & patterns", "Brand guidelines", "Stationery & applications"] },
      ar: { t: "تصميم الهوية البصرية", d: "بناء أنظمة هوية بصرية متكاملة تشمل الشعار والخطوط والألوان وعناصر العلامة لتحقيق الاتساق في كل نقطة تواصل.",
        long: "نظام بصري متكامل يسهل تذكّره وقابل للتوسع — من الشعار حتى أصغر نقطة تواصل، وفق دليل استخدام واضح.",
        list: ["الشعار ونسخه", "نظام الألوان", "الخطوط", "العناصر الجرافيكية والأنماط", "دليل الهوية", "المطبوعات والتطبيقات"] } },
    { id: "rebrand", icon: "rebrand",
      en: { t: "Rebranding", d: "Repositioning and rebuilding existing brands so they match where the business is today, not where it started.",
        long: "When a business outgrows its brand, a rebrand closes the gap. I keep the equity that matters and modernise everything that holds the brand back.",
        list: ["Brand audit", "Repositioning", "Identity refresh or redesign", "Transition plan", "Updated guidelines", "Launch assets"] },
      ar: { t: "إعادة بناء العلامة", d: "إعادة تموضع العلامات القائمة وبنائها لتعكس ما وصل إليه المشروع اليوم، لا ما كان عليه في البداية.",
        long: "عندما يتجاوز النشاط علامته، تأتي إعادة البناء لسد الفجوة؛ أحافظ على ما له قيمة وأطوّر كل ما يعيق العلامة.",
        list: ["تدقيق العلامة", "إعادة التموضع", "تحديث أو إعادة تصميم الهوية", "خطة الانتقال", "دليل هوية محدّث", "مواد الإطلاق"] } },
    { id: "packaging", icon: "packaging",
      en: { t: "Packaging Design", d: "Designing packaging systems that strengthen product perception, shelf presence, and overall brand experience.",
        long: "Packaging is often the first physical moment with a brand. I design systems that stand out on the shelf and stay consistent across a whole product range.",
        list: ["Packaging system", "Label design", "Product range architecture", "Mockups & 3D previews", "Print-ready files", "Supplier coordination"] },
      ar: { t: "تصميم التغليف", d: "تصميم أنظمة تغليف تعزز صورة المنتج وحضوره على الرف وتجربة العلامة بالكامل.",
        long: "التغليف غالباً أول لقاء ملموس مع العلامة. أصمم أنظمة تبرز على الرف وتبقى متسقة عبر خط المنتجات كاملاً.",
        list: ["نظام التغليف", "تصميم الملصقات", "هيكلة خط المنتجات", "نماذج ومعاينات ثلاثية الأبعاد", "ملفات جاهزة للطباعة", "التنسيق مع المورّدين"] } },
    { id: "campaign", icon: "campaign",
      en: { t: "Campaign Design", d: "Unified campaigns that carry one clear idea across digital and print.",
        long: "One idea, expressed consistently across every channel — campaigns that look like the brand and are built to be remembered.",
        list: ["Campaign concept", "Key visual", "Social media kit", "Outdoor & print", "Motion-ready assets", "Launch rollout"] },
      ar: { t: "تصميم الحملات", d: "حملات موحّدة تحمل فكرة واحدة واضحة عبر المنصات الرقمية والمطبوعة.",
        long: "فكرة واحدة تُقدَّم باتساق عبر كل القنوات — حملات تشبه العلامة ومصممة لتبقى في الذاكرة.",
        list: ["فكرة الحملة", "التصميم الرئيسي", "حزمة السوشال ميديا", "اللوحات الخارجية والمطبوعات", "مواد جاهزة للموشن", "خطة الإطلاق"] } },
    { id: "consult", icon: "consult",
      en: { t: "Consulting & Workshops", d: "Practical branding consultations and educational workshops tailored for businesses, entrepreneurs, and creative teams.",
        long: "Hands-on sessions that give founders and teams clarity — whether you need a second opinion on your brand or want your team to think strategically about design.",
        list: ["1:1 brand consultation", "Brand health check", "Team workshops", "Design-team mentoring", "Strategy sessions", "Action plan"] },
      ar: { t: "الاستشارات وورش العمل", d: "استشارات عملية في بناء العلامات وورش تعليمية مصممة للشركات ورواد الأعمال والفرق الإبداعية.",
        long: "جلسات عملية تمنح المؤسسين والفرق وضوحاً — سواء احتجت رأياً ثانياً في علامتك أو أردت أن يفكر فريقك استراتيجياً في التصميم.",
        list: ["استشارة فردية", "فحص صحة العلامة", "ورش عمل للفرق", "إرشاد فرق التصميم", "جلسات استراتيجية", "خطة عمل"] } },
  ],
// Projects — taken from the Behance portfolio (https://www.behance.net/issaaltabbal).
// cat: identity | rebrand | logos | type
// img = local file in assets/work/ (without .jpg) OR src = full image URL. behance = project link.
// Optional case-study fields inside en/ar: problem, decision, result — shown in the project window when filled.
projects: [
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/3f4c7c256259211.Y3JvcCwyNzEwLDIxMjAsNzMxLDEyMA.png", cat: "rebrand", tags: ["Identity Refresh"], behance: "https://www.behance.net/gallery/256259211/LNET-Brand-Identity-Refresh",
    en: { t: "LNET | Brand Identity Refresh", c: "LNET", d: "A visual identity refresh for LNET: keeping the recognition the brand already had, refining the logo geometry, and building a more consistent, scalable system for digital and physical use." },
    ar: { t: "LNET | تحديث الهوية البصرية", c: "LNET", d: "تحديث للهوية البصرية لشركة LNET: الحفاظ على ما بنته العلامة من تعرّف لدى جمهورها، مع ضبط هندسة الشعار وبناء نظام بصري أكثر اتساقاً وقابلية للتوسع في التطبيقات الرقمية والمطبوعة." } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/8c9e42244741001.Y3JvcCwyNzExLDIxMjEsNjUxLDEyMA.png", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/244741001/Wedding-Photography-Brand-Identity-Hanan-Esbaga",
    en: { t: "Hanan Esbaga | Wedding Photography Identity", c: "Hanan Esbaga", d: "Identity for a wedding photography brand built on love as timeless visual storytelling. A custom Arabic logotype for “Hanan”, a symbol of two hummingbirds with a lily for purity and union, and a Moroccan-Islamic frame for cultural depth." },
    ar: { t: "Hanan Esbaga | هوية تصوير أعراس", c: "Hanan Esbaga", d: "هوية لعلامة تصوير أعراس تقوم على فكرة الحب كقصة بصرية خالدة: شعار كتابي عربي مخصص لاسم «حنان»، ورمز يجمع طائرَي طنّان وزهرة زنبق تعبيراً عن النقاء والارتباط، وإطار مغربي إسلامي يضيف عمقاً ثقافياً." } },
  { img: "f7", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/242917067/Branding-Visual-Identity-O2-Gym",
    en: { t: "O2 Gym | Branding & Visual Identity", c: "IWINGS X Issa", d: "A complete identity system for a fitness brand built around oxygen, energy and renewal: a structured visual language designed to work consistently in the gym and online, and to last beyond short-term trends." },
    ar: { t: "O2 Gym | العلامة والهوية البصرية", c: "IWINGS X Issa", d: "نظام هوية متكامل لعلامة لياقة بدنية مبنية على فكرة الأكسجين والطاقة والتجدد: لغة بصرية منظمة تعمل باتساق في المكان وعلى المنصات الرقمية، ولا ترتبط بموضة عابرة." } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/ef3e3f225413355.Y3JvcCwxMDA3LDc4OCwwLDA.png", cat: "rebrand", tags: ["Rebrand"], behance: "https://www.behance.net/gallery/225413355/Falso-Rebrand-Brand-Guidelines",
    en: { t: "Falso | Rebrand & Brand Guidelines", c: "Falso", d: "Rebrand and brand guidelines for Falso, a Libyan digital research platform that monitors the quality of journalistic content, tracks hate speech and incitement, and fights misinformation. It began in 2019 as an initiative of the Libyan Center for Freedom of the Press." },
    ar: { t: "فالصو | إعادة بناء العلامة ودليل الهوية", c: "Falso", d: "إعادة بناء العلامة ودليل الهوية لمنصة «فالصو»، منصة بحثية رقمية ليبية ترصد جودة المحتوى الصحفي وخطاب الكراهية والتحريض، وتكافح الشائعات والمعلومات المضللة. بدأت عام 2019 كمبادرة من المركز الليبي لحرية الصحافة." } },
  { img: "c3", cat: "identity", tags: ["UAE"], behance: "https://www.behance.net/gallery/178020671/MarchiRoma-Brand-Identity",
    en: { t: "Marchi Roma | Luxury Identity & Stationery", c: "IWINGS X Issa", d: "A luxury identity for the Marchi Roma store that combines classic and modern elements: refined lettering in a gold tone and a palette led by elegant violet." },
    ar: { t: "Marchi Roma | هوية فاخرة ومطبوعات", c: "IWINGS X Issa", d: "هوية فاخرة لمتجر Marchi Roma تجمع بين العناصر الكلاسيكية والحديثة: حروف أنيقة بلون ذهبي، ولوحة ألوان يقودها البنفسجي." } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/f8b2bc219669035.Y3JvcCwyMTUyLDE2ODMsNTMsNTcw.png", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/219669035/Chline-glasses-brand-identity",
    en: { t: "Chéline | Eyewear Brand Identity", c: "Chéline", d: "Brand identity for Chéline, a glasses brand. See the full identity on Behance." },
    ar: { t: "Chéline | هوية علامة نظارات", c: "Chéline", d: "هوية بصرية لعلامة النظارات Chéline. شاهد الهوية كاملة على بيهانس." } },
  { img: "f5", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/205611459/Itizan-Brand-Identity",
    en: { t: "Itizan | Brand Identity & Merchandise", c: "IWINGS X Issa", d: "Itizan is a platform for psychological and emotional balance. It offers services and tools that support mental health and help people build a more balanced, stable life." },
    ar: { t: "إتزان | هوية بصرية ومنتجات", c: "IWINGS X Issa", d: "إتزان منصة متخصصة في تعزيز التوازن النفسي والروحي، تقدّم خدمات وأدوات تدعم الصحة النفسية وتساعد الأفراد على بناء حياة متوازنة ومستقرة." } },
  { img: "f1", cat: "rebrand", tags: ["Rebrand"], behance: "https://www.behance.net/gallery/202477987/Rebranding-for-Switch",
    en: { t: "Switch | Rebrand & Campaign", c: "IWINGS X Issa", d: "A rebranding project for Switch, with its campaign visuals. See the full project on Behance." },
    ar: { t: "Switch | إعادة بناء العلامة وحملة", c: "IWINGS X Issa", d: "مشروع إعادة بناء علامة Switch مع تصاميم حملتها. شاهد المشروع كاملاً على بيهانس." } },
  { img: "f2", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/226579325/Future-wave-Brand-Identity",
    en: { t: "Future Wave | Brand Identity", c: "IWINGS X Issa", d: "Brand identity for Future Wave. See the full identity on Behance." },
    ar: { t: "Future Wave | هوية بصرية", c: "IWINGS X Issa", d: "هوية بصرية لـ Future Wave. شاهد الهوية كاملة على بيهانس." } },
  { img: "f4", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/219584867/Skills-Lab-Brand-Identity",
    en: { t: "Skills Lab | Brand Identity", c: "IWINGS X Issa", d: "Brand identity for Skills Lab. See the full identity on Behance." },
    ar: { t: "Skills Lab | هوية بصرية", c: "IWINGS X Issa", d: "هوية بصرية لـ Skills Lab. شاهد الهوية كاملة على بيهانس." } },
  { img: "f8", cat: "identity", tags: ["Visual Identity"], behance: "https://www.behance.net/gallery/178042879/Visual-Identity-Design-for-Vision-team",
    en: { t: "Vision Team | Visual Identity", c: "IWINGS X Issa", d: "A simple linear identity for Vision Team: an orange wordmark for energy, supported by black and grey for a professional tone, with clean sans-serif type." },
    ar: { t: "Vision Team | هوية بصرية", c: "IWINGS X Issa", d: "هوية خطية بسيطة لفريق Vision: شعار كتابي باللون البرتقالي يعبّر عن الحماس والطاقة، يدعمه الأسود والرمادي لنبرة مهنية، مع خطوط بسيطة بلا زوائد." } },
  { img: "f6", cat: "identity", tags: ["Personal Brand"], behance: "https://www.behance.net/gallery/215155011/personal-branding",
    en: { t: "Issa Altabbal | Personal Brand", c: "Issa Altabbal", d: "The identity of my own personal brand. See the full project on Behance." },
    ar: { t: "عيسى الطبال | العلامة الشخصية", c: "Issa Altabbal", d: "هوية علامتي الشخصية. شاهد المشروع كاملاً على بيهانس." } },
  { img: "f3", cat: "identity", tags: ["UAE"],
    en: { t: "Brand Guidelines System", c: "IWINGS X Issa" }, ar: { t: "نظام دليل الهوية", c: "IWINGS X Issa" } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/f413e6215584829.Y3JvcCw4MDgsNjMyLDAsMA.png", cat: "logos", tags: ["Logo Design"], behance: "https://www.behance.net/gallery/215584829/Libyan-Logofolio-2024",
    en: { t: "Libyan Logofolio 2024", c: "Collective project", d: "An annual collective project, published on Behance, that showcases logo designs by Libyan designers to highlight local talent and encourage collaboration in the design community." },
    ar: { t: "معرض الشعارات الليبي 2024", c: "مشروع جماعي", d: "مشروع جماعي سنوي يُنشر على بيهانس، يعرض شعارات صممها مصممون ليبيون، بهدف إبراز المواهب الليبية وتعزيز التعاون وتبادل الخبرات بين المصممين." } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/787976187780011.Y3JvcCw4MDgsNjMyLDAsMA.png", cat: "logos", tags: ["Logo Design"], behance: "https://www.behance.net/gallery/187780011/Libyan-Logofolio-2023",
    en: { t: "Libyan Logofolio 2023", c: "Collective project", d: "The 2023 edition of the annual collection of logo designs by Libyan designers." },
    ar: { t: "معرض الشعارات الليبي 2023", c: "مشروع جماعي", d: "نسخة 2023 من التجميعة السنوية لشعارات صممها مصممون ليبيون." } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/17ad02110458329.Y3JvcCw4MDgsNjMyLDAsMA.png", cat: "logos", tags: ["Logo Design"], behance: "https://www.behance.net/gallery/110458329/Libyan-Logofolio-2020",
    en: { t: "Libyan Logofolio 2020", c: "Collective project", d: "The 2020 edition of the annual collection of logo designs by Libyan designers." },
    ar: { t: "معرض الشعارات الليبي 2020", c: "مشروع جماعي", d: "نسخة 2020 من التجميعة السنوية لشعارات صممها مصممون ليبيون." } },
  { src: "https://mir-s3-cdn-cf.behance.net/projects/808/fcb88494922581.5e8b275c1d0d0.png", cat: "type", tags: ["Typography"], behance: "https://www.behance.net/gallery/94922581/_",
    en: { t: "Hurriya | Arabic Typography Experiment", c: "Personal experiment", d: "An Arabic typography experiment on the word «حرية» (freedom)." },
    ar: { t: "حرية | تجربة تايبوغرافي عربي", c: "تجربة شخصية", d: "تجربة في التايبوغرافي العربي على كلمة «حرية»." } },
],
// Case studies: p = index in projects. Fill before / decision / after from real facts only.
// Empty fields are hidden on the site. TODO(Issa): supply the missing parts listed in each entry.
cases: [
  { slug: "lnet", p: 0, // LNET — from the Behance project (competition brief): overview, design challenge, strategy, logo evolution
    en: { before: "LNET is the largest private internet service provider in Libya by geographic reach and infrastructure. Its logo had earned strong recognition over years of use, thanks to its simplicity, its angled, dynamic shapes and a distinctive wordmark. But the colours and overall design felt dated for a modern technology brand, the thickness, angles and spacing of the letters were inconsistent, some letters lacked balance, the logo lost clarity at small sizes, and there was no visual system beyond the wordmark.",
          decision: "This was my entry to a competition brief for refreshing LNET’s identity. I chose to refine rather than redesign, because the recognition the brand had built was its strongest asset. I rebuilt the logo on a more precise geometric system, adjusting thicknesses, angles and letter spacing for better balance and legibility, and made sure it stays clear from small digital icons to large billboards. Then I built a full identity system around it, from colour and typography to a graphic language and guidelines, so the brand stays consistent at every touchpoint.", after: "" },
    ar: { before: "LNET هي أكبر مزوّد خاص لخدمة الإنترنت في ليبيا من حيث الانتشار الجغرافي وحجم البنية التحتية. شعارها بنى حضوراً قوياً عبر سنوات من الاستخدام، بفضل بساطته وأشكاله المائلة التي تمنحه الحركة والطابع التقني، وكتابته المميزة. لكن الألوان والتصميم العام بدت قديمة مقارنة بالعلامات التقنية الحديثة، وكانت هناك عدم اتساق في سماكة الحروف وزواياها والمسافات بينها، وبعض الحروف تحتاج توازناً أفضل، والشعار يفقد وضوحه في الأحجام الصغيرة، ولا يوجد نظام بصري يتجاوز الكلمة نفسها.",
          decision: "كان هذا مشاركتي في مسابقة لتحديث هوية LNET. اخترت التطوير لا إعادة التصميم، لأن التعرّف الذي بنته العلامة هو أقوى ما تملكه. أعدت بناء الشعار على نظام هندسي أدق، وضبطت السماكات والزوايا والمسافات بين الحروف لتوازن ووضوح أفضل، وتأكدت أنه يبقى واضحاً من أيقونات التطبيقات الصغيرة حتى اللوحات الكبيرة. ثم بنيت حوله نظام هوية متكاملاً، من الألوان والخطوط إلى اللغة الجرافيكية ودليل الاستخدام، لتبقى العلامة متسقة في كل نقطة تواصل.", after: "" } },
  { slug: "itizan", p: 6, // Itizan — from the Behance project page + the Itizan team manager's review
  en: { before: "In Libya, seeking psychological help still carries a stigma: people who look for treatment are often labelled as “crazy”. Itizan, a platform for psychological and emotional balance, needed an identity that breaks this stereotype.",
        decision: "I had a personal experience with Itizan, and I wanted to make a change in my own community, so I approached this identity as a visual answer to the stigma around mental health and a way to raise awareness of it. The result is a warm, approachable identity. Feelings people face every day, such as anger, sadness and frustration, became friendly characters that speak to them directly. The logo is built from figures of people forming the word “Itizan”: balanced at first glance, yet every letter has its own character, because no one is perfectly balanced. The dots are feeling-characters placed in balance above the letters: the platform helps people understand their feelings and deal with them.",
        after: "In the words of Itizan’s team manager, the identity became a true reflection of their mental-health awareness mission and strengthened their connection with their audience." },
  ar: { before: "في ليبيا ما زال طلب المساعدة النفسية يحمل وصمة، فكثيراً ما يُوصف من يطلب العلاج بأنه «مجنون». ومنصة إتزان، المتخصصة في التوازن النفسي، احتاجت هوية تكسر هذه الصورة النمطية.",
        decision: "كانت لي تجربة شخصية مع إتزان، وكنت أريد أن أصنع تغييراً في مجتمعي، فقدّمت هذه الهوية كحلّ بصري لوصمة العار المرتبطة بالصحة النفسية، ولزيادة الوعي بها. والنتيجة هوية دافئة وقريبة من الناس. المشاعر التي يعيشها الناس يومياً، كالغضب والحزن والإحباط، صارت شخصيات ودودة تخاطبهم مباشرة. والشعار مكوّن من أشكال تمثّل أشخاصاً تشكّل كلمة «إتزان»: يبدو متوازناً للوهلة الأولى، لكن لكل حرف طابعه الخاص، لأنه لا يوجد شخص متوازن بشكل مثالي. والنقاط شخصيات ترمز للمشاعر مرتبة بتوازن فوق الحروف، فالمنصة تساعد الأفراد على فهم مشاعرهم والتعامل معها.",
        after: "بكلمات مديرة فريق إتزان: صارت الهوية انعكاساً حقيقياً لرسالتهم في التوعية بالصحة النفسية، وعزّزت تواصلهم مع جمهورهم." } },
  { slug: "hanan", p: 1, // Hanan Esbaga — case written from Issa's own account (2026-12-01)
    en: { before: "Hanan is a creative person who loves colour and loves life, and the hummingbird says a lot about her personality. Her wedding photography brand needed an identity that carries that character.",
          decision: "I used the hummingbird to express marriage as a sacred bond. The arch in the background is a Moroccan ornament, a nod to Hanan’s pride in her Moroccan roots. I drew the Arabic logotype from scratch so it carries the joy of a wedding in a refined, rich way, and I built its concept from the English “Esbaga” wordmark, so the Arabic and English versions work as one.", after: "" },
    ar: { before: "حنان إنسانة مبدعة، تحب الألوان وتحب الحياة، والطائر الطنّان يعبّر كثيراً عن شخصيتها. وعلامتها في تصوير الأعراس احتاجت هوية تحمل هذه الشخصية.",
          decision: "استخدمت الطائر الطنّان لأعبّر به عن الزواج كرابطة مقدسة. والقوس في الخلفية زخرفة مغربية، اعتزازاً من حنان بأصلها المغربي. ورسمت الخط العربي من الصفر ليوصل بهجة الزفاف بطريقة راقية وثرية، وأخذت فكرته من الشعار الإنجليزي لكلمة «Esbaga»، لتكون النسختان العربية والإنجليزية متكاملتين.", after: "" } },
  { slug: "falso", p: 3, hidden: true, // Falso — TODO: why the rebrand was needed, and what changed after it
    en: { before: "Falso started in 2019 as an initiative of the Libyan Center for Freedom of the Press, monitoring journalistic content, hate speech and misinformation in Libyan media.",
          decision: "A rebrand with full brand guidelines, giving the platform one clear identity for its research and public-awareness work.", after: "" },
    ar: { before: "بدأت «فالصو» عام 2019 كمبادرة من المركز الليبي لحرية الصحافة، لرصد المحتوى الصحفي وخطاب الكراهية والمعلومات المضللة في الإعلام الليبي.",
          decision: "إعادة بناء العلامة مع دليل هوية كامل، لتحصل المنصة على هوية واحدة واضحة لعملها البحثي والتوعوي.", after: "" } },
],
featured: [0, 1, 2, 3, 4, 5, 6, 7],
collab: [7, 8, 4, 12, 6, 2],
  process: [
    { en: ["Discovery", "Understanding the brand, goals, audience, and business direction before starting the creative process."], ar: ["الاستكشاف", "فهم العلامة والأهداف والجمهور واتجاه العمل قبل بدء العملية الإبداعية."] },
    { en: ["Strategy", "Defining positioning, visual direction, and the strategic foundation behind the identity."], ar: ["الاستراتيجية", "تحديد التموضع والاتجاه البصري والأساس الاستراتيجي للهوية."] },
    { en: ["Design", "Creating concepts, visual systems, typography, colors, and identity applications."], ar: ["التصميم", "ابتكار المفاهيم والأنظمة البصرية والخطوط والألوان وتطبيقات الهوية."] },
    { en: ["Refinement", "Reviewing, improving, and refining the identity to ensure clarity and consistency."], ar: ["التحسين", "مراجعة الهوية وتطويرها وصقلها لضمان الوضوح والاتساق."] },
    { en: ["Delivery", "Preparing and delivering final assets professionally for both digital and print usage."], ar: ["التسليم", "تجهيز الملفات النهائية وتسليمها باحترافية للاستخدام الرقمي والمطبوع."] },
    { en: ["Support", "Providing guidance and support to help maintain consistency as the brand grows."], ar: ["الدعم", "تقديم التوجيه والدعم للحفاظ على الاتساق مع نمو العلامة."] },
  ],
  receive: {
    en: ["Strategic\nBrand Direction", "Professional\nVisual Identity", "Organized\nDesign System", "Ready-To-Use\nFinal Files", "Long-Term\nVisual Consistency"],
    ar: ["اتجاه استراتيجي\nللعلامة", "هوية بصرية\nاحترافية", "نظام تصميم\nمنظّم", "ملفات نهائية\nجاهزة للاستخدام", "اتساق بصري\nطويل الأمد"],
  },
// Real client reviews. name/role can be plain text or { en, ar }. Optional photo: "assets/clients/xx.jpg".
testimonials: [
  { name: { en: "Sanad Alghnemi", ar: "سند الغنيمي" }, photo: "assets/clients/sanad.jpg", role: { en: "CEO, Tawajah", ar: "الرئيس التنفيذي، توجه" },
    ar: "شغل احترافي! من الناحية الإبداعية فاق توقعاتنا، ومن ناحية التنفيذ كان كل شيء جاهزاً قبل الوقت وبأريحية تامة.",
    en: "Professional work! Creatively, it exceeded our expectations, and in terms of execution everything was ready ahead of time and with complete ease." },
  { name: "Ali Netfa", photo: "assets/clients/ali.jpg", role: { en: "Digital Marketing Director, Switch Store", ar: "مدير التسويق الرقمي، Switch Store" },
    en: "Issa’s creativity and professionalism played a pivotal role in creating a cohesive identity for our brand. From the initial concept to the final design, his ability to translate our ideas into visually striking graphics exceeded our expectations. He also demonstrated great responsiveness and was always open to feedback, ensuring the final product aligned with our goals.",
    ar: "كان لإبداع عيسى واحترافيته دور محوري في بناء هوية متكاملة لعلامتنا. من الفكرة الأولى حتى التصميم النهائي، فاقت قدرته على تحويل أفكارنا إلى تصاميم لافتة توقعاتنا. كما كان سريع الاستجابة ومنفتحاً دائماً على الملاحظات، ما ضمن أن يتوافق العمل النهائي مع أهدافنا." },
  { name: { en: "Mohamed Alnajem", ar: "محمد الناجم" }, photo: "assets/clients/mohammed.jpg", role: { en: "Editor-in-Chief, Falso Check", ar: "رئيس تحرير منصة فالصو تشيك" },
    ar: "لقد كان العمل مع المبدع عيسى الطبال مثيراً للاهتمام والإعجاب، حيث يساعدك في التفكير الجماعي للوصول إلى أفضل الحلول، من العصف الذهني وصولاً إلى الإخراج البصري الفريد، مع مهارات التواصل الفعّال والاقتراحات البصرية والمساعدة في التعديلات الفنية، لتقديم هوية بصرية متكاملة ومبتكرة لشركتك ومنتجك.",
    en: "Working with Issa Altabbal was engaging and impressive. He helps you think together to reach the best solutions, from brainstorming to a distinctive visual result, with effective communication, visual suggestions and help with design revisions, delivering a complete and innovative visual identity for your company and product." },
  { name: { en: "Muhannad", ar: "مهند" }, photo: "assets/clients/muhannad.jpg", role: { en: "CCO, Future Wave", ar: "CCO، Future Wave" },
    en: "Issa did a great job designing Future Wave’s brand identity. The visuals are clean, professional, and align well with what we had in mind. He took the time to understand our vision and translated it into a cohesive design. We appreciate the effort and creativity he put into the project, and we’re happy with the result.",
    ar: "قام عيسى بعمل رائع في تصميم الهوية البصرية لـ Future Wave. التصاميم نظيفة واحترافية وتتماشى مع ما كان في ذهننا. أخذ وقته ليفهم رؤيتنا وترجمها إلى تصميم متكامل. نقدّر الجهد والإبداع الذي وضعه في المشروع، ونحن سعداء بالنتيجة." },
  { name: { en: "Nadia Jamoum", ar: "نادية جموم" }, photo: "assets/clients/nadia.jpg", role: { en: "Team Manager, Itizan", ar: "مديرة فريق اتزان" },
    ar: "تصميم الهوية البصرية لمنصة اتزان كان انعكاساً حقيقياً لرسالتنا في التوعية بالصحة النفسية. التصميم نجح في تجسيد رؤيتنا وأفكارنا بأسلوب احترافي يعبّر عن المشاعر وتأثيرها على الإنسان. كما أضاف اختيار الألوان واللمسات الإبداعية طابعاً خاصاً يعكس روح اتزان، مما عزّز تواصلنا مع جمهورنا بشكل أفضل وأكثر تأثيراً. ممتنون جداً لجهودك وإبداعك في صنع فارق كبير في هويتنا البصرية.",
    en: "The visual identity for Itizan was a true reflection of our mission to raise awareness about mental health. The design captured our vision and ideas professionally, expressing emotions and their effect on people. The choice of colours and the creative touches added a special character that reflects the spirit of Itizan and strengthened our connection with our audience. We are very grateful for your effort and creativity in making a real difference to our visual identity." },
],
  products: [
    { free: true, href: "https://drive.google.com/uc?export=download&id=1oiAIeqi1nI7lvZtqpi1rQ84bCkRDXiZW",
      icon: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 13h4M8 16h7"/></svg>',
      en: ["Issa_altabbal_os: your business command room in Claude", "A free skill you add to Claude. It builds one dashboard where you see your appointments, tasks with due dates, decisions waiting for you and what your team is working on."],
      ar: ["Issa_altabbal_os: غرفة قيادة أعمالك داخل Claude", "مهارة مجانية تضيفها إلى Claude، فتبني لك لوحة واحدة ترى فيها مواعيدك، ومهامك بتواريخها، والقرارات التي تنتظرك، وما يعمل عليه فريقك."] },
    { icon: '<svg viewBox="0 0 24 24"><path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5M16 4v4h4"/></svg>',
      en: ["Brand Guidelines Template", "A ready-to-fill guidelines template to document your logo, colors, and typography professionally."],
      ar: ["قالب دليل الهوية", "قالب جاهز لتوثيق الشعار والألوان والخطوط باحترافية."] },
    { icon: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18"/></svg>',
      en: ["Brand Starter Kit", "Worksheets and guides that help founders define their brand before hiring a designer."],
      ar: ["حقيبة بداية العلامة", "أوراق عمل وأدلة تساعد المؤسسين على تعريف علاماتهم قبل التعاقد مع مصمم."] },
    { icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
      en: ["Online Branding Workshop", "A practical recorded workshop on building strategic, consistent brand identities."],
      ar: ["ورشة بناء العلامات أونلاين", "ورشة مسجلة عملية حول بناء هويات استراتيجية ومتسقة."] },
  ],
};

const I18N = {
  en: {
    "form.w5": "Pick a date",
    "form.w4": "I’m flexible",
    "form.w3": "Within two weeks",
    "form.w2": "Next week",
    "form.w1": "This week",
    "crm.err": "Couldn’t send. Please try again or message me on WhatsApp.",
    "crm.ok": "You’re on the list. Thank you!",
    "crm.sending": "Sending…",
    "crm.submit": "Add me to the list",
    "crm.consent": "I agree that Issa may contact me about this.",
    "crm.b5": "Other",
    "crm.b4": "Student / learner",
    "crm.b3": "Freelancer",
    "crm.b2": "New business / launching",
    "crm.b1": "Established business",
    "crm.business": "Your business",
    "crm.phone": "WhatsApp (optional)",
    "crm.title": "Join the waiting list",
    "productsPage.lead": "I’m preparing tools, guides and courses that help founders think clearly about their brand before any design work. Leave your email to hear first when they launch.",
    "productsPage.title": "Digital products and courses, in preparation.",
    "productsPage.eyebrow": "PRODUCTS & COURSES",
    "cases.next": "MORE CASE STUDIES",
    "cases.back": "All work",
    "cases.read": "Read the case study",
    "cases.homeTitle": "Three projects, up close.",
    "cases.after": "What changed",
    "cases.decision": "The decision and why",
    "cases.before": "The situation",
    "cases.lead": "What the situation was, what I decided and why. Taken from the published project pages.",
    "cases.title": "Three projects, up close.",
    "cases.eyebrow": "CASE STUDIES",
    "about.eyebrow": "ABOUT",
    "impact.title": "Nine years of building brands, across ten countries.",
    "cta.seeWork": "See the work",
    "nav.contact": "Contact",
    "nav.home": "Home", "nav.about": "About", "nav.services": "Services", "nav.work": "My Work", "nav.collab": "Collaborations", "nav.impact": "Impact", "nav.process": "Method", "nav.products": "Products",
    "hero.name": "ISSA  ALTABBAL", "hero.title": "I start with the problem,<br/>not the logo.",
    "hero.lead": "I build brand strategy and visual identity for companies that want to be clearly understood.",
    "hero.available": "Available For Work", "hero.role": "Branding Specialist", "hero.role2": "Brand building &amp; development specialist",
    "cta.start": "Start Your Project", "cta.book": "Book A Consultation", "cta.diagnose": "Book A Diagnosis Session",
    "problem.eyebrow": "THE REAL PROBLEM", "problem.title": "When a business outgrows its brand.",
    "problem.lead": "Most strong businesses don’t have a design problem. They have a gap between what they really are and how they look.",
    "problem.foot": "Recognise your business in one of these? The logo isn’t the problem. The first step is to diagnose it together.",
    "chain.eyebrow": "How I think",
    "services.detail": "What a project can include",
    "impact.eyebrow": "IMPACT & TRUST",
    "fit.eyebrow": "BEFORE WE TALK", "fit.title": "When I’m the right partner.", "fit.yesTitle": "I’m a good fit if you…", "fit.noTitle": "I’m probably not the right fit if you…",
    "case.problem": "The problem", "case.decision": "The decision", "case.result": "The result",
    "form.b1": "$1,600 – $3,500", "form.b2": "$3,500 – $5,000", "form.b3": "$5,000+", "form.b4": "$5,000+",
    "about.title": "Issa Altabbal. Starting where the problem starts.",
    "about.p1": "A branding specialist, designing since 2017. My work combines strategic thinking, business understanding and visual identity design, to help businesses build brands that reflect their real value.",
    "about.p2": "A brand is not a logo. So I don’t start with design: I start by understanding your business and its real problem, then build the brand on clear decisions.",
    "about.more": "More About me",
    "stats.years": "Years of<br/>Experience", "stats.projects": "Completed<br/>project", "stats.industries": "Industries<br/>Served", "stats.collabs": "Creative<br/>Collaborations",
    "borders.title": "Where I’ve worked",
    "map.hint": "Pick a country to see its projects",
    "map.projects": "Projects delivered",
    "map.countries": "countries",
    "map.total": "projects",
    "map.world": "World view",
    "borders.p": "From Libya to the Middle East, the Gulf, Europe and North America, my method stays the same: I understand the business first, then build the brand.",
    "services.eyebrow": "Services", "services.title": "Four paths, depending on where your business is.",
    "services.lead": "Pick the situation closest to yours. Every path starts with understanding, and every level gets the same design quality.",
    "learn": "Learn More", "view": "View", "drag": "Drag",
    "work.eyebrow": "Selected Work", "work.title": "Selected work, and the thinking behind it.",
    "work.lead": "A selection from my Behance portfolio. Open any project to see the thinking behind it.",
    "work.viewAll": "View All Work",
    "filter.all": "All", "filter.identity": "Visual Identity", "filter.rebrand": "Rebrand & Refresh", "filter.logos": "Logo Design", "filter.type": "Typography", "filter.packaging": "Packaging", "filter.campaign": "Campaign",
    "pm.behance": "View on Behance", "work.behance": "Full portfolio on Behance",
    "collab.eyebrow": "Selected Collaboration", "collab.title": "Creative<br/>Partnerships",
    "collab.lead": "Selected projects delivered with agencies and creative teams across the region.",
    "collab.s1": "Creative<br/>Collaboration", "collab.s2": "Collaboration<br/>project", "collab.s3": "Industries<br/>Served", "collab.more": "View more Projects",
    "process.eyebrow": "METHOD", "process.title": "I understand, I decide,<br/>then I design<em>.</em>",
    "process.lead": "Every project with me follows the same order: understand, decide, then design. That order keeps the work focused and the result consistent.",
    "receive.title": "What You Receive", "receive.sub": "A brand system you can use and build on, not just a folder of files.",
    "consult.eyebrow": "CONSULTING & STRATEGY", "consult.title": "Brand Consulting&nbsp;&amp;<br/>Strategy",
    "consult.p1": "Not every business problem needs a new design.<br/>Sometimes what a brand truly needs is clarity, positioning, and strategic direction.",
    "consult.p2": "In a consultation we define the real problem, review your positioning and agree on a clear direction before any design work starts.",
    "testi.eyebrow": "CLIENT WORDS", "testi.title": "In the words of the people who hired me.",
    "testi.lead": "What clients say about working together: the thinking, the process and the communication.",
    "ig.eyebrow": "INSTAGRAM", "ig.title": "Notes on brands and business.", "ig.lead": "Short notes on brands, business and better decisions. The latest from Instagram.", "ig.follow": "Follow on Instagram", "ig.empty": "I share thoughts on branding and business on Instagram.",
    "products.eyebrow": "Products", "products.title": "Branding Tools & Resources",
    "products.lead": "Practical tools for founders who want to think clearly about their brand before hiring anyone. Launching soon. Leave your email for early access.",
    "products.ph": "Your email address", "products.notify": "Notify Me", "products.soon": "Coming Soon", "products.free": "Free", "products.download": "Free download",
    "products.thanks": "You’re on the list! I’ll let you know when it launches.", "products.click": "Coming soon — leave your email below to get early access.",
    "cta.title": "Step one:<br/>a diagnosis session.", "cta.lead": "Tell me where your business is today and where you want it to go. I’ll find the real gap with you first, then build the brand that closes it.",
    "footer.rights": "All rights reserved.", "footer.top": "Back to top",
    "form.titleProject": "Tell me about your project", "form.titleConsult": "Book a consultation session",
    "form.name": "Full name", "form.email": "Email", "form.phone": "Phone / WhatsApp", "form.company": "Your business or brand name",
    "form.service": "What do you need?", "form.budget": "Estimated budget (from $1,600)", "form.timeline": "Timeline", "form.choose": "Select…",
    "form.t1": "As soon as possible", "form.t2": "1 – 2 months", "form.t3": "3+ months",
    "form.date": "When suits you?", "form.format": "Session format", "form.online": "Online (video call)", "form.inperson": "In person",
    "form.message": "Message", "form.send": "Send Request", "form.req": "This field is required", "form.emailErr": "Please enter a valid email",
    "form.thanks": "Thank you!", "form.thanksP": "Your request is ready. Tap the button below to send it, and I’ll get back to you within 24–48 hours.",
    "form.thanksSent": "Your request has been sent. I’ll get back to you within 24–48 hours.",
    "form.viaEmail": "Send via Email", "form.viaWa": "Send via WhatsApp", "form.error": "Something went wrong. Please try again.",
    "form.noContact": "Contact details aren’t set up yet — please add an email or WhatsApp in CONFIG (js/main.js).",
    "pm.similar": "Start a similar project",
    "info.request": "Request this service",
    "about.modalTitle": "About Issa Altabbal",
    "about.modalP1": "A branding specialist who builds, designs and develops brands. My design career started in 2017, and my work combines strategic thinking, business understanding, creative direction and visual identity design.",
    "about.modalP2": "Projects so far span local and international work across many industries, with companies and entrepreneurs who wanted brands that reflect their real value and support their growth. My approach is understanding before execution: strong brands don’t start with design, but with a clear vision, a real understanding of the problem and the right decisions. Sharing knowledge matters to me too: helping founders think clearly and decide better.",
    "about.valuesTitle": "Core values",
    "about.modalList": ["Awareness", "Clarity", "Professionalism", "Integrity", "Excellence", "Growth", "Impact"],
  },
  ar: {
    "form.w5": "اختر تاريخاً",
    "form.w4": "مرن",
    "form.w3": "خلال أسبوعين",
    "form.w2": "الأسبوع القادم",
    "form.w1": "هذا الأسبوع",
    "crm.err": "لم يتم الإرسال. حاول مرة أخرى أو راسلني على واتساب.",
    "crm.ok": "تم التسجيل، شكراً لك. سأتواصل معك قريباً.",
    "crm.sending": "جارٍ الإرسال…",
    "crm.submit": "سجّلني",
    "crm.consent": "أوافق أن يتواصل معي عيسى بخصوص هذا المحتوى",
    "crm.b5": "أخرى",
    "crm.b4": "طالب / متعلم",
    "crm.b3": "مستقل / فريلانسر",
    "crm.b2": "مشروع جديد / قيد التأسيس",
    "crm.b1": "مشروع قائم",
    "crm.business": "نوع نشاطك",
    "crm.phone": "واتساب (اختياري)",
    "crm.title": "انضم لقائمة الانتظار",
    "productsPage.lead": "أعمل على أدوات وأدلة وكورسات تساعد أصحاب المشاريع على التفكير في علاماتهم بوضوح قبل أي تصميم. اترك بريدك لتصلك أول الأخبار عند الإطلاق.",
    "productsPage.title": "منتجات رقمية وكورسات، قيد الإعداد.",
    "productsPage.eyebrow": "المنتجات والكورسات",
    "cases.next": "دراسات حالة أخرى",
    "cases.back": "كل الأعمال",
    "cases.read": "اقرأ دراسة الحالة",
    "cases.homeTitle": "ثلاثة مشاريع عن قرب.",
    "cases.after": "ما الذي تغيّر",
    "cases.decision": "القرار ولماذا",
    "cases.before": "الوضع",
    "cases.lead": "ما كان عليه الوضع، وما الذي قررته ولماذا. مأخوذة من صفحات المشاريع المنشورة.",
    "cases.title": "ثلاثة مشاريع عن قرب.",
    "cases.eyebrow": "دراسات حالة",
    "about.eyebrow": "عن عيسى",
    "impact.title": "تسع سنوات في بناء العلامات، عبر عشر دول.",
    "cta.seeWork": "شاهد الأعمال",
    "nav.contact": "تواصل",
    "nav.home": "الرئيسية", "nav.about": "عن عيسى", "nav.services": "الخدمات", "nav.work": "أعمالي", "nav.collab": "الشراكات", "nav.impact": "الأثر", "nav.process": "المنهج", "nav.products": "المنتجات",
    "hero.name": "عيسى الطبال", "hero.title": "أبدأ بالمشكلة،<br/>لا بالشعار.",
    "hero.lead": "أبني استراتيجية العلامة والهوية البصرية للشركات التي تريد أن تُفهم بوضوح.",
    "hero.available": "متاح للعمل", "hero.role": "متخصص في بناء وتطوير العلامات التجارية", "hero.role2": "متخصص في بناء وتطوير العلامات التجارية",
    "cta.start": "ابدأ مشروعك", "cta.book": "احجز استشارة", "cta.diagnose": "احجز جلسة تشخيص",
    "problem.eyebrow": "المشكلة الحقيقية", "problem.title": "حين يكبر المشروع أسرع من علامته.",
    "problem.lead": "أغلب المشاريع القوية لا تعاني من مشكلة في التصميم، بل من فجوة بين حقيقتها والطريقة التي تظهر بها.",
    "problem.foot": "هل وجدت مشروعك في إحدى هذه العلامات؟ المشكلة ليست في الشعار، وأول خطوة أن أشخّصها معك.",
    "chain.eyebrow": "طريقتي في التفكير",
    "services.detail": "ماذا يمكن أن يشمل المشروع",
    "impact.eyebrow": "أثر وثقة",
    "fit.eyebrow": "قبل أن نتحدث", "fit.title": "متى أكون الشريك المناسب لك.", "fit.yesTitle": "أنا مناسب لك إذا كنت…", "fit.noTitle": "غالباً لست الخيار المناسب إذا كنت…",
    "case.problem": "المشكلة", "case.decision": "القرار", "case.result": "النتيجة",
    "form.b1": "7,250 – 16,000 د.ل", "form.b2": "16,000 – 22,000 د.ل", "form.b3": "أكثر من 22,000 د.ل", "form.b4": "أكثر من 22,000 د.ل",
    "about.title": "عيسى الطبال. أبدأ من حيث تبدأ المشكلة.",
    "about.p1": "متخصص في بناء وتطوير العلامات التجارية، وأصمم منذ 2017. أجمع بين التفكير الاستراتيجي وفهم الأعمال وتصميم الهوية البصرية، لأساعد المشاريع على بناء علامات تعكس قيمتها الحقيقية.",
    "about.p2": "العلامة ليست الشعار. لذلك لا أبدأ بالتصميم، بل بفهم مشروعك ومشكلته الحقيقية، ثم أبني العلامة على قرارات واضحة.",
    "about.more": "المزيد عني",
    "stats.years": "سنوات<br/>من الخبرة", "stats.projects": "مشروع<br/>منجز", "stats.industries": "قطاعات<br/>مختلفة", "stats.collabs": "شراكات<br/>إبداعية",
    "borders.title": "أين عملت",
    "map.hint": "اختر دولة لعرض مشاريعها",
    "map.projects": "مشروع منجز",
    "map.countries": "دول",
    "map.total": "مشروع",
    "map.world": "عرض العالم",
    "borders.p": "من ليبيا إلى الشرق الأوسط والخليج وأوروبا وأمريكا الشمالية، يبقى منهجي واحداً: أفهم المشروع أولاً، ثم أبني العلامة.",
    "services.eyebrow": "الخدمات", "services.title": "أربعة مسارات، حسب وضع مشروعك.",
    "services.lead": "اختر الحالة الأقرب لمشروعك. كل مسار يبدأ بالفهم، وجودة التصميم واحدة في كل المستويات.",
    "learn": "اعرف المزيد", "view": "عرض", "drag": "اسحب",
    "work.eyebrow": "أعمال مختارة", "work.title": "أعمال مختارة، والتفكير الذي يقف خلفها.",
    "work.lead": "مختارات من أعمالي على بيهانس. افتح أي مشروع لترى التفكير الذي يقف خلفه.",
    "work.viewAll": "عرض كل الأعمال",
    "filter.all": "الكل", "filter.identity": "هوية بصرية", "filter.rebrand": "إعادة بناء وتحديث", "filter.logos": "تصميم شعارات", "filter.type": "تايبوغرافي", "filter.packaging": "تغليف", "filter.campaign": "حملات",
    "pm.behance": "شاهد المشروع على بيهانس", "work.behance": "كل الأعمال على بيهانس",
    "collab.eyebrow": "شراكات مختارة", "collab.title": "شراكات<br/>إبداعية",
    "collab.lead": "مشاريع مختارة أنجزتها بالتعاون مع وكالات وفرق إبداعية في المنطقة.",
    "collab.s1": "شراكة<br/>إبداعية", "collab.s2": "مشروع<br/>مشترك", "collab.s3": "قطاعات<br/>مختلفة", "collab.more": "مشاريع أكثر",
    "process.eyebrow": "المنهج", "process.title": "أفهم. أقرر.<br/>ثم أصمم<em>.</em>",
    "process.lead": "يسير كل مشروع معي بالترتيب نفسه: أفهم، ثم أقرر، ثم أصمم. هذا الترتيب هو ما يُبقي العمل مركّزاً والنتيجة متسقة.",
    "receive.title": "ماذا ستحصل", "receive.sub": "نظام علامة تستخدمه وتبني عليه، لا مجرد مجلد ملفات.",
    "consult.eyebrow": "الاستشارات والاستراتيجية", "consult.title": "استشارات العلامة<br/>والاستراتيجية",
    "consult.p1": "ليست كل مشكلة في العمل تحتاج إلى تصميم جديد.<br/>أحياناً ما تحتاجه العلامة فعلاً هو الوضوح والتموضع والتوجيه الاستراتيجي.",
    "consult.p2": "في جلسة الاستشارة نحدد المشكلة الحقيقية، ونراجع تموضعك، ونتفق على اتجاه واضح قبل أن يبدأ أي تصميم.",
    "testi.eyebrow": "آراء العملاء", "testi.title": "بكلمات أصحاب القرار.",
    "testi.lead": "ما يقوله العملاء عن تجربة العمل: التفكير، والمنهجية، والتواصل.",
    "ig.eyebrow": "إنستغرام", "ig.title": "ملاحظات عن العلامات والأعمال.", "ig.lead": "ملاحظات قصيرة عن العلامات والأعمال والقرارات الأفضل. آخر ما نشرته على إنستغرام.", "ig.follow": "تابعني على إنستغرام", "ig.empty": "أشارك أفكاري عن العلامات التجارية والأعمال على إنستغرام.",
    "products.eyebrow": "المنتجات", "products.title": "أدوات وموارد لبناء العلامات",
    "products.lead": "أدوات عملية لأصحاب المشاريع الذين يريدون التفكير في علامتهم بوضوح قبل التعاقد مع أي مصمم. قريباً، اترك بريدك لتحصل على وصول مبكر.",
    "products.ph": "بريدك الإلكتروني", "products.notify": "أبلغني", "products.soon": "قريباً", "products.free": "مجاني", "products.download": "تحميل مجاني",
    "products.thanks": "تم تسجيلك! سأبلغك عند الإطلاق.", "products.click": "قريباً — اترك بريدك بالأسفل لتحصل على وصول مبكر.",
    "cta.title": "الخطوة الأولى:<br/>جلسة تشخيص.", "cta.lead": "أخبرني أين يقف مشروعك اليوم، وإلى أين تريد أن يصل. أحدد معك الفجوة الحقيقية أولاً، ثم أبني العلامة التي تسدّها.",
    "footer.rights": "جميع الحقوق محفوظة.", "footer.top": "للأعلى",
    "form.titleProject": "حدّثني عن مشروعك", "form.titleConsult": "احجز جلسة استشارية",
    "form.name": "الاسم الكامل", "form.email": "البريد الإلكتروني", "form.phone": "الهاتف / واتساب", "form.company": "اسم مشروعك أو علامتك التجارية",
    "form.service": "ماذا تحتاج؟", "form.budget": "الميزانية التقديرية (تبدأ من 7,250 د.ل)", "form.timeline": "المدة الزمنية", "form.choose": "اختر…",
    "form.t1": "بأسرع وقت", "form.t2": "١ – ٢ شهر", "form.t3": "٣ أشهر أو أكثر",
    "form.date": "متى يناسبك؟", "form.format": "نوع الجلسة", "form.online": "أونلاين (مكالمة فيديو)", "form.inperson": "حضورياً",
    "form.message": "رسالتك", "form.send": "إرسال الطلب", "form.req": "هذا الحقل مطلوب", "form.emailErr": "يرجى إدخال بريد صحيح",
    "form.thanks": "شكراً لك!", "form.thanksP": "طلبك جاهز. اضغط الزر بالأسفل لإرساله، وسأتواصل معك خلال ٢٤–٤٨ ساعة.",
    "form.thanksSent": "تم إرسال طلبك. سأتواصل معك خلال ٢٤–٤٨ ساعة.",
    "form.viaEmail": "إرسال عبر البريد", "form.viaWa": "إرسال عبر واتساب", "form.error": "حدث خطأ، حاول مرة أخرى.",
    "form.noContact": "لم تُضبط بيانات التواصل بعد — أضف البريد أو واتساب في CONFIG داخل js/main.js.",
    "pm.similar": "ابدأ مشروعاً مشابهاً",
    "info.request": "اطلب هذه الخدمة",
    "about.modalTitle": "عن عيسى الطبال",
    "about.modalP1": "متخصص في بناء وتصميم وتطوير العلامات التجارية. بدأت مسيرتي في التصميم عام 2017، وأجمع في عملي بين التفكير الاستراتيجي وفهم الأعمال والتوجيه الإبداعي وتصميم الهوية البصرية.",
    "about.modalP2": "عملت على مشاريع محلية ودولية في قطاعات مختلفة، مع شركات ورواد أعمال أرادوا علامات تعكس قيمتهم الحقيقية وتواكب طموحهم للنمو. منهجيتي هي الفهم قبل التنفيذ، لأن العلامات القوية لا تبدأ بالتصميم، بل بوضوح الرؤية وفهم المشكلة واتخاذ القرارات الصحيحة. وأهتم بنشر المعرفة ومساعدة رواد الأعمال على التفكير بوضوح واتخاذ قرارات أفضل.",
    "about.valuesTitle": "القيم الأساسية",
    "about.modalList": ["الوعي", "الوضوح", "الاحترافية", "المصداقية", "التميز", "التطور", "الأثر"],
  },
};

/* ---------------------------------------------------------
   HELPERS
   --------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s) || (el === document && /^#[\w-]+$/.test(s) ? document.createElement("div") : null);
const has = (id) => !!document.getElementById(id);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
let lang = "ar"; // default language: Arabic
try { lang = localStorage.getItem("lang") || "ar"; } catch (_) {}
// A ?lang=en / ?lang=ar link wins over the saved choice (shareable language URLs, and what search engines crawl).
try { const q = new URLSearchParams(location.search).get("lang"); if (q === "en" || q === "ar") lang = q; } catch (_) {}
const t = (k) => (I18N[lang][k] ?? I18N.en[k] ?? k);
const isRTL = () => lang === "ar";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(msg, ms = 3200) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("is-show"), ms);
}

/* ---------------------------------------------------------
   RENDERING
   --------------------------------------------------------- */
/* ---------- interactive map (camera fly-to + zoom) ---------- */
const MAP_RATIO = 870 / 2148; // map.png height / width
const MAP_WORLD = { s: 1, cx: 0.5, cy: 0.5 };
const mapState = { active: -1, timer: null, idle: null, inView: false, started: false, view: { ...MAP_WORLD }, geo: null, anim: 0, countAnim: 0 };
const GLOBE_ICON = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18"/></svg>`;

function renderMap() {
  const home = DATA.map.find((m) => m.home) || DATA.map[0];
  const W = 21.48, H = 8.7; // % -> svg units
  $("#mapArcs").innerHTML = DATA.map
    .map((m, i) => {
      if (m === home) return "";
      const x1 = home.x * W, y1 = home.y * H, x2 = m.x * W, y2 = m.y * H;
      const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.25 - 40;
      return `<path data-i="${i}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" pathLength="1" />`;
    })
    .join("");
  $("#mapPins").innerHTML = DATA.map
    .map((m, i) => `<button type="button" class="map__pin${m.home ? " map__pin--home" : ""}" data-i="${i}" style="--x:${m.x}%;--y:${m.y}%;--d:${((i * 0.47) % 1.3).toFixed(2)}s" aria-label="${esc(m[lang][0])}"><i></i></button>`)
    .join("");
  const total = DATA.map.reduce((a, m) => a + (m.count || 0), 0);
  $("#mapBadge").innerHTML = `<b>${DATA.map.length}</b> ${t("map.countries")}`;
  $("#mapWorld").innerHTML = `${GLOBE_ICON}<span>${t("map.world")}</span>`;
  $("#mapLegend").innerHTML =
    `<p class="map__hint">${t("map.hint")}</p><div class="map__chips">` +
    `<button type="button" data-i="-1" class="is-world">${GLOBE_ICON}${t("map.world")}</button>` +
    DATA.map.map((m, i) => `<button type="button" data-i="${i}"><i></i>${esc(m[lang][0])}${m.count ? `<em>${m.count}</em>` : ""}</button>`).join("") +
    `</div>`;
  requestAnimationFrame(() => {
    applyMapView(mapState.view);
    markMapActive(mapState.active);
    if (mapState.active >= 0) showMapCard(mapState.active, true);
  });
}

function mapZoom() {
  const vw = $("#map").clientWidth;
  return vw < 600 ? 3.4 : vw < 1000 ? 3 : 2.6;
}

function applyMapView(v) {
  const vp = $("#map"), st = $("#mapStage");
  const vw = vp.clientWidth, vh = vp.clientHeight;
  if (!vw) return;
  const W = vw, H = vw * MAP_RATIO, s = v.s;
  // zoomed: keep the chosen spot a bit below centre so the card fits above it; allow some overscroll at edges
  const k = Math.min(1, Math.max(0, (s - 1) / 1.2)); // 0 = world view, 1 = fully zoomed
  const fy = 0.5 + 0.14 * k, slackX = vw * 0.3 * k, slackY = vh * 0.4 * k;
  let tx = vw / 2 - v.cx * W * s, ty = vh * fy - v.cy * H * s;
  tx = Math.min(slackX, Math.max(vw - W * s - slackX, tx));
  ty = H * s <= vh ? (vh - H * s) / 2 + (ty - (vh - H * s) / 2) * k : Math.min(slackY, Math.max(vh - H * s - slackY, ty));
  st.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
  st.style.setProperty("--s", s.toFixed(4));
  $("#mapArcs").style.strokeWidth = ((vw < 600 ? 8 : 5) / s).toFixed(2);
  mapState.view = v;
  mapState.geo = { tx, ty, s, W, H, vw, vh };
}

function flyMap(to, instant, done) {
  cancelAnimationFrame(mapState.anim);
  const from = { ...mapState.view };
  if (instant || reduced) { applyMapView(to); done && done(); return; }
  const dist = Math.hypot(to.cx - from.cx, (to.cy - from.cy) * MAP_RATIO);
  const dur = 1000 + Math.min(900, dist * 1600);
  const dip = Math.min(0.6, dist * 1.5);
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur), e = ease(p);
    const base = from.s + (to.s - from.s) * e;
    const s = Math.max(1, base * (1 - dip * Math.sin(Math.PI * p)));
    applyMapView({ s, cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e });
    if (p < 1) mapState.anim = requestAnimationFrame(step);
    else done && done();
  };
  mapState.anim = requestAnimationFrame(step);
}

function markMapActive(i) {
  $("#map").classList.toggle("has-pick", i >= 0);
  $$("#mapPins .map__pin").forEach((b) => b.classList.toggle("is-active", +b.dataset.i === i));
  $$("#mapArcs path").forEach((p) => p.classList.toggle("is-active", +p.dataset.i === i));
  $$("#mapLegend .map__chips button").forEach((b) => b.classList.toggle("is-active", +b.dataset.i === i));
}

function showMapCard(i, instant) {
  const card = $("#mapCard"), m = DATA.map[i], g = mapState.geo;
  if (!m || !g) { card.classList.remove("is-on"); return; }
  const [name, region] = m[lang];
  card.innerHTML = `<small>${esc(region)}</small><b>${esc(name)}</b>` + (m.count ? `<div class="map__count"><strong>0</strong><span>${t("map.projects")}</span></div>` : "");
  const x = g.tx + (m.x / 100) * g.W * g.s, y = g.ty + (m.y / 100) * g.H * g.s;
  card.style.left = x + "px";
  card.style.top = y + "px";
  const ch = card.offsetHeight || 100;
  card.dataset.v = y - ch - 30 > 4 || y + ch + 30 > g.vh ? "above" : "below";
  card.dataset.h = x > g.vw * 0.72 ? "end" : x < g.vw * 0.28 ? "start" : "mid";
  card.classList.add("is-on");
  const num = $("strong", card);
  cancelAnimationFrame(mapState.countAnim);
  if (!num) return;
  if (instant || reduced) { num.textContent = m.count; return; }
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / 900);
    num.textContent = Math.round(m.count * (1 - Math.pow(1 - p, 3)));
    if (p < 1) mapState.countAnim = requestAnimationFrame(tick);
  };
  mapState.countAnim = requestAnimationFrame(tick);
}

function goMap(i, fromUser) {
  if (i >= DATA.map.length) i = -1;
  mapState.active = i;
  markMapActive(i);
  $("#mapCard").classList.remove("is-on");
  const m = DATA.map[i];
  // Full map always (no zoom): show the country card in place.
  flyMap({ ...MAP_WORLD }, true, () => { if (mapState.active === i && m) showMapCard(i); });
  const chip = $(`#mapLegend .map__chips button[data-i="${i}"]`);
  if (chip && (fromUser || mapState.inView)) {
    const row = chip.parentElement;
    row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  }
}

function mapTour(on) {
  clearInterval(mapState.timer);
  return; // auto tour disabled: the map moves only when the visitor picks a country
  if (!on || reduced) return;
  mapState.timer = setInterval(() => goMap(mapState.active + 1, false), 4600);
}

function initMap() {
  const wrap = $(".map-wrap"), map = $("#map");
  if (!wrap) return;
  const userPick = (i) => {
    goMap(i, true);
    mapTour(false);
    clearTimeout(mapState.idle);
    mapState.idle = setTimeout(() => mapState.inView && mapTour(true), 9000);
  };
// Desktop: show a country's details on hover; touch screens keep tap-to-show.
if (finePointer) {
  let hideT = null;
  wrap.addEventListener("mouseover", (e) => {
    const pin = e.target.closest(".map__pin");
    if (!pin) return;
    clearTimeout(hideT);
    if (mapState.active !== +pin.dataset.i) goMap(+pin.dataset.i, true);
  });
  wrap.addEventListener("mouseout", (e) => {
    const pin = e.target.closest(".map__pin");
    if (!pin || (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".map__pin"))) return;
    clearTimeout(hideT);
    hideT = setTimeout(() => goMap(-1, true), 250);
  });
}
  wrap.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (b) return userPick(+b.dataset.i);
    // tap on empty map while zoomed → back to world
    if (e.target.closest("#map") && mapState.active >= 0) userPick(-1);
  });
  addEventListener("resize", () => {
    mapState.view = { ...MAP_WORLD };
    applyMapView(mapState.view);
    if (mapState.active >= 0) showMapCard(mapState.active, true);
  });
  new IntersectionObserver(
    ([en]) => {
      mapState.inView = en.isIntersecting;
      if (en.isIntersecting) {
        wrap.classList.add("is-drawn");
        if (!mapState.started) {
          mapState.started = true;
          // no automatic fly-in
        }
      }
      mapTour(en.isIntersecting);
    },
    { threshold: 0.4 }
  ).observe(map);
}

function renderClients() {
  const imgs = DATA.clients.map((c) => `<img src="assets/logos/${c}.png" alt="Client logo" loading="lazy" decoding="async" />`).join("");
  $("#clientsTrack").innerHTML = imgs + imgs.replace(/alt="Client logo"/g, 'alt="" aria-hidden="true"');
}

function renderPartners() {
  $("#partners").innerHTML = DATA.partners
    .map((p, i) => `<div class="partner" data-reveal data-delay="${i % 2}"><img src="assets/partners/${p.img}.png" alt="${esc(p.name)}" loading="lazy" decoding="async" /></div>`)
    .join("");
}

function renderProblems() {
  $("#problemGrid").innerHTML = DATA.problems
    .map((p, i) => `<article class="pcard" data-reveal data-delay="${i}">
        <span class="pcard__num">0${i + 1}</span>
        <h3>${esc(p[lang][0])}</h3><p>${esc(p[lang][1])}</p>
      </article>`)
    .join("");
}

function renderChain() {
  if (!$("#chain")) return;
  $("#chain").innerHTML = DATA.chain
    .map((c, i) => `<li class="chain__step" data-reveal data-delay="${i}"><b>${esc(c[lang][0])}</b><span>${esc(c[lang][1])}</span></li>`)
    .join("");
}

const SERVICE_ICONS = {
  identity: '<path d="M20 8 H44 L52 30 L32 58 L12 30 Z"/><circle cx="32" cy="30" r="4"/><path d="M32 34 V58"/><path d="M16 20 H48"/>',
  rebrand: '<path d="M8 10 H56 V42 H8 Z"/><path d="M24 42 L18 57 M40 42 L46 57 M32 42 V50"/><path d="M16 34 L26 24 L33 29 L47 17"/><path d="M41 17 H47 V23"/>',
  consult: '<path d="M6 10 H40 V34 H20 L12 42 V34 H6 Z"/><path d="M46 22 H58 V46 H52 V54 L44 46 H26 V40"/><path d="M14 19 H32 M14 26 H26"/>',
  campaign: '<path d="M8 25 V39 H18 L42 51 V13 L18 25 Z"/><path d="M18 39 L22 54 H29 L26 41"/><path d="M50 32 H58 M49 22 L55 17 M49 42 L55 47"/>',
};
function renderPaths() {
  $("#pathsGrid").innerHTML = DATA.paths
    .map((p, i) => {
      const c = p[lang];
      return `<article class="path${p.main ? " path--main" : ""}" data-reveal data-delay="${i}">
        ${SERVICE_ICONS[p.id] ? `<svg class="path__ic" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${SERVICE_ICONS[p.id]}</svg>` : ""}
        <span class="path__k">${esc(c.k)}</span>
        <h3>${esc(c.t)}</h3>
        <p>${esc(c.d)}</p>
        ${c.price ? `<strong class="path__price">${esc(c.price)}</strong>` : ""}
        <button class="btn ${p.main ? "btn--primary" : "btn--ghost"} btn--sm" data-open-contact="${p.id === "consult" ? "consult" : "project"}" data-preselect="${p.id}">${p.id === "consult" ? t("cta.diagnose") : t("info.request")} <i class="arr">↗</i></button>
      </article>`;
    })
    .join("");
}

function renderValues() {
  const el = $("#values");
  if (el) el.innerHTML = t("about.modalList").map((v) => `<li>${esc(v)}</li>`).join("");
}

function renderCases() {
  const el = $("#casesList");
  if (!el) return;
  el.innerHTML = DATA.cases
    .map((cs, i) => {
      const p = DATA.projects[cs.p], c = p[lang], d = cs[lang];
      const rows = ["before", "decision", "after"].filter((k) => d[k])
        .map((k) => `<div class="case__row"><dt>${t("cases." + k)}</dt><dd>${esc(d[k])}</dd></div>`).join("");
      return `<article class="case" data-reveal>
        <button type="button" class="case__media" data-project="${cs.p}" aria-label="${esc(c.t)}"><img src="${projectImg(p)}" alt="${esc(c.t)}" loading="lazy" decoding="async" /></button>
        <div class="case__body">
          <span class="case__num">0${i + 1}</span>
          <h3>${esc(c.t)}</h3>
          ${/iwings/i.test(c.c) ? "" : `<p class="case__client">${esc(c.c)}</p>`}
          <dl>${rows}</dl>
          ${p.behance ? `<a class="pm__behance" href="${esc(p.behance)}" target="_blank" rel="noopener">${t("pm.behance")} <i class="arr">↗</i></a>` : ""}
        </div>
      </article>`;
    })
    .join("");
}

function caseRows(d) {
  return ["before", "decision", "after"].filter((k) => d[k])
    .map((k) => `<div class="case__row"><dt>${t("cases." + k)}</dt><dd>${esc(d[k])}</dd></div>`).join("");
}
function renderCaseCards() {
  if (!has("caseCards")) return;
  $("#caseCards").innerHTML = DATA.cases.filter((x) => !x.hidden)
    .map((cs, i) => {
      const p = DATA.projects[cs.p], c = p[lang];
      return `<a class="case-card" href="case-${cs.slug}.html" data-reveal data-delay="${i}">
        <div class="case-card__media"><img src="${projectImg(p)}" alt="${esc(c.t)}" loading="lazy" decoding="async" /></div>
        <span class="case__num">0${i + 1}</span>
        <h3>${esc(c.t)}</h3>
        <span class="case-card__more">${t("cases.read")} <i class="arr">↗</i></span>
      </a>`;
    })
    .join("");
}
function renderCaseDetail() {
  const slug = document.body.dataset.case;
  if (!slug || !has("caseBody")) return;
  const idx = DATA.cases.findIndex((x) => x.slug === slug);
  const cs = DATA.cases[idx];
  if (!cs) return;
  const p = DATA.projects[cs.p], c = p[lang];
  document.title = `${c.t} — Issa Altabbal`;
  $("#caseBody").innerHTML = `<p class="eyebrow eyebrow--sm">${t("cases.eyebrow")} · 0${idx + 1}</p>
    <h1 class="h-lg case-page__title">${esc(c.t)}</h1>
    ${/iwings/i.test(c.c) ? "" : `<p class="case__client">${esc(c.c)}</p>`}
    <div class="case-page__media"><img src="${projectImg(p)}" alt="${esc(c.t)}" /></div>
    <div class="case-page__grid">
      <dl>${caseRows(cs[lang])}</dl>
      <div class="case-page__side">
        ${c.d ? `<p>${esc(c.d)}</p>` : ""}
        ${p.behance ? `<a class="pm__behance" href="${esc(p.behance)}" target="_blank" rel="noopener">${t("pm.behance")} <i class="arr">↗</i></a>` : ""}
      </div>
    </div>`;
  $("#caseNext").innerHTML = `<p class="eyebrow eyebrow--sm">${t("cases.next")}</p><div class="case-page__links">` +
    DATA.cases.filter((x) => x !== cs && !x.hidden).map((x) => `<a href="case-${x.slug}.html">${esc(DATA.projects[x.p][lang].t)} <i class="arr">↗</i></a>`).join("") + `</div>`;
}

// Work page: two rows of projects drifting in opposite directions (pause on hover)
function renderReel() {
  if (!has("workReel")) return;
  const rows = [[], []];
  DATA.projects.forEach((p, i) => rows[i % 2].push(i));
  const card = (i) => {
    const p = DATA.projects[i], c = p[lang];
    return `<button type="button" class="reel__card" data-project="${i}" aria-label="${esc(c.t)}">
      <span class="reel__media"><img src="${projectImg(p)}" alt="" loading="lazy" decoding="async" /></span>
      <span class="reel__title">${esc(c.t)}</span>
      <span class="reel__tag">${esc(t("filter." + p.cat))}</span>
    </button>`;
  };
  $("#workReel").innerHTML = rows
    .map((r, k) => {
      const items = r.map(card).join("");
      return `<div class="reel__row${k ? " reel__row--rev" : ""}"><div class="reel__track">${items}${items.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ')}</div></div>`;
    })
    .join("");
}

function renderFit() {
  $("#fitYes").innerHTML = DATA.fit.yes[lang].map((x) => `<li>${esc(x)}</li>`).join("");
  $("#fitNo").innerHTML = DATA.fit.no[lang].map((x) => `<li>${esc(x)}</li>`).join("");
}

async function renderInstagram() {
  if (!has("igGrid")) return;
  const grid = $("#igGrid");
  const fallback = () => { grid.innerHTML = ""; grid.hidden = true; $("#igEmpty").hidden = false; };
  if (!CONFIG.instagramFeed) return fallback();
  try {
    const j = await (await fetch(CONFIG.instagramFeed)).json();
    const posts = (Array.isArray(j) ? j : j.posts || []).slice(0, 6);
    if (!posts.length) return fallback();
// Reels-style vertical cards: play badge on videos, short caption, muted preview on hover (desktop)
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ALBUM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h11a3 3 0 0 1 3 3v11h-2V6a1 1 0 0 0-1-1H7z"/><rect x="3" y="7" width="14" height="14" rx="1"/></svg>';
grid.innerHTML = posts
  .map((q) => {
    const img = (q.sizes && q.sizes.medium && q.sizes.medium.mediaUrl) || q.thumbnailUrl || q.mediaUrl;
    const cap = (q.prunedCaption || q.caption || "").replace(/\s+/g, " ").trim().slice(0, 90);
    const video = q.mediaType === "VIDEO";
    const badge = video ? `<span class="ig__badge">${PLAY}</span>` : q.mediaType === "CAROUSEL_ALBUM" ? `<span class="ig__badge ig__badge--album">${ALBUM}</span>` : "";
    return `<a class="ig__item${video ? " ig__item--video" : ""}" href="${esc(q.permalink)}" target="_blank" rel="noopener" aria-label="${esc(cap || "Instagram")}">
      <img src="${esc(img)}" alt="" loading="lazy" decoding="async" />
      ${video && finePointer && !reduced ? `<video muted playsinline loop preload="none" src="${esc(q.mediaUrl)}"></video>` : ""}
      ${badge}
      ${cap ? `<span class="ig__cap" dir="auto">${esc(cap)}</span>` : ""}
    </a>`;
  })
  .join("");
grid.querySelectorAll(".ig__item--video").forEach((a) => {
  const v = a.querySelector("video");
  if (!v) return;
  a.addEventListener("mouseenter", () => { v.play().then(() => a.classList.add("is-playing")).catch(() => {}); });
  a.addEventListener("mouseleave", () => { v.pause(); a.classList.remove("is-playing"); });
});
    grid.hidden = false;
    $("#igEmpty").hidden = true;
  } catch (_) { fallback(); }
}

function renderServices() {
  $("#servicesTrack").innerHTML = DATA.services
    .map((s, i) => {
      const c = s[lang];
      return `<article class="svc" data-reveal data-delay="${i}" data-tilt>
        <span class="svc__num">0${i + 1}</span>
        <div class="svc__icon">${ICONS[s.icon]}</div>
        <h3>${esc(c.t)}</h3>
        <p>${esc(c.d)}</p>
        <button class="link-more" data-service="${s.id}">${t("learn")} <i class="chev">›</i></button>
      </article>`;
    })
    .join("");
}

const projectImg = (p) => p.src || `assets/work/${p.img}.jpg`;

function projectCard(p, idx, dark = false, delay = 0) {
  const c = p[lang];
  return `<article class="card${dark ? " card--dark" : ""}" data-project="${idx}" data-cat="${p.cat}" data-reveal data-delay="${delay}" data-cursor="view" tabindex="0" role="button" aria-label="${esc(c.t)}">
    <div class="card__media"><img src="${projectImg(p)}" alt="${esc(c.t)}" loading="lazy" decoding="async" /></div>
    <div class="card__body">
      <h3>${esc(c.t).replace(" | ", " | <br/>")}</h3>
      <div class="card__meta"><span>${esc(c.c)}</span><span class="tag">${esc(p.tags[0])}</span></div>
    </div>
  </article>`;
}

let currentFilter = "all";
function renderWork() {
  const cats = ["all", "identity", "rebrand", "logos", "type"];
  $("#workFilters").innerHTML = cats
    .map((c) => {
      const n = c === "all" ? DATA.projects.length : DATA.projects.filter((p) => p.cat === c).length;
      return `<button class="filter${c === currentFilter ? " is-active" : ""}" data-filter="${c}" role="tab">${t("filter." + c)}<sup>${n}</sup></button>`;
    })
    .join("");
  // Featured grid shows all projects; first 8 visible under "All"
  $("#workGrid").innerHTML = DATA.projects.map((p, i) => projectCard(p, i, false, i % 4)).join("");
  applyFilter(currentFilter, false);
  // (project rail in the partners section removed on request — partners show logos only)
}

function applyFilter(cat, animate = true) {
  currentFilter = cat;
  $$("#workFilters .filter").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === cat));
  const cards = $$("#workGrid .card");
  const show = (card, i) => (cat === "all" ? DATA.featured.includes(+card.dataset.project) : card.dataset.cat === cat);
  if (!animate) {
    cards.forEach((c, i) => c.classList.toggle("is-hidden", !show(c, i)));
    return;
  }
  cards.forEach((c) => c.classList.add("is-leaving"));
  setTimeout(() => {
    cards.forEach((c, i) => {
      c.classList.toggle("is-hidden", !show(c, i));
      reveal(c);
    });
    requestAnimationFrame(() => {
      let k = 0;
      cards.forEach((c) => {
        if (!c.classList.contains("is-hidden")) {
          c.style.transitionDelay = `${k++ * 0.06}s`;
          c.classList.remove("is-leaving");
          setTimeout(() => (c.style.transitionDelay = ""), 900);
        }
      });
    });
  }, 300);
}

function renderProcess() {
  $("#timelineSteps").innerHTML = DATA.process
    .map((s, i) => `<div class="step" data-reveal data-delay="${i}">
        <div class="step__num">0${i + 1}</div>
        <div class="step__dot"></div>
        <div class="step__body"><h4>${esc(s[lang][0])}</h4><p>${esc(s[lang][1])}</p></div>
      </div>`)
    .join("");
  $("#receiveItems").innerHTML = DATA.receive[lang]
    .map((r, i) => `<div class="ritem">${RECEIVE_ICONS[i]}<span>${esc(r).replace("\n", "<br/>")}</span></div>`)
    .join("");
}

function uniqueTestimonials() {
  const seen = new Set();
  return DATA.testimonials.filter((q) => { const k = JSON.stringify(q.name) + q.en; if (seen.has(k)) return false; seen.add(k); return true; });
}
function renderTestimonials() {
  const list = uniqueTestimonials();
  $("#testiTrack").innerHTML = list
    .map((q) => {
      const nm = typeof q.name === "string" ? q.name : q.name[lang] || q.name.en;
      const initials = nm.split(" ").map((w) => w[0]).slice(0, 2).join("");
      const rl = typeof q.role === "string" ? q.role : q.role[lang];
      return `<figure class="quote" data-reveal>
        <div class="quote__mark">“</div>
        <blockquote><p>${esc(q[lang])}</p></blockquote>
        <div class="quote__mark quote__mark--end">”</div>
        <figcaption class="quote__author">${q.photo ? `<img class="avatar avatar--photo" src="${esc(q.photo)}" alt="${esc(nm)}" loading="lazy" decoding="async" />` : `<span class="avatar">${esc(initials)}</span>`}<div><strong>${esc(nm)}</strong><span>${esc(rl)}</span></div></figcaption>
      </figure>`;
    })
    .join("");
  $("#testiDots").innerHTML = (list.length > 1 ? list : []).map((_, i) => `<button aria-label="Go to review ${i + 1}" data-dot="${i}"${i === 0 ? ' class="is-active"' : ""}></button>`).join("");
}

function renderProducts() {
  $("#productsGrid").innerHTML = DATA.products
    .map((p, i) => p.free
      ? `<a class="product product--free" href="${p.href}" target="_blank" rel="noopener" data-reveal data-delay="${i}">
        <span class="product__badge">${t("products.free")}</span>
        <h3>${esc(p[lang][0])}</h3><p>${esc(p[lang][1])}</p>${p.icon}
        <span class="product__cta">${t("products.download")}</span>
      </a>`
      : `<article class="product" data-reveal data-delay="${i}" data-product>
        <span class="product__badge">${t("products.soon")}</span>
        <h3>${esc(p[lang][0])}</h3><p>${esc(p[lang][1])}</p>${p.icon}
      </article>`)
    .join("");
}

function renderSocials() {
  const s = { ...CONFIG.socials };
  if (!s.whatsapp && CONFIG.whatsapp) s.whatsapp = `https://wa.me/${CONFIG.whatsapp}`;
  const svg = {
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.4c-.1-1.7-.5-3.2-1.7-4.4S17.4 1.4 15.7 1.3C13.9 1.2 10.1 1.2 8.3 1.3 6.6 1.4 5.1 1.8 3.9 3S2.2 5.7 2.1 7.4C2 9.2 2 13 2.1 14.8c.1 1.7.5 3.2 1.7 4.4s2.7 1.6 4.4 1.7c1.8.1 5.6.1 7.4 0 1.7-.1 3.2-.5 4.4-1.7s1.6-2.7 1.7-4.4c.2-1.8.2-5.6.2-7.4zM19.6 17a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.8.4s-4.5.1-5.8-.4A3.3 3.3 0 0 1 4.4 17c-.5-1.3-.4-4.3-.4-5.8s-.1-4.5.4-5.8A3.3 3.3 0 0 1 6.2 3.6c1.3-.5 4.3-.4 5.8-.4s4.5-.1 5.8.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.8s.1 4.5-.4 5.8z"/></svg>',
    behance: '<svg viewBox="0 0 24 24"><path d="M9.5 11.3c.8-.4 1.6-1.1 1.6-2.4C11.1 6.3 9.2 6 7.4 6H2v12h5.6c2.1 0 4.2-1 4.2-3.5 0-1.5-.8-2.8-2.3-3.2zM4.5 8h2.4c.9 0 1.7.3 1.7 1.3s-.6 1.4-1.5 1.4H4.5zm2.7 8H4.5v-3.3h2.8c1.1 0 1.9.5 1.9 1.7S8.3 16 7.2 16zM20.8 13.5c0-2.6-1.5-4.7-4.2-4.7-2.6 0-4.4 2-4.4 4.6 0 2.7 1.7 4.6 4.4 4.6 2.1 0 3.4-.9 4-2.9h-2.2c-.2.7-1.1 1.1-1.7 1.1-1.4 0-2.1-.8-2.1-2.2h6.2v-.5zm-6.2-1c.1-1.1.8-1.8 2-1.8 1.1 0 1.7.7 1.8 1.8zM15 7h4.9v1.2H15z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.6.1-.7.9-.9 1.1-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.6-.5h-.6a1 1 0 0 0-.8.4 3.2 3.2 0 0 0-1 2.4 5.6 5.6 0 0 0 1.2 3 12.7 12.7 0 0 0 4.9 4.3c1.8.8 2.5.8 3.4.7a2.9 2.9 0 0 0 1.9-1.4 2.4 2.4 0 0 0 .2-1.4c-.1-.1-.3-.2-.5-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.5z"/></svg>',
  };
  $("#socials").innerHTML = Object.entries(s)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${k}">${svg[k]}</a>`)
    .join("");
}

/* ---------------------------------------------------------
   I18N
   --------------------------------------------------------- */
function splitHeroTitle() {
  const h = $("[data-split]");
  if (!h) return;
  const parts = t("hero.title").split(/<br\s*\/?>/i);
  let k = 0;
  h.innerHTML = parts
    .map((line) => line.trim().split(/\s+/).map((w) => `<span class="w"><span style="transition-delay:${0.15 + k++ * 0.09}s">${w}</span></span>`).join(" "))
    .join("<br/>");
}

/* ---------- SEO: title, description, canonical and URL follow the language ----------
   Arabic URL = page.html, English URL = page.html?lang=en (both listed in sitemap.xml + hreflang).
   Static <head> tags in each HTML file carry the Arabic version; keep them in sync with SEO_PAGES. */
const SITE_URL = "https://issaaltabbal.github.io/issa-altabbal/";
const SEO_PAGES = {
 "index": {
  "ar": [
   "عيسى الطبال | مصمم ومتخصص علامات تجارية وهوية بصرية في ليبيا",
   "عيسى الطبال، متخصص ليبي في بناء وتطوير العلامات التجارية منذ 2017: استراتيجية العلامة، تصميم الهوية البصرية، وإعادة بناء العلامة للشركات ورواد الأعمال. أبدأ بالمشكلة، لا بالشعار."
  ],
  "en": [
   "Issa Altabbal | Brand Designer & Branding Specialist, Libya",
   "Issa Altabbal is a Libyan branding specialist designing since 2017: brand strategy, visual identity design and rebranding for companies and founders. I start with the problem, not the logo."
  ]
 },
 "about": {
  "ar": [
   "من هو عيسى الطبال؟ | متخصص ليبي في بناء العلامات التجارية",
   "عيسى الطبال متخصص ليبي في بناء وتصميم وتطوير العلامات التجارية، بدأ مسيرته في التصميم عام 2017، ويجمع بين التفكير الاستراتيجي وفهم الأعمال والتوجيه الإبداعي وتصميم الهوية البصرية."
  ],
  "en": [
   "About Issa Altabbal | Libyan Branding Specialist",
   "Issa Altabbal is a Libyan branding specialist who builds, designs and develops brands. Designing since 2017, he combines strategic thinking, business understanding, creative direction and visual identity design."
  ]
 },
 "services": {
  "ar": [
   "خدمات بناء العلامة التجارية والهوية البصرية | عيسى الطبال",
   "خدمات عيسى الطبال: استراتيجية العلامة، تصميم الهوية البصرية، إعادة بناء العلامة، تصميم التغليف، وجلسة تشخيص العلامة لأصحاب المشاريع في ليبيا وخارجها."
  ],
  "en": [
   "Branding Services: Strategy, Visual Identity, Rebranding | Issa Altabbal",
   "Brand strategy, visual identity design, rebranding, packaging design and a paid brand diagnosis session, by Libyan branding specialist Issa Altabbal."
  ]
 },
 "work": {
  "ar": [
   "أعمال عيسى الطبال | مشاريع هوية بصرية ودراسات حالة",
   "مختارات من مشاريع عيسى الطبال في تصميم الهوية البصرية وإعادة بناء العلامات التجارية لعملاء في ليبيا وخارجها، مع دراسات حالة تشرح التفكير وراء كل مشروع."
  ],
  "en": [
   "Work | Brand Identity Projects & Case Studies — Issa Altabbal",
   "Selected brand identity and rebranding projects by Issa Altabbal for clients in Libya and abroad, with case studies that explain the thinking behind each one."
  ]
 },
 "case-lnet": {
  "ar": [
   "LNET | تحديث الهوية البصرية — دراسة حالة | عيسى الطبال",
   "دراسة حالة: LNET | تحديث الهوية البصرية. كيف فكّر عيسى الطبال في المشكلة قبل التصميم، والقرارات التي بُنيت عليها العلامة."
  ],
  "en": [
   "LNET | Brand Identity Refresh — Case Study | Issa Altabbal",
   "Case study: LNET | Brand Identity Refresh. How Issa Altabbal approached the problem before the design, and the decisions the brand was built on."
  ]
 },
 "case-itizan": {
  "ar": [
   "إتزان | هوية بصرية ومنتجات — دراسة حالة | عيسى الطبال",
   "دراسة حالة: إتزان | هوية بصرية ومنتجات. كيف فكّر عيسى الطبال في المشكلة قبل التصميم، والقرارات التي بُنيت عليها العلامة."
  ],
  "en": [
   "Itizan | Brand Identity & Merchandise — Case Study | Issa Altabbal",
   "Case study: Itizan | Brand Identity & Merchandise. How Issa Altabbal approached the problem before the design, and the decisions the brand was built on."
  ]
 },
 "case-hanan": {
  "ar": [
   "Hanan Esbaga | هوية تصوير أعراس — دراسة حالة | عيسى الطبال",
   "دراسة حالة: Hanan Esbaga | هوية تصوير أعراس. كيف فكّر عيسى الطبال في المشكلة قبل التصميم، والقرارات التي بُنيت عليها العلامة."
  ],
  "en": [
   "Hanan Esbaga | Wedding Photography Identity — Case Study | Issa Altabbal",
   "Case study: Hanan Esbaga | Wedding Photography Identity. How Issa Altabbal approached the problem before the design, and the decisions the brand was built on."
  ]
 },
 "case-falso": {
  "ar": [
   "فالصو | إعادة بناء العلامة ودليل الهوية — دراسة حالة | عيسى الطبال",
   "دراسة حالة: فالصو | إعادة بناء العلامة ودليل الهوية. كيف فكّر عيسى الطبال في المشكلة قبل التصميم، والقرارات التي بُنيت عليها العلامة."
  ],
  "en": [
   "Falso | Rebrand & Brand Guidelines — Case Study | Issa Altabbal",
   "Case study: Falso | Rebrand & Brand Guidelines. How Issa Altabbal approached the problem before the design, and the decisions the brand was built on."
  ]
 },
 "products": {
  "ar": [
   "منتجات ودورات عيسى الطبال في بناء العلامة (قريباً)",
   "أدوات وأدلة ودورات من عيسى الطبال تساعد أصحاب المشاريع على التفكير بوضوح في علاماتهم قبل أي تصميم. قريباً، سجّل بريدك لتعرف أولاً."
  ],
  "en": [
   "Branding Tools & Courses by Issa Altabbal (Coming Soon)",
   "Tools, guides and courses by Issa Altabbal that help founders think clearly about their brand before any design work. Coming soon."
  ]
 }
};
function applySeo() {
  const file = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const page = SEO_PAGES[file];
  const url = SITE_URL + (file === "index" ? "" : file + ".html") + (lang === "en" ? "?lang=en" : "");
  if (page) {
    const [title, desc] = page[lang] || page.ar;
    document.title = title;
    const setMeta = (sel, v) => { const m = document.querySelector(sel); if (m) m.setAttribute("content", v); };
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "ar_LY");
    setMeta('meta[property="og:locale:alternate"]', lang === "en" ? "ar_LY" : "en_US");
    let c = document.querySelector('link[rel="canonical"]');
    if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); }
    c.href = url;
  }
  // keep the address bar in step with the language, so a shared link opens in the same language
  try {
    const u = new URL(location.href);
    if (lang === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
    if (u.href !== location.href) history.replaceState(history.state, "", u.href);
  } catch (_) {}
}

function applyLang(next, first = false) {
  lang = next;
  try { localStorage.setItem("lang", lang); } catch (_) {}
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL() ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $("#langCurrent").textContent = lang.toUpperCase();
  $$(".js-lang-label").forEach((el) => (el.textContent = lang.toUpperCase()));
  $$(".lang__menu button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
  splitHeroTitle();
  renderProblems();
  renderChain();
  renderPaths();
  if (typeof renderOffer === "function") renderOffer();
  renderFit();
  renderValues();
  renderCases();
  renderCaseCards();
  renderReel();
  renderCaseDetail();
  renderServices();
  renderWork();
  renderProcess();
  renderTestimonials();
  renderProducts();
  renderChips();
  renderMap();
  setFormMode(formMode);
  applySeo();
  observeReveals();
  if (!first) {
    // already-visible content should show immediately after a language switch
    $$("[data-reveal]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) reveal(el);
    });
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
    requestAnimationFrame(moveNavIndicator);
    railsUpdate();
  }
}

/* ---------------------------------------------------------
   REVEAL / COUNTERS
   --------------------------------------------------------- */
const revealIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        reveal(e.target);
        revealIO.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
);
// Show an element, then drop the reveal attribute so its own hover/transition styles take over.
function reveal(el) {
  if (!el.hasAttribute("data-reveal")) return;
  el.classList.add("is-in");
  const wait = 1500 + (Number(el.dataset.delay) || 0) * 100;
  setTimeout(() => { el.removeAttribute("data-reveal"); el.style.removeProperty("--rd"); }, wait);
}
function observeReveals() {
  $$("[data-reveal]:not(.is-in)").forEach((el) => {
    el.style.setProperty("--rd", (Number(el.dataset.delay) || 0) * 0.1);
    revealIO.observe(el);
  });
}

const countIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      countIO.unobserve(el);
      const end = +el.dataset.count;
      if (reduced) return (el.textContent = end);
      const dur = 1800 + end * 2;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        el.textContent = Math.round(end * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  },
  { threshold: 0.6 }
);

/* ---------------------------------------------------------
   HEADER / NAV
   --------------------------------------------------------- */
const header = $("#header");
let lastY = 0;
function moveNavIndicator() {
  const active = $(".nav__link.is-active");
  const ind = $("#navIndicator");
  if (!active || !ind) return;
  ind.style.width = active.offsetWidth + "px";
  ind.style.transform = `translateX(${active.offsetLeft}px)`;
  ind.style.opacity = 1;
}
function setActiveNav(id) {
  $$(".nav__link, .mobile-menu__nav a, .footer__nav a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
  moveNavIndicator();
}
const sectionMap = { home: "home", impact: "home", collaborations: "home", work: "work", cases: "work", problem: "services", services: "services", process: "process", about: "about", testimonials: "about", fit: "contact", instagram: "contact", products: "contact", contact: "contact" };
const navIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && sectionMap[e.target.id] && setActiveNav(sectionMap[e.target.id])),
  { rootMargin: "-45% 0px -50% 0px" }
);

function openMobileMenu(open) {
  $("#mobileMenu").classList.toggle("is-open", open);
  $("#burger").classList.toggle("is-open", open);
  $("#burger").setAttribute("aria-expanded", open);
  document.body.classList.toggle("no-scroll", open);
}

/* ---------------------------------------------------------
   SCROLL-DRIVEN EFFECTS (one rAF loop)
   --------------------------------------------------------- */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? y / max : 0;
    const tlRect = has("timeline") ? $("#timeline").getBoundingClientRect() : null;
    $("#scrollProgress").style.transform = `scaleX(${p})`;
    $("#toTopBar").style.strokeDashoffset = 138.2 * (1 - p);
    $("#toTop").classList.toggle("is-visible", y > 700);
    header.classList.toggle("is-scrolled", y > 40);
    if (!$("#mobileMenu").classList.contains("is-open")) header.classList.toggle("is-hidden", y > lastY && y > 600);
    lastY = y;

    // timeline progress
    if (tlRect) {
      const tl = $("#timeline"), r = tlRect;
      const prog = Math.min(Math.max((innerHeight * 0.75 - r.top) / (r.height * 0.9), 0), 1);
      $("#timelineFill").style.transform = `scaleX(${prog})`;
      $$(".step", tl).forEach((s, i, arr) => s.classList.toggle("is-active", prog >= i / arr.length + 0.02 || prog === 1));
    }

    // parallax
    if (false) {
      $$("[data-parallax]").forEach((el) => {
        const rr = el.parentElement.getBoundingClientRect();
        if (rr.bottom < 0 || rr.top > innerHeight) return;
        const c = rr.top + rr.height / 2 - innerHeight / 2;
        el.style.transform = `translateY(${c * -+el.dataset.parallax}px)`;
      });
      const hv = $("#heroVisual");
      if (y < innerHeight) hv.style.translate = `0 ${y * 0.18}px`;
    }
    ticking = false;
  });
}

/* ---------------------------------------------------------
   POINTER EFFECTS
   --------------------------------------------------------- */
function initCursor() {
  if (!finePointer || reduced) return;
  const ring = $("#cursor"), dot = $("#cursorDot"), label = $("#cursorLabel");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    document.body.classList.add("has-cursor");
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });
  document.addEventListener("pointerleave", () => document.body.classList.remove("has-cursor"));
  const loop = () => {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener("pointerover", (e) => {
    const view = e.target.closest("[data-cursor='view']");
    const rail = !view && e.target.closest(".rail");
    const hov = e.target.closest("a, button, input, select, textarea, .partner, [data-product]");
    document.body.classList.toggle("cursor-view", !!(view || rail));
    document.body.classList.toggle("cursor-hover", !!hov && !view);
    label.textContent = view ? t("view") : rail ? t("drag") : "";
  });
}

function initMagnetic() {
  if (!finePointer || reduced) return;
  document.addEventListener("pointermove", (e) => {
    const m = e.target.closest(".magnetic");
    $$(".magnetic.is-mag").forEach((b) => {
      if (b !== m) { b.classList.remove("is-mag"); b.style.transform = ""; }
    });
    if (!m) return;
    const r = m.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    m.classList.add("is-mag");
    m.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
  });
}

function initHeroPointer() {
  if (!finePointer || reduced) return;
  const hero = $(".hero"), glow = $("#heroGlow"), photo = $(".hero__photo");
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    glow.style.transform = `translate(${nx * 120}px, ${ny * 80}px)`;
    if (document.body.classList.contains("is-ready")) photo.style.transform = `translate(${nx * -18}px, ${ny * -10}px)`;
  });
  hero.addEventListener("pointerleave", () => { glow.style.transform = ""; photo.style.transform = ""; });
}

function initTilt() {
  if (!finePointer || reduced) return;
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest("[data-tilt]");
    $$("[data-tilt].is-tilt").forEach((c) => { if (c !== card) { c.classList.remove("is-tilt"); c.style.transform = ""; } });
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.classList.add("is-tilt");
    card.style.setProperty("--mx", x * 100 + "%");
    card.style.setProperty("--my", y * 100 + "%");
    card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-6px)`;
  });
}

/* ---------------------------------------------------------
   RAILS (carousels)
   --------------------------------------------------------- */
function railStep(rail) {
  const first = rail.firstElementChild;
  if (!first) return 300;
  const gap = parseFloat(getComputedStyle(rail).columnGap) || 14;
  return (first.offsetWidth + gap) * Math.max(1, Math.floor((rail.clientWidth * 0.7) / (first.offsetWidth + gap)));
}
function railScroll(id, dir) {
  const rail = document.getElementById(id);
  rail.scrollBy({ left: railStep(rail) * dir * (isRTL() ? -1 : 1), behavior: reduced ? "auto" : "smooth" });
}
function railsUpdate() {
  $$(".rail").forEach((rail) => {
    const pos = Math.abs(rail.scrollLeft), max = rail.scrollWidth - rail.clientWidth - 4;
    $$(`[data-scroll-prev="${rail.id}"]`).forEach((b) => (b.disabled = pos <= 4));
    $$(`[data-scroll-next="${rail.id}"]`).forEach((b) => (b.disabled = pos >= max));
    if (rail.id === "testiTrack") {
      const step = rail.firstElementChild ? rail.firstElementChild.offsetWidth + 14 : 1;
      const idx = pos >= max ? uniqueTestimonials().length - 1 : Math.round(pos / step);
      $$("#testiDots button").forEach((d, i) => d.classList.toggle("is-active", i === idx));
    }
  });
}
function initRails() {
  document.addEventListener("click", (e) => {
    const p = e.target.closest("[data-scroll-prev]"), n = e.target.closest("[data-scroll-next]");
    if (p) railScroll(p.dataset.scrollPrev, -1);
    if (n) railScroll(n.dataset.scrollNext, 1);
    const d = e.target.closest("[data-dot]");
    if (d) {
      const rail = $("#testiTrack"), card = rail.children[+d.dataset.dot];
      rail.scrollTo({ left: card.offsetLeft - rail.firstElementChild.offsetLeft, behavior: "smooth" });
    }
  });
  $$(".rail").forEach((rail) => {
    rail.addEventListener("scroll", railsUpdate, { passive: true });
    // mouse drag-to-scroll
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6 && !moved) { moved = true; rail.classList.add("is-dragging"); }
      if (moved) rail.scrollLeft = sl - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) {
        rail.classList.remove("is-dragging");
        // snap to nearest card
        const step = rail.firstElementChild.offsetWidth + 14;
        rail.scrollTo({ left: Math.round(rail.scrollLeft / step) * step, behavior: "smooth" });
        rail._justDragged = true;
        setTimeout(() => { rail._justDragged = false; moved = false; }, 80);
      }
    });
  });
  // testimonials autoplay
  const tr = $("#testiTrack");
  let hover = false;
  tr.addEventListener("pointerenter", () => (hover = true));
  tr.addEventListener("pointerleave", () => (hover = false));
  if (false) setInterval(() => {
    if (hover || document.hidden) return;
    const r = tr.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const max = tr.scrollWidth - tr.clientWidth - 4;
    if (Math.abs(tr.scrollLeft) >= max) tr.scrollTo({ left: 0, behavior: "smooth" });
    else railScroll("testiTrack", 1);
  }, 5000);
  railsUpdate();
  addEventListener("resize", railsUpdate);
}

/* ---------------------------------------------------------
   MODALS
   --------------------------------------------------------- */
let lastFocus = null;
function openModal(id) {
  const m = document.getElementById(id);
  lastFocus = document.activeElement;
  $$(".modal.is-open").forEach((o) => o !== m && o.classList.remove("is-open"));
  m.classList.add("is-open");
  document.body.classList.add("no-scroll");
  setTimeout(() => $(".modal__close", m).focus({ preventScroll: true }), 50);
}
function closeModal(m) {
  m.classList.remove("is-open");
  if (!$(".modal.is-open")) document.body.classList.remove("no-scroll");
  if (m.id === "contactModal") setTimeout(() => m.classList.remove("is-success"), 500);
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
}

/* Project lightbox */
let pmIndex = 0;
function showProject(i, animate = true) {
  const list = DATA.projects;
  pmIndex = (i + list.length) % list.length;
  const p = list[pmIndex], c = p[lang];
  const img = $("#pmImg");
  const swap = () => {
    img.src = projectImg(p);
    img.alt = c.t;
    img.classList.remove("is-swapping");
  };
  if (animate) { img.classList.add("is-swapping"); setTimeout(swap, 250); } else swap();
  $("#pmTitle").textContent = c.t;
  $("#pmClient").textContent = c.c;
  $("#pmTags").innerHTML = [t("filter." + p.cat), ...p.tags].map((x) => `<span class="tag">${esc(x)}</span>`).join("");
  const svc = DATA.services.find((s) => s.id === p.cat) || DATA.services[1];
  $("#pmDesc").textContent = c.d || svc[lang].long;
  const bl = $("#pmBehance");
  if (p.behance) { bl.href = p.behance; bl.hidden = false; } else bl.hidden = true;  // black button where the subtitle was
  $("#pmCase").innerHTML = ["problem", "decision", "result"]
    .filter((k) => c[k])
    .map((k) => `<dt>${t("case." + k)}</dt><dd>${esc(c[k])}</dd>`)
    .join("");
  $("#pmCount").textContent = `${String(pmIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
}

/* Service / about info modal */
function openService(id) {
  const s = DATA.services.find((x) => x.id === id);
  const c = s[lang];
  $("#infoBody").innerHTML = `<div class="info__icon">${ICONS[s.icon]}</div>
    <h3>${esc(c.t)}</h3><p>${esc(c.long)}</p>
    <ul>${c.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
    <button class="btn btn--primary" data-open-contact="project" data-preselect="${s.id}">${t("info.request")} <i class="arr">↗</i></button>`;
  openModal("infoModal");
}
function openAbout() {
  $("#infoBody").innerHTML = `<img src="assets/img/badge.png" alt="" style="width:84px;filter:invert(1) hue-rotate(180deg)" />
    <h3>${t("about.modalTitle")}</h3><p>${t("about.modalP1")}</p><p style="margin-top:12px">${t("about.modalP2")}</p>
    <h4 style="margin-top:22px;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--yellow-deep)">${t("about.valuesTitle")}</h4>
    <ul>${t("about.modalList").map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
    <button class="btn btn--primary" data-open-contact="consult">${t("cta.book")} <i class="arr">↗</i></button>`;
  openModal("infoModal");
}

/* Contact form */
let formMode = "project";
const selectedServices = new Set();
function renderChips() {
  $("#serviceChips").innerHTML = DATA.services
    .map((s) => `<button type="button" class="chip${selectedServices.has(s.id) ? " is-on" : ""}" data-chip="${s.id}">${esc(s[lang].t)}</button>`)
    .join("");
}
function setFormMode(mode) {
  formMode = mode;
  $("#contactForm").dataset.mode = mode;
  $$(".tabs__btn").forEach((b) => b.classList.toggle("is-active", b.dataset.mode === mode));
  $("#contactTitle").textContent = t(mode === "project" ? "form.titleProject" : "form.titleConsult");
  requestAnimationFrame(() => {
    const a = $(".tabs__btn.is-active"), pill = $(".tabs__pill");
    if (a && a.offsetWidth) { pill.style.width = a.offsetWidth + "px"; pill.style.transform = `translateX(${a.offsetLeft}px)`; }
  });
}
function openContact(mode, preselect) {
  if (preselect) { selectedServices.clear(); selectedServices.add(preselect); }
  else if (mode === "consult" && !selectedServices.size) selectedServices.add("consult");
  renderChips();
  $("#contactModal").classList.remove("is-success");
  openModal("contactModal");
  setFormMode(mode);
}
function validate(form) {
  let ok = true;
  $$("[required]", form).forEach((input) => {
    const field = input.closest(".field");
    let valid = input.value.trim() !== "";
    if (valid && input.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    field.classList.toggle("is-invalid", !valid);
    if (!valid && ok) { input.focus(); ok = false; }
  });
  return ok;
}
function buildMessage(d) {
  const L = (k) => I18N.en[k];
  const out = [`${formMode === "project" ? "New project request" : "Consultation booking"} — via website`, ""];
  const add = (label, v) => v && out.push(`${label}: ${v}`);
  add(L("form.name"), d.name);
  add(L("form.email"), d.email);
  add(L("form.phone"), d.phone);
  add(L("form.company"), d.company);
  add("Services", d.services);
  if (formMode === "project") { add(L("form.budget"), d.budget); add(L("form.timeline"), d.timeline); }
  else { add("Preferred time", [d.when, d.date].filter(Boolean).join(" — ")); add(L("form.format"), d.format); }
  out.push("", d.message);
  return out.join("\n");
}
async function submitContact(e) {
  e.preventDefault();
  const form = e.target;
  if (!validate(form)) return;
  const fd = new FormData(form);
  if (fd.get("_gotcha")) return; // bot
  const d = Object.fromEntries(fd.entries());
  d.services = [...selectedServices].map((id) => DATA.services.find((s) => s.id === id).en.t).join(", ");
  d.type = formMode;
  const msg = buildMessage(d);
  const subject = `${formMode === "project" ? "Project request" : "Consultation"} — ${d.name}`;
  const btn = $("button[type=submit]", form);
  const actions = $("#successActions");
  actions.innerHTML = "";

  const endpoint = CONFIG.web3formsKey ? "https://api.web3forms.com/submit" : CONFIG.formEndpoint;
  if (endpoint) {
    btn.classList.add("is-loading"); btn.disabled = true;
    try {
      const res = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, _subject: subject, subject, from_name: "Issa Altabbal website", summary: msg, ...(CONFIG.web3formsKey ? { access_key: CONFIG.web3formsKey } : {}) }),
      });
      if (!res.ok) throw new Error(res.status);
      $("#formSuccess p").textContent = t("form.thanksSent");
      if (CONFIG.whatsapp) actions.innerHTML = `<a class="btn btn--primary" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">${t("form.viaWa")} <i class="arr">↗</i></a>`;
      $("#contactModal").classList.add("is-success");
      form.reset(); selectedServices.clear(); renderChips();
    } catch (err) {
      toast(t("form.error"));
    } finally {
      btn.classList.remove("is-loading"); btn.disabled = false;
    }
    return;
  }

  // No endpoint: hand off to the visitor's email app / WhatsApp
  if (!CONFIG.email && !CONFIG.whatsapp) return toast(t("form.noContact"), 6000);
  if (CONFIG.email) actions.innerHTML += `<a class="btn btn--primary" href="mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}">${t("form.viaEmail")} <i class="arr">↗</i></a>`;
  if (CONFIG.whatsapp) actions.innerHTML += `<a class="btn ${CONFIG.email ? "btn--outline-dark" : "btn--primary"}" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">${t("form.viaWa")} <i class="arr">↗</i></a>`;
  $("#formSuccess p").textContent = t("form.thanksP");
  $("#contactModal").classList.add("is-success");
}

async function submitCrm(e) {
  e.preventDefault();
  const form = e.target;
  if (!validate(form)) return;
  const status = $(".crm-status", form), btn = $("[type=submit]", form);
  const data = new URLSearchParams(new FormData(form));
  if (data.get("website")) return; // bot trap
  data.set("lang", lang);
  if (!data.get("consent")) data.set("consent", "no");
  if (!data.get("source")) {
    const ref = new URLSearchParams(location.search).get("utm_source");
    data.set("source", ref || (document.referrer ? new URL(document.referrer).hostname : "الموقع / مباشر"));
  }
  btn.disabled = true;
  status.textContent = t("crm.sending");
  try {
    if (CONFIG.crmUrl) {
      await fetch(CONFIG.crmUrl, { method: "POST", mode: "no-cors", body: data });
    } else if (CONFIG.web3formsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), access_key: CONFIG.web3formsKey, subject: "Waiting list — " + (data.get("item") || ""), from_name: "Issa Altabbal website" }),
      });
      if (!res.ok) throw new Error(res.status);
    } else throw new Error("no endpoint");
    form.reset();
    status.textContent = t("crm.ok");
  } catch (_) {
    status.textContent = t("crm.err");
  } finally {
    btn.disabled = false;
  }
}

async function submitNotify(e) {
  e.preventDefault();
  if (e.target.hasAttribute("data-crm")) return; // handled by submitCrm
  const form = e.target, input = $("input", form);
  const v = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    form.classList.remove("is-error"); void form.offsetWidth; form.classList.add("is-error");
    input.focus();
    return;
  }
  form.classList.remove("is-error");
  const ep = CONFIG.web3formsKey ? "https://api.web3forms.com/submit" : CONFIG.formEndpoint;
  if (ep) {
    try {
      await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email: v, type: "products-waitlist", _subject: "Products waitlist", subject: "Products waitlist", ...(CONFIG.web3formsKey ? { access_key: CONFIG.web3formsKey } : {}) }) });
    } catch (_) { return toast(t("form.error")); }
  } else if (CONFIG.email) {
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Products waitlist")}&body=${encodeURIComponent("Please notify me when products launch: " + v)}`;
  } else {
    return toast(t("form.noContact"), 6000);
  }
  form.reset();
  toast(t("products.thanks"));
}

/* ---------------------------------------------------------
   EVENTS
   --------------------------------------------------------- */
function bindEvents() {
  document.addEventListener("click", (e) => {
    const dragged = e.target.closest(".rail");
    if (dragged && dragged._justDragged) return;
    const oc = e.target.closest("[data-open-contact]");
    if (oc) { e.preventDefault(); openMobileMenu(false); openContact(oc.dataset.openContact, oc.dataset.preselect); return; }
    const card = e.target.closest("[data-project]");
    if (card) { showProject(+card.dataset.project, false); openModal("projectModal"); return; }
    const svc = e.target.closest("[data-service]");
    if (svc) { openService(svc.dataset.service); return; }
    if (e.target.closest("[data-open-about]")) { openAbout(); return; }
    if (e.target.closest("[data-product]")) {
      toast(t("products.click"));
      const form = $("#notifyForm");
      // Always scroll to the email field. Only put the cursor in it for a real mouse click —
      // focusing after a finger tap pops the phone keyboard open (some phone browsers claim
      // to have a mouse, so judge by the tap itself, not by the device).
      const byMouse = e.pointerType ? e.pointerType === "mouse" : finePointer && innerWidth > 900;
      const targetY = () => {
        const r = form.getBoundingClientRect();
        return Math.max(0, r.top + scrollY - (innerHeight - r.height) / 2);
      };
      window.scrollTo({ top: targetY(), behavior: reduced ? "auto" : "smooth" });
      // some Android browsers drop a smooth scroll if another scroll starts — make sure we arrive
      setTimeout(() => {
        const r = form.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) window.scrollTo({ top: targetY(), behavior: "auto" });
        if (byMouse) form.querySelector("input:not([type=hidden]):not(.hp)").focus({ preventScroll: true });
      }, 900);
      form.classList.remove("is-pulse"); void form.offsetWidth; form.classList.add("is-pulse");
      return;
    }
    const close = e.target.closest("[data-close]");
    if (close) { closeModal(close.closest(".modal")); return; }
    const f = e.target.closest("[data-filter]");
    if (f) { applyFilter(f.dataset.filter); return; }
    const chip = e.target.closest("[data-chip]");
    if (chip) { const id = chip.dataset.chip; selectedServices.has(id) ? selectedServices.delete(id) : selectedServices.add(id); chip.classList.toggle("is-on"); return; }
    const tab = e.target.closest(".tabs__btn");
    if (tab) { setFormMode(tab.dataset.mode); return; }
    const l = e.target.closest("[data-lang]");
    if (l) { applyLang(l.dataset.lang); $("#lang").classList.remove("is-open"); return; }
    if (e.target.closest("[data-toggle-lang]")) { applyLang(lang === "en" ? "ar" : "en"); return; }
    if (e.target.closest("#langBtn")) { const o = $("#lang").classList.toggle("is-open"); $("#langBtn").setAttribute("aria-expanded", o); return; }
    if (!e.target.closest("#lang")) $("#lang").classList.remove("is-open");
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href").length > 1) {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        openMobileMenu(false);
        window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - (a.getAttribute("href") === "#home" ? 0 : 60), behavior: reduced ? "auto" : "smooth" });
        history.replaceState(null, "", a.getAttribute("href"));
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    const open = $(".modal.is-open");
    if (e.key === "Escape") {
      if (open) closeModal(open);
      else if ($("#mobileMenu").classList.contains("is-open")) openMobileMenu(false);
      $("#lang").classList.remove("is-open");
    }
    if (open && open.id === "projectModal" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const fwd = (e.key === "ArrowRight") !== isRTL();
      showProject(pmIndex + (fwd ? 1 : -1));
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-project]")) { e.preventDefault(); e.target.click(); }
    // keep Tab focus inside open modal
    if (open && e.key === "Tab") {
      const f = $$("button, a[href], input, select, textarea", open).filter((el) => el.offsetParent !== null && !el.disabled);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

$("#pathsToggle").addEventListener("click", () => {
  const rail = $("#servicesTrack"), open = rail.classList.toggle("rail--collapsed") === false;
  $("#pathsToggle").setAttribute("aria-expanded", open);
  $("#pathsToggle i").textContent = open ? "−" : "+";
  $("#pathsArrows").hidden = !open;
  railsUpdate();
});
  $("#burger").addEventListener("click", () => openMobileMenu(!$("#mobileMenu").classList.contains("is-open")));
  $("#pmPrev").addEventListener("click", () => showProject(pmIndex - 1));
  $("#pmNext").addEventListener("click", () => showProject(pmIndex + 1));
  $("#viewAllWork").addEventListener("click", () => { applyFilter("all"); showProject(0, false); openModal("projectModal"); });

  $("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
$("#contactForm").addEventListener("submit", submitContact);
$("#contactForm").addEventListener("change", (e) => {
  if (e.target.name !== "when") return;
  const dt = $(".when__date", $("#contactForm"));
  dt.hidden = e.target.value !== "Specific date";
  if (!dt.hidden) { dt.min = new Date().toISOString().slice(0, 10); try { dt.showPicker && dt.showPicker(); } catch (_) {} }
  else dt.value = "";
});
  $("#contactForm").addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid"));
  $("#notifyForm").addEventListener("submit", submitNotify);
  $$("form[data-crm]").forEach((f) => { f.addEventListener("submit", submitCrm); f.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid")); });

  // swipe in project modal
  let tx = 0;
  $("#projectModal").addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  $("#projectModal").addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) showProject(pmIndex + ((dx < 0) !== isRTL() ? 1 : -1));
  });

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { moveNavIndicator(); setFormMode(formMode); onScroll(); });
}

/* ---------------------------------------------------------
   PRELOADER + INIT
   --------------------------------------------------------- */
function runPreloader() {
  const bar = $(".preloader__bar span"), count = $("#preloaderCount");
  let loaded = document.readyState === "complete";
  addEventListener("load", () => (loaded = true));
  const t0 = performance.now();
  const minDur = 0; // no loading screen
  let shown = 0;
  const step = (now) => {
    const elapsed = Math.max(0, now - t0);
    const target = loaded ? 100 : Math.min(90, (elapsed / Math.max(minDur, 1)) * 90);
    shown += (target - shown) * 0.12;
    if (!Number.isFinite(shown)) shown = 0;
    if (loaded && elapsed > minDur && shown > 99.4) shown = 100;
    bar.style.width = shown + "%";
    count.textContent = Math.round(shown);
    return finish();
    requestAnimationFrame(step);
  };
  const finish = () => {
    bar.style.width = "100%"; count.textContent = "100";
    $("#preloader").classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(() => document.body.classList.add("is-ready"), 150);
    setTimeout(() => $("#preloader").remove(), 1200);
  };
  requestAnimationFrame(step);
}

function init() {
  $("#year").textContent = new Date().getFullYear();
  renderClients();
  renderPartners();
  renderSocials();
  renderInstagram();
  applyLang(lang, true);
  $$("[data-count]").forEach((el) => countIO.observe(el));
  if (!document.body.dataset.page) $$("main section[id]").forEach((s) => navIO.observe(s));
  bindEvents();
  initRails();
  // Pointer effects (custom cursor, magnetic buttons, tilt, hero follow) are off by design: calm, serious feel.
  initMap();
  onScroll();
  moveNavIndicator();
  document.fonts && document.fonts.ready.then(moveNavIndicator);
  runPreloader();
}

init();
