/* ==========================================================================
   ᏕᎮᏋᏣᎥᏗᏞ — Bilingual Online Store Logic (AR/EN, RTL/LTR)
   Edit the PRODUCTS array below to add your own items, prices, or photos.
   ========================================================================== */

const FREE_SHIPPING_THRESHOLD = 2000;
const SHIPPING_FEE = 85;
const PROMO_CODES = {
  SPECIAL10: 0.10,
};
// Private email delivery via FormSubmit (replace with your FormSubmit random hash after activation to hide email in source)
const ORDER_FORM_ENDPOINT = 'https://formsubmit.co/ajax/wa1931732@gmail.com';
// WhatsApp number (international format without +)
const WHATSAPP_NUMBER = '201551216077';

const PRODUCTS = [
  {
    id: 'amber-oud',
    category: 'fragrance',
    price: 1450,
    image: 'assets/perfume.jpg',
    badge: { ar: 'الأكثر مبيعاً', en: 'Bestseller', tone: 'light' },
    name: { ar: 'عطر عنبر وعود', en: 'Amber & Oud Parfum' },
    shortDesc: {
      ar: 'نفحات دافئة من العنبر المعتق وخشب العود والبرغموت.',
      en: 'Warm notes of aged amber, oud wood, and bergamot.'
    },
    desc: {
      ar: 'عطر مركز يدوم طويلاً داخل زجاجة كهرمانية معتمة بغطاء من خشب الجوز الطبيعي. صُمم ليمنحك حضوراً هادئاً وفخماً طوال اليوم.',
      en: 'A long-lasting extrait de parfum housed in UV-protective amber glass with a solid walnut cap. Composed for calm, lingering warmth from morning to evening.'
    },
    specs: {
      ar: 'التركيز: 25% Extrait · المكونات: عنبر، عود، برغموت · صنع بكميات محدودة',
      en: 'Concentration: 25% Extrait · Notes: Amber, Oud, Bergamot · Small batch'
    },
    variants: [
      { id: '50ml', ar: '50 مل', en: '50 ml', delta: 0 },
      { id: '100ml', ar: '100 مل', en: '100 ml', delta: 650 }
    ]
  },
  {
    id: 'cedar-candle',
    category: 'fragrance',
    price: 680,
    image: 'assets/candle.jpg',
    badge: { ar: 'طبيعي 100%', en: '100% Natural', tone: 'sage' },
    name: { ar: 'شمعة خشب الأرز الطبيعية', en: 'Cedarwood Soy Candle' },
    shortDesc: {
      ar: 'شمع صويا نباتي مصبوب يدوياً في إناء سيراميك مطفي.',
      en: 'Hand-poured soy wax nestled in a matte stoneware vessel.'
    },
    desc: {
      ar: 'شمعة معطرة بخلاصة خشب الأرز والفانيليا الخام وفتيل قطني نقي لاحتراق نظيف وهادئ يصل إلى 45 ساعة. يمكن إعادة استخدام الإناء بعد انتهائها.',
      en: 'Scented with atlas cedar, dry vanilla bean, and a pure cotton wick for up to 45 hours of clean burn. The ceramic jar is crafted to be reused.'
    },
    specs: {
      ar: 'الوزن: 240 جم · مدة الاحتراق: ~45 ساعة · شمع صويا طبيعي',
      en: 'Weight: 240g · Burn time: ~45 hours · Pure plant soy wax'
    },
    variants: [
      { id: 'cedar', ar: 'أرز وفانيليا', en: 'Cedar & Vanilla', delta: 0 },
      { id: 'fig', ar: 'تين وزيتون', en: 'Fig & Olive', delta: 0 }
    ]
  },
  {
    id: 'ceramic-vase',
    category: 'home',
    price: 920,
    image: 'assets/vase.jpg',
    badge: { ar: 'صناعة يدوية', en: 'Handcrafted', tone: 'light' },
    name: { ar: 'مزهرية سيراميك رملية', en: 'Sand Ceramic Vase' },
    shortDesc: {
      ar: 'قطعة فنية مشكّلة يدوياً بملمس حجري رملي دافئ.',
      en: 'Hand-thrown sculptural silhouette with a raw matte sand glaze.'
    },
    desc: {
      ar: 'كل مزهرية تُشكّل وتُحرق بشكل منفرد مما يمنحها طابعاً فريداً وتدرجات رملية طبيعية تناسب الزهور المجففة أو تزيين الرفوف بمفردها.',
      en: 'Individually thrown and kiln-fired so each curve carries subtle organic character. Styled beautifully with dried stems or standing alone.'
    },
    specs: {
      ar: 'الارتفاع: 24 سم · الخامة: طين خزفي طبيعي مطفي',
      en: 'Height: 24 cm · Material: Matte natural stoneware clay'
    },
    variants: [
      { id: 'medium', ar: 'متوسط (24 سم)', en: 'Medium (24 cm)', delta: 0 },
      { id: 'tall', ar: 'كبير (32 سم)', en: 'Tall (32 cm)', delta: 340 }
    ]
  },
  {
    id: 'linen-throw',
    category: 'home',
    price: 1750,
    image: 'assets/linen.jpg',
    badge: { ar: 'جديد', en: 'New Arrival', tone: 'sage' },
    name: { ar: 'بطانية كتان طبيعي', en: 'Organic Linen Throw' },
    shortDesc: {
      ar: 'كتان منسوج بملمس ناعم وحواف مهذبة بألوان الشوفان.',
      en: 'Breathable woven linen in warm oatmeal with soft fringes.'
    },
    desc: {
      ar: 'منسوجة بعناية من ألياف الكتان الطبيعي المغسول مسبقاً ليزداد نعومة مع كل استخدام. تضيف دفئاً وهدوءاً بصرياً لغرفة المعيشة أو النوم.',
      en: 'Pre-washed organic flax linen that softens gracefully with every wash. Brings effortless texture and calm warmth to sofas and beds.'
    },
    specs: {
      ar: 'المقاس: 140 × 200 سم · الخامة: 100% كتان طبيعي',
      en: 'Size: 140 × 200 cm · Material: 100% organic flax linen'
    },
    variants: [
      { id: 'oatmeal', ar: 'شوفان دافئ', en: 'Warm Oatmeal', delta: 0 },
      { id: 'taupe', ar: 'رمادي رملي', en: 'Sand Taupe', delta: 0 }
    ]
  },
  {
    id: 'leather-tote',
    category: 'accessories',
    price: 2890,
    image: 'assets/tote.jpg',
    badge: { ar: 'إصدار محدود', en: 'Limited', tone: 'light' },
    name: { ar: 'حقيبة جلد طبيعي', en: 'Full-Grain Leather Tote' },
    shortDesc: {
      ar: 'تصميم أنيق عملي من الجلد الطبيعي بلون الكونياك الدافئ.',
      en: 'Structured everyday carry in supple cognac full-grain leather.'
    },
    desc: {
      ar: 'مصنوعة من جلد طبيعي فاخر يتعتق بجمال مع مرور الوقت، مع مساحة داخلية تتسع للابتوب 15 بوصة وجيب داخلي بسحاب لمقتنياتك اليومية.',
      en: 'Crafted from rich full-grain leather that develops a warm patina over time. Fits a 15-inch laptop alongside a zippered inner pocket.'
    },
    specs: {
      ar: 'المقاس: 38 × 30 × 13 سم · جلد طبيعي كامل · بطانة قطنية',
      en: 'Size: 38 × 30 × 13 cm · Full-grain leather · Cotton lining'
    },
    variants: [
      { id: 'cognac', ar: 'بني كونياك', en: 'Cognac Tan', delta: 0 },
      { id: 'espresso', ar: 'إسبريسو داكن', en: 'Dark Espresso', delta: 0 }
    ]
  },
  {
    id: 'gift-set',
    category: 'sets',
    price: 2650,
    image: 'assets/giftset.jpg',
    badge: { ar: 'توفير 15%', en: 'Save 15%', tone: 'sage' },
    name: { ar: 'مجموعة هدايا سبيشال', en: 'ᏕᎮᏋᏣᎥᏗᏞ Signature Set' },
    shortDesc: {
      ar: 'عطر عنبر وعود مع مزهرية سيراميك ومنديل كتان في علبة هدايا.',
      en: 'Amber & Oud perfume, ceramic vase, and linen wrap gift box.'
    },
    desc: {
      ar: 'تجميعة متكاملة تعبّر عن هوية ᏕᎮᏋᏣᎥᏗᏞ وتصلك مغلفة بعناية داخل صندوق هدايا أنيق مع بطاقة إهداء مكتوبة حسب طلبك.',
      en: 'A thoughtfully paired set embodying ᏕᎮᏋᏣᎥᏗᏞ, arriving in a keepsake gift box complete with a handwritten note card.'
    },
    specs: {
      ar: 'المحتويات: عطر 50 مل + مزهرية 24 سم + منديل كتان طبيعي',
      en: 'Includes: 50ml Parfum + 24cm Vase + Woven Linen Cloth'
    },
    variants: [
      { id: 'classic', ar: 'تغليف كلاسيك', en: 'Classic Box', delta: 0 },
      { id: 'note', ar: 'مع بطاقة إهداء مخصصة', en: 'With Gift Card', delta: 0 }
    ]
  }
];

