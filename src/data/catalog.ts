import imageMeta from "./images.json";

/**
 * بيانات المتجر مبنية فقط على ما يظهر فعلياً في صور النشاط (Google Drive).
 * - لا توجد أسعار مؤكدة: price = null  → يظهر "السعر عند الطلب".
 * - لا توجد بيانات مخزون: stock = null → التوفر يُؤكَّد عبر واتساب.
 * عند توفر السعر/المخزون يكفي كتابة الرقم في حقل price / stock وسيعمل كل شيء تلقائياً
 * (الفلترة بالسعر، حساب المجموع، منع تجاوز المخزون).
 */

export type Compat = "iphone" | "android";

export type ProductOption = { label: string; image?: string };

export type Product = {
  slug: string;
  name: string;
  category: string;
  type: string;
  images: string[]; // أرقام الصور (مثل "035")
  description: string;
  features?: string[];
  specs?: [string, string][];
  compat?: Compat[];
  options?: { title: string; values: ProductOption[] };
  price: number | null; // دينار عراقي
  oldPrice?: number | null;
  stock: number | null;
  featured?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "cables",
    name: "كيبلات الشحن",
    short: "كيبلات",
    description:
      "كيبلات شحن ونقل بيانات بمنافذ Lightning وType-C وغيرها من ماركات مختلفة، مع عبوات بالجملة.",
  },
  {
    slug: "chargers",
    name: "الشواحن ورؤوس الشحن",
    short: "شواحن",
    description: "رؤوس شحن وشواحن حائط بمنافذ USB وأطقم شحن كاملة مع الكيبل.",
  },
  {
    slug: "car-chargers",
    name: "شواحن السيارة",
    short: "شواحن السيارة",
    description: "شواحن سيارة بمنافذ متعددة لشحن الموبايل أثناء القيادة.",
  },
  {
    slug: "holders",
    name: "حوامل الموبايل وقواعد السيارة",
    short: "حوامل وقواعد",
    description: "حامل مكتبي قابل للطي وقاعدة سيارة لتثبيت الموبايل بشكل ثابت وآمن.",
  },
  {
    slug: "earphones",
    name: "السماعات السلكية واللاسلكية",
    short: "سماعات",
    description: "سماعات أذن سلكية بمنافذ مختلفة وسماعات رأس لاسلكية بتصاميم متنوعة.",
  },
  {
    slug: "gaming",
    name: "الألعاب وسماعات الألعاب",
    short: "ألعاب",
    description: "سماعات ألعاب وأذرع تحكم للموبايل والكمبيوتر وأجهزة الألعاب.",
  },
  {
    slug: "speakers",
    name: "مكبرات الصوت والبلوتوث",
    short: "مكبرات صوت",
    description: "مكبرات صوت بلوتوث بإضاءة وميكروفون كاريوكي وجهاز بلوتوث للسيارة.",
  },
  {
    slug: "adapters",
    name: "المحولات وملحقات OTG",
    short: "محولات",
    description: "محولات OTG وصوت 3.5mm وموزعات USB لتوسيع إمكانيات الموبايل.",
  },
  {
    slug: "watches",
    name: "الساعات الذكية",
    short: "ساعات ذكية",
    description: "ساعات ذكية من ماركات معروفة.",
  },
  {
    slug: "network",
    name: "الشبكات والكاميرات والكيبلات",
    short: "شبكات وكاميرات",
    description: "راوترات وكيبلات شبكات وHDMI وكاميرات مراقبة وملحقاتها.",
  },
  {
    slug: "misc",
    name: "إكسسوارات متنوعة",
    short: "متنوعة",
    description: "ذاكرة فلاش وبطاريات وإكسسوارات أخرى متنوعة.",
  },
];

export const COLLECTIONS = [
  {
    slug: "iphone",
    name: "ملحقات أجهزة الآيفون",
    description: "منتجات يظهر على عبوتها أو قطعتها منفذ Lightning.",
  },
  {
    slug: "android",
    name: "ملحقات أجهزة الأندرويد",
    description: "منتجات يظهر على عبوتها أو قطعتها منفذ Type-C أو Micro USB.",
  },
] as const;

