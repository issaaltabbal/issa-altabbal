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
  email: "",              // e.g. "hello@yourdomain.com"
  whatsapp: "",           // international format, digits only, e.g. "9627XXXXXXXX"
  socials: {
    instagram: "",        // full URLs — empty ones are hidden
    behance: "",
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
    { x: 48.7, y: 27.3, count: 2, en: ["France", "Europe"], ar: ["فرنسا", "أوروبا"] },
    { x: 18, y: 31.5, count: 3, en: ["United States", "North America"], ar: ["الولايات المتحدة", "أمريكا الشمالية"] },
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
  { en: ["Better Thinking", "Understand the business and the real problem first."], ar: ["تفكير أفضل", "نفهم المشروع والمشكلة الحقيقية أولاً."] },
  { en: ["Better Decisions", "Positioning, priorities and direction — chosen on purpose."], ar: ["قرارات أفضل", "تموضع وأولويات واتجاه… نختارها عن قصد."] },
  { en: ["Better Brands", "A clear identity system that reflects your real strength."], ar: ["علامات أقوى", "نظام هوية واضح يعكس قوتك الحقيقية."] },
  { en: ["Better Businesses", "More trust, better clients and room to grow."], ar: ["أعمال أفضل", "ثقة أكبر، وعملاء أنسب، ومساحة للنمو."] },
],
// Main service paths. Prices: Arabic version = Libya (LYD), English version = international (USD).
paths: [
  { id: "identity", main: true,
    en: { k: "Path 01", t: "Build a New Brand", d: "For businesses starting out the right way: strategy, visual identity and a brand system built to grow with you.", price: "From $1,500" },
    ar: { k: "المسار ٠١", t: "بناء علامة جديدة", d: "لمن يبدأ مشروعه بالطريقة الصحيحة: استراتيجية وهوية بصرية ونظام علامة يكبر معك.", price: "تبدأ من 4,500 د.ل" } },
  { id: "rebrand", main: true,
    en: { k: "Path 02", t: "Develop an Existing Brand", d: "For established businesses whose brand no longer reflects their strength: audit, repositioning and a rebuilt identity.", price: "Custom scope & quote" },
    ar: { k: "المسار ٠٢", t: "تطوير علامة قائمة", d: "لمشروع قائم وناجح لم تعد علامته تعكس قوته: تدقيق، وإعادة تموضع، وإعادة بناء للهوية.", price: "نطاق وسعر مخصّصان" } },
  { id: "consult",
    en: { k: "Start here", t: "Consultation & Diagnosis", d: "Not sure what you need? We define the problem and the direction before any design work.", price: "" },
    ar: { k: "ابدأ من هنا", t: "استشارة وتشخيص", d: "مش متأكد شنو تحتاج؟ نحدد المشكلة والاتجاه قبل أي تصميم.", price: "" } },
  { id: "campaign",
    en: { k: "Events", t: "Event & Conference Identity", d: "Complete visual identities for events and conferences, from key visual to every printed and digital asset.", price: "Custom scope & quote" },
    ar: { k: "الفعاليات", t: "هوية الفعاليات والمؤتمرات", d: "هويات متكاملة للفعاليات والمؤتمرات، من التصميم الرئيسي حتى كل المطبوعات والمواد الرقمية.", price: "نطاق وسعر مخصّصان" } },
],
fit: {
  yes: {
    en: ["Run an established business whose look doesn’t match its real strength", "Are starting a project and see your brand as an investment, not a cost", "Make decisions and are ready to invest in growth", "Value strategic thinking, not the number of design files"],
    ar: ["عندك مشروع قائم وناجح، لكن ظهوره ما يعكس قوته الحقيقية", "تبدأ مشروعاً وتعرف أن العلامة استثمار وليست تكلفة", "صاحب قرار ومستعد تستثمر في نمو مشروعك", "تقدّر التفكير الاستراتيجي، لا عدد ملفات التصميم"],
  },
  no: {
    en: ["Just need “a quick logo” and nothing more", "Compare offers by price and file count only", "Aren’t ready to collaborate or make decisions"],
    ar: ["تحتاج «لوجو وخلاص» فقط", "تقارن العروض بالسعر وعدد الملفات فقط", "مش مستعد للتعاون أو اتخاذ القرار"],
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
      en: { t: "Rebranding", d: "Refreshing and repositioning existing brands to better align with modern audiences, business growth, and market evolution.",
        long: "When a business outgrows its brand, a rebrand closes the gap. We keep the equity that matters and modernise everything that holds the brand back.",
        list: ["Brand audit", "Repositioning", "Identity refresh or redesign", "Transition plan", "Updated guidelines", "Launch assets"] },
      ar: { t: "إعادة بناء العلامة", d: "تجديد العلامات القائمة وإعادة تموضعها لتتوافق مع الجمهور الحديث ونمو الأعمال وتطور السوق.",
        long: "عندما يتجاوز النشاط علامته، تأتي إعادة البناء لسد الفجوة؛ نحافظ على ما له قيمة ونطوّر كل ما يعيق العلامة.",
        list: ["تدقيق العلامة", "إعادة التموضع", "تحديث أو إعادة تصميم الهوية", "خطة الانتقال", "دليل هوية محدّث", "مواد الإطلاق"] } },
    { id: "packaging", icon: "packaging",
      en: { t: "Packaging Design", d: "Designing packaging systems that strengthen product perception, shelf presence, and overall brand experience.",
        long: "Packaging is often the first physical moment with a brand. I design systems that stand out on the shelf and stay consistent across a whole product range.",
        list: ["Packaging system", "Label design", "Product range architecture", "Mockups & 3D previews", "Print-ready files", "Supplier coordination"] },
      ar: { t: "تصميم التغليف", d: "تصميم أنظمة تغليف تعزز صورة المنتج وحضوره على الرف وتجربة العلامة بالكامل.",
        long: "التغليف غالباً أول لقاء ملموس مع العلامة. أصمم أنظمة تبرز على الرف وتبقى متسقة عبر خط المنتجات كاملاً.",
        list: ["نظام التغليف", "تصميم الملصقات", "هيكلة خط المنتجات", "نماذج ومعاينات ثلاثية الأبعاد", "ملفات جاهزة للطباعة", "التنسيق مع المورّدين"] } },
    { id: "campaign", icon: "campaign",
      en: { t: "Campaign Design", d: "Creating visually unified campaigns that communicate clearly and leave a memorable impact across digital and print platforms.",
        long: "One idea, expressed consistently across every channel — campaigns that look like the brand and are built to be remembered.",
        list: ["Campaign concept", "Key visual", "Social media kit", "Outdoor & print", "Motion-ready assets", "Launch rollout"] },
      ar: { t: "تصميم الحملات", d: "ابتكار حملات بصرية موحدة تتواصل بوضوح وتترك أثراً لا يُنسى عبر المنصات الرقمية والمطبوعة.",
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
  // cat: identity | rebrand | packaging | campaign
  // Optional case-study fields inside en/ar: problem, decision, result — shown in the project window when filled.
  projects: [
    { img: "f1", cat: "campaign", tags: ["Visual Identity"], en: { t: "Switch | Brand Identity & Campaign", c: "IWINGS X Issa" }, ar: { t: "Switch | هوية بصرية وحملة", c: "IWINGS X Issa" } },
    { img: "f2", cat: "identity", tags: ["Visual Identity"], en: { t: "Future Wave | Visual Identity", c: "IWINGS X Issa" }, ar: { t: "Future Wave | هوية بصرية", c: "IWINGS X Issa" } },
    { img: "f3", cat: "identity", tags: ["UAE"], en: { t: "Brand Guidelines System", c: "IWINGS X Issa" }, ar: { t: "نظام دليل الهوية", c: "IWINGS X Issa" } },
    { img: "f4", cat: "campaign", tags: ["Campaign"], en: { t: "Skills Lab | Identity & Campaign", c: "IWINGS X Issa" }, ar: { t: "Skills Lab | هوية وحملة", c: "IWINGS X Issa" } },
    { img: "f5", cat: "packaging", tags: ["Rebrand"], en: { t: "Itizan | Brand Identity & Merchandise", c: "IWINGS X Issa" }, ar: { t: "إتزان | هوية بصرية ومنتجات", c: "IWINGS X Issa" } },
    { img: "f6", cat: "rebrand", tags: ["Personal Brand"], en: { t: "Issa Altabbal | Personal Brand Mark", c: "Issa Altabbal" }, ar: { t: "عيسى الطبال | العلامة الشخصية", c: "Issa Altabbal" } },
    { img: "f7", cat: "rebrand", tags: ["Rebrand"], en: { t: "Q2 Gym | Rebrand", c: "IWINGS X Issa" }, ar: { t: "Q2 Gym | إعادة بناء العلامة", c: "IWINGS X Issa" } },
    { img: "f8", cat: "identity", tags: ["Visual Identity"], en: { t: "Vision Tech Team | Visual Identity", c: "IWINGS X Issa" }, ar: { t: "Vision Tech Team | هوية بصرية", c: "IWINGS X Issa" } },
    { img: "c3", cat: "packaging", tags: ["UAE"], en: { t: "Marchi Roma | Luxury Identity & Stationery", c: "IWINGS X Issa" }, ar: { t: "Marchi Roma | هوية فاخرة ومطبوعات", c: "IWINGS X Issa" } },
  ],
  featured: [0, 1, 2, 3, 4, 5, 6, 7],
  collab: [0, 1, 8, 2, 4, 6],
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
  // Replace with real client reviews.
  testimonials: [
    { name: "Sanad Alghnemi", role: { en: "CEO, Tawajah", ar: "الرئيس التنفيذي، توجه" },
      en: "Professional work! Creatively, it exceeded our expectations, and in terms of execution, everything was ready ahead of time and with complete ease.",
      ar: "عمل احترافي! إبداعياً فاق توقعاتنا، ومن ناحية التنفيذ كان كل شيء جاهزاً قبل الموعد وبكل سهولة." },
    { name: "Sanad Alghnemi", role: { en: "CEO, Tawajah", ar: "الرئيس التنفيذي، توجه" },
      en: "Professional work! Creatively, it exceeded our expectations, and in terms of execution, everything was ready ahead of time and with complete ease.",
      ar: "عمل احترافي! إبداعياً فاق توقعاتنا، ومن ناحية التنفيذ كان كل شيء جاهزاً قبل الموعد وبكل سهولة." },
    { name: "Sanad Alghnemi", role: { en: "CEO, Tawajah", ar: "الرئيس التنفيذي، توجه" },
      en: "Professional work! Creatively, it exceeded our expectations, and in terms of execution, everything was ready ahead of time and with complete ease.",
      ar: "عمل احترافي! إبداعياً فاق توقعاتنا، ومن ناحية التنفيذ كان كل شيء جاهزاً قبل الموعد وبكل سهولة." },
    { name: "Sanad Alghnemi", role: { en: "CEO, Tawajah", ar: "الرئيس التنفيذي، توجه" },
      en: "Professional work! Creatively, it exceeded our expectations, and in terms of execution, everything was ready ahead of time and with complete ease.",
      ar: "عمل احترافي! إبداعياً فاق توقعاتنا، ومن ناحية التنفيذ كان كل شيء جاهزاً قبل الموعد وبكل سهولة." },
  ],
  products: [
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
    "nav.home": "Home", "nav.about": "How I Think", "nav.services": "Services", "nav.work": "My Work", "nav.collab": "Collaborations", "nav.impact": "Impact", "nav.process": "Work Process", "nav.products": "Products",
    "hero.name": "ISSA  ALTABBAL", "hero.title": "Your business grew.<br/>Did your brand?",
    "hero.lead": "I help ambitious businesses build brands that reflect their real strength — through strategy, creative thinking and visual identity. I always start with the problem before the solution.",
    "hero.available": "Available For Work", "hero.role": "Branding Specialist",
    "cta.start": "Start Your Project", "cta.book": "Book A Consultation", "cta.diagnose": "Book A Diagnosis Session",
    "problem.eyebrow": "THE REAL PROBLEM", "problem.title": "Your business grew faster<br/>than your brand.",
    "problem.lead": "Most strong businesses don’t have a design problem. They have a gap between what they really are and how they look.",
    "problem.foot": "Recognise your business in one of these? The problem isn’t the logo. Let’s diagnose it first.",
    "chain.eyebrow": "How I think",
    "services.detail": "What a project can include",
    "impact.eyebrow": "IMPACT & TRUST",
    "fit.eyebrow": "BEFORE WE TALK", "fit.title": "Are we a good fit?", "fit.yesTitle": "We’re a great fit if you…", "fit.noTitle": "We’re probably not a fit if you…",
    "case.problem": "The problem", "case.decision": "The decision", "case.result": "The result",
    "form.b1": "< $1,500", "form.b2": "$1,500 – $3,000", "form.b3": "$3,000 – $6,000", "form.b4": "$6,000+",
    "about.title": "Good Design Is the Result of Good Decisions",
    "about.p1": "A brand is not a logo. It is clarity, positioning and consistency — the reasons people recognise you, trust you and choose you.",
    "about.p2": "That’s why I don’t start with design. I start by understanding your business and the real problem, then build the brand on clear decisions. Design is the tool, not the goal.",
    "about.more": "More About me",
    "stats.years": "Years of<br/>Experience", "stats.projects": "Completed<br/>project", "stats.industries": "Industries<br/>Served", "stats.collabs": "Creative<br/>Collaborations",
    "borders.title": "Beyond<br/>Borders",
    "map.hint": "Pick a country to fly there",
    "map.projects": "Projects delivered",
    "map.countries": "countries",
    "map.total": "projects",
    "map.world": "World view",
    "borders.p": "From local businesses to regional collaborations, every project is built with the goal of creating stronger visual communication and more meaningful brand experiences.",
    "services.eyebrow": "Services", "services.title": "Two Clear Paths",
    "services.lead": "Whether you’re building a brand from scratch or developing one that no longer fits, the work starts with understanding — and every level gets the same design quality.",
    "learn": "Learn More", "view": "View", "drag": "Drag",
    "work.eyebrow": "Selected Work", "work.title": "Featured Projects",
    "work.lead": "Every project here started with a problem, not a logo. Open any project to see the thinking behind it.",
    "work.viewAll": "View All Work",
    "filter.all": "All", "filter.identity": "Visual Identity", "filter.rebrand": "Rebrand", "filter.packaging": "Packaging", "filter.campaign": "Campaign",
    "collab.eyebrow": "Selected Collaboration", "collab.title": "Creative<br/>Partnerships",
    "collab.lead": "Selected collaborations with agencies, and creative teams focused on building stronger visual identities and strategic brand experiences.",
    "collab.s1": "Creative<br/>Collaboration", "collab.s2": "Collaboration<br/>project", "collab.s3": "Industries<br/>Served", "collab.more": "View more Projects",
    "process.eyebrow": "MY PROCESS", "process.title": "A Clear Process.<br/>Designed For Better Brands<em>.</em>",
    "process.lead": "Every project follows a strategic and structured workflow focused on clarity, consistency, and impactful visual communication.",
    "receive.title": "What You Receive", "receive.sub": "More than design — a complete branding experience.",
    "consult.eyebrow": "CONSULTING & STRATEGY", "consult.title": "Brand Consulting&nbsp;&amp;<br/>Strategy",
    "consult.p1": "Not every business problem needs a new design.<br/>Sometimes what a brand truly needs is clarity, positioning, and strategic direction.",
    "consult.p2": "I help businesses and entrepreneurs understand their brands, refine their positioning, and build stronger visual and strategic consistency.",
    "testi.eyebrow": "Selected Work", "testi.title": "What Clients Say",
    "testi.lead": "Strong branding is not only seen in visuals, but also experienced through clarity, process, and communication.",
    "products.eyebrow": "Products", "products.title": "Branding Tools & Resources",
    "products.lead": "Ready-made resources to help founders and teams build stronger brands. Launching soon — join the list to get early access.",
    "products.ph": "Your email address", "products.notify": "Notify Me", "products.soon": "Coming Soon",
    "products.thanks": "You’re on the list! I’ll let you know when it launches.", "products.click": "Coming soon — leave your email below to get early access.",
    "cta.title": "Let’s Start<br/>With the Problem", "cta.lead": "Tell me where your business is today and where you want it to go. We’ll find the real gap first — then build the brand that closes it.",
    "footer.rights": "All rights reserved.", "footer.top": "Back to top",
    "form.titleProject": "Tell me about your project", "form.titleConsult": "Book a consultation session",
    "form.name": "Full name", "form.email": "Email", "form.phone": "Phone / WhatsApp", "form.company": "Company / Brand",
    "form.service": "What do you need?", "form.budget": "Estimated budget", "form.timeline": "Timeline", "form.choose": "Select…",
    "form.t1": "As soon as possible", "form.t2": "1 – 2 months", "form.t3": "3+ months",
    "form.date": "Preferred date", "form.format": "Session format", "form.online": "Online (video call)", "form.inperson": "In person",
    "form.message": "Message", "form.send": "Send Request", "form.req": "This field is required", "form.emailErr": "Please enter a valid email",
    "form.thanks": "Thank you!", "form.thanksP": "Your request is ready. I’ll get back to you within 24–48 hours.",
    "form.thanksSent": "Your request has been sent. I’ll get back to you within 24–48 hours.",
    "form.viaEmail": "Send via Email", "form.viaWa": "Send via WhatsApp", "form.error": "Something went wrong. Please try again.",
    "form.noContact": "Contact details aren’t set up yet — please add an email or WhatsApp in CONFIG (js/main.js).",
    "pm.similar": "Start a similar project",
    "info.request": "Request this service",
    "about.modalTitle": "About Issa Altabbal",
    "about.modalP1": "Issa Altabbal is a Libyan branding specialist who builds, designs and develops brands. He began his design career in 2017 and combines strategic thinking, business understanding, creative direction and visual identity design.",
    "about.modalP2": "He has worked on local and international projects across many industries, helping companies and entrepreneurs build brands that reflect their real value and support their growth. His approach is understanding before execution: strong brands don’t start with design, but with a clear vision, a real understanding of the problem and the right decisions. He also cares deeply about sharing knowledge and helping founders think clearly and decide better.",
    "about.valuesTitle": "Core values",
    "about.modalList": ["Awareness", "Clarity", "Professionalism", "Integrity", "Excellence", "Growth", "Impact"],
  },
  ar: {
    "nav.home": "الرئيسية", "nav.about": "طريقتي", "nav.services": "الخدمات", "nav.work": "أعمالي", "nav.collab": "الشراكات", "nav.impact": "الأثر", "nav.process": "مراحل العمل", "nav.products": "المنتجات",
    "hero.name": "عيسى الطبال", "hero.title": "مشروعك كبر…<br/>هل كبرت علامتك معه؟",
    "hero.lead": "أساعد أصحاب المشاريع الطموحة على بناء علامات تعكس قوتهم الحقيقية، من خلال الاستراتيجية والتفكير الإبداعي والهوية البصرية. وأبدأ دائماً بالمشكلة قبل الحل.",
    "hero.available": "متاح للعمل", "hero.role": "متخصص في بناء وتطوير العلامات التجارية",
    "cta.start": "ابدأ مشروعك", "cta.book": "احجز استشارة", "cta.diagnose": "احجز جلسة تشخيص",
    "problem.eyebrow": "المشكلة الحقيقية", "problem.title": "مشروعك كبر أسرع<br/>من علامته.",
    "problem.lead": "أغلب المشاريع القوية ما عندها مشكلة تصميم. عندها فجوة بين حقيقتها وبين الطريقة التي تظهر بها.",
    "problem.foot": "عرفت مشروعك في واحدة منها؟ المشكلة مش في الشعار. خلّينا نشخّصها أولاً.",
    "chain.eyebrow": "طريقتي في التفكير",
    "services.detail": "ماذا يمكن أن يشمل المشروع",
    "impact.eyebrow": "أثر وثقة",
    "fit.eyebrow": "قبل أن نتحدث", "fit.title": "هل نحن مناسبان لبعض؟", "fit.yesTitle": "نحن مناسبان إذا كنت…", "fit.noTitle": "غالباً لسنا مناسبين إذا كنت…",
    "case.problem": "المشكلة", "case.decision": "القرار", "case.result": "النتيجة",
    "form.b1": "أقل من 4,500 د.ل", "form.b2": "4,500 – 8,000 د.ل", "form.b3": "8,000 – 15,000 د.ل", "form.b4": "أكثر من 15,000 د.ل",
    "about.title": "التصميم الجيد نتيجة لقرارات جيدة",
    "about.p1": "العلامة ليست الشعار. العلامة هي الوضوح والتموضع والاتساق… الأسباب التي تجعل الناس يعرفونك ويثقون بك ويختارونك.",
    "about.p2": "لهذا لا أبدأ بالتصميم. أبدأ بفهم مشروعك ومشكلته الحقيقية، ثم أبني العلامة على قرارات واضحة. التصميم وسيلة، وليس الهدف.",
    "about.more": "المزيد عني",
    "stats.years": "سنوات<br/>من الخبرة", "stats.projects": "مشروع<br/>منجز", "stats.industries": "قطاعات<br/>مختلفة", "stats.collabs": "شراكات<br/>إبداعية",
    "borders.title": "بلا<br/>حدود",
    "map.hint": "اختر دولة لتنتقل إليها",
    "map.projects": "مشروع منجز",
    "map.countries": "دول",
    "map.total": "مشروع",
    "map.world": "عرض العالم",
    "borders.p": "من المشاريع المحلية إلى الشراكات الإقليمية، يُبنى كل مشروع بهدف تواصل بصري أقوى وتجارب علامة أكثر عمقاً.",
    "services.eyebrow": "الخدمات", "services.title": "مساران واضحان",
    "services.lead": "سواء كنت تبني علامة من الصفر أو تطوّر علامة لم تعد تناسبك، العمل يبدأ بالفهم، وجودة التصميم واحدة في كل المستويات.",
    "learn": "اعرف المزيد", "view": "عرض", "drag": "اسحب",
    "work.eyebrow": "أعمال مختارة", "work.title": "مشاريع مميزة",
    "work.lead": "كل مشروع هنا بدأ بمشكلة، لا بشعار. افتح أي مشروع لترى التفكير الذي وراءه.",
    "work.viewAll": "عرض كل الأعمال",
    "filter.all": "الكل", "filter.identity": "هوية بصرية", "filter.rebrand": "إعادة بناء", "filter.packaging": "تغليف", "filter.campaign": "حملات",
    "collab.eyebrow": "شراكات مختارة", "collab.title": "شراكات<br/>إبداعية",
    "collab.lead": "تعاونات مختارة مع وكالات وفرق إبداعية لبناء هويات بصرية أقوى وتجارب علامات استراتيجية.",
    "collab.s1": "شراكة<br/>إبداعية", "collab.s2": "مشروع<br/>مشترك", "collab.s3": "قطاعات<br/>مختلفة", "collab.more": "مشاريع أكثر",
    "process.eyebrow": "مراحل العمل", "process.title": "منهجية واضحة.<br/>لعلامات أفضل<em>.</em>",
    "process.lead": "يمر كل مشروع بمنهجية استراتيجية ومنظمة تركّز على الوضوح والاتساق والتواصل البصري المؤثر.",
    "receive.title": "ماذا ستحصل", "receive.sub": "أكثر من تصميم — تجربة متكاملة لبناء العلامة.",
    "consult.eyebrow": "الاستشارات والاستراتيجية", "consult.title": "استشارات العلامة<br/>والاستراتيجية",
    "consult.p1": "ليست كل مشكلة في العمل تحتاج إلى تصميم جديد.<br/>أحياناً ما تحتاجه العلامة فعلاً هو الوضوح والتموضع والتوجيه الاستراتيجي.",
    "consult.p2": "أساعد الشركات ورواد الأعمال على فهم علاماتهم، وصقل تموضعها، وبناء اتساق بصري واستراتيجي أقوى.",
    "testi.eyebrow": "آراء العملاء", "testi.title": "ماذا يقول العملاء",
    "testi.lead": "العلامة القوية لا تُرى في التصميم فقط، بل تُعاش من خلال الوضوح والمنهجية والتواصل.",
    "products.eyebrow": "المنتجات", "products.title": "أدوات وموارد لبناء العلامات",
    "products.lead": "موارد جاهزة تساعد المؤسسين والفرق على بناء علامات أقوى. قريباً — سجّل لتحصل على وصول مبكر.",
    "products.ph": "بريدك الإلكتروني", "products.notify": "أبلغني", "products.soon": "قريباً",
    "products.thanks": "تم تسجيلك! سأبلغك عند الإطلاق.", "products.click": "قريباً — اترك بريدك بالأسفل لتحصل على وصول مبكر.",
    "cta.title": "خلّينا نبدأ<br/>بالمشكلة", "cta.lead": "احكِ لي وين مشروعك اليوم ووين تبيه يوصل. نلقى الفجوة الحقيقية أولاً، وبعدها نبني العلامة التي تسدّها.",
    "footer.rights": "جميع الحقوق محفوظة.", "footer.top": "للأعلى",
    "form.titleProject": "حدّثني عن مشروعك", "form.titleConsult": "احجز جلسة استشارية",
    "form.name": "الاسم الكامل", "form.email": "البريد الإلكتروني", "form.phone": "الهاتف / واتساب", "form.company": "الشركة / العلامة",
    "form.service": "ماذا تحتاج؟", "form.budget": "الميزانية التقديرية", "form.timeline": "المدة الزمنية", "form.choose": "اختر…",
    "form.t1": "بأسرع وقت", "form.t2": "١ – ٢ شهر", "form.t3": "٣ أشهر أو أكثر",
    "form.date": "التاريخ المفضل", "form.format": "نوع الجلسة", "form.online": "أونلاين (مكالمة فيديو)", "form.inperson": "حضورياً",
    "form.message": "رسالتك", "form.send": "إرسال الطلب", "form.req": "هذا الحقل مطلوب", "form.emailErr": "يرجى إدخال بريد صحيح",
    "form.thanks": "شكراً لك!", "form.thanksP": "طلبك جاهز. سأتواصل معك خلال ٢٤–٤٨ ساعة.",
    "form.thanksSent": "تم إرسال طلبك. سأتواصل معك خلال ٢٤–٤٨ ساعة.",
    "form.viaEmail": "إرسال عبر البريد", "form.viaWa": "إرسال عبر واتساب", "form.error": "حدث خطأ، حاول مرة أخرى.",
    "form.noContact": "لم تُضبط بيانات التواصل بعد — أضف البريد أو واتساب في CONFIG داخل js/main.js.",
    "pm.similar": "ابدأ مشروعاً مشابهاً",
    "info.request": "اطلب هذه الخدمة",
    "about.modalTitle": "عن عيسى الطبال",
    "about.modalP1": "عيسى الطبال، متخصص ليبي في بناء وتصميم وتطوير العلامات التجارية، بدأ مسيرته المهنية في التصميم عام 2017، ويجمع في نهجه بين التفكير الاستراتيجي وفهم الأعمال والتوجيه الإبداعي وتصميم الهوية البصرية.",
    "about.modalP2": "عمل على مشاريع محلية ودولية في قطاعات مختلفة، وتعاون مع شركات ورواد أعمال لبناء علامات تعكس قيمتها الحقيقية وتواكب طموحاتها للنمو. يتبنى منهجية الفهم قبل التنفيذ، لأن العلامات القوية لا تبدأ بالتصميم، بل بوضوح الرؤية وفهم المشكلة واتخاذ القرارات الصحيحة. ويهتم بنشر المعرفة وتمكين رواد الأعمال من التفكير بوضوح واتخاذ قرارات أفضل.",
    "about.valuesTitle": "القيم الأساسية",
    "about.modalList": ["الوعي", "الوضوح", "الاحترافية", "المصداقية", "التميز", "التطور", "الأثر"],
  },
};

/* ---------------------------------------------------------
   HELPERS
   --------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
let lang = "ar"; // default language: Arabic
try { lang = localStorage.getItem("lang") || "ar"; } catch (_) {}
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
  $("#mapBadge").innerHTML = `<b>${DATA.map.length}</b> ${t("map.countries")} <span>·</span> <b>${total}</b> ${t("map.total")}`;
  $("#mapWorld").innerHTML = `${GLOBE_ICON}<span>${t("map.world")}</span>`;
  $("#mapLegend").innerHTML =
    `<p class="map__hint">${t("map.hint")}</p><div class="map__chips">` +
    `<button type="button" data-i="-1" class="is-world">${GLOBE_ICON}${t("map.world")}</button>` +
    DATA.map.map((m, i) => `<button type="button" data-i="${i}"><i></i>${esc(m[lang][0])}<em>${m.count}</em></button>`).join("") +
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
  $("#map").classList.toggle("is-zoomed", i >= 0);
  $$("#mapPins .map__pin").forEach((b) => b.classList.toggle("is-active", +b.dataset.i === i));
  $$("#mapArcs path").forEach((p) => p.classList.toggle("is-active", +p.dataset.i === i));
  $$("#mapLegend .map__chips button").forEach((b) => b.classList.toggle("is-active", +b.dataset.i === i));
}

function showMapCard(i, instant) {
  const card = $("#mapCard"), m = DATA.map[i], g = mapState.geo;
  if (!m || !g) { card.classList.remove("is-on"); return; }
  const [name, region] = m[lang];
  card.innerHTML = `<small>${esc(region)}</small><b>${esc(name)}</b><div class="map__count"><strong>0</strong><span>${t("map.projects")}</span></div>`;
  const x = g.tx + (m.x / 100) * g.W * g.s, y = g.ty + (m.y / 100) * g.H * g.s;
  card.style.left = x + "px";
  card.style.top = y + "px";
  const ch = card.offsetHeight || 100;
  card.dataset.v = y - ch - 30 > 4 || y + ch + 30 > g.vh ? "above" : "below";
  card.dataset.h = x > g.vw * 0.72 ? "end" : x < g.vw * 0.28 ? "start" : "mid";
  card.classList.add("is-on");
  const num = $("strong", card);
  cancelAnimationFrame(mapState.countAnim);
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
  const target = m ? { s: mapZoom(), cx: m.x / 100, cy: m.y / 100 } : { ...MAP_WORLD };
  flyMap(target, false, () => { if (mapState.active === i && m) showMapCard(i); });
  const chip = $(`#mapLegend .map__chips button[data-i="${i}"]`);
  if (chip && (fromUser || mapState.inView)) {
    const row = chip.parentElement;
    row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  }
}

function mapTour(on) {
  clearInterval(mapState.timer);
  if (!on || reduced) return;
  mapState.timer = setInterval(() => goMap(mapState.active + 1, false), 4600);
}

function initMap() {
  const wrap = $(".map-wrap"), map = $("#map");
  const userPick = (i) => {
    goMap(i, true);
    mapTour(false);
    clearTimeout(mapState.idle);
    mapState.idle = setTimeout(() => mapState.inView && mapTour(true), 9000);
  };
  wrap.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (b) return userPick(+b.dataset.i);
    // tap on empty map while zoomed → back to world
    if (e.target.closest("#map") && mapState.active >= 0) userPick(-1);
  });
  addEventListener("resize", () => {
    if (mapState.active >= 0) mapState.view = { s: mapZoom(), cx: DATA.map[mapState.active].x / 100, cy: DATA.map[mapState.active].y / 100 };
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
          setTimeout(() => mapState.active < 0 && goMap(0, false), 900);
        }
      }
      mapTour(en.isIntersecting);
    },
    { threshold: 0.4 }
  ).observe(map);
}

function renderClients() {
  const imgs = DATA.clients.map((c) => `<img src="assets/logos/${c}.png" alt="Client logo" loading="lazy" />`).join("");
  $("#clientsTrack").innerHTML = imgs + imgs.replace(/alt="Client logo"/g, 'alt="" aria-hidden="true"');
}

function renderPartners() {
  $("#partners").innerHTML = DATA.partners
    .map((p, i) => `<div class="partner" data-reveal data-delay="${i % 2}"><img src="assets/partners/${p.img}.png" alt="${esc(p.name)}" loading="lazy" /></div>`)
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
  $("#chain").innerHTML = DATA.chain
    .map((c, i) => `<li class="chain__step" data-reveal data-delay="${i}"><b>${esc(c[lang][0])}</b><span>${esc(c[lang][1])}</span></li>`)
    .join("");
}

function renderPaths() {
  $("#pathsGrid").innerHTML = DATA.paths
    .map((p, i) => {
      const c = p[lang];
      return `<article class="path${p.main ? " path--main" : ""}" data-reveal data-delay="${i}">
        <span class="path__k">${esc(c.k)}</span>
        <h3>${esc(c.t)}</h3>
        <p>${esc(c.d)}</p>
        ${c.price ? `<strong class="path__price">${esc(c.price)}</strong>` : ""}
        <button class="btn ${p.main ? "btn--primary" : "btn--ghost"} btn--sm" data-open-contact="${p.id === "consult" ? "consult" : "project"}" data-preselect="${p.id}">${p.id === "consult" ? t("cta.diagnose") : t("info.request")} <i class="arr">↗</i></button>
      </article>`;
    })
    .join("");
}

function renderFit() {
  $("#fitYes").innerHTML = DATA.fit.yes[lang].map((x) => `<li>${esc(x)}</li>`).join("");
  $("#fitNo").innerHTML = DATA.fit.no[lang].map((x) => `<li>${esc(x)}</li>`).join("");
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

function projectCard(p, idx, dark = false, delay = 0) {
  const c = p[lang];
  return `<article class="card${dark ? " card--dark" : ""}" data-project="${idx}" data-cat="${p.cat}" data-reveal data-delay="${delay}" data-cursor="view" tabindex="0" role="button" aria-label="${esc(c.t)}">
    <div class="card__media"><img src="assets/work/${p.img}.jpg" alt="${esc(c.t)}" loading="lazy" /></div>
    <div class="card__body">
      <h3>${esc(c.t).replace(" | ", " | <br/>")}</h3>
      <div class="card__meta"><span>${esc(c.c)}</span><span class="tag">${esc(p.tags[0])}</span></div>
    </div>
  </article>`;
}

let currentFilter = "all";
function renderWork() {
  const cats = ["all", "identity", "rebrand", "packaging", "campaign"];
  $("#workFilters").innerHTML = cats
    .map((c) => {
      const n = c === "all" ? DATA.projects.length : DATA.projects.filter((p) => p.cat === c).length;
      return `<button class="filter${c === currentFilter ? " is-active" : ""}" data-filter="${c}" role="tab">${t("filter." + c)}<sup>${n}</sup></button>`;
    })
    .join("");
  // Featured grid shows all projects; first 8 visible under "All"
  $("#workGrid").innerHTML = DATA.projects.map((p, i) => projectCard(p, i, false, i % 4)).join("");
  applyFilter(currentFilter, false);
  $("#collabTrack").innerHTML = DATA.collab.map((i, k) => projectCard(DATA.projects[i], i, true, k)).join("");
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

function renderTestimonials() {
  $("#testiTrack").innerHTML = DATA.testimonials
    .map((q) => {
      const initials = q.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
      return `<figure class="quote" data-reveal>
        <div class="quote__mark">“</div>
        <blockquote><p>${esc(q[lang])}</p></blockquote>
        <div class="quote__mark quote__mark--end">”</div>
        <figcaption class="quote__author"><span class="avatar">${esc(initials)}</span><div><strong>${esc(q.name)}</strong><span>${esc(q.role[lang])}</span></div></figcaption>
      </figure>`;
    })
    .join("");
  $("#testiDots").innerHTML = DATA.testimonials.map((_, i) => `<button aria-label="Go to review ${i + 1}" data-dot="${i}"${i === 0 ? ' class="is-active"' : ""}></button>`).join("");
}

function renderProducts() {
  $("#productsGrid").innerHTML = DATA.products
    .map((p, i) => `<article class="product" data-reveal data-delay="${i}" data-product>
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
  const parts = t("hero.title").split(/<br\s*\/?>/i);
  let k = 0;
  h.innerHTML = parts
    .map((line) => line.trim().split(/\s+/).map((w) => `<span class="w"><span style="transition-delay:${0.15 + k++ * 0.09}s">${w}</span></span>`).join(" "))
    .join("<br/>");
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
  renderFit();
  renderServices();
  renderWork();
  renderProcess();
  renderTestimonials();
  renderProducts();
  renderChips();
  renderMap();
  setFormMode(formMode);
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
const sectionMap = { home: "home", problem: "about", about: "about", services: "services", work: "work", impact: "impact", collaborations: "impact", process: "process", consulting: null, testimonials: null, fit: null, products: "products", contact: "products" };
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
    $("#scrollProgress").style.transform = `scaleX(${p})`;
    $("#toTopBar").style.strokeDashoffset = 138.2 * (1 - p);
    $("#toTop").classList.toggle("is-visible", y > 700);
    header.classList.toggle("is-scrolled", y > 40);
    if (!$("#mobileMenu").classList.contains("is-open")) header.classList.toggle("is-hidden", y > lastY && y > 600);
    lastY = y;

    // timeline progress
    const tl = $("#timeline");
    const r = tl.getBoundingClientRect();
    const prog = Math.min(Math.max((innerHeight * 0.75 - r.top) / (r.height * 0.9), 0), 1);
    $("#timelineFill").style.transform = `scaleX(${prog})`;
    $$(".step", tl).forEach((s, i, arr) => s.classList.toggle("is-active", prog >= i / arr.length + 0.02 || prog === 1));

    // parallax
    if (!reduced) {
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
      const idx = pos >= max ? DATA.testimonials.length - 1 : Math.round(pos / step);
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
  if (!reduced) setInterval(() => {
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
    img.src = `assets/work/${p.img}.jpg`;
    img.alt = c.t;
    img.classList.remove("is-swapping");
  };
  if (animate) { img.classList.add("is-swapping"); setTimeout(swap, 250); } else swap();
  $("#pmTitle").textContent = c.t;
  $("#pmClient").textContent = c.c;
  $("#pmTags").innerHTML = [t("filter." + p.cat), ...p.tags].map((x) => `<span class="tag">${esc(x)}</span>`).join("");
  const svc = DATA.services.find((s) => s.id === p.cat) || DATA.services[1];
  $("#pmDesc").textContent = svc[lang].long;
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
  else { add(L("form.date"), d.date); add(L("form.format"), d.format); }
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

  if (CONFIG.formEndpoint) {
    btn.classList.add("is-loading"); btn.disabled = true;
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, _subject: subject, summary: msg }),
      });
      if (!res.ok) throw new Error(res.status);
      $("#formSuccess p").textContent = t("form.thanksSent");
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
  if (CONFIG.whatsapp) actions.innerHTML += `<a class="btn btn--outline-dark" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">${t("form.viaWa")} <i class="arr">↗</i></a>`;
  $("#formSuccess p").textContent = t("form.thanksP");
  $("#contactModal").classList.add("is-success");
}

async function submitNotify(e) {
  e.preventDefault();
  const form = e.target, input = $("input", form);
  const v = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    form.classList.remove("is-error"); void form.offsetWidth; form.classList.add("is-error");
    input.focus();
    return;
  }
  form.classList.remove("is-error");
  if (CONFIG.formEndpoint) {
    try {
      await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email: v, type: "products-waitlist", _subject: "Products waitlist" }) });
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
        if (byMouse) form.querySelector("input").focus({ preventScroll: true });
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

  $("#burger").addEventListener("click", () => openMobileMenu(!$("#mobileMenu").classList.contains("is-open")));
  $("#pmPrev").addEventListener("click", () => showProject(pmIndex - 1));
  $("#pmNext").addEventListener("click", () => showProject(pmIndex + 1));
  $("#viewAllWork").addEventListener("click", () => { applyFilter("all"); showProject(0, false); openModal("projectModal"); });
  $("#viewMoreProjects").addEventListener("click", () => { applyFilter("all"); $("#work").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); });
  $("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
  $("#contactForm").addEventListener("submit", submitContact);
  $("#contactForm").addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid"));
  $("#notifyForm").addEventListener("submit", submitNotify);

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
  const minDur = reduced ? 0 : 1300;
  let shown = 0;
  const step = (now) => {
    const elapsed = Math.max(0, now - t0);
    const target = loaded ? 100 : Math.min(90, (elapsed / Math.max(minDur, 1)) * 90);
    shown += (target - shown) * 0.12;
    if (!Number.isFinite(shown)) shown = 0;
    if (loaded && elapsed > minDur && shown > 99.4) shown = 100;
    bar.style.width = shown + "%";
    count.textContent = Math.round(shown);
    if (shown >= 100 || elapsed > 4500) return finish();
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
  applyLang(lang, true);
  $$("[data-count]").forEach((el) => countIO.observe(el));
  $$("main section[id]").forEach((s) => navIO.observe(s));
  bindEvents();
  initRails();
  initCursor();
  initMagnetic();
  initHeroPointer();
  initTilt();
  initMap();
  onScroll();
  moveNavIndicator();
  document.fonts && document.fonts.ready.then(moveNavIndicator);
  runPreloader();
}

init();