const I18N = {
  ar: {
    announcement: 'شحن مجاني لجميع المحافظات للطلبات فوق <strong>2,000 ج.م</strong> · استخدم كود <strong>SPECIAL10</strong> لخصم 10%',
    navShop: 'المتجر',
    navSets: 'المجموعات',
    navStory: 'قصتنا',
    navContact: 'تواصل معنا',
    langSwitch: 'EN',
    searchPlaceholder: 'ابحث عن منتج، عطر، ديكور...',
    heroEyebrow: 'مجموعة 2026 المختارة بعناية',
    heroTitle: 'تفاصيل هادئة تصنع لحظاتك الخاصة',
    heroSubtitle: 'قطع مختارة بعناية من العطور الطبيعية، الديكور الخزفي، والإكسسوارات اليومية بخامات دافئة وتصميم خالد.',
    heroCtaPrimary: 'اكتشف المجموعة',
    heroCtaSecondary: 'قصتنا',
    val1Title: 'خامات طبيعية مختارة',
    val1Desc: 'نركز على الجودة والملمس الدافئ المستدام.',
    val2Title: 'شحن سريع في مصر',
    val2Desc: 'توصيل آمن خلال 2 إلى 4 أيام عمل.',
    val3Title: 'تغليف جاهز للإهداء',
    val3Desc: 'كل طلب يصلك بعناية وبطاقة أنيقة.',
    val4Title: 'استبدال خلال 14 يوماً',
    val4Desc: 'تسوق براحة تامة وسياسة مرنة.',
    shopEyebrow: 'تسوق حسب القسم',
    shopTitle: 'المختارات المميزة',
    shopSubtitle: 'قطع بسيطة وراقية مصممة لتمنح مساحتك ويومك لمسة دافئة لا تُنسى.',
    catAll: 'الكل',
    catFragrance: 'عطور وشموع',
    catHome: 'ديكور ومنزل',
    catAccessories: 'إكسسوارات',
    catSets: 'مجموعات الهدايا',
    sortFeatured: 'الأكثر تميزاً',
    sortLow: 'السعر: من الأقل للأعلى',
    sortHigh: 'السعر: من الأعلى للأقل',
    itemsCount: (n) => `${n} ${n === 1 ? 'منتج' : 'منتجات'}`,
    addToCart: 'أضف للسلة',
    quickView: 'عرض سريع',
    emptySearch: 'لا توجد منتجات مطابقة لبحثك. جرّب كلمة أخرى.',
    currency: 'ج.م',
    storyEyebrow: 'فلسفة ᏕᎮᏋᏣᎥᏗᏞ',
    storyTitle: 'نؤمن أن الفخامة الحقيقية تكمن في البساطة والدفء',
    storyP1: 'بدأت فكرة ᏕᎮᏋᏣᎥᏗᏞ من شغف بالتفاصيل الصغيرة التي تجعل البيت أجمل والروتين اليومي أكثر هدوءاً. نختار كل قطعة بعناية لتجمع بين الخامة الصادقة والشكل الخالد البعيد عن المبالغة.',
    storyP2: 'سواء كنت تبحث عن عطر يعبر عنك، أو قطعة ديكور دافئة لمنزلك، أو هدية تُحفظ طويلاً — كل منتج لدينا صُنع ليرافقك بجمال هادئ.',
    stat1Val: '+1200',
    stat1Lbl: 'عميل سعيد',
    stat2Val: '100%',
    stat2Lbl: 'خامات مختارة',
    stat3Val: '2-4',
    stat3Lbl: 'أيام توصيل',
    newsEyebrow: 'انضم إلينا',
    newsTitle: 'كن أول من يعرف عن الإصدارات الجديدة',
    newsSubtitle: 'نرسل رسائل هادئة فقط عند إطلاق مجموعات جديدة أو عروض موسمية.',
    newsPlaceholder: 'بريدك الإلكتروني',
    newsBtn: 'اشترك الآن',
    newsSuccess: 'تم الاشتراك بنجاح! شكراً لانضمامك إلى ᏕᎮᏋᏣᎥᏗᏞ',
    footerAbout: 'متجر إلكتروني متخصص في القطع الهادئة والخامات الطبيعية الدافئة — من العطور والديكور إلى الهدايا المميزة.',
    footerLinksTitle: 'روابط سريعة',
    footerSupportTitle: 'خدمة العملاء',
    footerContactTitle: 'التواصل',
    footerShipping: 'الشحن والتوصيل',
    footerReturns: 'سياسة الاستبدال',
    footerFaq: 'الأسئلة الشائعة',
    footerOrderNote: 'الطلبات عبر الموقع فقط',
    footerWaLink: 'تواصل عبر واتساب',
    waFloatLabel: 'واتساب',
    waGreeting: 'مرحباً متجر ᏕᎮᏋᏣᎥᏗᏞ، أود الاستفسار عن المنتجات.',
    sendWaOrderBtn: 'إرسال الطلب عبر واتساب',
    footerCity: 'القاهرة، مصر',
    footerHours: 'يومياً 10 ص – 10 م',
    footerRights: '© 2026 ᏕᎮᏋᏣᎥᏗᏞ — جميع الحقوق محفوظة',
    cartTitle: 'سلة التسوق',
    cartEmpty: 'سلتك فارغة حالياً. اكتشف مجموعتنا المختارة!',
    freeShipLeft: (amt) => `أضف ${amt} للحصول على شحن مجاني!`,
    freeShipUnlocked: 'مبروك! حصلت على شحن مجاني لطلبك.',
    promoPlaceholder: 'كود الخصم (SPECIAL10)',
    promoApply: 'تطبيق',
    promoInvalid: 'كود الخصم غير صالح. جرّب SPECIAL10',
    promoApplied: 'تم تطبيق خصم 10% بنجاح!',
    subtotal: 'المجموع الفرعي',
    discount: 'الخصم (10%)',
    shipping: 'الشحن',
    free: 'مجاني',
    total: 'الإجمالي',
    checkoutBtn: 'إتمام الطلب',
    remove: 'حذف',
    chooseVariant: 'اختر الخيار',
    checkoutTitle: 'بيانات إتمام الطلب',
    fieldName: 'الاسم الكامل',
    fieldPhone: 'رقم الموبايل',
    fieldCity: 'المحافظة',
    fieldAddress: 'العنوان بالتفصيل',
    fieldPayment: 'طريقة الدفع',
    payCod: 'الدفع عند الاستلام',
    payCard: 'بطاقة بنكية / محفظة إلكترونية',
    placeOrder: 'تأكيد الطلب الآن',
    sendingOrder: 'جاري إرسال طلبك...',
    orderSendError: 'تعذر إرسال الطلب حالياً. تأكد من الإنترنت وحاول مرة أخرى.',
    orderConfirmedTitle: 'تم استلام طلبك بنجاح!',
    orderConfirmedMsg: 'تم إرسال طلبك إلى إدارة المتجر بنجاح. سنتواصل معك قريباً لتأكيد التوصيل.',
    copyOrderBtn: 'نسخ ملخص الطلب',
    copiedToast: 'تم نسخ ملخص الطلب!',
    addedToast: (name) => `تمت إضافة «${name}» إلى السلة`,
    wishAdded: 'تمت الإضافة للمفضلة',
    wishRemoved: 'تمت الإزالة من المفضلة',
    wishEmpty: 'قائمة المفضلة فارغة حالياً.',
    wishTitle: 'المفضلة',
  },
  en: {
    announcement: 'Free shipping across Egypt on orders over <strong>2,000 EGP</strong> · Use code <strong>SPECIAL10</strong> for 10% off',
    navShop: 'Shop',
    navSets: 'Sets',
    navStory: 'Our Story',
    navContact: 'Contact',
    langSwitch: 'عربي',
    searchPlaceholder: 'Search perfumes, candles, decor...',
    heroEyebrow: 'Curated 2026 Collection',
    heroTitle: 'Quiet Details for Special Moments',
    heroSubtitle: 'Thoughtfully curated botanical scents, handmade ceramics, and warm everyday essentials crafted to last.',
    heroCtaPrimary: 'Explore Collection',
    heroCtaSecondary: 'Our Story',
    val1Title: 'Curated Natural Materials',
    val1Desc: 'Tactile warmth and timeless craft in every piece.',
    val2Title: 'Fast Egypt Delivery',
    val2Desc: 'Reliable doorstep delivery in 2–4 business days.',
    val3Title: 'Gift-Ready Packaging',
    val3Desc: 'Every order arrives thoughtfully wrapped.',
    val4Title: '14-Day Easy Returns',
    val4Desc: 'Shop with peace of mind and flexible exchanges.',
    shopEyebrow: 'Shop by Category',
    shopTitle: 'Featured Essentials',
    shopSubtitle: 'Simple, elevated objects designed to bring calm warmth to your home and ritual.',
    catAll: 'All',
    catFragrance: 'Fragrance',
    catHome: 'Home Living',
    catAccessories: 'Accessories',
    catSets: 'Gift Sets',
    sortFeatured: 'Featured',
    sortLow: 'Price: Low to High',
    sortHigh: 'Price: High to Low',
    itemsCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
    addToCart: 'Add to Bag',
    quickView: 'Quick View',
    emptySearch: 'No items match your search. Try another keyword.',
    currency: 'EGP',
    storyEyebrow: 'The ᏕᎮᏋᏣᎥᏗᏞ Ethos',
    storyTitle: 'True Luxury Lives in Simplicity and Warmth',
    storyP1: 'ᏕᎮᏋᏣᎥᏗᏞ was born from an appreciation for quiet objects that make a space feel calmer and more personal. Every item is selected for honest materials and effortless longevity.',
    storyP2: 'Whether it is a signature scent, a tactile piece for your table, or a gift kept for years — each piece is made to live beautifully with you.',
    stat1Val: '1,200+',
    stat1Lbl: 'Happy Customers',
    stat2Val: '100%',
    stat2Lbl: 'Curated Quality',
    stat3Val: '2–4',
    stat3Lbl: 'Days Delivery',
    newsEyebrow: 'Stay Close',
    newsTitle: 'Be First to Hear About New Drops',
    newsSubtitle: 'Quiet notes only — sent when new small-batch collections or seasonal offers arrive.',
    newsPlaceholder: 'Your email address',
    newsBtn: 'Subscribe',
    newsSuccess: 'Welcome! You are now on the ᏕᎮᏋᏣᎥᏗᏞ list.',
    footerAbout: 'A warm minimalist boutique offering curated fragrances, handcrafted home objects, and thoughtful gifts.',
    footerLinksTitle: 'Quick Links',
    footerSupportTitle: 'Customer Care',
    footerContactTitle: 'Contact',
    footerShipping: 'Shipping & Delivery',
    footerReturns: 'Returns Policy',
    footerFaq: 'FAQ',
    footerOrderNote: 'Order directly online',
    footerWaLink: 'Chat on WhatsApp',
    waFloatLabel: 'WhatsApp',
    waGreeting: 'Hello ᏕᎮᏋᏣᎥᏗᏞ Store, I would like to inquire about your products.',
    sendWaOrderBtn: 'Send Order via WhatsApp',
    footerCity: 'Cairo, Egypt',
    footerHours: 'Daily 10 AM – 10 PM',
    footerRights: '© 2026 ᏕᎮᏋᏣᎥᏗᏞ — All Rights Reserved',
    cartTitle: 'Your Bag',
    cartEmpty: 'Your bag is currently empty. Discover our collection!',
    freeShipLeft: (amt) => `Add ${amt} more for free shipping!`,
    freeShipUnlocked: 'Unlocked! You qualify for free shipping.',
    promoPlaceholder: 'Promo code (SPECIAL10)',
    promoApply: 'Apply',
    promoInvalid: 'Invalid code. Try SPECIAL10',
    promoApplied: '10% discount applied!',
    subtotal: 'Subtotal',
    discount: 'Discount (10%)',
    shipping: 'Shipping',
    free: 'Free',
    total: 'Total',
    checkoutBtn: 'Proceed to Checkout',
    remove: 'Remove',
    chooseVariant: 'Select Option',
    checkoutTitle: 'Order Checkout',
    fieldName: 'Full Name',
    fieldPhone: 'Phone Number',
    fieldCity: 'Governorate',
    fieldAddress: 'Delivery Address',
    fieldPayment: 'Payment Method',
    payCod: 'Cash on Delivery',
    payCard: 'Card / Mobile Wallet',
    placeOrder: 'Confirm Order',
    sendingOrder: 'Sending your order...',
    orderSendError: 'Could not send your order right now. Please check your connection and try again.',
    orderConfirmedTitle: 'Order Confirmed!',
    orderConfirmedMsg: 'Your order has been sent to our team. We will contact you shortly to confirm delivery.',
    copyOrderBtn: 'Copy Order Summary',
    copiedToast: 'Order summary copied!',
    addedToast: (name) => `Added “${name}” to your bag`,
    wishAdded: 'Saved to wishlist',
    wishRemoved: 'Removed from wishlist',
    wishEmpty: 'Your wishlist is currently empty.',
    wishTitle: 'Wishlist',
  }
};