export const PRODUCTS: Product[] = [
  // ───────────── كيبلات الشحن
  {
    slug: "mt-fast-data-cable",
    name: "كيبلات شحن MT",
    category: "cables",
    type: "كيبل شحن",
    images: ["003"],
    description:
      "عبوتان من كيبلات الشحن ونقل البيانات من ماركة MT؛ إحداهما مكتوب عليها Fast Data Cable بمنفذ Lightning.",
    features: ["عبوة Fast Data Cable بمنفذ Lightning", "عبوة بيضاء ثانية بنفس الماركة"],
    specs: [["الماركة", "MT"]],
    compat: ["iphone"],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "vuxer-lightning-cable",
    name: "كيبل Vuxer USB إلى Lightning",
    category: "cables",
    type: "كيبل شحن",
    images: ["006"],
    description: "كيبل أبيض من Vuxer بمنفذ USB من جهة وLightning من الجهة الأخرى، بعبوة شفافة.",
    specs: [
      ["الماركة", "Vuxer"],
      ["الطول المكتوب على العبوة", "0.25 متر"],
    ],
    compat: ["iphone"],
    price: null,
    stock: null,
  },
  {
    slug: "vuxer-usb-cables-pair",
    name: "كيبلات Vuxer USB (عبوتان)",
    category: "cables",
    type: "كيبل شحن",
    images: ["057"],
    description:
      "عبوتان من كيبلات Vuxer: إحداهما بمنفذ Lightning والأخرى بمنفذ آخر. راسلنا لتأكيد نوع المنفذ المطلوب.",
    specs: [
      ["الماركة", "Vuxer"],
      ["الطول المكتوب على العبوة", "0.25 متر"],
    ],
    compat: ["iphone"],
    price: null,
    stock: null,
  },
  {
    slug: "white-high-speed-data-cable",
    name: "كيبل شحن ونقل بيانات أبيض",
    category: "cables",
    type: "كيبل شحن",
    images: ["008"],
    description:
      "كيبل أبيض بعبوة بيضاء مكتوب عليها High Speed Data Cable للشحن ومزامنة البيانات، بمنفذ Lightning.",
    compat: ["iphone"],
    price: null,
    stock: null,
  },
  {
    slug: "hoco-fast-charging-cables",
    name: "كيبلات Hoco للشحن السريع",
    category: "cables",
    type: "كيبل شحن",
    images: ["043"],
    description:
      "كيبلات شحن سريع من Hoco بعبوات ملونة (أحمر، أخضر، أزرق)، مكتوب عليها 2.4A و3.0A Fast Charging.",
    specs: [
      ["الماركة", "Hoco"],
      ["الشحن السريع", "2.4A / 3.0A حسب العبوة"],
    ],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "hoco-xl-2m-cables",
    name: "كيبلات Hoco (XL و 2M)",
    category: "cables",
    type: "كيبل شحن",
    images: ["054"],
    description: "عبوتان من كيبلات Hoco بتصميم أسود وأنيق؛ إحداهما مكتوب عليها XL والأخرى 2M.",
    specs: [["الماركة", "Hoco"]],
    price: null,
    stock: null,
  },
  {
    slug: "cables-bulk-pack-10",
    name: "كيبلات شحن بالجملة (طقم 10 قطع)",
    category: "cables",
    type: "كيبل شحن",
    images: ["021"],
    description: "طقم يحتوي على 10 كيبلات شحن مغلفة بشكل فردي ومرتبة داخل صينية، مناسب للجملة.",
    specs: [["عدد القطع في الصورة", "10 قطع"]],
    price: null,
    stock: null,
  },

  // ───────────── الشواحن
  {
    slug: "hoco-c105a-charger-set",
    name: "شاحن Hoco C105A Mini مع كيبل",
    category: "chargers",
    type: "رأس شحن",
    images: ["035"],
    description: "طقم شاحن صغير الحجم من Hoco مع كيبل شحن بطول متر واحد.",
    features: ["حجم صغير (Mini Size)", "يأتي مع كيبل"],
    specs: [
      ["الماركة", "Hoco"],
      ["الموديل", "C105A"],
      ["القدرة", "10.5W"],
      ["طول الكيبل", "1 متر"],
    ],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "vuxer-auto-id-charger",
    name: "شاحن Vuxer Auto-ID بمنفذين USB",
    category: "chargers",
    type: "رأس شحن",
    images: ["045"],
    description: "رأس شحن من Vuxer بمنفذي USB وتقنية Auto-ID للتعرف على الجهاز وتحديد التيار المناسب.",
    specs: [
      ["الماركة", "Vuxer"],
      ["عدد المنافذ", "2 USB"],
      ["التيار", "2.4A"],
    ],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "redmi-33w-charger",
    name: "شاحن 33W (Redmi Note 15)",
    category: "chargers",
    type: "رأس شحن",
    images: ["029"],
    description: "شاحن بقدرة 33W يظهر مع علبة Redmi Note 15 في الصورة.",
    specs: [["القدرة", "33W"]],
    compat: ["android"],
    price: null,
    stock: null,
  },
  {
    slug: "smart-chargers-data-cables",
    name: "شواحن وكيبلات بيانات (عبوات برتقالية)",
    category: "chargers",
    type: "رأس شحن",
    images: ["050"],
    description: "مجموعة من شواحن Smart Charger وكيبلات البيانات (Data Cable) بعبوات بيضاء وبرتقالية.",
    price: null,
    stock: null,
  },

  // ───────────── شواحن السيارة
  {
    slug: "vuxer-car-charger-20w",
    name: "شاحن سيارة Vuxer USB Smart 20W",
    category: "car-chargers",
    type: "شاحن سيارة",
    images: ["025"],
    description: "شاحن سيارة من Vuxer بتقنية Auto-ID، بعبوة مكتوب عليها 20W.",
    specs: [
      ["الماركة", "Vuxer"],
      ["القدرة", "20W"],
    ],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "car-charger-dual-port",
    name: "شاحن سيارة بمنفذين",
    category: "car-chargers",
    type: "شاحن سيارة",
    images: ["047"],
    description: "شاحن سيارة بتصميم أبيض وبرتقالي بمنفذي شحن، بعبوة مكتوب عليها Car Charger.",
    price: null,
    stock: null,
  },
  {
    slug: "car-charger-55w",
    name: "شاحن سيارة 55W متعدد المنافذ",
    category: "car-chargers",
    type: "شاحن سيارة",
    images: ["053"],
    description: "شاحن سيارة أسود بمنافذ متعددة، مكتوب على العبوة 55W.",
    specs: [["القدرة", "55W"]],
    price: null,
    stock: null,
  },

  // ───────────── الحوامل
  {
    slug: "alloy-foldable-phone-stand",
    name: "حامل موبايل مكتبي قابل للطي (Alloy)",
    category: "holders",
    type: "حامل موبايل",
    images: ["019"],
    description:
      "حامل موبايل مكتبي عالمي (Universal) قابل للطي من Alloy بتصميم أنيق وقاعدة دائرية، بعبوة مكتوب عليها Foldable Desktop Stand.",
    features: ["قابل للطي", "للاستخدام على المكتب"],
    specs: [["الماركة", "Alloy"]],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "hoco-car-phone-holder",
    name: "قاعدة سيارة Hoco للموبايل",
    category: "holders",
    type: "قاعدة سيارة",
    images: ["041"],
    description:
      "قاعدة سيارة من Hoco بذراع وقاعدة تثبيت، مكتوب على العبوة Strong Anti-falling Locking.",
    features: ["قفل قوي مضاد للسقوط"],
    specs: [["الماركة", "Hoco"]],
    price: null,
    stock: null,
    featured: true,
  },

  // ───────────── السماعات
  {
    slug: "vidvie-hearing-earphones",
    name: "سماعة أذن VIDVIE Hearing",
    category: "earphones",
    type: "سماعة أذن",
    images: ["011"],
    description: "سماعة أذن بيضاء سلكية مع مايك من VIDVIE بعبوة أنيقة.",
    specs: [["الماركة", "VIDVIE"]],
    price: null,
    stock: null,
  },
  {
    slug: "j5-earphones-bulk",
    name: "سماعات J5 (عبوة بالجملة)",
    category: "earphones",
    type: "سماعة أذن",
    images: ["015"],
    description: "عبوة بالجملة تضم عشرات سماعات J5 البيضاء مع ملصق كارت ضمان أصلي.",
    specs: [["الموديل", "J5"]],
    price: null,
    stock: null,
  },
  {
    slug: "fashion-hd-earphones",
    name: "سماعات Fashion HD",
    category: "earphones",
    type: "سماعة أذن",
    images: ["017"],
    description: "سماعات أذن بعبوات صفراء كتب عليها Fashion HD Sound، مع مايك.",
    price: null,
    stock: null,
  },
  {
    slug: "lightning-earphones-white",
    name: "سماعة أذن بمنفذ Lightning",
    category: "earphones",
    type: "سماعة أذن",
    images: ["018"],
    description: "سماعة أذن بيضاء مع تحكم ومايك بعبوة بيضاء، بمنفذ Lightning.",
    compat: ["iphone"],
    price: null,
    stock: null,
  },
  {
    slug: "lightning-earphones-display",
    name: "سماعات أذن Lightning (عبوات متنوعة)",
    category: "earphones",
    type: "سماعة أذن",
    images: ["023"],
    description: "سماعات أذن بمنفذ Lightning مع مايك، تتوفر بعبوات ملونة وعبوة بيضاء.",
    compat: ["iphone"],
    price: null,
    stock: null,
  },
  {
    slug: "goldflash-ehf15-earphones",
    name: "سماعة GoldFlash EHF-15 (3.5mm و Type-C)",
    category: "earphones",
    type: "سماعة أذن",
    images: ["056", "028"],
    description:
      "سماعة أذن بيضاء من GoldFlash مكتوب على العبوة 2in1 3.5MM & Type-C، أي أنها تأتي مع وصلة لمنفذين.",
    specs: [
      ["الماركة", "GoldFlash"],
      ["الموديل", "EHF-15"],
      ["المنافذ", "3.5mm و Type-C"],
    ],
    compat: ["android"],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "earphone-1-2m-pack",
    name: "سماعتا أذن بكيبل 1.2 متر",
    category: "earphones",
    type: "سماعة أذن",
    images: ["055"],
    description: "عبوتان من سماعات الأذن؛ إحداهما بيضاء والأخرى رمادية، مكتوب على العبوة Cable Length 1.2M.",
    specs: [["طول الكيبل", "1.2 متر"]],
    price: null,
    stock: null,
  },
  {
    slug: "pink-cat-ear-wireless-headphones",
    name: "سماعة رأس لاسلكية بأذني قط (وردي)",
    category: "earphones",
    type: "سماعة رأس لاسلكية",
    images: ["026"],
    description: "سماعة رأس لاسلكية (Wireless) بتصميم أذني قط باللون الوردي.",
    features: ["لاسلكية", "لون وردي"],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "hoco-colorful-headphones",
    name: "سماعة رأس Hoco بتصميم كرتوني ملوّن",
    category: "earphones",
    type: "سماعة رأس",
    images: ["042"],
    description: "سماعة رأس من Hoco بألوان زاهية وتصميم كرتوني، بعبوة بيضاء.",
    specs: [["الماركة", "Hoco"]],
    price: null,
    stock: null,
  },

  // ───────────── الألعاب
  {
    slug: "kotion-each-g9000-headset",
    name: "سماعة ألعاب Kotion Each G9000",
    category: "gaming",
    type: "سماعة ألعاب",
    images: ["010", "020"],
    description:
      "سماعة ألعاب احترافية (Pro Gaming Headset) بإضاءة LED وتصميم رياضي، تتوفر بلونين.",
    features: ["إضاءة LED", "منفذ 3.5mm"],
    specs: [
      ["الماركة", "Kotion Each"],
      ["الموديل", "G9000"],
    ],
    options: {
      title: "اللون",
      values: [
        { label: "أحمر", image: "010" },
        { label: "أزرق", image: "020" },
      ],
    },
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "vuxer-g9000-games-headset",
    name: "سماعة ألعاب Vuxer G9000",
    category: "gaming",
    type: "سماعة ألعاب",
    images: ["052"],
    description: "سماعة ألعاب Games Headset من Vuxer بعبوة خضراء وسوداء، مكتوب عليها 360° وG9000.",
    specs: [
      ["الماركة", "Vuxer"],
      ["الموديل", "G9000"],
    ],
    price: null,
    stock: null,
  },
  {
    slug: "vuxer-dualshock-2-controller",
    name: "ذراع تحكم Vuxer DualShock 2",
    category: "gaming",
    type: "ذراع تحكم",
    images: ["046"],
    description: "ذراع تحكم سلكي (Dualshock 2 Wired Controller) باللون الأسود من Vuxer.",
    specs: [["الماركة", "Vuxer"]],
    price: null,
    stock: null,
  },
  {
    slug: "xo-mobile-gamepad",
    name: "ذراع ألعاب XO للموبايل (Gamepad)",
    category: "gaming",
    type: "ذراع تحكم",
    images: ["049"],
    description: "ذراع ألعاب (Gamepad) من XO بحامل للموبايل لتجربة لعب مريحة.",
    specs: [["الماركة", "XO"]],
    price: null,
    stock: null,
  },

  // ───────────── مكبرات الصوت
  {
    slug: "zqs1202-wireless-speaker",
    name: "مكبر صوت لاسلكي ZQS1202 بإضاءة",
    category: "speakers",
    type: "مكبر صوت",
    images: ["031"],
    description: "مكبر صوت لاسلكي (Wireless Speaker) بإضاءة ملونة وتصميم جذاب.",
    features: ["لاسلكي", "إضاءة ملونة"],
    specs: [["الموديل", "ZQS1202"]],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "ws-887-mini-speaker",
    name: "مكبر صوت ميني WS-887",
    category: "speakers",
    type: "مكبر صوت",
    images: ["032"],
    description: "مكبر صوت صغير (Mini Speaker) بتصميم أسطواني أحمر، وتتوفر عبوات بألوان أخرى.",
    specs: [["الموديل", "WS-887"]],
    price: null,
    stock: null,
  },
  {
    slug: "ws-858-karaoke-microphone",
    name: "ميكروفون لاسلكي بمكبر صوت WS-858",
    category: "speakers",
    type: "ميكروفون",
    images: ["058"],
    description: "ميكروفون يدوي لاسلكي (Handheld KTV) مع مكبر صوت Hi-Fi مدمج بلون برتقالي.",
    specs: [["الموديل", "WS-858"]],
    price: null,
    stock: null,
  },
  {
    slug: "godes-car-bluetooth-gd-bt102",
    name: "جهاز بلوتوث للسيارة Go-Des GD-BT102",
    category: "speakers",
    type: "جهاز بلوتوث",
    images: ["012"],
    description: "جهاز Car Bluetooth لاستقبال الصوت عبر منفذ 3.5mm مع خاصية الاتصال بدون استخدام اليد.",
    features: ["Music Receiver", "Hands free"],
    specs: [
      ["الماركة", "Go-Des"],
      ["الموديل", "GD-BT102"],
    ],
    price: null,
    stock: null,
  },

  // ───────────── المحولات
  {
    slug: "godes-otg-phone-tablet",
    name: "محول OTG من Go-Des (للموبايل والتابلت)",
    category: "adapters",
    type: "محول OTG",
    images: ["016"],
    description: "محول OTG صغير بسلسلة مفاتيح من Go-Des للموبايل والتابلت.",
    specs: [["الماركة", "Go-Des"]],
    price: null,
    stock: null,
  },
  {
    slug: "godes-usb-c-to-3-5mm-2in1",
    name: "محول Go-Des USB-C إلى 3.5mm مع شحن (2in1)",
    category: "adapters",
    type: "محول صوت",
    images: ["024"],
    description:
      "محول Type-C يحوّل إلى منفذ سماعة 3.5mm مع منفذ شحن، مكتوب على العبوة 2in1 و18W وطول 15CM.",
    specs: [
      ["الماركة", "Go-Des"],
      ["القدرة", "18W"],
      ["الطول", "15 سم"],
    ],
    compat: ["android"],
    price: null,
    stock: null,
  },
  {
    slug: "hoco-hb26-4in1-hub",
    name: "موزع Hoco HB26 رباعي المنافذ (4 in 1)",
    category: "adapters",
    type: "موزع USB",
    images: ["027", "044"],
    description: "محول Mini Adapter من USB-A إلى منفذ USB 3.0 مع منفذين USB 2.0 وأكثر، بتصميم معدني رمادي.",
    features: ["4 في 1", "هيكل معدني"],
    specs: [
      ["الماركة", "Hoco"],
      ["الموديل", "HB26"],
    ],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "lightning-to-3-5mm-adapter",
    name: "محول Lightning إلى 3.5mm",
    category: "adapters",
    type: "محول صوت",
    images: ["033", "013"],
    description: "محول صوت من Lightning إلى منفذ 3.5mm بعبوة مزخرفة، مكتوب عليها Lightning to 3.5MM.",
    compat: ["iphone"],
    price: null,
    stock: null,
  },
  {
    slug: "hoco-ls37-usb-c-audio",
    name: "محول Hoco LS37 Crystal من USB-C إلى 3.5mm",
    category: "adapters",
    type: "محول صوت",
    images: ["037"],
    description: "محول صوت رقمي (Digital Audio Converter) من USB-C إلى 3.5mm أنثى بتصميم شفاف أنيق.",
    specs: [
      ["الماركة", "Hoco"],
      ["الموديل", "LS37"],
    ],
    compat: ["android"],
    price: null,
    stock: null,
  },
  {
    slug: "godes-otg-usb-c-to-usb",
    name: "محول OTG من Go-Des (USB-C إلى USB 3.0)",
    category: "adapters",
    type: "محول OTG",
    images: ["038"],
    description: "محول OTG صغير أسود من Type-C إلى USB 3.0 من Go-Des.",
    specs: [["الماركة", "Go-Des"]],
    compat: ["android"],
    price: null,
    stock: null,
  },
  {
    slug: "godes-otg-adapter-2in1",
    name: "محول OTG من Go-Des بمنفذين (Type-C و Micro)",
    category: "adapters",
    type: "محول OTG",
    images: ["048"],
    description: "محول OTG بتصميم قابل للتدوير يدعم منفذين، بعبوة Go-Des.",
    specs: [["الماركة", "Go-Des"]],
    compat: ["android"],
    price: null,
    stock: null,
  },

  // ───────────── الساعات
  {
    slug: "xo-m50-pro-smart-watch",
    name: "ساعة ذكية XO M50 Pro",
    category: "watches",
    type: "ساعة ذكية",
    images: ["004"],
    description: "ساعة ذكية (Smart Watch) من XO بشاشة مربعة وسوار أسود، مع كرت ضمان على العبوة.",
    specs: [
      ["الماركة", "XO"],
      ["الموديل", "XO-M50 Pro"],
    ],
    price: null,
    stock: null,
    featured: true,
  },

  // ───────────── الشبكات والكاميرات
  {
    slug: "tp-link-archer-c50-router",
    name: "راوتر TP-Link AC1200 Archer C50",
    category: "network",
    type: "راوتر",
    images: ["022", "005"],
    description: "راوتر Wi-Fi ثنائي النطاق (Dual Band) من TP-Link بأربع هوائيات، متوفر بالكرتون بالجملة.",
    features: ["ثنائي النطاق", "أربع هوائيات"],
    specs: [
      ["الماركة", "TP-Link"],
      ["الموديل", "Archer C50 AC1200"],
    ],
    price: null,
    stock: null,
    featured: true,
  },
  {
    slug: "tp-link-power-adapter",
    name: "محول كهرباء لأجهزة TP-Link (9V 1A)",
    category: "network",
    type: "محول كهرباء",
    images: ["036"],
    description: "محول كهرباء (Power Adapter) مناسب لمعدات TP-Link، مكتوب على العبوة 9V 1A.",
    specs: [
      ["الجهد", "9V"],
      ["التيار", "1A"],
      ["قياس المنفذ", "5.5×2.5"],
    ],
    price: null,
    stock: null,
  },
  {
    slug: "vuxer-cat6-sftp-cable",
    name: "كيبل شبكة Vuxer CAT6 SFTP خارجي",
    category: "network",
    type: "كيبل شبكة",
    images: ["030"],
    description: "كيبل شبكة CAT6 Outdoor SFTP عالي السرعة ومقاوم لدرجات الحرارة العالية من Vuxer.",
    specs: [
      ["الماركة", "Vuxer"],
      ["النوع", "CAT6 Outdoor SFTP"],
    ],
    price: null,
    stock: null,
  },
  {
    slug: "cctv-bnc-power-cables",
    name: "كيبلات كاميرات المراقبة BNC + طاقة",
    category: "network",
    type: "كيبل كاميرات",
    images: ["009"],
    description: "أربع لفات كيبل جاهزة لكاميرات المراقبة بمنافذ BNC وطاقة.",
    price: null,
    stock: null,
  },
  {
    slug: "black-cable-rolls",
    name: "لفات كيبل أسود بالجملة",
    category: "network",
    type: "كيبل",
    images: ["051"],
    description: "لفات كيبل أسود مغلفة ومرتبة على الرف بكميات للجملة.",
    price: null,
    stock: null,
  },
  {
    slug: "dahua-hdcvi-full-color-camera",
    name: "كاميرا مراقبة Dahua HDCVI Full-Color",
    category: "network",
    type: "كاميرا مراقبة",
    images: ["039"],
    description: "كاميرا مراقبة من Dahua بتقنية HDCVI وصورة Full-Color مع إضاءة ذكية وصوت.",
    specs: [
      ["الماركة", "Dahua"],
      ["التقنية", "HDCVI Full-Color"],
    ],
    price: null,
    stock: null,
  },
  {
    slug: "hdmi-4k-3m-cable",
    name: "كيبل HDMI 4K بطول 3 متر",
    category: "network",
    type: "كيبل HDMI",
    images: ["040"],
    description: "كيبل HDMI عالي السرعة (High Speed) يدعم 4K بطول 3 متر.",
    specs: [
      ["الدقة", "4K"],
      ["الطول", "3 متر"],
    ],
    price: null,
    stock: null,
  },

  // ───────────── متنوعة
  {
    slug: "toshiba-usb-flash-drive",
    name: "ذاكرة فلاش Toshiba USB (4GB و 8GB)",
    category: "misc",
    type: "ذاكرة فلاش",
    images: ["014"],
    description: "ذاكرة فلاش USB من Toshiba (TransMemory) بعبوة خضراء، تظهر سعات 4GB و8GB.",
    specs: [
      ["الماركة", "Toshiba"],
      ["السعات الظاهرة", "4GB / 8GB"],
    ],
    price: null,
    stock: null,
  },
  {
    slug: "vip-marshal-battery",
    name: "بطارية VIP Marshal",
    category: "misc",
    type: "بطارية",
    images: ["034"],
    description: "بطارية بعبوة حمراء من VIP Marshal مكتوب عليها High Quality / High Premium.",
    specs: [["الماركة", "VIP Marshal"]],
    price: null,
    stock: null,
  },
  {
    slug: "collection-battery-pack",
    name: "بطارية بعبوة Collection",
    category: "misc",
    type: "بطارية",
    images: ["007"],
    description: "بطارية سوداء بعبوة بنفسجية ملونة مكتوب عليها Collection.",
    price: null,
    stock: null,
  },
];