const CAT_LABELS = {
  fragrance: { ar: 'عطور وشموع', en: 'Fragrance' },
  home: { ar: 'ديكور ومنزل', en: 'Home Living' },
  accessories: { ar: 'إكسسوارات', en: 'Accessories' },
  sets: { ar: 'مجموعات الهدايا', en: 'Gift Sets' },
};

const CITIES = [
  { ar: 'القاهرة', en: 'Cairo' },
  { ar: 'الجيزة', en: 'Giza' },
  { ar: 'الإسكندرية', en: 'Alexandria' },
  { ar: 'المنصورة', en: 'Mansoura' },
  { ar: 'طنطا', en: 'Tanta' },
  { ar: 'الزقازيق', en: 'Zagazig' },
  { ar: 'السويس', en: 'Suez' },
  { ar: 'بورسعيد', en: 'Port Said' },
  { ar: 'أسيوط', en: 'Assiut' },
  { ar: 'الأقصر / أسوان', en: 'Luxor / Aswan' },
];

// State
const state = {
  lang: localStorage.getItem('special_lang') || 'ar',
  category: 'all',
  search: '',
  sort: 'featured',
  promo: localStorage.getItem('special_promo') || '',
  cart: JSON.parse(localStorage.getItem('special_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('special_wish') || '[]'),
  activeProduct: null,
  selectedVariantId: null,
  qvQty: 1,
};

function t(key) {
  return I18N[state.lang][key];
}

function formatPrice(amount) {
  const formatted = amount.toLocaleString('en-US');
  return state.lang === 'ar' ? `${formatted} ج.م` : `${formatted} EGP`;
}

function persist() {
  localStorage.setItem('special_lang', state.lang);
  localStorage.setItem('special_cart', JSON.stringify(state.cart));
  localStorage.setItem('special_wish', JSON.stringify(state.wishlist));
  localStorage.setItem('special_promo', state.promo);
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = state.lang === 'ar'
    ? 'ᏕᎮᏋᏣᎥᏗᏞ | متجر إلكتروني بطابع هادئ ودافئ'
    : 'ᏕᎮᏋᏣᎥᏗᏞ | Warm & Minimal Online Store';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = I18N[state.lang][key];
    if (typeof val === 'string') {
      if (el.dataset.i18nHtml === 'true') el.innerHTML = val;
      else el.textContent = val;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = I18N[state.lang][el.dataset.i18nPlaceholder] || '';
  });

  const citySelect = document.getElementById('checkout-city');
  if (citySelect) {
    const current = citySelect.value;
    citySelect.innerHTML = CITIES.map(c => `<option value="${c.en}">${c[state.lang]}</option>`).join('');
    if (current) citySelect.value = current;
  }

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('waGreeting'))}`;
  const waFloat = document.getElementById('wa-float');
  if (waFloat) waFloat.href = waHref;
  const footerWa = document.getElementById('footer-wa-link');
  if (footerWa) footerWa.href = waHref;

  renderProducts();
  renderCart();
  updateBadges();
}

function getFilteredProducts() {
  let list = [...PRODUCTS];
  if (state.category !== 'all') {
    list = list.filter(p => p.category === state.category);
  }
  const q = state.search.trim().toLowerCase();
  if (q) {
    list = list.filter(p =>
      p.name.ar.toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.shortDesc.ar.toLowerCase().includes(q) ||
      p.shortDesc.en.toLowerCase().includes(q)
    );
  }
  if (state.sort === 'low') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'high') list.sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('results-count');
  const list = getFilteredProducts();
  countEl.textContent = t('itemsCount')(list.length);

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">${t('emptySearch')}</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isWished = state.wishlist.includes(p.id);
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name[state.lang]}" loading="lazy" onclick="openQuickView('${p.id}')" />
          ${p.badge ? `<span class="product-badge ${p.badge.tone === 'sage' ? 'sage' : ''}">${p.badge[state.lang]}</span>` : ''}
          <button class="wish-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist('${p.id}')" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          </button>
          <div class="quick-add-bar">
            <button class="quick-add-btn" onclick="quickAdd('${p.id}')">${t('addToCart')}</button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${CAT_LABELS[p.category][state.lang]}</span>
          <div class="product-title-row">
            <h3 class="product-name" onclick="openQuickView('${p.id}')">${p.name[state.lang]}</h3>
            <span class="product-price">${formatPrice(p.price)}</span>
          </div>
          <p class="product-desc-short">${p.shortDesc[state.lang]}</p>
        </div>
      </article>
    `;
  }).join('');
}

function updateBadges() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const cartBadge = document.getElementById('cart-count');
  cartBadge.textContent = totalQty;
  cartBadge.classList.toggle('hidden', totalQty === 0);

  const wishBadge = document.getElementById('wish-count');
  wishBadge.textContent = state.wishlist.length;
  wishBadge.classList.toggle('hidden', state.wishlist.length === 0);
}

function quickAdd(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  addToCart(p.id, p.variants[0].id, 1);
}

function addToCart(productId, variantId, qty) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const existing = state.cart.find(item => item.productId === productId && item.variantId === variantId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ productId, variantId, qty });
  }
  persist();
  updateBadges();
  renderCart();
  showToast(t('addedToast')(p.name[state.lang]));
}

function updateCartQty(productId, variantId, delta) {
  const idx = state.cart.findIndex(item => item.productId === productId && item.variantId === variantId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  persist();
  updateBadges();
  renderCart();
}

function removeFromCart(productId, variantId) {
  state.cart = state.cart.filter(item => !(item.productId === productId && item.variantId === variantId));
  persist();
  updateBadges();
  renderCart();
}

function getCartTotals() {
  let subtotal = 0;
  state.cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.productId);
    if (!p) return;
    const v = p.variants.find(x => x.id === item.variantId) || p.variants[0];
    subtotal += (p.price + v.delta) * item.qty;
  });
  const rate = PROMO_CODES[state.promo] || 0;
  const discount = Math.round(subtotal * rate);
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  return { subtotal, discount, shipping, total, afterDiscount };
}