// ───────────── Helpers
export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const productsInCategory = (slug: string) => PRODUCTS.filter((p) => p.category === slug);
export const productsByCompat = (c: Compat) => PRODUCTS.filter((p) => p.compat?.includes(c));
export const featuredProducts = () => PRODUCTS.filter((p) => p.featured);
export const latestProducts = (n = 8) => PRODUCTS.slice(-n).reverse();
export const offerProducts = () =>
  PRODUCTS.filter((p) => p.price != null && p.oldPrice != null && p.oldPrice > p.price);
export const hasPrices = PRODUCTS.some((p) => p.price != null);

export const isInStock = (p: Product) => p.stock === null || p.stock > 0;
export const maxQty = (p: Product) => (p.stock === null ? 99 : p.stock);

export const imgSrc = (id: string, size: "sm" | "full" = "sm") =>
  `/products/${id}${size === "sm" ? "-sm" : ""}.webp`;

export const imgDims = (id: string): [number, number] =>
  (imageMeta as unknown as Record<string, [number, number]>)[id] ?? [3, 4];

export const ALL_IMAGE_IDS = Object.keys(imageMeta).sort();

/** كل صورة ← المنتج الذي تنتمي له */
export function productForImage(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.images.includes(id) || p.options?.values.some((v) => v.image === id));
}

export function formatIQD(n: number) {
  return `${new Intl.NumberFormat("en-US").format(n)} د.ع`;
}

export const productTypes = Array.from(new Set(PRODUCTS.map((p) => p.type))).sort((a, b) =>
  a.localeCompare(b, "ar"),
);

/** صورة تمثّل القسم = أول منتج مميز/أول منتج فيه */
export function categoryCover(slug: string): string {
  const list = productsInCategory(slug);
  return (list.find((p) => p.featured) ?? list[0]).images[0];
}