function renderCart() {
  const body = document.getElementById('cart-body');
  const shipBar = document.getElementById('shipping-progress');
  const footer = document.getElementById('cart-footer');
  const totals = getCartTotals();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.afterDiscount);
  const pct = Math.min(100, (totals.afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  shipBar.innerHTML = `
    <div>${remaining > 0 ? t('freeShipLeft')(formatPrice(remaining)) : t('freeShipUnlocked')}</div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
  `;

  if (!state.cart.length) {
    body.innerHTML = `<div class="cart-empty">${t('cartEmpty')}</div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  body.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.productId);
    if (!p) return '';
    const v = p.variants.find(x => x.id === item.variantId) || p.variants[0];
    const unit = p.price + v.delta;
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name[state.lang]}" />
        <div>
          <div class="cart-item-top">
            <div>
              <div class="cart-item-name">${p.name[state.lang]}</div>
              <div class="cart-item-meta">${v[state.lang]} · ${formatPrice(unit)}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart('${p.id}','${v.id}')">${t('remove')}</button>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button onclick="updateCartQty('${p.id}','${v.id}',-1)">−</button>
              <span>${item.qty}</span>
              <button onclick="updateCartQty('${p.id}','${v.id}',1)">+</button>
            </div>
            <strong>${formatPrice(unit * item.qty)}</strong>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('cart-subtotal').textContent = formatPrice(totals.subtotal);
  const discRow = document.getElementById('cart-discount-row');
  discRow.style.display = totals.discount > 0 ? 'flex' : 'none';
  document.getElementById('cart-discount').textContent = `− ${formatPrice(totals.discount)}`;
  document.getElementById('cart-shipping').textContent = totals.shipping === 0 ? t('free') : formatPrice(totals.shipping);
  document.getElementById('cart-total').textContent = formatPrice(totals.total);
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast(t('wishAdded'));
  } else {
    state.wishlist.splice(idx, 1);
    showToast(t('wishRemoved'));
  }
  persist();
  updateBadges();
  renderProducts();
  if (document.getElementById('wish-drawer').classList.contains('open')) {
    renderWishlistDrawer();
  }
}

function renderWishlistDrawer() {
  const body = document.getElementById('wish-body');
  if (!state.wishlist.length) {
    body.innerHTML = `<div class="cart-empty">${t('wishEmpty')}</div>`;
    return;
  }
  body.innerHTML = state.wishlist.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name[state.lang]}" />
        <div>
          <div class="cart-item-top">
            <div>
              <div class="cart-item-name">${p.name[state.lang]}</div>
              <div class="cart-item-meta">${formatPrice(p.price)}</div>
            </div>
            <button class="remove-btn" onclick="toggleWishlist('${p.id}')">${t('remove')}</button>
          </div>
          <div class="cart-item-bottom">
            <button class="btn btn-primary" style="padding:7px 14px;font-size:0.8rem" onclick="quickAdd('${p.id}')">${t('addToCart')}</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Overlays
function closeAllOverlays() {
  document.getElementById('backdrop').classList.remove('open');
  document.querySelectorAll('.drawer, .modal').forEach(el => el.classList.remove('open'));
}

function openDrawer(id) {
  closeAllOverlays();
  document.getElementById('backdrop').classList.add('open');
  document.getElementById(id).classList.add('open');
  if (id === 'wish-drawer') renderWishlistDrawer();
}

function openQuickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  state.activeProduct = p;
  state.selectedVariantId = p.variants[0].id;
  state.qvQty = 1;
  renderQuickView();
  closeAllOverlays();
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('qv-modal').classList.add('open');
}

function renderQuickView() {
  const p = state.activeProduct;
  if (!p) return;
  const v = p.variants.find(x => x.id === state.selectedVariantId) || p.variants[0];
  document.getElementById('qv-content').innerHTML = `
    <div class="qv-grid">
      <div class="qv-media"><img src="${p.image}" alt="${p.name[state.lang]}" /></div>
      <div class="qv-details">
        <span class="product-cat">${CAT_LABELS[p.category][state.lang]}</span>
        <h2>${p.name[state.lang]}</h2>
        <div class="qv-price">${formatPrice(p.price + v.delta)}</div>
        <p class="qv-desc">${p.desc[state.lang]}</p>
        <div class="variant-group">
          <label>${t('chooseVariant')}</label>
          <div class="variant-options">
            ${p.variants.map(opt => `
              <button class="variant-chip ${opt.id === v.id ? 'active' : ''}" onclick="selectVariant('${opt.id}')">
                ${opt[state.lang]}${opt.delta > 0 ? ` (+${formatPrice(opt.delta)})` : ''}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="spec-list">${p.specs[state.lang]}</div>
        <div class="qv-actions">
          <div class="qty-control">
            <button onclick="changeQvQty(-1)">−</button>
            <span>${state.qvQty}</span>
            <button onclick="changeQvQty(1)">+</button>
          </div>
          <button class="btn btn-primary" style="flex:1" onclick="addFromQv()">${t('addToCart')}</button>
        </div>
      </div>
    </div>
  `;
}

function selectVariant(id) {
  state.selectedVariantId = id;
  renderQuickView();
}

function changeQvQty(delta) {
  state.qvQty = Math.max(1, state.qvQty + delta);
  renderQuickView();
}

function addFromQv() {
  if (!state.activeProduct) return;
  addToCart(state.activeProduct.id, state.selectedVariantId, state.qvQty);
  closeAllOverlays();
  openDrawer('cart-drawer');
}

function openCheckout() {
  if (!state.cart.length) return;
  closeAllOverlays();
  document.getElementById('checkout-form-wrap').style.display = 'block';
  document.getElementById('checkout-success').style.display = 'none';
  const totals = getCartTotals();
  document.getElementById('checkout-total-pill').textContent = formatPrice(totals.total);
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('checkout-modal').classList.add('open');
}

// Init Events
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();

  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    persist();
    applyTranslations();
  });

  document.getElementById('search-toggle').addEventListener('click', () => {
    const bar = document.getElementById('search-bar');
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) {
      setTimeout(() => document.getElementById('search-input').focus(), 180);
    }
  });

  document.getElementById('search-input').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.cat;
      renderProducts();
    });
  });

  document.getElementById('cart-open-btn').addEventListener('click', () => openDrawer('cart-drawer'));
  document.getElementById('wish-open-btn').addEventListener('click', () => openDrawer('wish-drawer'));
  document.getElementById('backdrop').addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', closeAllOverlays));

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('mobile-open');
  });

  document.getElementById('promo-apply-btn').addEventListener('click', () => {
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      state.promo = code;
      persist();
      renderCart();
      showToast(t('promoApplied'));
    } else {
      showToast(t('promoInvalid'));
    }
  });

  document.getElementById('checkout-btn').addEventListener('click', openCheckout);

  document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('checkout-submit-btn');
    const orderId = 'SP-' + Math.floor(1000 + Math.random() * 9000);
    const name = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const citySelect = document.getElementById('checkout-city');
    const city = citySelect.options[citySelect.selectedIndex]?.text || citySelect.value;
    const address = document.getElementById('checkout-address').value.trim();
    const paySelect = document.getElementById('checkout-payment');
    const payment = paySelect.options[paySelect.selectedIndex]?.text || paySelect.value;
    const totals = getCartTotals();

    const lines = state.cart.map(item => {
      const p = PRODUCTS.find(x => x.id === item.productId);
      const v = p.variants.find(x => x.id === item.variantId) || p.variants[0];
      const unit = p.price + v.delta;
      return `${p.name[state.lang]} (${v[state.lang]}) × ${item.qty} = ${formatPrice(unit * item.qty)}`;
    }).join('\n');

    window.__lastOrderSummary = `ᏕᎮᏋᏣᎥᏗᏞ Order #${orderId}\n${name} | ${phone}\n${city} - ${address}\n${payment}\n\n${lines}\n\nTotal: ${formatPrice(totals.total)}`;

    submitBtn.disabled = true;
    submitBtn.textContent = t('sendingOrder');

    try {
      const res = await fetch(ORDER_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `طلب جديد من متجر ᏕᎮᏋᏣᎥᏗᏞ #${orderId}`,
          _template: 'table',
          _captcha: 'false',
          'Order ID': `#${orderId}`,
          'Customer Name': name,
          'Phone': phone,
          'Governorate': city,
          'Address': address,
          'Payment Method': payment,
          'Products': lines,
          'Subtotal': formatPrice(totals.subtotal),
          'Discount': totals.discount > 0 ? `- ${formatPrice(totals.discount)}` : '0',
          'Shipping': totals.shipping === 0 ? t('free') : formatPrice(totals.shipping),
          'Total': formatPrice(totals.total),
          'Promo Code': state.promo || '—'
        })
      });

      if (!res.ok) throw new Error('HTTP ' + res.status);

      const waOrderBtn = document.getElementById('wa-order-btn');
      if (waOrderBtn) {
        waOrderBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(window.__lastOrderSummary)}`;
      }
      document.getElementById('order-id-badge').textContent = `#${orderId}`;
      document.getElementById('checkout-form-wrap').style.display = 'none';
      document.getElementById('checkout-success').style.display = 'block';
      document.getElementById('checkout-form').reset();

      state.cart = [];
      state.promo = '';
      persist();
      updateBadges();
      renderCart();
    } catch (err) {
      showToast(t('orderSendError'));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('placeOrder');
    }
  });

  document.getElementById('copy-order-btn').addEventListener('click', () => {
    if (navigator.clipboard && window.__lastOrderSummary) {
      navigator.clipboard.writeText(window.__lastOrderSummary).catch(() => {});
    }
    showToast(t('copiedToast'));
  });

  document.getElementById('newsletter-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const subscriber = emailInput ? emailInput.value.trim() : '';
    const btn = e.target.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      await fetch(ORDER_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: 'مشترك جديد في نشرة ᏕᎮᏋᏣᎥᏗᏞ',
          _template: 'table',
          _captcha: 'false',
          'Subscriber Email': subscriber
        })
      });
      e.target.reset();
      showToast(t('newsSuccess'));
    } catch (err) {
      showToast(t('orderSendError'));
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });
});
