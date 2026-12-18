/* =====================================================================
   Leyla Store — script.js  (النسخة المنظمة بأقسام الدعم الفني)

   ┌─────────────────────────────────────────────────────────────────┐
   │ الجزء الأول: أقسام الدعم الفني (دي الأقسام اللي بتتعدل طول السنة) │
   ├─────────────────────────────────────────────────────────────────┤
   │ قسم 1  : واتساب والأرقام (رقم الواتساب، رقم التحويل)             │
   │ قسم 2  : روابط التواصل (تيك توك / إنستجرام / فيسبوك / تليجرام)   │
   │ قسم 3  : سياسة الخصوصية                                         │
   │ قسم 4  : سياسة الخدمة                                           │
   │ قسم 5  : سياسة إلغاء الطلب والاسترجاع والاستبدال                 │
   │ قسم 6  : سياسة الشحن + جدول أسعار المحافظات                      │
   │ قسم 7  : سياسة إلغاء الطلب                                      │
   │ قسم 8  : عن ليلى ستور                                           │
   │ قسم 9  : روابطنا                                                │
   │ قسم 10 : الأسئلة الشائعة                                        │
   │ قسم 11 : رسلنا (صفحة التواصل)                                   │
   │ قسم 12 : المنشورات                                              │
   │ قسم 13 : الصور (البانر / اللوجو / صور الأقسام)                   │
   │ قسم 14 : أكواد الخصم (البرومو كود)                               │
   │ قسم 15 : إشعارات الطلبات (بوت تليجرام ← هنا مكان التوكن)         │
   ├─────────────────────────────────────────────────────────────────┤
   │ الجزء الثاني: الكود التقني (قسم 16 وما بعده) — بلاش حد يلمسه    │
   └─────────────────────────────────────────────────────────────────┘
   ===================================================================== */

'use strict';
(() => {

/* =====================================================================
   ██████████  الجزء الأول: أقسام الدعم الفني (1 → 15)  ██████████
   ===================================================================== */

/* ═════════════ قسم 1: واتساب والأرقام ═════════════
   whatsapp        : رقم الواتساب بكود الدولة بدون + أو مسافات
   whatsappDisplay : الرقم زي ما بيظهر للعميلة في النصوص والفوتر
   payNumber       : رقم انستا باي / اتصالات كاش اللي العميلة بتحول عليه */
const CONTACT = {
  whatsapp: '201500064285',
  whatsappDisplay: '01500064285',
  phone: '+20 150 006 4285',
  whatsappText: 'مرحبًا ليلى ستور، أود الاستفسار عن المنتجات 💕',
  payNumber: '01127730004'
};

/* ═════════════ قسم 2: روابط التواصل الاجتماعي ═════════════
   سيبي الرابط '' لو عايزة تخفيه */
const SOCIAL_LINKS = {
  tiktok: 'https://www.tiktok.com/@lili.2.4?_r=1&_t=ZS-9C0lGT1sNMY',
  instagram: 'https://www.instagram.com/laylastore_000?avpt=MWowNjl4NHk4ZHRlYg==',
  facebook: 'https://www.facebook.com/share/1KvsBYNYV6/',
  telegram: 'https://t.me/laylastore00'
};

/* ═════════════ قسم 3: سياسة الخصوصية ═════════════ */
const PAGE_PRIVACY = {
  t: { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
  b: {
    en: '<p>Numbers, accounts on the website, addresses, and personal customer information are completely safe and protected, and cannot be accessed or viewed by any unauthorized person.</p>',
    ar: '<p>معلومات الأرقام أو الحسابات الموجودة على الموقع، وكذلك العنوان والمعلومات الشخصية للعملاء، آمنة ومحمية بالكامل ولا يمكن لأي شخص غير مخول معرفتها أو الاطلاع عليها.</p>'
  }
};

/* ═════════════ قسم 4: سياسة الخدمة ═════════════
   TERMS_COURIER بتظهر كمان في: الأسئلة الشائعة + ملاحظة الشحن في صفحة المنتج */
const TERMS_COURIER = {
  en: 'The shipping company calls the customer 3 times over 3 different days, and if there is no answer, the order will not be delivered and no refund will be issued.',
  ar: 'تتصل شركة الشحن بالعميل 3 مرات على مدار 3 أيام مختلفة، وإذا لم يتم الرد لن يتم تسليم الأوردر للعميل ولا يتم استرداد الفلوس.'
};
const PAGE_TERMS = {
  t: { en: 'Terms of Service', ar: 'سياسة الخدمة' },
  b: {
    en: `<p>${TERMS_COURIER.en}</p><p>Please double-check your order, product, and all details shown on the website before submitting; order confirmation happens only after paying for the order. For any issue or inquiry, please contact us on WhatsApp only: ${CONTACT.whatsappDisplay}.</p>`,
    ar: `<p>${TERMS_COURIER.ar}</p><p>يرجى التأكد من الطلب والمنتج وجميع التفاصيل الموضحة بالموقع قبل الإرسال، وتأكيد الطلب يتم فقط بعد دفع ثمن الأوردر. في حال وجود أي مشكلة أو استفسار، يُرجى التواصل على رقم الواتساب فقط: ${CONTACT.whatsappDisplay}.</p>`
  }
};

/* ═════════════ قسم 5: سياسة إلغاء الطلب والاسترجاع والاستبدال ═════════════
   NO_CANCEL بتتكرر تلقائيًا في: قسم 7 + الأسئلة الشائعة + ملاحظة الشحن */
const NO_CANCEL = {
  en: 'Once the order is confirmed and paid for, it cannot be cancelled, exchanged, or refunded under any circumstances; products are non-returnable, non-exchangeable, and non-cancellable after confirmation.',
  ar: 'بمجرد تأكيد الطلب ودفع قيمته، لا يمكن إلغاء الطلب أو استبداله أو استرجاعه نهائياً، والمنتج لا يُرد ولا يُستبدل ولا يُلغى بعد التأكيد.'
};
const PAGE_REFUND = {
  t: { en: 'Refund Policy', ar: 'سياسة إلغاء الطلب والاسترجاع والاستبدال' },
  b: { en: `<p>${NO_CANCEL.en}</p>`, ar: `<p>${NO_CANCEL.ar}</p>` }
};

/* ═════════════ قسم 6: سياسة الشحن + أسعار المحافظات ═════════════
   عدّلي الأرقام هنا فقط، وصفحة سياسة الشحن بتتحدث لوحدها.
   الأسماء بالعربي — الشحن بيتدفع للمندوب
   رقم = السعر بالجنيه | نص = رسالة (غير متاح) */
const GOVERNORATE_SHIPPING = {
  "القاهرة": 95, "الإسكندرية": 95, "الجيزة": 95,
  "القليوبية": 110, "الغربية": 110, "كفر الشيخ": 110, "البحيرة": 110, "الدقهلية": 110, "الشرقية": 110,
  "المنوفية": 110, "دمياط": 110, "بورسعيد": 110, "الإسماعيلية": 110, "الفيوم": 110, "بني سويف": 110,
  "المنيا": 110, "أسيوط": 110, "سوهاج": 110, "قنا": 110, "أسوان": 110,
  "البحر الأحمر": 170, "الغردقة": 170, "الأقصر": 170, "السويس": 170, "مطروح": 170,
  "الوادي الجديد": "مش متاح توصيل هناك",
  "شمال سيناء": "مش متاح توصيل هناك",
  "جنوب سيناء": "مش متاح توصيل هناك"
};
// الأسماء الإنجليزي للمحافظات (لصفحة السياسة بالإنجليزي) — لو ضفتي محافظة جديدة ضيفي اسمها هنا
const SHIP_EN = {
  "القاهرة":"Cairo","الإسكندرية":"Alexandria","الجيزة":"Giza","القليوبية":"Qalyubia","الغربية":"Gharbia",
  "كفر الشيخ":"Kafr El Sheikh","البحيرة":"Beheira","الدقهلية":"Dakahlia","الشرقية":"Sharqia","المنوفية":"Monufia",
  "دمياط":"Damietta","بورسعيد":"Port Said","الإسماعيلية":"Ismailia","الفيوم":"Faiyum","بني سويف":"Beni Suef",
  "المنيا":"Minya","أسيوط":"Asyut","سوهاج":"Sohag","قنا":"Qena","أسوان":"Aswan","البحر الأحمر":"Red Sea",
  "الغردقة":"Hurghada","الأقصر":"Luxor","السويس":"Suez","مطروح":"Matrouh","الوادي الجديد":"New Valley",
  "شمال سيناء":"North Sinai","جنوب سيناء":"South Sinai"
};
function shippingListHTML(isAr) {
  return '<ul>' + Object.entries(GOVERNORATE_SHIPPING).map(([k, v]) => {
    const name = isAr ? k : (SHIP_EN[k] || k);
    const val = typeof v === 'number' ? (isAr ? `${v} ج` : `${v} EGP`) : (isAr ? v : 'Delivery not available');
    return `<li>${name}: ${val}</li>`;
  }).join('') + '</ul>';
}
const PAGE_SHIPPING = {
  t: { en: 'Shipping Policy', ar: 'سياسة الشحن' },
  b: {
    en: `<p>Delivery within 3 to 7 business days.</p>${shippingListHTML(false)}<p>Shipping fees may increase with product size.</p>`,
    ar: `<p>التوصيل خلال من 3 إلى 7 أيام عمل.</p>${shippingListHTML(true)}<p>أسعار الشحن قد تزيد بزيادة حجم المنتج.</p>`
  }
};

/* ═════════════ قسم 7: سياسة إلغاء الطلب ═════════════ */
const PAGE_CANCEL = {
  t: { en: 'Cancel an Order', ar: 'سياسة إلغاء الطلب' },
  b: { en: `<p>${NO_CANCEL.en}</p>`, ar: `<p>${NO_CANCEL.ar}</p>` }
};

/* ═════════════ قسم 8: عن ليلى ستور ═════════════ */
const PAGE_ABOUT = {
  t: { en: 'About Leyla Store', ar: 'عن ليلى ستور' },
  b: {
    en: `<p>Leyla Store is a beauty and personal care store offering carefully selected products. For any inquiry, contact us on WhatsApp only: ${CONTACT.whatsappDisplay}.</p>`,
    ar: `<p>ليلى ستور متجر للجمال والعناية الشخصية يقدم منتجات مختارة بعناية. في حال وجود أي مشكلة أو استفسار، يُرجى التواصل على رقم الواتساب فقط: ${CONTACT.whatsappDisplay}.</p>`
  }
};

/* ═════════════ قسم 9: روابطنا ═════════════
   بتتبني تلقائيًا من قسم 2 — مفيش حاجة تتعدل هنا */
const linkItem = (url, label) => url ? `<li><a href="${url}" target="_blank" rel="noopener">${label}</a></li>` : '';
const PAGE_LINKHUB = {
  t: { en: 'Link Hub', ar: 'روابطنا' },
  b: {
    en: `<p>Official channels:</p><ul>${linkItem(SOCIAL_LINKS.telegram, 'Telegram')}${linkItem(SOCIAL_LINKS.tiktok, 'TikTok')}${linkItem(SOCIAL_LINKS.instagram, 'Instagram')}${linkItem(SOCIAL_LINKS.facebook, 'Facebook')}</ul>`,
    ar: `<p>روابطنا الرسمية:</p><ul>${linkItem(SOCIAL_LINKS.telegram, 'تيليجرام')}${linkItem(SOCIAL_LINKS.tiktok, 'تيك توك')}${linkItem(SOCIAL_LINKS.instagram, 'إنستجرام')}${linkItem(SOCIAL_LINKS.facebook, 'فيسبوك')}</ul>`
  }
};

/* ═════════════ قسم 10: الأسئلة الشائعة ═════════════
   كل سؤال = <h2>السؤال</h2><p>الإجابة</p> */
const PAGE_FAQS = {
  t: { en: 'FAQs', ar: 'الأسئلة الشائعة' },
  b: {
    en: `<h2>How long does delivery take?</h2><p>Delivery takes 3 to 7 business days. Shipping fees may increase with product size.</p>
<h2>When is an order confirmed, and can it be cancelled, exchanged, or refunded?</h2><p>Orders are confirmed only after payment, and no message is treated as final without payment confirmation. ${NO_CANCEL.en}</p>
<h2>What happens if the courier calls and I do not answer?</h2><p>${TERMS_COURIER.en}</p>
<h2>How do I follow up on my order after transfer?</h2><p>Keep a screenshot of the transfer and send it when following up, confirm the sender wallet number, and make sure your phone number and address are accurate. WhatsApp only: ${CONTACT.whatsappDisplay}.</p>`,
    ar: `<h2>التوصيل بياخد قد إيه؟</h2><p>التوصيل خلال من 3 إلى 7 أيام عمل، وقد تزيد أسعار الشحن بزيادة حجم المنتج.</p>
<h2>إمتى بيتم تأكيد الطلب وهل ينفع يتلغي أو يتبدّل أو يترجّع؟</h2><p>تأكيد الطلب يتم فقط بعد دفع ثمن الأوردر ولا يتم أخذ أي رسالة على محمل الجد بدون تأكيد الدفع. ${NO_CANCEL.ar}</p>
<h2>إيه اللي بيحصل لو مندوب الشحن اتصل ومرديتش؟</h2><p>${TERMS_COURIER.ar}</p>
<h2>إزاي أتابع الأوردر بعد التحويل؟</h2><p>يرجى الاحتفاظ بإيصال أو لقطة شاشة (Screenshot) لتحويل المبلغ وإرسالها عند المتابعة، وتأكيد الرقم الذي تم التحويل منه (رقم المحفظة المحوَّل منها)، مع التأكد من كتابة رقم الهاتف والعنوان بدقة. للتواصل: واتساب فقط ${CONTACT.whatsappDisplay}.</p>`
  }
};

/* ═════════════ قسم 11: رسلنا (صفحة التواصل) ═════════════ */
const PAGE_CONTACT = {
  t: { en: 'Contact Us', ar: 'رسلنا' },
  b: {
    en: `<p>WhatsApp only: <a class="link-pink" dir="ltr" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener">${CONTACT.whatsappDisplay}</a></p>`,
    ar: `<p><a class="link-pink" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener" style="display:inline-flex;flex-direction:column;gap:2px;text-decoration:none;"><span>واتساب</span><strong dir="ltr">${CONTACT.whatsappDisplay}</strong></a></p>`
  }
};

/* ═════════════ قسم 12: المنشورات ═════════════
   ضيفي كل منشور جوه <article> زي المثال، وامسحي سطر "لا توجد منشورات" */
const PAGE_POSTS = {
  t: { en: 'Posts', ar: 'المنشورات' },
  b: {
    en: '<p>No posts yet.</p>',
    ar: '<p>لا توجد منشورات بعد.</p>'
    /* مثال لمنشور:
    ar: '<article><h2>عنوان المنشور</h2><p>نص المنشور...</p></article>' */
  }
};

/* ═════════════ قسم 13: الصور (غيّري الرابط بس) ═════════════
   سيبي أي رابط '' عشان يرجع للشكل الافتراضي */
const IMAGES = {
  hero: 'https://i.postimg.cc/k5WNsLp3/Whats-App-Image-2026-12-06-at-11-25-25-PM.png',
  logo: 'https://i.postimg.cc/jd5ff6Sh/Screenshot-2026-12-06-161956-(2).png',
  categories: {
    'boxes': 'https://i.postimg.cc/hPRT2KdZ/8.png',
    'makeup': 'https://i.postimg.cc/1506Tb0f/download-(7).jpg',
    'splash-lotion': 'https://i.postimg.cc/SKRMnsB1/Luxury-Self-Care-Gift-Box-Ideas-Pink-Aesthetic-Beauty-Gift-Spa-Gift-Set.jpg',
    'body-care': 'https://i.postimg.cc/P5rL7J5t/download-(10).jpg',
    'perfumes': 'https://i.postimg.cc/pdmm2Sj0/download-(9).jpg',
    'nails': 'https://i.postimg.cc/nz7MmQ0v/download-(6).jpg',
    'hair-care': 'https://i.postimg.cc/wTNy8D93/62cdc2dd62b5bfddc56a5031ce317e67.jpg',
    'offers': 'https://i.postimg.cc/Z5RRcQwm/download-(8).jpg',
    'skin-care': 'https://i.postimg.cc/SR10NgC2/Japan-Sakura-Skincare-Set-Pink-Japanese-Inspired-Skincare-Routine.jpg',
    'accessories': 'https://i.postimg.cc/GhM3HQbC/Aesthetic-Bracelets.jpg'
  }
};

/* ═════════════ قسم 14: أكواد الخصم (البرومو كود) ═════════════
   الكود بيتكتب بحروف كبيرة. الأنواع:
     type:'percent' → نسبة مئوية   |   type:'fixed' → مبلغ ثابت بالجنيه
     minOrder (اختياري) = أقل قيمة للأوردر   |   max (اختياري) = أقصى خصم   |   active:false = إيقاف الكود
   الأفضل: اعمليهم من لوحة الإدارة (تبويب "أكواد الخصم") واضغطي "نسخ الأكواد للموقع"
   والصقي الناتج هنا مكان PROMO_CODES كله. شكل الكود:
     'LEYLA50': { type:'fixed', value:50, scope:'all', skus:[], cats:[], minOrder:0, max:0, active:true }
     scope = 'all' (كل الموقع) | 'products' (skus: ['LY-1001']) | 'categories' (cats: ['makeup'])   */
const PROMO_CODES = {
  // 'LEYLA10': { type: 'percent', value: 10, minOrder: 200, max: 100, active: true },
  // 'WELCOME50': { type: 'fixed', value: 50, active: true }
};

/* ═════════════ قسم 15: إشعارات الطلبات (بوت تليجرام / ويب هوك) ═════════════
   - الأوردر بيتحول تلقائيًا من الموقع إلى المالكة عبر بوت تليجرام
     بمجرد وضع TELEGRAM_BOT_TOKEN و TELEGRAM_CHAT_ID.
   - إشعار الواتساب التلقائي من جهة المتجر يحتاج رابط webhookUrl فقط؛
     openWhatsAppFallback: false حتى لا يُفتح للعميلة رابط رسالة من حسابها.
   - sendProofImage: true لإرسال صورة إثبات التحويل إن وُجدت. */
const NOTIFY = {
  webhookUrl: '',
  sendProofImage: true,
  openWhatsAppFallback: false
};

/* ╔══════════════════════════════════════════════════════════════╗
   ║   🤖  مكان بوت تليجرام — ضعي بيانات البوت بين علامات ''   ║
   ║                                                              ║
   ║   1) افتحي @BotFather على تليجرام واعملي بوت جديد (/newbot)  ║
   ║      وانسخي التوكن (شكله: 123456789:ABC-DEF...)               ║
   ║   2) ابعتي أي رسالة للبوت من حسابك، وبعدين افتحي:            ║
   ║      https://api.telegram.org/bot<التوكن>/getUpdates         ║
   ║      وهتلاقي رقم "chat":{"id":XXXX} — ده الـ Chat ID          ║
   ║      (لو جروب: الرقم بيبدأ بـ -)                              ║
   ║   3) الصقي القيمتين هنا تحت وخلاص ✅                          ║
   ╚══════════════════════════════════════════════════════════════╝ */
const TELEGRAM_BOT_TOKEN = '';   // ← ضعي توكن البوت هنا
const TELEGRAM_CHAT_ID   = '';   // ← رقم الشات (Chat ID) — متحط
/* تنبيه أمان: استخدمي بوت مخصص للمتجر بس، ولو التوكن اتسرّب اعملي Revoke من @BotFather. */
const OWNER_WHATSAPP_OR_PHONE = CONTACT.whatsappDisplay;

/* ═════════════ قسم 15-ب: مقاس صور المنتجات (مربع تلقائي) ═════════════
   أي صورة منتج بتترفع من لوحة الإدارة بتتحول لمربع.
   SQUARE_MODE:
     'blur'  = الصورة كاملة من غير قص، والفراغ بيتملي بنسخة مغبّشة منها
     'cover' = قص الأطراف عشان الصورة تملا المربع
   SQUARE_SIZE: مقاس المربع بالبكسل (1200 = 1200×1200)
   SQUARE_QUALITY: جودة JPEG (0.7 – 0.85) */
const SQUARE_MODE = 'blur';
const SQUARE_SIZE = 1200;
const SQUARE_QUALITY = 0.8;

/* =====================================================================
   ██████████  الجزء الثاني: الكود التقني (قسم 16 وما بعده)  ██████████
   ===================================================================== */

/* ═════════════ قسم 16: الإعدادات العامة (بتاخد من الأقسام فوق) ═════════════ */
const CONFIG = {
  storeName: 'Leyla Store',
  email: '',
  phone: CONTACT.phone,
  whatsapp: CONTACT.whatsapp,
  whatsappText: CONTACT.whatsappText,
  payNumber: CONTACT.payNumber,
  telegram: SOCIAL_LINKS.telegram,
  tiktok: SOCIAL_LINKS.tiktok,
  instagram: SOCIAL_LINKS.instagram,
  facebook: SOCIAL_LINKS.facebook,
  pageSize: 20,
  heroImage: IMAGES.hero,
  logoImage: IMAGES.logo
};

const DEFAULT_OWNER_EMAIL_HASH = '06bec8c0e8dd9e1898996f9aec3af5bf476291b03bd785483dd539118e2bbb6f';
const DEFAULT_OWNER_PASS_HASH  = 'e5c9ba12f7bc3e9e315e61ecc05ea5f63a5d099b6c1f72df15948c2bb6d92fa8';
const PHONE_RE = /^(\+?20|0)?1[0125]\d{8}$/;

/* ═════════════ قسم 17: النصوص (عربي / إنجليزي) ═════════════ */
const T = {
  en: {
    navigation:'Navigation', home:'Home', signIn:'Sign In', categories:'Categories', account:'Account', myAccount:'My Account',
    cart:'Cart', myOrders:'My Orders', language:'Language', mode:'Light/Dark Mode', searchPh:'Search for products', cancel:'Cancel',
    browseAll:'Browse all products', heroTitle:'Self-love Starts Here', heroText:'Beauty. Care. Confidence you can feel.',
    shopNow:'Shop Now', shopFavorite:'Shop Your Favorite Corner 💕', shopAll:'Shop All', newArrivals:'New Arrivals', viewMore:'View More',
    discounts:'Discounts', bestSellers:'Best Sellers', reviewsTitle:'What Our Customers Say', shareExp:'Share Your Experience',
    name:'Name', phone:'Phone Number', phoneHidden:'(will not be displayed)', rating:'Rating', review:'Review', optional:'(optional)',
    photos:'Photos (up to 3 — compressed automatically)', addPhotos:'Add photos', submitReview:'Share Review', shop:'Shop',
    filters:'Filters', loadMore:'Load more', total:'Total',
    spDelivery:'Standard delivery:', spDeliveryTxt:'3 to 7 business days.', spFees:'Fees:',
    spFeesTxt:'Shipping fees may increase with product size.',
    spPack:'Packaging:', spPackTxt:'Every order is carefully packed to arrive safely.', spReq:'Delivery requirements:',
    spReqTxt:'Please provide an accurate address and an active phone number.', spTrack:'Tracking & notifications:',
    spTrackTxt:TERMS_COURIER.en, spCancel:'Cancellation:',
    spCancelTxt:NO_CANCEL.en, spReturn:'Returns & Exchanges:',
    spReturnTxt:NO_CANCEL.en,
    yourCart:'Your Cart', cartActions:'Cart Actions', shareCart:'Share Cart', exportCart:'Export Cart', importCart:'Import Cart',
    cartEmpty:'Your cart is empty', continueShopping:'Continue Shopping', orderSummary:'Order Summary', subtotal:'Subtotal',
    shippingAtCheckout:'Shipping is calculated by governorate and may increase with product size.', checkout:'Checkout', signInTab:'Sign in', signUpTab:'Sign up',
    continueGoogle:'Continue with Google', or:'or', email:'Email', password:'Password', forgot:'Forgot password?',
    signInBtn:'Sign in', signUpBtn:'Create account', signOut:'Sign out', stepShipping:'Shipping Info', stepReview:'Review & Payment',
    shippingAddress:'Shipping Address', fullName:'Full Name', area:'Area', district:'District', street:'Street', building:'Building',
    floor:'Floor', apartment:'Apartment', governorate:'Governorate', country:'Country', contactInfo:'Contact Information',
    fulfillment:'Fulfillment', delivery:'Delivery', pickup:'Pick up', continueToPayment:'Continue to payment',
    backToShipping:'Back to Shipping Info', paymentMethod:'Payment Method', onlinePayment:'Online Payment (cards or e-wallets)',
    cod:'Cash on Delivery', paymentOption:'Payment Option', payDeposit:'Pay Deposit', payFull:'Pay Full Amount', iAgree:'I agree to the',
    privacy:'Privacy Policy', terms:'Service Policy', refund:'Cancellation, Return & Exchange Policy', shippingPolicy:'Shipping Policy', addons:'Add-ons',
    shipping:'Shipping', depositAmount:'Deposit amount', securePay:'Secure payment', viewOrderDetails:'View order details',
    card:'Card', wallet:'Wallet', cardNumber:'Card number', expiry:'MM / YY', instantRefund:'Enable instant refund',
    walletNumber:'Wallet number', walletNetworks:'Accepted: Vodafone Cash, WE Pay, Meezah, Orange Cash, Etisalat Cash',
    thanksTitle:'Thank you for your order!', orderNumber:'Order number', thanksText:'Please send your transfer screenshot on WhatsApp to confirm your order.',
    noOrders:'You have no orders yet', orderFilters:'Order Filters', sortBy:'Sort by', sortNewest:'Newest', sortPriceAsc:'Price: low to high',
    sortPriceDesc:'Price: high to low', sortName:'Name A-Z', category:'Category', priceRange:'Price range', inStockOnly:'In stock only',
    onSaleOnly:'On sale only', newOnly:'New arrivals only', resetAll:'Reset All', applyFilters:'Apply Filters',
    footerTag:'Beauty. Care. Confidence you can feel.', contactUs:'Message Us', locations:'LOCATIONS', onlineOnly:'ONLINE STORE',
    added:'Added to cart 💕', soldOut:'SOLD OUT', selectOptions:'Select Options', addCartBtn:'Add to Cart', off:'OFF', newBadge:'NEW',
    showing:'Showing', of:'of', pageSize:'Page size', inStock:'In stock, ready to ship', outStock:'Out of stock', pickOpts:'Please choose all options',
    fillReq:'Please fill in all required fields', badPhone:'Please enter a valid phone number', rateReq:'Please choose a rating',
    photoMax:'You can add up to 3 photos', photoType:'Only PNG, JPG or WebP images are allowed', photoSize:'Each photo must be 1MB or less',
    reviewThanks:'Thank you for sharing your experience 💕', passMin:'Password must be at least 6 characters', userExists:'This email is already registered',
    badCreds:'Wrong email or password', signedIn:'Signed in successfully', signedOut:'Signed out', googleSoon:'Google sign-in is not enabled yet',
    forgotSoon:'Password reset needs a backend (e.g. Firebase) to be connected', linkCopied:'Link copied', cartImported:'Cart imported', cartImportErr:'Could not read the cart file',
    payDepositBtn:'Pay Deposit EGP', payFullBtn:'Pay Full Amount EGP', placeOrder:'Confirm Order', rest:'the rest is paid on delivery',
    agreeAll:'Please accept all policies to continue', customer:'Customer', deliveryAddress:'Delivery Address', call:'Call', view:'View',
    grandTotal:'Total incl. shipping', payNow:'To transfer now (order value only)',
    items:'items', noResults:'No results found', expected:'Expected delivery', payStatus:'Payment', method:'Method', date:'Date', status:'Status',
    cancelConfirm:'Cancel this order?', orderCancelled:'Order cancelled', cannotCancel:'Orders cannot be cancelled after confirmation and payment',
    badCard:'Please check the card details', badWallet:'Please enter a valid wallet number', pay:'Pay', egp:'EGP', free:'Free', cartEmptyToast:'Your cart is empty',
    allCats:'All', cat:'Category', filterEmpty:'No products match your filters', details:'Details', orderN:'Order', fav:'Added to favorites',
    unfav:'Removed from favorites', shared:'Shared', mustAcceptPrivacy:'Please accept the policies', sizeLabel:'Size', shadeLabel:'Shade',
    shipCourier:'Paid to the courier', payPolicyNote:'Orders are confirmed only after payment. Please keep your transfer screenshot and confirm the sender wallet number.',
    sendProof:'Send transfer screenshot on WhatsApp', productIssueWa:`Problem or inquiry? WhatsApp only: ${CONTACT.whatsappDisplay}`,
    confirmOrderBtn:'I have transferred – confirm order', reviewPending:'Thank you! Your review will appear after our team reviews it 💕',
    noDelivery:'Delivery is not available to this governorate',
    promoOk:'Promo code applied ✅', promoBad:'Invalid or expired promo code', promoMin:'Minimum order for this code is', promoCleared:'Promo code removed',
    promoNA:'This code does not apply to the items in your cart',
    orderCancelledMsg:'Order cancelled', 
    discountLbl:'Discount', toCourier:'paid to the courier', needWallet:'Enter the wallet/account number you transferred from',
    needProof:'Please upload a transfer screenshot (image)', proofRead:'Could not read the image, try another one', sending:'Sending...',
    savedAddrNote:'Your details are saved on this device for your next order'
  },
  ar: {
    navigation:'التنقل', home:'الرئيسية', signIn:'تسجيل الدخول', categories:'الأقسام', account:'الحساب', myAccount:'حسابي',
    cart:'السلة', myOrders:'طلباتي', language:'اللغة', mode:'الوضع الفاتح/الداكن', searchPh:'ابحثي عن المنتجات', cancel:'إلغاء',
    browseAll:'تصفح كل المنتجات', heroTitle:'حب نفسك يبدأ من هنا', heroText:'الجمال. العناية. الثقة التي يمكنك الشعور بها',
    shopNow:'تسوقي الآن', shopFavorite:'تسوقي زاويتك المفضلة 💕', shopAll:'تسوقي الجميع', newArrivals:'وصل حديثًا', viewMore:'عرض المزيد',
    discounts:'الخصومات', bestSellers:'الأكثر مبيعًا', reviewsTitle:'آراء عملائنا', shareExp:'شاركي تجربتك',
    name:'الاسم', phone:'رقم الهاتف', phoneHidden:'(لن يتم عرضه)', rating:'التقييم', review:'المراجعة', optional:'(اختياري)',
    photos:'صور (حتى 3 — بتتصغّر تلقائيًا)', addPhotos:'إضافة صور', submitReview:'مشاركة المراجعة', shop:'المتجر',
    filters:'الفلاتر', loadMore:'عرض المزيد', total:'الإجمالي',
    spDelivery:'التوصيل:', spDeliveryTxt:'التوصيل خلال من 3 إلى 7 أيام عمل.', spFees:'أسعار الشحن:',
    spFeesTxt:'أسعار الشحن قد تزيد بزيادة حجم المنتج.',
    spPack:'التغليف:', spPackTxt:'يتم تغليف كل طلب بعناية ليصلك بأمان.', spReq:'متطلبات التوصيل:',
    spReqTxt:'يرجى التأكد من كتابة رقم الهاتف والعنوان بدقة لتفادي تأخير التسليم أو ضياع محاولات التواصل.', spTrack:'متابعة التوصيل:',
    spTrackTxt:TERMS_COURIER.ar, spCancel:'إلغاء الطلب:',
    spCancelTxt:NO_CANCEL.ar, spReturn:'الاسترجاع والاستبدال:',
    spReturnTxt:NO_CANCEL.ar,
    yourCart:'سلتك', cartActions:'إجراءات السلة', shareCart:'مشاركة السلة', exportCart:'تصدير السلة', importCart:'استيراد سلة',
    cartEmpty:'سلتك فاضية', continueShopping:'متابعة التسوق', orderSummary:'ملخص الطلب', subtotal:'المجموع الفرعي',
    shippingAtCheckout:'أسعار الشحن قد تزيد بزيادة حجم المنتج.', checkout:'إتمام الطلب', signInTab:'تسجيل الدخول', signUpTab:'حساب جديد',
    continueGoogle:'المتابعة بحساب Google', or:'أو', email:'البريد الإلكتروني', password:'كلمة المرور', forgot:'نسيت كلمة المرور؟',
    signInBtn:'تسجيل الدخول', signUpBtn:'إنشاء حساب', signOut:'تسجيل الخروج', stepShipping:'معلومات الشحن', stepReview:'مراجعة الطلب والدفع',
    shippingAddress:'عنوان الشحن', fullName:'الاسم بالكامل', area:'المنطقة', district:'الحي', street:'الشارع', building:'المبنى',
    floor:'الدور', apartment:'الشقة', governorate:'المحافظة', country:'الدولة', contactInfo:'بيانات التواصل',
    fulfillment:'طريقة الاستلام', delivery:'توصيل', pickup:'استلام من المتجر', continueToPayment:'المتابعة للدفع',
    backToShipping:'رجوع لمعلومات الشحن', paymentMethod:'طريقة الدفع', onlinePayment:'دفع أونلاين (كروت أو محافظ إلكترونية)',
    cod:'الدفع عند الاستلام', paymentOption:'خيار الدفع', payDeposit:'دفع عربون', payFull:'دفع المبلغ كامل', iAgree:'أوافق على',
    privacy:'سياسة الخصوصية', terms:'سياسة الخدمة', refund:'سياسة إلغاء الطلب والاسترجاع والاستبدال', shippingPolicy:'سياسة الشحن', addons:'الإضافات',
    shipping:'الشحن', depositAmount:'مبلغ العربون', securePay:'دفع آمن', viewOrderDetails:'عرض تفاصيل الطلب',
    card:'بطاقة', wallet:'محفظة', cardNumber:'رقم الكارت', expiry:'شهر / سنة', instantRefund:'تفعيل الاسترداد الفوري',
    walletNumber:'رقم المحفظة', walletNetworks:'الشبكات المقبولة: فودافون كاش، WE Pay، ميزة، أورنج كاش، اتصالات كاش',
    thanksTitle:'شكرًا على طلبك!', orderNumber:'رقم الطلب', thanksText:'يرجى الاحتفاظ بإيصال أو لقطة شاشة (Screenshot) لتحويل المبلغ وإرسالها عند المتابعة وتأكيد رقم المحفظة المحوَّل منها.',
    noOrders:'مفيش طلبات لحد دلوقتي', orderFilters:'فلاتر الطلبات', sortBy:'ترتيب حسب', sortNewest:'الأحدث', sortPriceAsc:'السعر: الأقل للأعلى',
    sortPriceDesc:'السعر: الأعلى للأقل', sortName:'الاسم أ-ي', category:'القسم', priceRange:'نطاق السعر', inStockOnly:'المتوفر فقط',
    onSaleOnly:'المخفّض فقط', newOnly:'الوصول الحديث فقط', resetAll:'إعادة ضبط', applyFilters:'تطبيق الفلاتر',
    footerTag:'الجمال. العناية. الثقة التي يمكنك الشعور بها.', contactUs:'رسلنا', locations:'المواقع', onlineOnly:'متجر أونلاين فقط',
    added:'تمت الإضافة إلى السلة 💕', soldOut:'نفد', selectOptions:'اختاري الخيارات', addCartBtn:'إضافة إلى السلة', off:'خصم', newBadge:'جديد',
    showing:'عرض', of:'من', pageSize:'حجم الصفحة', inStock:'متوفر، جاهز للشحن', outStock:'غير متوفر', pickOpts:'من فضلك اختاري كل الخيارات',
    fillReq:'من فضلك املئي كل الحقول المطلوبة', badPhone:'من فضلك اكتبي رقم هاتف صحيح', rateReq:'من فضلك اختاري التقييم',
    photoMax:'تقدري تضيفي لحد 3 صور', photoType:'مسموح فقط بصور PNG أو JPG أو WebP', photoSize:'حجم كل صورة لازم يكون 1 ميجا أو أقل',
    reviewThanks:'شكرًا لمشاركتك تجربتك 💕', passMin:'كلمة المرور لازم تكون 6 حروف على الأقل', userExists:'الإيميل ده مسجل قبل كده',
    badCreds:'الإيميل أو كلمة المرور غلط', signedIn:'تم تسجيل الدخول', signedOut:'تم تسجيل الخروج', googleSoon:'تسجيل Google لسه متفعّلش على الموقع',
    forgotSoon:'استعادة كلمة المرور محتاجة ربط باك إند (زي Firebase)', linkCopied:'تم نسخ الرابط', cartImported:'تم استيراد السلة', cartImportErr:'مقدرناش نقرا ملف السلة',
    payDepositBtn:'ادفعي العربون', payFullBtn:'ادفعي المبلغ كامل', placeOrder:'تأكيد الطلب', rest:'والباقي عند التسليم',
    agreeAll:'من فضلك وافقي على كل السياسات للمتابعة', customer:'العميل', deliveryAddress:'عنوان التوصيل', call:'اتصال', view:'عرض',
    grandTotal:'الإجمالي شامل الشحن', payNow:'المطلوب تحويله الآن (قيمة الأوردر فقط)',
    items:'منتجات', noResults:'مفيش نتايج', expected:'موعد التسليم المتوقع', payStatus:'الدفع', method:'الطريقة', date:'التاريخ', status:'الحالة',
    cancelConfirm:'تأكيد إلغاء الطلب؟', orderCancelled:'تم إلغاء الطلب', cannotCancel:NO_CANCEL.ar,
    badCard:'راجعي بيانات الكارت', badWallet:'اكتبي رقم محفظة صحيح', pay:'ادفعي', egp:'جنيه', free:'مجاني', cartEmptyToast:'سلتك فاضية',
    allCats:'الكل', cat:'القسم', filterEmpty:'مفيش منتجات مطابقة للفلاتر', details:'التفاصيل', orderN:'طلب', fav:'تمت الإضافة للمفضلة',
    unfav:'تم الحذف من المفضلة', shared:'تمت المشاركة', mustAcceptPrivacy:'من فضلك وافقي على السياسات', sizeLabel:'الحجم', shadeLabel:'الدرجة',
    shipCourier:'حسب المحافظة وحجم المنتج', payPolicyNote:'تأكيد الطلب يتم فقط بعد دفع ثمن الأوردر، ولا يتم أخذ أي رسالة على محمل الجد بدون تأكيد الدفع.',
    sendProof:'إرسال لقطة شاشة التحويل على واتساب', productIssueWa:`في حال وجود أي مشكلة أو استفسار، يُرجى التواصل على رقم الواتساب فقط: ${CONTACT.whatsappDisplay}`,
    confirmOrderBtn:'حوّلت، تأكيد الطلب', reviewPending:'شكرًا! رأيك هيظهر بعد مراجعة الإدارة 💕',
    noDelivery:'التوصيل غير متاح لهذه المحافظة',
    promoOk:'تم تطبيق كود الخصم ✅', promoBad:'كود الخصم غير صحيح أو منتهي', promoMin:'الحد الأدنى للطلب لهذا الكود', promoCleared:'تم إلغاء كود الخصم',
    promoNA:'الكود ده لا ينطبق على المنتجات اللي في سلتك',
    orderCancelledMsg:'تم إلغاء الأوردر',
    discountLbl:'خصم', toCourier:'تُدفع للمندوب', needWallet:'اكتبي رقم المحفظة / الحساب المحوَّل منه بشكل صحيح',
    needProof:'ارفعي صورة إثبات التحويل (صورة فقط)', proofRead:'مقدرناش نقرا الصورة، جربي صورة تانية', sending:'جاري الإرسال...',
    savedAddrNote:'بياناتك محفوظة على الجهاز ده للطلب الجاي'
  }
};

const ORDER_STATUS = {
  pending:{en:'Pending',ar:'قيد الانتظار'}, processing:{en:'Processing',ar:'قيد التجهيز'}, confirmed:{en:'Confirmed',ar:'تم التأكيد'},
  shipped:{en:'Shipped',ar:'تم الشحن'}, out_for_delivery:{en:'Out for Delivery',ar:'خرج للتوصيل'}, delivered:{en:'Delivered',ar:'تم التسليم'},
  ready_for_pickup:{en:'Ready for Pick Up',ar:'جاهز للاستلام'}, cancelled:{en:'Cancelled',ar:'ملغي'}, refunded:{en:'Refunded',ar:'تم الاسترداد'}
};
const PAY_STATUS = {
  pending:{en:'Awaiting transfer confirmation',ar:'في انتظار تأكيد التحويل'}, partial:{en:'Deposit Paid',ar:'تم دفع العربون'}, completed:{en:'Completed',ar:'مكتمل'},
  cancelled:{en:'Cancelled',ar:'ملغي'}, refunded:{en:'Refunded',ar:'تم الاسترداد'}
};
const TRACK = ['processing','confirmed','shipped','out_for_delivery','delivered'];

/* ═════════════ قسم 18: المحافظات والشحن (منطق — الأسعار في قسم 6) ═════════════ */
const GOVERNORATES = [
  ['Cairo','القاهرة'],['Giza','الجيزة'],['Alexandria','الإسكندرية'],['Dakahlia','الدقهلية'],['Red Sea','البحر الأحمر'],['Beheira','البحيرة'],
  ['Fayoum','الفيوم'],['Gharbia','الغربية'],['Ismailia','الإسماعيلية'],['Monufia','المنوفية'],['Minya','المنيا'],['Qalyubia','القليوبية'],
  ['New Valley','الوادي الجديد'],['Suez','السويس'],['Aswan','أسوان'],['Assiut','أسيوط'],['Beni Suef','بني سويف'],['Port Said','بورسعيد'],
  ['Damietta','دمياط'],['Sharqia','الشرقية'],['South Sinai','جنوب سيناء'],['Kafr El Sheikh','كفر الشيخ'],['Matrouh','مطروح'],
  ['Luxor','الأقصر'],['Qena','قنا'],['North Sinai','شمال سيناء'],['Sohag','سوهاج']
];
const GOV_AR_BY_EN = Object.fromEntries(GOVERNORATES.map(g => [g[0], g[1]]));
// بيرجع رقم (سعر) أو نص (غير متاح) أو null (غير معروف)
function govShipping(govValue) {
  const ar = GOV_AR_BY_EN[govValue] || govValue;
  const v = GOVERNORATE_SHIPPING[ar];
  return v === undefined ? null : v;
}

/* ═════════════ قسم 19: الأقسام والمنتجات الافتراضية ═════════════ */
const CATEGORIES = [
  { id:'boxes', en:'Boxes', ar:'بوكسات' },
  { id:'makeup', en:'Makeup', ar:'مكياج', subs:[
    {id:'all',en:'All Makeup',ar:'كل المكياج'},{id:'face',en:'Face',ar:'الوجه'},{id:'eyes',en:'Eyes',ar:'العيون'},
    {id:'lips',en:'Lips',ar:'الشفايف'},{id:'tools',en:'Tools & Brushes',ar:'أدوات وفرش'} ] },
  { id:'splash-lotion', en:'Splash & Lotion', ar:'سبلاش ولوشن' },
  { id:'body-care', en:'Body Care', ar:'العناية بالجسم' },
  { id:'perfumes', en:'Perfumes', ar:'عطور', subs:[
    {id:'all',en:'All Perfumes',ar:'كل العطور'},{id:'mini',en:'Mini Size',ar:'مقاس صغير'},{id:'tester-turkey',en:'Tester Turkey',ar:'تستر تركي'},
    {id:'mirror-original',en:'Mirror Original',ar:'ميرور أوريجينال'},{id:'emarat',en:'Emarat Edition',ar:'إصدار الإمارات'} ] },
  { id:'nails', en:'Nails', ar:'أظافر' },
  { id:'hair-care', en:'Hair Care', ar:'العناية بالشعر' },
  { id:'offers', en:'Offers', ar:'عروض' },
  { id:'skin-care', en:'Skin Care', ar:'العناية بالبشرة' },
  { id:'accessories', en:'Accessories', ar:'إكسسوارات' }
];

const PRODUCT_SEED = [];

const OPTION_SETS = {
  makeup: [{k:'shade',en:'Shade',ar:'الدرجة',values:[['Rose','وردي'],['Nude','نيود'],['Berry','توتي']]}],
  nails:  [{k:'color',en:'Color',ar:'اللون',values:[['Pink','وردي'],['Red','أحمر'],['Nude','نيود']]}]
};

const ph = (label, i) => {
  const h = (i * 47 + 340) % 360;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h},45%,90%)'/><stop offset='1' stop-color='hsl(${(h + 25) % 360},40%,74%)'/></linearGradient></defs><rect width='600' height='600' fill='url(#g)'/><circle cx='300' cy='300' r='130' fill='rgba(255,255,255,.5)'/><text x='300' y='350' font-size='130' text-anchor='middle' fill='#a76a72' font-family='Georgia,serif'>${label}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};

const SEED_PRODUCTS = PRODUCT_SEED.map((r, i) => {
  const [cat, sub, en, ar, price, old, f] = r;
  return {
    id: 'p' + (i + 1), sku: 'LY-' + String(1000 + i), order: i,
    cat, sub, en, ar, price, old: old || 0,
    isNew: f.includes('n'), best: f.includes('b'), soldout: f.includes('s'),
    options: f.includes('o') ? OPTION_SETS[cat] : null,
    imgs: [ph(en[0], i), ph(en[0], i + 3), ph(en[0], i + 6)],
    desc: {
      en: `${en} from ${CONFIG.storeName}. Carefully selected to bring out your natural beauty.`,
      ar: `${ar} من ${CONFIG.storeName}. مختارة بعناية لتبرز جمالك الطبيعي.`
    }
  };
});

/* ═════════════ قسم 20: صفحات المعلومات (بتتجمع من أقسام الدعم 3 → 12) ═════════════
   المفتاح هنا = آخر جزء في رابط الصفحة (#/page/about) */
const INFO_PAGES = {
  about: PAGE_ABOUT,
  linkhub: PAGE_LINKHUB,
  contact: PAGE_CONTACT,
  faqs: PAGE_FAQS,
  posts: PAGE_POSTS,
  privacy: PAGE_PRIVACY,
  terms: PAGE_TERMS,
  refund: PAGE_REFUND,
  shipping: PAGE_SHIPPING,
  cancel: PAGE_CANCEL
};

/* ═════════════ قسم 21: أدوات مساعدة ومزامنة منتجات المالكة ═════════════ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
/* ── وضع السيرفر (هوستنجر + api.php): المنتجات والتقييمات والأكواد بتتحفظ على السيرفر ──
   لو api.php مش موجود (زي GitHub Pages) الموقع بيشتغل زي الأول على متصفح الجهاز. */
const API_URL = 'api.php';
let SERVER = false;            // اتفعّل لو السيرفر رد
let ADMIN_SESSION = false;     // المالكة مسجلة دخول على السيرفر
let ADMIN_ORDERS = [];         // طلبات السيرفر (للوحة الإدارة)
let GOOGLE_CLIENT_ID = '';     // بييجي من السيرفر (config.php)
const SHARED = {};             // نسخة محلية من بيانات السيرفر المشتركة
const SHARED_KEYS = ['products', 'reviews', 'promos'];

async function api(action, data, timeoutMs = 25000) {
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_URL}?action=${encodeURIComponent(action)}`, {
      method: data ? 'POST' : 'GET',
      headers: data ? { 'Content-Type': 'application/json', 'X-Requested-With': 'leyla' } : { 'X-Requested-With': 'leyla' },
      body: data ? JSON.stringify(data) : undefined,
      credentials: 'same-origin', signal: ctl.signal
    });
    const txt = await res.text();
    try { return JSON.parse(txt); } catch { throw new Error('bad_response'); }
  } finally { clearTimeout(tm); }
}

let saveChain = Promise.resolve(), saveSeq = 0;
function queueServerSave(k, v) {
  if (!ADMIN_SESSION) return;
  if (k === 'products') {
    const seq = ++saveSeq;
    saveChain = saveChain.then(async () => {
      const r = await api('save_products', { products: v });
      if (!r || !r.ok) { toast('تعذر حفظ المنتجات على السيرفر ⚠️'); return; }
      if (seq === saveSeq && Array.isArray(r.products) && Array.isArray(SHARED.products)) {
        SHARED.products.splice(0, SHARED.products.length, ...r.products);   // الصور المرفوعة بتتحول لروابط
        rebuildStoreProducts();
      }
    }).catch(() => toast('تعذر الاتصال بالسيرفر ⚠️'));
  } else if (k === 'promos') {
    saveChain = saveChain.then(() => api('save_promos', { promos: v }))
      .then(r => { if (!r || !r.ok) toast('تعذر حفظ أكواد الخصم ⚠️'); })
      .catch(() => toast('تعذر الاتصال بالسيرفر ⚠️'));
  }
}

const store = {
  get(k, d) {
    if (SERVER && SHARED_KEYS.includes(k)) return SHARED[k] !== undefined ? SHARED[k] : d;
    try { const v = localStorage.getItem('leyla_' + k); return v ? JSON.parse(v) : d; } catch { return d; }
  },
  set(k, v) {
    if (SERVER && SHARED_KEYS.includes(k)) { SHARED[k] = v; queueServerSave(k, v); return true; }
    try { localStorage.setItem('leyla_' + k, JSON.stringify(v)); return true; } catch { return false; }
  }
};
const norm = s => String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const el = id => document.getElementById(id);

let lang = store.get('lang', 'ar');
let theme = store.get('theme', 'light');
const t = k => (T[lang] && T[lang][k]) || T.en[k] || k;
const L = o => o[lang] || o.en;
const pname = p => (lang === 'ar' ? (p.ar || p.en) : (p.en || p.ar));
const catById = id => CATEGORIES.find(c => c.id === id);

const hasQtyLimit = q => q !== '' && q != null;
const noStock = (qty, avail) => avail === false || (hasQtyLimit(qty) && +qty <= 0);
const isAdminSoldOut = a => (a.type === 'sizes' && a.sizes && a.sizes.length ? a.sizes.every(s => noStock(s.qty, s.available)) : noStock(a.qty, a.inStock));
const effOf = o => { const p = +o.price || 0, s = +o.salePrice; return s > 0 && s < p ? { p: s, old: p } : { p, old: 0 }; };

// دمج المنتجات اللي المالكة أضافتها مع منتجات المتجر
let PRODUCTS = [];
function rebuildStoreProducts() {
  const adminSaved = store.get('products', []);
  if (Array.isArray(adminSaved) && adminSaved.length) {
    const mapped = adminSaved.filter(a => !a.hidden).map((a, idx) => {
      let price = 0, old = 0;
      if (a.type === 'sizes' && a.sizes && a.sizes.length) {
        const effs = a.sizes.map(s => effOf(s));
        const minIdx = effs.reduce((bi, cur, i, arr) => cur.p < arr[bi].p ? i : bi, 0);
        price = effs[minIdx].p;
        old = effs[minIdx].old;
      } else {
        const e = effOf(a);
        price = e.p;
        old = e.old;
      }

      const optGroups = [];
      if (a.type === 'sizes' && a.sizes && a.sizes.length) {
        optGroups.push({
          k: 'size', en: 'Size', ar: 'الحجم',
          values: a.sizes.map(s => {
            const e = effOf(s);
            return [s.name, s.name, e.p, e.old, noStock(s.qty, s.available), '', '', hasQtyLimit(s.qty) ? Math.max(0, +s.qty) : null];
          })
        });
      }
      if (a.shades && a.shades.length) {
        optGroups.push({
          k: 'shade', en: 'Shade', ar: 'الدرجة',
          values: a.shades.map(sh => [
            sh.nameEn || sh.nameAr,
            sh.nameAr || sh.nameEn,
            null, null,
            sh.available === false,
            sh.color,
            sh.image
          ])
        });
      }

      const allImgs = [...(a.images || [])];
      (a.shades || []).forEach(sh => { if (sh.image && !allImgs.includes(sh.image)) allImgs.push(sh.image); });
      if (!allImgs.length) allImgs.push(ph((a.nameEn || a.nameAr || 'L')[0], idx));

      return {
        id: a.id,
        sku: a.sku,
        order: 1000 + idx,
        cat: a.cat,
        sub: a.sub || '',
        en: a.nameEn || a.nameAr,
        ar: a.nameAr || a.nameEn,
        price,
        old,
        isNew: !!a.isNew,
        best: !!a.best,
        soldout: isAdminSoldOut(a),
        qty: (!(a.type === 'sizes' && a.sizes && a.sizes.length) && hasQtyLimit(a.qty)) ? Math.max(0, +a.qty) : null,
        options: optGroups.length ? optGroups : null,
        imgs: allImgs,
        desc: {
          en: a.descEn || a.descAr || '',
          ar: a.descAr || a.descEn || ''
        }
      };
    });
    PRODUCTS = [...mapped.reverse(), ...SEED_PRODUCTS];
  } else {
    PRODUCTS = [...SEED_PRODUCTS];
  }
}
rebuildStoreProducts();

const prodById = id => PRODUCTS.find(p => p.id === id);
const fmt = n => (lang === 'ar' ? `${Number(n).toLocaleString('en-US')} جنيه` : `EGP ${Number(n).toLocaleString('en-US')}`);
const fmtDate = (d, withTime) => new Date(d).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB',
  withTime ? { dateStyle: 'medium', timeStyle: 'short' } : { dateStyle: 'medium' });
const salePct = p => (p.old ? Math.round((1 - p.price / p.old) * 100) : 0);

// منتجات قسم معيّن: أي منتج اختارته المالكة في القسم بيظهر فيه دايمًا (جديد/خصم مجرد إضافات اختيارية)
// قسم "عروض" بيظهر فيه كمان أي منتج عليه خصم من أي قسم تاني
const productsOfCat = id => PRODUCTS.filter(p => p.cat === id || (id === 'offers' && p.old > 0));

// اسم طريقة الدفع
const payLabel = m => m === 'instapay' ? 'Instapay' : m === 'etisalat' ? 'Etisalat Cash' : m === 'cod' ? t('cod') : 'Online';

let toastTimer;
function toast(msg) {
  const x = el('toast'); if (!x) return;
  x.textContent = msg; x.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => x.classList.remove('show'), 2600);
}

async function sha(s) {
  try {
    if (crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
  } catch {}
  return btoa(unescape(encodeURIComponent(s)));
}

async function adminSha(s) {
  try {
    if (crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('leyla-admin:' + s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
  } catch {}
  return btoa(unescape(encodeURIComponent('leyla-admin:' + s)));
}

async function emailSha(s) {
  const v = 'leyla-admin-email:' + String(s || '').trim().toLowerCase();
  try {
    if (crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
  } catch {}
  return btoa(unescape(encodeURIComponent(v)));
}

async function ensureDefaultOwner() {
  if (!store.get('admin', null)) {
    store.set('admin', { emailHash: DEFAULT_OWNER_EMAIL_HASH, hash: DEFAULT_OWNER_PASS_HASH });
  }
}

async function ownerEmailMatches(acc, email) {
  if (!acc) return false;
  if (acc.email) return acc.email === email;
  return acc.emailHash === await emailSha(email);
}

/* ───── معالجة الصور (الإعدادات: SQUARE_MODE / SQUARE_SIZE / SQUARE_QUALITY في قسم 15-ب) ───── */

// بيرسم الصورة جوه مربع SQUARE_SIZE × SQUARE_SIZE
function drawSquare(img) {
  const S = SQUARE_SIZE;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.fillStyle = '#fff'; x.fillRect(0, 0, S, S);
  const cover = Math.max(S / img.width, S / img.height);
  const contain = Math.min(S / img.width, S / img.height);

  if (SQUARE_MODE === 'cover') {
    const w = img.width * cover, h = img.height * cover;
    x.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
  } else {
    // خلفية مغبشة: نصغّر الصورة لـ 40px وبعدين نكبّرها (بتشتغل على كل الموبايلات)
    const B = 40, tc = document.createElement('canvas'); tc.width = tc.height = B;
    const tx = tc.getContext('2d'), k = Math.max(B / img.width, B / img.height);
    tx.drawImage(img, (B - img.width * k) / 2, (B - img.height * k) / 2, img.width * k, img.height * k);
    x.drawImage(tc, 0, 0, S, S);
    x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(0, 0, S, S);   // تفتيح بسيط للخلفية
    const w = img.width * contain, h = img.height * contain;
    x.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);                // الصورة الأصلية كاملة في النص
  }
  return c;
}

// ضغط وتصغير أي صورة؛ square=true يعني تتحول لمربع (صور المنتجات بس)
function compressImage(file, max = 800, q = 0.75, square = false) {
  return new Promise((res, rej) => {
    const fr = new FileReader(); fr.onerror = rej;
    fr.onload = () => {
      const img = new Image(); img.onerror = rej;
      img.onload = () => {
        let c;
        if (square) {
          c = drawSquare(img);
          q = SQUARE_QUALITY;
        } else {
          const r = Math.min(1, max / Math.max(img.width, img.height));
          c = document.createElement('canvas');
          c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
          const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
          x.drawImage(img, 0, 0, c.width, c.height);
        }
        res(c.toDataURL('image/jpeg', q));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

// أي ملف صورة (حتى لو الموبايل مبعتش نوعه)
const isImageFile = f => !!f && (/^image\//.test(f.type) || /\.(png|jpe?g|webp|gif|heic|heif)$/i.test(f.name || ''));

// قراءة الصورة وتصغيرها؛ لو الضغط فشل والصورة صغيرة بنقراها زي ما هي
async function readImage(file, max = 900, q = 0.75, square = false) {
  try { return await compressImage(file, max, q, square); }
  catch (e) {
    if (file.size > 1.5 * 1024 * 1024) throw e;
    return await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(file); });
  }
}

// بيجهّز الصورة: على السيرفر بيرفعها ويرجّع رابط، ومن غير سيرفر بيرجّع الصورة نفسها (data URL)
async function prepImage(file, kind, max = 900, q = 0.75) {
  const dataUrl = await readImage(file, max, q, kind === 'product');   // مربع لصور المنتجات بس
  if (!SERVER) return dataUrl;
  const r = await api('upload', { data: dataUrl, kind });
  if (!r || !r.ok) throw new Error((r && r.msg) || 'upload');
  return r.url;
}

// تشغيل وضع السيرفر عند فتح الموقع
async function initServer() {
  if (location.protocol === 'file:') return;
  try {
    const r = await api('bootstrap', null, 7000);
    if (!r || !r.ok) return;
    SERVER = true; ADMIN_SESSION = !!r.admin;
    GOOGLE_CLIENT_ID = r.googleClientId || '';
    user = r.user || null; store.set('user', user);          // العميلة الداخلة (حساب على السيرفر)
    SHARED.products = r.products || []; SHARED.reviews = r.reviews || []; SHARED.promos = r.promos || [];
    rebuildStoreProducts();
    reviews = SHARED.reviews;
    if (user) { try { await loadAccountOrders(); } catch {} }
    loadGsi();
    if (el('signInLink')) el('signInLink').hidden = !!user;     // تسجيل الدخول يظهر طول ما مفيش حساب داخل
    try { renderTopCatBar(); } catch {}
  } catch { /* مفيش سيرفر: الوضع المحلي */ }
}
async function refreshAdminData() {
  const r = await api('bootstrap');
  if (r && r.ok) {
    ADMIN_SESSION = !!r.admin;
    SHARED.products = r.products || []; SHARED.reviews = r.reviews || []; SHARED.promos = r.promos || [];
    rebuildStoreProducts(); reviews = SHARED.reviews;
  }
}
// حالة طلباتي من السيرفر
async function syncMyOrders() {
  if (SERVER && user) { try { await loadAccountOrders(); } catch {} return; }
  if (!SERVER || !orders.length) return;
  try {
    const r = await api('order_status', { ids: orders.slice(0, 50).map(o => o.id) });
    if (!r || !r.ok) return;
    let changed = false;
    orders.forEach(o => { const st = r.statuses[o.id]; if (st && st !== o.status) { o.status = st; changed = true; } });
    if (changed) { store.set('orders', orders); renderOrders(); }
  } catch {}
}


/* ── حساب العميلة: طلباتها بتظهر من أي جهاز بعد الدخول ── */
const tr = (ar, en) => (lang === 'ar' ? ar : en);

async function loadAccountOrders() {
  if (!SERVER || !user) return;
  const r = await api('my_orders', { claim: orders.map(o => o.id).slice(0, 100) });   // بيربط طلبات الجهاز القديمة بالحساب
  if (!r || !r.ok) { if (r && r.error === 'auth') { user = null; store.set('user', null); } return; }
  const have = new Set(r.orders.map(o => o.id));
  orders = [...r.orders, ...orders.filter(o => !have.has(o.id))];
  store.set('orders', orders);
  renderOrders();
}

function afterAuth(u) {
  user = u; store.set('user', user);
  if (el('signInLink')) el('signInLink').hidden = true;
  try { renderTopCatBar(); } catch {}
  toast(t('signedIn')); location.hash = '#/account';
  loadAccountOrders().catch(() => {});
}

/* ── تسجيل الدخول بجوجل (Google Identity Services) ── */
let gTokenClient = null, gLoading = false;
function initGoogle() {
  try {
    gTokenClient = google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      callback: async resp => {
        if (!resp || !resp.access_token) return;       // العميلة قفلت النافذة
        let r = null; try { r = await api('google_login', { access_token: resp.access_token }); } catch {}
        if (r && r.ok && r.user) afterAuth(r.user);
        else toast((r && r.msg) || tr('مقدرناش نسجّل الدخول بجوجل، جربي تاني', 'Google sign-in failed, please try again'));
      },
      error_callback: e => {
        if (e && e.type === 'popup_failed_to_open') toast(tr('افتحي الموقع من Chrome أو Safari، أو سجّلي بالإيميل', 'Open the site in Chrome or Safari, or sign in with email'));
      }
    });
  } catch {}
}
function loadGsi() {
  if (!GOOGLE_CLIENT_ID || gTokenClient || gLoading) return;
  if (window.google && google.accounts && google.accounts.oauth2) { initGoogle(); return; }
  gLoading = true;
  const sc = document.createElement('script');
  sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.defer = true;
  sc.onload = () => { gLoading = false; initGoogle(); };
  sc.onerror = () => { gLoading = false; };
  document.head.appendChild(sc);
}

/* ═════════════ قسم 22: الحالة العامة والآراء ═════════════ */
let cart = store.get('cart', []);
let user = store.get('user', null);
let favs = store.get('favs', []);
let orders = store.get('orders', []);
let ordersView = store.get('ordersView', 'large');
let pendingOrder = null;
try { pendingOrder = JSON.parse(sessionStorage.getItem('leyla_pending') || 'null'); } catch {}

const SEED_REVIEWS = [
  { id: 'seed_1', name:'Sara M.', date:'2026-09-12', rating:5, text:'المنتجات جميلة جدًا والتغليف شيك! Everything arrived perfectly.', photos:[] },
  { id: 'seed_2', name:'Nour A.', date:'2026-10-03', rating:5, text:'أحلى سيروم جربته، والتوصيل كان سريع.', photos:[] },
  { id: 'seed_3', name:'Habiba K.', date:'2026-10-21', rating:4, text:'Loved the perfume, long lasting and elegant.', photos:[] }
];

let reviews = (() => {
  const saved = store.get('reviews', null);
  if (Array.isArray(saved)) return saved;
  store.set('reviews', SEED_REVIEWS);
  return [...SEED_REVIEWS];
})();

/* ═════════════ قسم 23: التبديل بين المتجر ولوحة الإدارة ═════════════ */
function enterAdminMode() {
  closeLayers();
  el('storeRoot').hidden = true;
  el('adminRoot').hidden = false;
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
  initAdminPanel();
  window.scrollTo(0, 0);
}

function exitAdminMode() {
  sessionStorage.removeItem('leyla_admin_ok');
  if (SERVER) { api('logout', {}).catch(() => {}); ADMIN_SESSION = false; ADMIN_ORDERS = []; }
  el('adminRoot').hidden = true;
  el('storeRoot').hidden = false;
  rebuildStoreProducts();
  applyLang();
  renderStatic();
  location.hash = '#/';
  route();
}

/* ═════════════ قسم 24: اللغة والثيم ═════════════ */
function applyLang() {
  if (el('adminRoot') && !el('adminRoot').hidden) return;
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(n => { const v = T[lang][n.dataset.i18n]; if (v) n.textContent = v; });
  $$('[data-i18n-ph]').forEach(n => { const v = T[lang][n.dataset.i18nPh]; if (v) n.placeholder = v; });
  $$('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.title = lang === 'ar' ? 'ليلى ستور | Leyla Store' : 'Leyla Store | ليلى ستور';
  if (el('year')) el('year').textContent = new Date().getFullYear();
  if (el('footWhatsapp')) {
    el('footWhatsapp').href = buildWhatsAppUrl();
    el('footWhatsapp').textContent = 'WhatsApp: ' + CONTACT.whatsappDisplay;   // الرقم بيتحدث من قسم 1
  }
  renderTopCatBar();
}
function applyTheme() { document.documentElement.dataset.theme = theme; }
function setLang(l) { lang = l; store.set('lang', l); applyLang(); renderStatic(); route(); }
function toggleTheme() { theme = theme === 'dark' ? 'light' : 'dark'; store.set('theme', theme); applyTheme(); }

/* ═════════════ قسم 25: الطبقات (قائمة / بحث / دروار / مودال) ═════════════ */
const overlay = el('overlay');
function openLayer(node, useOverlay = true) {
  closeLayers();
  if (!node) return;
  node.classList.add('open'); node.setAttribute('aria-hidden', 'false');
  if (useOverlay && overlay) overlay.classList.add('open');
  document.body.classList.add('no-scroll');
}
function closeLayers() {
  ['sideMenu', 'searchScreen', 'filtersDrawer', 'orderFiltersDrawer', 'optionsModal'].forEach(id => {
    const n = el(id); if (n) { n.classList.remove('open'); n.setAttribute('aria-hidden', 'true'); }
  });
  if (overlay) overlay.classList.remove('open');
  document.body.classList.remove('no-scroll');
}
if (overlay) overlay.addEventListener('click', closeLayers);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLayers();
    $$('.modal.open').forEach(m => m.classList.remove('open'));
  }
});

/* ═════════════ قسم 26: رسم الكروت ═════════════ */
const CAT_IMAGES = IMAGES.categories;   // الصور بتتعدل من قسم 13

function cardHTML(p) {
  const sale = salePct(p);
  const badges = [
    p.soldout ? `<span class="badge soldout">${t('soldOut')}</span>` : '',
    p.isNew ? `<span class="badge new">${t('newBadge')}</span>` : '',
    sale ? `<span class="badge sale">${lang === 'ar' ? `خصم ${sale}%` : `${sale}% ${t('off')}`}</span>` : ''
  ].join('');
  let btn;
  if (p.soldout) btn = `<button class="btn btn-outline pc-btn" disabled>${t('soldOut')}</button>`;
  else if (p.options) btn = `<button class="btn btn-outline pc-btn" data-opts="${p.id}">${t('selectOptions')}</button>`;
  else btn = `<button class="btn btn-primary pc-btn" data-add="${p.id}">${t('addCartBtn')}</button>`;
  return `<article class="product-card${p.soldout ? ' soldout' : ''}">
    <a class="pc-img" href="#/product/${p.id}"><img src="${p.imgs[0]}" alt="${esc(pname(p))}" loading="lazy"><div class="pc-badges">${badges}</div></a>
    <div class="pc-body"><a class="pc-name" href="#/product/${p.id}">${esc(pname(p))}</a>
      <div class="pc-price"><span class="price">${fmt(p.price)}</span>${p.old ? `<span class="old-price">${fmt(p.old)}</span>` : ''}</div>${btn}</div></article>`;
}

function catCardHTML(c) {
  const n = c.subs ? c.subs.length - 1 : 0;
  const i = CATEGORIES.indexOf(c);
  const customImg = (CAT_IMAGES[c.id] || '').trim();
  const imgSrc = customImg || ph(c.en[0], i);
  return `<a class="cat-card" href="#/shop?category=${c.id}"><img class="cat-img" src="${esc(imgSrc)}" alt="${esc(c.en)}" loading="lazy">
    ${n ? `<span class="cat-count">${n}</span>` : ''}<span class="cat-name">${esc(lang === 'ar' ? c.ar : c.en)}<span class="cat-name-ar">${esc(lang === 'ar' ? c.en : c.ar)}</span></span></a>`;
}

const fill = (id, html) => { const n = el(id); if (n) n.innerHTML = html; };

/* ═════════════ قسم 27: العناصر الثابتة (البانر / اللوجو / السوشيال) ═════════════ */
function applyHeroImage() {
  const hero = document.querySelector('.hero, .hero-banner, [data-hero], #hero');
  if (!hero) return;
  const url = String(CONFIG.heroImage || '').trim();
  if (url) {
    hero.style.backgroundImage = `linear-gradient(rgba(30, 18, 22, 0.45), rgba(30, 18, 22, 0.45)), url("${url}")`;
    hero.style.backgroundSize = 'cover';
    hero.style.backgroundPosition = 'center';
  } else {
    hero.style.backgroundImage = '';
  }
}

function applyLogoImage() {
  const url = String(CONFIG.logoImage || '').trim();
  const logos = document.querySelectorAll('img.side-logo, header img, footer img, .header img, .footer img, .logo img, .brand img, .site-logo img, [class*="logo"] img, [id*="logo"] img');
  logos.forEach(img => {
    if (url) {
      if (!img.dataset.origSrc) img.dataset.origSrc = img.getAttribute('src') || '';
      img.src = url;
    } else if (img.dataset.origSrc !== undefined) {
      img.src = img.dataset.origSrc;
    }
    img.classList.remove('logo-tap-anim');
    img.style.width = 'auto';
    img.style.height = img.classList.contains('side-logo') ? '56px' : '96px';
    img.style.maxWidth = '220px';
    img.style.objectFit = 'contain';
    img.style.background = 'transparent';
    img.style.cursor = 'default';
  });
}

function buildWhatsAppUrl() {
  const digits = String(CONFIG.whatsapp || CONFIG.phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  const msg = String(CONFIG.whatsappText || '').trim();
  return msg
    ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/${digits}`;
}

function renderSocialLinks() {
  const icons = {
    facebook: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V22h3.2Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.17V9.01a6.34 6.34 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.26 8.26 0 0 0 4.84 1.56V6.84a4.85 4.85 0 0 1-1.08-.15Z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.94 11.94 0 0 0 5.84 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.52-8.41ZM12.07 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.87 9.87 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M21.94 4.66c.18-.8-.58-1.47-1.34-1.17L2.6 10.48c-.85.33-.81 1.55.06 1.83l4.38 1.37 1.7 5.33c.24.75 1.21.95 1.72.36l2.44-2.81 4.66 3.43c.65.48 1.57.12 1.74-.67l2.32-15.39ZM8.64 13.1l9.92-6.25c.18-.11.38.13.22.27l-8.17 7.38-.31 3.34c-.03.32-.46.39-.56.08l-1.1-4.8Z"/></svg>`
  };

  const items = [
    { key: 'instagram', label: 'Instagram', href: CONFIG.instagram || '#' },
    { key: 'tiktok', label: 'TikTok', href: CONFIG.tiktok || '#' },
    { key: 'facebook', label: 'Facebook', href: CONFIG.facebook || '#' },
    { key: 'telegram', label: 'Telegram', href: CONFIG.telegram || '#' },
    { key: 'whatsapp', label: 'WhatsApp', href: buildWhatsAppUrl() }
  ];
  const html = items.map(item => {
    const isExternal = item.href && item.href !== '#';
    const extraAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a class="social-icon-btn social-${item.key}" href="${esc(item.href)}"${extraAttrs} aria-label="${esc(item.label)}" title="${esc(item.label)}">${icons[item.key]}</a>`;
  }).join('');

  const box = document.querySelector('.footer-controls .socials');
  if (box) {
    box.classList.add('social-icons-row');
    box.innerHTML = html;
  }
}

function setupLogoModal() {
  document.getElementById('logoBrandModal')?.remove();
  document.getElementById('logoBrandModalStyle')?.remove();

  if (window.__logoClickGuardBound) return;
  window.__logoClickGuardBound = true;

  document.addEventListener('click', e => {
    const logoImg = e.target.closest(
      'header img, footer img, .header img, .footer img, .logo img, .brand img, .site-logo img, [class*="logo"] img, [id*="logo"] img'
    );
    if (!logoImg) return;
    const linkParent = logoImg.closest('a');
    if (linkParent) e.preventDefault();
  }, true);
}

function renderStatic() {
  fill('sideCategories', CATEGORIES.map(c => {
    const name = esc(L(c));
    if (!c.subs) return `<li><a href="#/shop?category=${c.id}">${name}</a></li>`;
    return `<li class="side-item"><button class="side-item-head" data-toggle-sub>${name}<span class="arrow">›</span></button>
      <div class="side-sub">${c.subs.map(s => `<a href="#/shop?category=${c.id}${s.id === 'all' ? '' : '&sub=' + s.id}">${esc(L(s))}</a>`).join('')}</div></li>`;
  }).join(''));
  fill('searchCats', CATEGORIES.map((c, i) => `<a class="search-cat" href="#/shop?category=${c.id}"><img src="${esc((CAT_IMAGES[c.id] || '').trim() || ph(c.en[0], i))}" alt="">${esc(L(c))}</a>`).join(''));
  fill('fCategories', CATEGORIES.map(c => `<label class="chip-check"><input type="checkbox" value="${c.id}"><span>${esc(L(c))}</span></label>`).join(''));
  const govOpts = GOVERNORATES.map(g => `<option value="${g[0]}">${lang === 'ar' ? g[1] : g[0]}</option>`).join('');
  const cur = el('shGov') ? el('shGov').value : '';
  fill('shGov', govOpts);
  fill('adGov', `<option value="">—</option>` + govOpts);
  if (cur && el('shGov')) el('shGov').value = cur;
  const curF = el('ofGov') ? el('ofGov').value : '';
  fill('ofGov', `<option value="">${t('allCats')}</option>` + govOpts);
  if (el('ofGov')) el('ofGov').value = curF;
  if (el('signInLink')) el('signInLink').hidden = !!user;
  applyHeroImage();
  applyLogoImage();
  renderSocialLinks();
  setupLogoModal();
  updateGovernorateShippingNotice();
}

function renderTopCatBar() {
  updateProfileBtn();
  const bar = el('topCatBar');
  if (!bar) return;

  const fixedLinks = [
    `<li class="top-cat-item"><a href="#/" data-link>${esc(t('home'))}</a></li>`,
    user
      ? `<li class="top-cat-item"><a href="#/account" data-link>${esc(t('myAccount'))}</a></li>`
      : `<li class="top-cat-item"><a href="#/auth" data-link>${esc(t('signIn'))}</a></li>`
  ];

  const catItems = CATEGORIES.map(c => {
    const hasSubs = Array.isArray(c.subs) && c.subs.length > 0;
    const subMenu = hasSubs
      ? `<ul class="top-cat-dropdown">${c.subs.map(s => {
          const href = s.id === 'all'
            ? `#/shop?category=${c.id}`
            : `#/shop?category=${c.id}&sub=${s.id}`;
          return `<li><a href="${href}" data-link>${esc(L(s))}</a></li>`;
        }).join('')}</ul>`
      : '';

    const arrowBtn = hasSubs
      ? `<button type="button" class="top-cat-toggle" aria-expanded="false" aria-label="Toggle submenu">▾</button>`
      : '';
    return `
      <li class="top-cat-item${hasSubs ? ' has-sub' : ''}">
        <div class="top-cat-link-wrap">
          <a href="#/shop?category=${c.id}" data-link>${esc(L(c))}</a>
          ${arrowBtn}
        </div>
        ${subMenu}
      </li>`;
  }).join('');

  bar.innerHTML = fixedLinks.join('') + catItems;
}

/* ═════════════ قسم 28: السلة وحساب السعر حسب الخيارات ═════════════ */
function saveCart() { store.set('cart', cart); updateCartUI(); }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function updateCartUI() {
  const n = cartCount();
  ['cartCount', 'cartCountSide'].forEach(id => { if (el(id)) { el(id).textContent = n; el(id).hidden = n === 0; } });
}
function unitPriceOf(p, opts = {}) {
  if (p.options) {
    const szGroup = p.options.find(g => g.k === 'size');
    if (szGroup && opts.size) {
      const val = szGroup.values.find(v => v[0] === opts.size);
      if (val && typeof val[2] === 'number') return val[2];
    }
  }
  return p.price;
}
function unitOldPriceOf(p, opts = {}) {
  if (p.options) {
    const szGroup = p.options.find(g => g.k === 'size');
    if (szGroup && opts.size) {
      const val = szGroup.values.find(v => v[0] === opts.size);
      if (val && typeof val[3] === 'number') return val[3];
    }
  }
  return p.old || 0;
}
// الحد الأقصى المتاح للمنتج (أو للحجم المختار). null = بدون حد
function stockLimitFor(p, opts) {
  if (!p) return null;
  const sz = p.options && p.options.find(g => g.k === 'size');
  if (sz) { const v = sz.values.find(x => x[0] === (opts || {}).size); return v && v[7] != null ? v[7] : null; }
  return p.qty != null ? p.qty : null;
}
const limitMsg = n => lang === 'ar' ? `الكمية المتاحة من المنتج ده ${n} فقط` : `Only ${n} available in stock`;

function addToCart(id, qty = 1, opts = {}) {
  const p = prodById(id); if (!p || p.soldout) return;
  const key = id + '|' + JSON.stringify(opts);
  const it = cart.find(i => i.key === key);
  const lim = stockLimitFor(p, opts);
  if (lim != null) {
    const have = it ? it.qty : 0;
    if (have >= lim) { toast(limitMsg(lim)); return; }
    if (have + qty > lim) { qty = lim - have; toast(limitMsg(lim)); }
  }
  if (it) it.qty += qty; else cart.push({ key, id, qty, opts });
  saveCart(); toast(t('added'));
}
function cartLines() { return cart.map(i => ({ ...i, p: prodById(i.id) })).filter(i => i.p); }
function cartSubtotal() { return cartLines().reduce((s, i) => s + unitPriceOf(i.p, i.opts) * i.qty, 0); }

// نص الخيارات (الدرجة / الحجم) — الدرجة بتظهر برقمها أو اسمها مباشرة
function optsText(p, opts, lg = lang) {
  if (!p.options) return '';
  return p.options.map(g => {
    const v = opts[g.k]; if (!v) return '';
    const pair = g.values.find(x => x[0] === v);
    const label = g[lg] || g.en;
    return `${label}: ${pair ? (lg === 'ar' ? pair[1] : pair[0]) : v}`;
  }).filter(Boolean).join(' • ');
}

function renderCart() {
  const lines = cartLines();
  el('cartItemsCount').textContent = `(${cartCount()})`;
  el('cartEmpty').hidden = lines.length > 0; el('cartFull').hidden = lines.length === 0;
  fill('cartItems', lines.map((i, idx) => `<div class="cart-item">
    <a href="#/product/${i.p.id}"><img src="${i.p.imgs[0]}" alt=""></a>
    <div><a class="ci-name" href="#/product/${i.p.id}">${esc(pname(i.p))}</a><div class="ci-opt">${esc(optsText(i.p, i.opts))}</div><div class="price">${fmt(unitPriceOf(i.p, i.opts) * i.qty)}</div></div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
      <div class="qty"><button data-cqty="${idx}" data-d="-1">−</button><span>${i.qty}</span><button data-cqty="${idx}" data-d="1">+</button></div>
      <button class="ci-remove" data-crem="${idx}">✕</button>
    </div></div>`).join(''));
  el('cartSubtotal').textContent = fmt(cartSubtotal());
}

/* ═════════════ قسم 29: الصفحة الرئيسية ═════════════ */
// بيملا سلايدر وبيخفي القسم كله لو فاضي (عشان ميبانش عنوان من غير منتجات)
function fillBlock(id, list) {
  fill(id, list.map(cardHTML).join(''));
  const n = el(id);
  const block = n && n.closest('.block');
  if (block) block.hidden = !list.length;
}

function renderHome() {
  fill('catSlider', CATEGORIES.map(catCardHTML).join(''));
  // الإضافات الاختيارية (جديد / خصم / الأكثر مبيعًا) — لو مفيش منتجات منها القسم بيتخفي
  fillBlock('newSlider', PRODUCTS.filter(p => p.isNew).slice(0, 10));
  fillBlock('discountSlider', PRODUCTS.filter(p => p.old > 0).slice(0, 10));
  fillBlock('bestSlider', PRODUCTS.filter(p => p.best).slice(0, 10));
  // كل قسم بيعرض كل المنتجات المضافة فيه (من غير ما تحتاجي تعلّمي جديد أو خصم)
  fill('categorySections', CATEGORIES.map(c => {
    const list = productsOfCat(c.id).slice(0, 8);
    if (!list.length) return '';
    return `<section class="block"><div class="block-head"><h2>${esc(L(c))}</h2>
      <a href="#/shop?category=${c.id}" data-link class="btn btn-outline btn-sm">${t('viewMore')}</a></div>
      <div class="slider-wrap"><button class="slide-arrow prev" data-slider="cs-${c.id}">‹</button>
      <div class="slider product-slider" id="cs-${c.id}">${list.map(cardHTML).join('')}</div>
      <button class="slide-arrow next" data-slider="cs-${c.id}">›</button></div></section>`;
  }).join(''));
  renderReviews();
}

function renderReviews() {
  const saved = store.get('reviews', null);
  const source = Array.isArray(saved) ? saved : (Array.isArray(reviews) && reviews.length ? reviews : SEED_REVIEWS);
  const all = source.filter(r => !r.hidden);
  fill('reviewsSlider', all.map(r => {
    const stars = '★★★★★'.split('').map((s, i) => `<span class="${i < r.rating ? '' : 'off'}">${s}</span>`).join('');
    const photos = (r.photos || []).map(src => `<img src="${src}" alt="">`).join('');
    return `<article class="review-card"><div class="rv-head"><div class="rv-avatar">${esc((r.name || '?')[0].toUpperCase())}</div>
      <div><div class="rv-name">${esc(r.name)}</div><div class="rv-date">${fmtDate(r.date)}</div></div></div>
      <div class="stars">${stars}</div>${r.text ? `<p class="rv-text">${esc(r.text)}</p>` : ''}
      ${photos ? `<div class="rv-photos">${photos}</div>` : ''}</article>`;
  }).join(''));
}

/* ═════════════ قسم 30: المتجر والفلاتر ═════════════ */
let shopState = { category: '', sub: '', filter: '', sort: 'newest', cats: [], min: '', max: '', inStock: false, onSale: false, newOnly: false, shown: CONFIG.pageSize, cols: ([1, 2, 3].includes(+store.get('shopCols', 2)) ? +store.get('shopCols', 2) : 2) };

function renderShop(params) {
  shopState.category = params.get('category') || '';
  shopState.sub = params.get('sub') || '';
  shopState.filter = params.get('filter') || '';
  shopState.shown = CONFIG.pageSize;
  shopState.cats = shopState.category ? [shopState.category] : [];
  // قسم "عروض" بيعرض منتجاته + أي منتج عليه خصم، فمش بنفرض فلتر "المخفّض فقط" عليه
  shopState.onSale = shopState.filter === 'sale';
  shopState.newOnly = shopState.filter === 'new';

  $$('#fCategories input').forEach(cb => cb.checked = shopState.cats.includes(cb.value));
  el('fOnSale').checked = shopState.onSale;
  el('fNewOnly').checked = shopState.newOnly;
  el('fInStock').checked = shopState.inStock;
  el('fMin').value = shopState.min;
  el('fMax').value = shopState.max;
  el('fSort').value = shopState.sort;

  const cObj = catById(shopState.category);
  const subObj = cObj && cObj.subs && cObj.subs.find(s => s.id === shopState.sub);
  el('shopCrumbCat').innerHTML = cObj
    ? ` ‹ <a href="#/shop?category=${cObj.id}" data-link>${esc(L(cObj))}</a>${subObj ? ` ‹ <span>${esc(L(subObj))}</span>` : ''}`
    : '';
  updateShopGrid();
}

function updateShopGrid() {
  let list = PRODUCTS.filter(p => {
    // المنتج بيظهر في القسم اللي اتحط فيه (وقسم العروض بيشمل كمان أي منتج عليه خصم)
    if (shopState.cats.length && !shopState.cats.some(cid => cid === p.cat || (cid === 'offers' && p.old > 0))) return false;
    if (shopState.sub && shopState.sub !== 'all' && p.sub !== shopState.sub) return false;
    if (shopState.filter === 'best' && !p.best) return false;
    if (shopState.inStock && p.soldout) return false;
    if (shopState.onSale && !(p.old > 0)) return false;
    if (shopState.newOnly && !p.isNew) return false;
    if (shopState.min !== '' && p.price < +shopState.min) return false;
    if (shopState.max !== '' && p.price > +shopState.max) return false;
    return true;
  });

  if (shopState.sort === 'priceAsc') list.sort((a, b) => a.price - b.price);
  else if (shopState.sort === 'priceDesc') list.sort((a, b) => b.price - a.price);
  else if (shopState.sort === 'nameAsc') list.sort((a, b) => pname(a).localeCompare(pname(b)));

  const activeFilters = (shopState.cats.length ? 1 : 0) + (shopState.min !== '' || shopState.max !== '' ? 1 : 0)
    + (shopState.inStock ? 1 : 0) + (shopState.onSale ? 1 : 0) + (shopState.newOnly ? 1 : 0);
  el('filtersCount').textContent = activeFilters;
  el('filtersCount').hidden = activeFilters === 0;

  const slice = list.slice(0, shopState.shown);
  el('shopCount').textContent = `${t('showing')} ${slice.length} ${t('of')} ${list.length} • ${t('pageSize')} ${CONFIG.pageSize}`;
  el('shopGrid').className = `product-grid cols-${shopState.cols}`;
  [1, 2, 3].forEach(n => { const b = el('view' + n); if (b) { b.classList.toggle('active', shopState.cols === n); b.setAttribute('aria-pressed', shopState.cols === n); } });
  fill('shopGrid', slice.length ? slice.map(cardHTML).join('') : `<p class="muted" style="grid-column:1/-1;text-align:center;padding:40px">${t('filterEmpty')}</p>`);
  el('loadMoreBtn').hidden = slice.length >= list.length;
}

/* ═════════════ قسم 31: صفحة المنتج (الأحجام والدرجات) ═════════════ */
let curProd = null, curQty = 1, curOpts = {};

// الدرجات بتظهر بالرقم أو الاسم مباشرة (بدون نقطة لون)
function renderOptionsHTML(p, selected) {
  if (!p.options) return '';
  return p.options.map(g => `<div class="opt-group"><strong>${esc(L(g))}</strong><div class="opt-values">${
    g.values.map(v => {
      const [val, arVal, , , disabled, , img] = v;
      const label = lang === 'ar' ? (arVal || val) : val;
      return `<button type="button" class="opt-chip${selected[g.k] === val ? ' active' : ''}" data-optk="${g.k}" data-optv="${esc(val)}" data-optimg="${esc(img || '')}" ${disabled ? 'disabled' : ''}>${esc(label)}</button>`;
    }).join('')
  }</div></div>`).join('');
}

function refreshStockUI() {
  if (!curProd) return;
  const lim = stockLimitFor(curProd, curOpts);
  const note = el('pStockLeft');
  if (lim != null && curQty > Math.max(1, lim)) curQty = Math.max(1, lim);
  if (note) {
    if (lim != null && lim > 0 && !curProd.soldout) {
      note.hidden = false;
      note.textContent = lang === 'ar' ? `الكمية المتاحة: ${lim}` : `Available quantity: ${lim}`;
      note.classList.toggle('low', lim <= 5);
    } else note.hidden = true;
  }
  el('qtyVal').textContent = curQty;
  el('qtyPlus').disabled = lim != null && curQty >= lim;
}

function updateProductPriceBox() {
  if (!curProd) return;
  refreshStockUI();
  const up = unitPriceOf(curProd, curOpts);
  const uop = unitOldPriceOf(curProd, curOpts);
  el('pPrice').textContent = fmt(up);
  el('pOldPrice').textContent = uop ? fmt(uop) : '';
  el('pOldPrice').hidden = !uop;
  el('pTotal').textContent = fmt(up * curQty);
  el('stickyPrice').textContent = fmt(up);
}

function renderProduct(id) {
  const p = prodById(id);
  if (!p) { showPage('404'); return; }
  curProd = p; curQty = 1; curOpts = {};
  if (p.options) {
    p.options.forEach(g => {
      const firstAvail = g.values.find(v => !v[4]) || g.values[0];
      if (firstAvail) curOpts[g.k] = firstAvail[0];
    });
  }

  const cObj = catById(p.cat);
  el('productBreadcrumb').innerHTML = `<a href="#/" data-link>${t('home')}</a> ‹ <a href="#/shop" data-link>${t('shop')}</a>`
    + (cObj ? ` ‹ <a href="#/shop?category=${cObj.id}" data-link>${esc(L(cObj))}</a>` : '') + ` ‹ <span>${esc(pname(p))}</span>`;

  el('galleryMain').src = p.imgs[0];
  fill('galleryThumbs', p.imgs.map((src, i) => `<button type="button" class="gallery-thumb${i === 0 ? ' active' : ''}" data-thumb="${esc(src)}"><img src="${esc(src)}" alt="" draggable="false"></button>`).join(''));
  el('galleryThumbs').scrollLeft = 0;
  el('pName').textContent = pname(p);
  el('pCategory').textContent = cObj ? L(cObj) : p.cat;
  el('pCategory').href = `#/shop?category=${p.cat}`;
  el('pSku').textContent = p.sku;

  const sale = salePct(p);
  const pb = el('pBadge');
  if (p.soldout) { pb.className = 'badge soldout'; pb.textContent = t('soldOut'); pb.hidden = false; }
  else if (sale) { pb.className = 'badge sale'; pb.textContent = lang === 'ar' ? `خصم ${sale}%` : `${sale}% ${t('off')}`; pb.hidden = false; }
  else if (p.isNew) { pb.className = 'badge new'; pb.textContent = t('newBadge'); pb.hidden = false; }
  else pb.hidden = true;

  el('pStock').textContent = p.soldout ? t('outStock') : t('inStock');
  el('pStock').className = 'stock' + (p.soldout ? ' out' : '');
  el('qtyVal').textContent = '1';
  el('addToCartBtn').disabled = p.soldout;
  el('addToCartBtn').textContent = p.soldout ? t('soldOut') : t('addCartBtn').toUpperCase();
  el('stickyName').textContent = pname(p);
  el('stickyAddBtn').disabled = p.soldout;
  el('pDescription').textContent = L(p.desc);
  el('favBtn').textContent = favs.includes(p.id) ? '❤️' : '🤍';

  const optWrap = el('pOptions');
  if (p.options) {
    optWrap.hidden = false;
    optWrap.innerHTML = renderOptionsHTML(p, curOpts);
  } else {
    optWrap.hidden = true; optWrap.innerHTML = '';
  }

  el('pWa').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('عندي مشكلة في المنتج: ' + pname(p) + ' (' + p.sku + ')')}`;

  updateProductPriceBox();
  fill('relatedSlider', PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 8).map(cardHTML).join(''));
}

/* ═════════════ قسم 32: رسالة الطلب + الإشعار على بوت التليجرام ═════════════ */
// نص إشعار الطلب — كل منتج بدرجته وكميته وسعره
function buildOrderMessage(o) {
  const a = o.address || {};
  const addr = [
    a.street,
    a.building && ('عمارة ' + a.building),
    a.floor && ('دور ' + a.floor),
    a.apt && ('شقة ' + a.apt),
    a.district,
    a.area,
    GOV_AR_BY_EN[a.gov] || a.gov
  ].filter(Boolean).join('، ');

  const lines = [
    `🔔 إشعار طلب جديد من موقع ${CONFIG.storeName}`,
    `كود الطلب: #${o.id}`,
    `الوقت: ${new Date(o.createdAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })}`,
    '',
    '— بيانات العميلة —',
    `الاسم: ${a.name}`,
    `رقم الهاتف الأول (تواصل وشركة الشحن): ${a.phone}`,
    a.phone2 ? `رقم الواتساب الثاني: ${a.phone2}` : '',
    `العنوان: ${addr}`,
    '',
    '— المنتجات —',
    ...o.items.map((i, n) => `${n + 1}) ${i.name}${i.variant ? `\n   ↳ ${i.variant}` : ''}\n   الكمية: ${i.qty} × ${i.price} = ${i.qty * i.price} جنيه`),
    '',
    '— الحساب —',
    `إجمالي المنتجات: ${o.subtotal} جنيه`,
    o.discount ? `خصم (${o.promo}): -${o.discount} جنيه` : '',
    `المطلوب تحويله (قيمة الأوردر فقط): ${o.total} جنيه`,
    `الشحن: ${o.shipping ? o.shipping + ' جنيه' : 'يُحدد'} (يُدفع للمندوب)`,
    `الإجمالي شامل الشحن: ${o.grandTotal != null ? o.grandTotal : o.total + (o.shipping || 0)} جنيه`,
    '',
    '— الدفع —',
    `الطريقة: ${payLabel(o.payMethod)}`,
    o.senderWallet ? `محوَّل من رقم: ${o.senderWallet}` : '',
    `صورة إثبات التحويل: ${o.proof ? 'مرفوعة مع الطلب' + ((o.proofImages || []).length ? ` (${1 + o.proofImages.length} صور)` : '') : 'غير مرفقة'}`,
    o.notes ? `\n— التفاصيل —\n${o.notes}` : ''
  ];

  return lines
    .filter(Boolean)
    .join('\n');
}

// رابط واتساب برسالة الطلب (بيُستخدم في صفحة الشكر: العميلة تبعت التحويل للمتجر)
function orderWaUrl(o) {
  const digits = String(CONFIG.whatsapp || '').replace(/\D/g, '');
  if (!digits) return '#';
  const msg = `مرحبًا ${CONFIG.storeName}، أرسلت طلب رقم #${o.id} وهذا إثبات التحويل 💕`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

const dataUrlToBlob = d => {
  const [h, b] = String(d).split(',');
  const mime = (h.match(/:(.*?);/) || [])[1] || 'image/jpeg';
  const bin = atob(b);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Blob([u], { type: mime });
};

// إرسال الطلب لبوت تليجرام: رسالة كاملة ثم صورة التحويل إن وُجدت
async function sendTelegram(order) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return false;
  const api = m => `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/${m}`;
  try {
    const r = await fetch(api('sendMessage'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: buildOrderMessage(order),
        disable_web_page_preview: true
      })
    });
    const j = await r.json();
    if (!j.ok) return false;

    if (order.proof && NOTIFY.sendProofImage) {
      const fd = new FormData();
      fd.append('chat_id', TELEGRAM_CHAT_ID);
      fd.append('caption', `📎 إثبات التحويل — طلب #${order.id}\nمحوَّل من: ${order.senderWallet || '-'}`);
      fd.append('photo', dataUrlToBlob(order.proof), 'proof.jpg');
      try { await fetch(api('sendPhoto'), { method: 'POST', body: fd }); } catch {}
      for (const [n, extra] of (order.proofImages || []).entries()) {
        const f2 = new FormData();
        f2.append('chat_id', TELEGRAM_CHAT_ID);
        f2.append('caption', `📎 إثبات التحويل — طلب #${order.id} — صورة ${n + 2}`);
        f2.append('photo', dataUrlToBlob(extra), 'proof' + (n + 2) + '.jpg');
        try { await fetch(api('sendPhoto'), { method: 'POST', body: f2 }); } catch {}
      }
    }
    return true;
  } catch {
    return false;
  }
}

// إرسال الإشعار عبر بوت التليجرام فقط
async function sendOrderNotification(order) {
  const sent = await sendTelegram(order);
  return sent ? 'telegram' : 'none';
}

// كود طلب مميز مثل LYL-48213 (مش بيتكرر مع طلبات الجهاز)
function genOrderCode() {
  let c;
  do { c = 'LYL-' + (10000 + Math.floor(Math.random() * 90000)); } while (orders.some(o => o.id === c));
  return c;
}

/* ═════════════ قسم 33: الحساب والطلبات وملخص الدفع ═════════════ */
const AD_FIELDS = { adName:'name', adArea:'area', adStreet:'street', adDistrict:'district', adBuilding:'building',
  adFloor:'floor', adApt:'apt', adPhone:'phone', adPhone2:'phone2', adWallet:'senderWallet' };

// زرار البروفايل في الهيدر: صورتها/أول حرف من اسمها لو داخلة، أو أيقونة تسجيل الدخول لو لأ
function updateProfileBtn() {
  const b = el('profileBtn'); if (!b) return;
  if (user) {
    b.href = '#/account'; b.setAttribute('aria-label', t('myAccount')); b.title = t('myAccount');
    b.innerHTML = user.picture
      ? `<img src="${esc(user.picture)}" alt="" referrerpolicy="no-referrer">`
      : `<span class="pb-letter">${esc((user.name || user.email || '?').trim().charAt(0).toUpperCase())}</span>`;
  } else {
    b.href = '#/auth'; b.setAttribute('aria-label', t('signIn')); b.title = t('signIn'); b.textContent = '👤';
  }
}

function renderAccountReviews() {
  const box = el('accReviews'); if (!box) return;
  const list = (Array.isArray(reviews) ? reviews : []).filter(r => r && r.mine);
  box.innerHTML = list.length ? list.map(r => {
    const stars = '★★★★★'.split('').map((c, i) => `<span class="${i < r.rating ? '' : 'off'}">${c}</span>`).join('');
    const ph = (r.photos || []).map(u => `<img src="${esc(u)}" alt="">`).join('');
    return `<div class="acc-review"><div class="stars">${stars}</div> <small class="muted">${fmtDate(r.date)}</small>
      ${r.text ? `<p>${esc(r.text)}</p>` : ''}${ph ? `<div class="acc-rv-photos">${ph}</div>` : ''}</div>`;
  }).join('') : `<p class="muted">${esc(tr('لسه ماكتبتيش آراء.', 'You have not written any reviews yet.'))}</p>`;
}

function renderAccountOrders() {
  const box = el('accOrders'); if (!box) return;
  const list = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
  box.innerHTML = list.length
    ? list.map(o => `<a class="acc-order" href="#/orders" data-link>
        <span><b>#${esc(o.id)}</b> <small class="muted">${fmtDate(o.createdAt)}</small></span>
        <span class="status-pill">${esc(L(ORDER_STATUS[o.status] || { en: o.status }))}</span>
        <b>${fmt(o.total)}</b></a>`).join('')
    : `<p class="muted">${esc(t('noOrders'))}</p>`;
}

function flashMsg(id, text) { const m = el(id); if (!m) return; m.textContent = text; m.hidden = false; setTimeout(() => { m.hidden = true; }, 3500); }

function renderAccount() {
  if (!user) { location.hash = '#/auth'; return; }
  $$('#page-account [data-ar]').forEach(n => { n.textContent = tr(n.dataset.ar, n.dataset.en); });
  el('accName').textContent = user.name || '-';
  el('accEmail').textContent = user.email || '-';
  el('accPhone').textContent = user.phone || '';
  el('accAvatar').innerHTML = user.picture
    ? `<img src="${esc(user.picture)}" alt="" referrerpolicy="no-referrer">`
    : esc((user.name || user.email || '?').trim().charAt(0).toUpperCase());
  el('accProfileForm').hidden = !SERVER;
  el('accAddrCard').hidden = !SERVER;
  if (SERVER) {
    el('acName').value = user.name || '';
    el('acPhone').value = user.phone || '';
    const sv = user.saved || {};
    Object.entries(AD_FIELDS).forEach(([id, k]) => { if (el(id)) el(id).value = sv[k] || ''; });
    el('adGov').value = sv.gov || '';
    ['acProfileErr', 'acProfileMsg', 'adErr', 'adMsg'].forEach(i => { el(i).hidden = true; });
  }
  renderAccountOrders();
  renderAccountReviews();
  if (SERVER) api('bootstrap').then(r => { if (r && r.ok) { SHARED.reviews = r.reviews || []; reviews = SHARED.reviews; renderAccountReviews(); } }).catch(() => {});
  syncMyOrders().then(renderAccountOrders).catch(() => {});
}

// بيانات العميلة المحفوظة بتتعبّى لوحدها في إتمام الطلب (لو الخانات لسه فاضية)
function prefillFromAccount() {
  const sv = SERVER && user && user.saved; if (!sv) return;
  if (el('shName').value || el('shStreet').value) return;
  Object.entries(SAVED_FIELDS).forEach(([id, k]) => { if (el(id) && sv[k]) el(id).value = sv[k]; });
  if (sv.gov && el('shGov')) el('shGov').value = sv.gov;
}

/* --- حفظ بيانات العميلة: لحد 5 ملفات على نفس الجهاز بدون تسجيل دخول ---
   الخانات بتفتح فاضية، وفوق الفورم أزرار: ضغطة على الاسم = تعبئة البيانات، ✕ = حذف الملف.
   أي بيانات بتتعدل يدويًا قبل الإرسال. لو عدّى 5 بيتشال أقدم ملف. */
const SAVED_FIELDS = { shName:'name', shArea:'area', shStreet:'street', shDistrict:'district', shBuilding:'building',
  shFloor:'floor', shApt:'apt', shPhone:'phone', shPhone2:'phone2', senderWallet:'senderWallet' };
const MAX_PROFILES = 5;
const getProfiles = () => { const a = store.get('shipProfiles', []); return Array.isArray(a) ? a : []; };

function renderProfilesBar() {
  const form = el('shippingForm'); if (!form) return;
  let bar = el('profilesBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'profilesBar';
    bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;';
    form.prepend(bar);
    bar.addEventListener('click', e => {
      const list = getProfiles();
      const use = e.target.closest('[data-prof-use]');
      const del = e.target.closest('[data-prof-del]');
      if (use) {
        const p = list[+use.dataset.profUse]; if (!p) return;
        Object.entries(SAVED_FIELDS).forEach(([id, k]) => { if (el(id)) el(id).value = p[k] || ''; });
        if (p.gov && el('shGov')) el('shGov').value = p.gov;
        updateGovernorateShippingNotice();
      } else if (del) {
        list.splice(+del.dataset.profDel, 1);
        store.set('shipProfiles', list);
        renderProfilesBar();
      }
    });
  }
  const list = getProfiles();
  bar.hidden = !list.length;
  bar.innerHTML = list.map((p, i) => `<span style="display:inline-flex;gap:4px;">
    <button type="button" class="btn btn-outline btn-sm" data-prof-use="${i}">${esc(p.name || p.phone || ('#' + (i + 1)))}</button>
    <button type="button" class="btn btn-outline btn-sm btn-danger" data-prof-del="${i}" aria-label="حذف">✕</button></span>`).join('');
}

function saveShipping(data) {
  const list = getProfiles().filter(p => p.phone !== data.phone);   // نفس الرقم = تحديث بدل تكرار
  list.push(data);
  store.set('shipProfiles', list.slice(-MAX_PROFILES));
}

/* --- كود الخصم --- */
let promoApplied = null;   // { code, rule }
// كل الأكواد: اللي اتعملت من اللوحة (على المتصفح ده) + اللي في الكود (قسم 14 — بتشتغل لكل العملاء)
function getPromo(code) {
  const local = (store.get('promos', []) || []).find(p => String(p.code).toUpperCase() === code);
  if (local) return local;
  const r = PROMO_CODES[code];
  return r ? { code, ...r } : null;
}
// مجموع المنتجات اللي الكود ينطبق عليها (كل الموقع / SKU معين / قسم)
function promoEligibleSubtotal(rule) {
  const scope = rule.scope || 'all';
  const skus = (rule.skus || []).map(s => String(s).trim().toUpperCase());
  const cats = rule.cats || [];
  return cartLines().filter(i =>
    scope === 'all' ||
    (scope === 'products' && skus.includes(String(i.p.sku).toUpperCase())) ||
    (scope === 'categories' && cats.includes(i.p.cat))
  ).reduce((s, i) => s + unitPriceOf(i.p, i.opts) * i.qty, 0);
}
function promoDiscount(sub) {
  if (!promoApplied) return 0;
  const r = promoApplied.rule;
  const base = promoEligibleSubtotal(r);
  let d = r.type === 'percent' ? Math.round(base * r.value / 100) : (+r.value || 0);
  if (r.max) d = Math.min(d, +r.max);
  return Math.max(0, Math.min(d, base, sub));
}

function currentShippingFee() {
  const gov = shipData ? shipData.gov : (el('shGov') ? el('shGov').value : '');
  if (!gov) return null;
  const v = govShipping(gov);
  return typeof v === 'number' ? v : null;
}

// ملخص الطلب: صورة + اسم + درجة + كمية + سعر + كود الخصم
function updateCheckoutSummary() {
  const sub = cartSubtotal();
  const disc = promoDiscount(sub);
  const total = Math.max(0, sub - disc);
  const method = $('input[name="payMethod"]:checked')?.value || 'instapay';

  fill('sumItems', cartLines().map(i => {
    const variant = optsText(i.p, i.opts);
    return `<div class="sum-item"><img src="${esc(i.p.imgs[0])}" alt="">
      <div><b>${esc(pname(i.p))}</b>${variant ? `<small class="muted" style="display:block">${esc(variant)}</small>` : ''}<small class="muted" style="display:block">× ${i.qty}</small></div>
      <strong>${fmt(unitPriceOf(i.p, i.opts) * i.qty)}</strong></div>`;
  }).join('') || '-');

  el('sumSubtotal').textContent = fmt(sub);
  if (el('sumDiscRow')) {
    el('sumDiscRow').hidden = disc <= 0;
    if (el('sumDisc')) el('sumDisc').textContent = '-' + fmt(disc);
  }
  const fee = currentShippingFee();
  el('sumShipping').textContent = fee !== null ? `${fmt(fee)} (${t('toCourier')})` : t('shipCourier');
  el('sumTotal').textContent = fmt(total + (fee || 0));            // الإجمالي شامل الشحن
  if (el('sumPayNow')) el('sumPayNow').textContent = fmt(total);   // اللي بيتحول = قيمة الأوردر فقط
  el('payInstr').innerHTML = `${lang === 'ar' ? 'حوّلي' : 'Transfer'} <b>${fmt(total)}</b> ${lang === 'ar' ? 'على' : 'via'} <b>${payLabel(method)}</b>:<br><b class="num" dir="ltr">${CONFIG.payNumber}</b>${fee !== null ? `<br><small class="muted">${lang === 'ar' ? 'الشحن' : 'Shipping'} ${fmt(fee)} ${lang === 'ar' ? 'بتدفعيه للمندوب عند الاستلام' : 'is paid to the courier'}</small>` : ''}`;
  el('payBtn').textContent = `${t('confirmOrderBtn')} (${fmt(total)})`;
}

function renderCheckout() {
  if (!cartLines().length) { toast(t('cartEmptyToast')); location.hash = '#/cart'; return; }
  el('shippingForm').hidden = false; el('reviewStep').hidden = true;
  el('stepDot1').className = 'step active'; el('stepDot2').className = 'step';
  el('payBtn').disabled = true;
  // الخانات بتفضل فاضية — العميلة بتختار ملف محفوظ من الأزرار فوق الفورم لو عايزة
  renderProfilesBar();
  prefillFromAccount();
  $$('#page-checkout [data-ar]').forEach(n => { n.textContent = tr(n.dataset.ar, n.dataset.en); });
  updateCheckoutSummary();
  updateGovernorateShippingNotice();
}

function renderPay() {
  if (!pendingOrder) { location.hash = '#/checkout'; return; }
  el('payMerchant').textContent = CONFIG.storeName;
  el('payAmount').textContent = `${pendingOrder.dueNow} EGP`;
  el('payDetails').innerHTML = `${t('orderNumber')}: #${pendingOrder.id} • ${pendingOrder.items.length} ${t('items')} • ${t('total')}: ${fmt(pendingOrder.total)}`;
  el('payCardBtn').textContent = `${t('pay')} ${pendingOrder.dueNow} ${t('egp')}`;
  el('payWalletBtn').textContent = `${t('pay')} ${pendingOrder.dueNow} ${t('egp')}`;
}

const cancelNoteHTML = () => `<div style="margin:10px 0;padding:10px 12px;border-radius:10px;background:#fee2e2;color:#b91c1c;font-weight:600;line-height:1.7;">⚠️ ${esc(t('orderCancelledMsg'))}</div>`;

function renderOrders() {
  const q = norm(el('orderSearch').value.trim().replace(/^#/, ''));
  const sort = el('ofSort').value;
  const sts = $$('#ofStatuses input:checked').map(c => c.value);
  const psts = $$('#ofPayStatuses input:checked').map(c => c.value);
  const ful = el('ofFulfill').value;
  const from = el('ofFrom').value ? new Date(el('ofFrom').value).getTime() : 0;
  const to = el('ofTo').value ? new Date(el('ofTo').value).getTime() : Infinity;
  const gov = el('ofGov').value;
  const area = norm(el('ofArea').value.trim());
  const dist = norm(el('ofDistrict').value.trim());

  let list = orders.filter(o => {
    if (q && !norm(o.id).includes(q)) return false;
    if (sts.length && !sts.includes(o.status)) return false;
    if (psts.length && !psts.includes(o.payStatus)) return false;
    if (ful && o.fulfillment !== ful) return false;
    const ts = new Date(o.createdAt).getTime();
    if (ts < from || ts > to) return false;
    if (gov && o.address.gov !== gov) return false;
    if (area && !norm(o.address.area).includes(area)) return false;
    if (dist && !norm(o.address.district).includes(dist)) return false;
    return true;
  });

  list.sort((a, b) => sort === 'oldest'
    ? new Date(a.createdAt) - new Date(b.createdAt)
    : new Date(b.createdAt) - new Date(a.createdAt));

  el('ordersTotal').textContent = `(${orders.length})`;
  el('ordersEmpty').hidden = list.length > 0;
  const box = el('ordersList');
  box.className = 'orders-list ' + ordersView;

  if (!list.length) { box.innerHTML = ''; return; }

  if (ordersView === 'table') {
    box.innerHTML = `<div class="table-wrap"><table class="order-table"><thead><tr>
      <th>Order #</th><th>${t('customer')}</th><th>${t('date')}</th><th>${t('status')}</th>
      <th>${t('payStatus')}</th><th>${t('total')}</th><th></th></tr></thead><tbody>${
      list.map(o => `<tr><td><b>#${esc(o.id)}</b></td><td>${esc(o.address.name)}</td><td>${fmtDate(o.createdAt)}</td>
        <td><span class="status-pill">${esc(L(ORDER_STATUS[o.status] || {en:o.status}))}</span></td>
        <td>${esc(L(PAY_STATUS[o.payStatus] || {en:o.payStatus}))}</td><td><b>${fmt(o.total)}</b></td>
        <td><button class="btn btn-outline btn-sm" data-oview-one="${o.id}">${t('view')}</button></td></tr>`).join('')
    }</tbody></table></div>`;
    return;
  }

  if (ordersView === 'small') {
    box.innerHTML = list.map(o => `<article class="order-card"><div class="oc-head"><span class="oc-no">#${esc(o.id)}</span>
      <span class="status-pill">${esc(L(ORDER_STATUS[o.status] || {en:o.status}))}</span></div>
      <div class="small muted">${esc(o.address.name)} • ${fmtDate(o.createdAt)}</div>
      <div class="small">${o.items.length} ${t('items')} • ${payLabel(o.payMethod)} • <span dir="ltr">${esc(o.address.phone)}</span></div>
      ${o.status === 'cancelled' ? cancelNoteHTML() : ''}
      <div class="oc-head"><b>${fmt(o.total)}</b><button class="btn btn-outline btn-sm" data-oview-one="${o.id}">${t('view')}</button></div></article>`).join('');
    return;
  }

 box.innerHTML = list.map(o => {
    const idx = TRACK.indexOf(o.status);
    const tracker = `<div class="tracker">${TRACK.map((st, i) => `<div class="t-step${idx >= i ? ' done' : ''}"><i></i>${esc(L(ORDER_STATUS[st]))}</div>`).join('')}</div>`;
    const itemsList = (o.items || []).map(i => `<div>${esc(i.name)}${i.variant ? ` — ${esc(i.variant)}` : ''} × ${i.qty}</div>`).join('');
    return `<article class="order-card"><div class="oc-head"><div><span class="oc-no">#${esc(o.id)}</span>
      <span class="status-pill">${esc(L(ORDER_STATUS[o.status] || {en:o.status}))}</span></div></div>
      <div class="oc-meta">
        <div>${t('payStatus')}<b>${esc(L(PAY_STATUS[o.payStatus] || {en:o.payStatus}))}</b></div>
        <div>${t('fulfillment')}<b>${t('delivery')}</b></div>
        <div>${t('method')}<b>${payLabel(o.payMethod)}</b></div>
        <div>${t('date')}<b>${fmtDate(o.createdAt, true)}</b></div>
        <div>${t('expected')}<b>${fmtDate(o.expectedAt)}</b></div>
        <div>${t('total')}<b>${fmt(o.total)}</b></div>
      </div>${o.status === 'cancelled' ? cancelNoteHTML() : tracker}
      <div class="oc-boxes">
        <div class="oc-box"><h5>${t('customer')}</h5><div>${esc(o.address.name)}</div>
          <div dir="ltr">${esc(o.address.phone)} <a class="link-pink" href="tel:${esc(o.address.phone)}">${t('call')}</a></div>
          ${o.address.phone2 ? `<div dir="ltr">${esc(o.address.phone2)}</div>` : ''}</div>
        <div class="oc-box"><h5>${t('deliveryAddress')}</h5><div>${esc([o.address.street, o.address.building, o.address.district, o.address.area, o.address.gov].filter(Boolean).join(', '))}</div></div>
        <div class="oc-box"><h5>${t('items')}</h5>${itemsList}</div>
      </div></article>`;
  }).join('');
}


/* ═════════════ قسم 34: التوجيه بين الصفحات (SPA Router) ═════════════ */
function showPage(name) {
  $$('.page').forEach(p => p.hidden = p.id !== 'page-' + name);
  if (el('stickyBuy')) el('stickyBuy').hidden = name !== 'product';
  window.scrollTo(0, 0);
}

function route() {
  if (el('adminRoot') && !el('adminRoot').hidden) return;
  closeLayers();
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  const params = new URLSearchParams(qs || '');
  const parts = path.split('/').filter(Boolean);

  if (!parts.length) { showPage('home'); renderHome(); return; }
  if (parts[0] === 'shop') { showPage('shop'); renderShop(params); return; }
  if (parts[0] === 'product' && parts[1]) { showPage('product'); renderProduct(parts[1]); return; }
  if (parts[0] === 'cart') { showPage('cart'); renderCart(); return; }
  if (parts[0] === 'auth') { showPage('auth'); return; }
  if (parts[0] === 'account') { showPage('account'); renderAccount(); return; }
  if (parts[0] === 'checkout') { showPage('checkout'); renderCheckout(); return; }
  if (parts[0] === 'pay') { showPage('pay'); renderPay(); return; }
  if (parts[0] === 'thanks') {
    showPage('thanks');
    const id = params.get('id') || '';
    el('thanksOrderNo').textContent = '#' + id;
    const o = orders.find(x => x.id === id);
    if (el('thanksWa')) el('thanksWa').href = o ? orderWaUrl(o) : buildWhatsAppUrl();
    return;
  }
  if (parts[0] === 'orders') { showPage('orders'); renderOrders(); syncMyOrders(); return; }
  if (parts[0] === 'page' && INFO_PAGES[parts[1]]) {
    showPage('info');
    el('infoTitle').textContent = L(INFO_PAGES[parts[1]].t);
    el('infoBody').innerHTML = L(INFO_PAGES[parts[1]].b);
    return;
  }
  showPage('404');
}

/* ═════════════ قسم 35: الأحداث والتفاعلات العامة ═════════════ */
el('menuBtn').addEventListener('click', () => openLayer(el('sideMenu')));
el('closeMenu').addEventListener('click', closeLayers);
el('searchBtn').addEventListener('click', () => { openLayer(el('searchScreen'), false); setTimeout(() => el('searchInput').focus(), 60); });
el('searchCancel').addEventListener('click', closeLayers);
el('themeToggleSide').addEventListener('click', toggleTheme);
el('themeToggleFoot').addEventListener('click', toggleTheme);
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$$('[data-close]').forEach(b => b.addEventListener('click', closeLayers));

document.addEventListener('click', e => {
  const sub = e.target.closest('[data-toggle-sub]');
  if (sub) { sub.parentElement.classList.toggle('open'); return; }

  const arrow = e.target.closest('[data-slider]');
  if (arrow) {
    const s = el(arrow.dataset.slider);
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    const step = arrow.classList.contains('next') ? 260 : -260;
    s.scrollBy({ left: step * dir, behavior: 'smooth' });
    return;
  }

  const add = e.target.closest('[data-add]');
  if (add) { addToCart(add.dataset.add, 1); return; }

  const opts = e.target.closest('[data-opts]');
  if (opts) { openOptionsModal(opts.dataset.opts); return; }

  const eye = e.target.closest('[data-eye]');
  if (eye) { const i = el(eye.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; return; }

  if (!e.target.closest('.dropdown')) { const m = el('cartActionsMenu'); if (m) m.hidden = true; }
});

// البحث اللحظي
el('searchInput').addEventListener('input', e => {
  const q = e.target.value.trim();
  el('searchClear').classList.toggle('show', q.length > 0);
  el('searchDefault').hidden = q.length > 0;
  el('searchResults').hidden = q.length === 0;
  if (!q) return;

  const nq = norm(q);
  const hits = PRODUCTS.filter(p => norm(p.en).includes(nq) || norm(p.ar).includes(nq) || norm(p.sku).includes(nq));
  const rx = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  fill('searchResults', hits.length ? hits.map(p => {
    const title = esc(pname(p)).replace(rx, '<mark>$1</mark>');
    const cObj = catById(p.cat);
    return `<a class="search-item" href="#/product/${p.id}"><img src="${p.imgs[0]}" alt="">
      <div><div class="si-title">${title}</div><div class="si-cat">${esc(cObj ? L(cObj) : p.cat)}</div></div>
      <div class="si-price${p.soldout ? ' out' : ''}">${p.soldout ? t('outStock') : fmt(p.price)}</div></a>`;
  }).join('') : `<p class="muted" style="text-align:center;padding:30px">${t('noResults')}</p>`);
});
el('searchClear').addEventListener('click', () => { el('searchInput').value = ''; el('searchInput').dispatchEvent(new Event('input')); el('searchInput').focus(); });

// فورم التقييمات
let rvRating = 5, rvImages = [];
const paintStars = v => $$('#starInput button').forEach(b => b.classList.toggle('on', +b.dataset.v <= v));
const rvPreviewHTML = () => rvImages.map((s, i) => `<div class="photo-preview"><img src="${s}" alt=""><button type="button" data-rmrv="${i}">✕</button></div>`).join('');
paintStars(5);
el('starInput').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { rvRating = +b.dataset.v; paintStars(rvRating); } });
el('rvText').addEventListener('input', e => el('rvCount').textContent = e.target.value.length);
el('rvPhotos').addEventListener('change', async e => {
  const files = [...e.target.files];
  for (const f of files) {
    if (rvImages.length >= 3) { toast(t('photoMax')); break; }
    if (!isImageFile(f)) { toast(t('photoType')); continue; }
    try { rvImages.push(await prepImage(f, 'review', 900, 0.75)); } catch { toast(t('proofRead')); }
  }
  e.target.value = '';
  fill('rvPreviews', rvPreviewHTML());
});
el('rvPreviews').addEventListener('click', e => {
  const b = e.target.closest('[data-rmrv]');
  if (b) { rvImages.splice(+b.dataset.rmrv, 1); fill('rvPreviews', rvPreviewHTML()); }
});

const reviewFormEl = el('reviewForm');
if (reviewFormEl) {
  reviewFormEl.addEventListener('submit', async e => {
    e.preventDefault();
    const name = el('rvName') ? el('rvName').value.trim() : '';
    const phone = el('rvPhone') ? el('rvPhone').value.trim() : '';
    const text = el('rvText') ? el('rvText').value.trim() : '';
    const err = el('rvError');
    if (err) err.hidden = true;

    if (!name || !phone) {
      if (err) { err.textContent = t('fillReq'); err.hidden = false; }
      return;
    }
    if (!PHONE_RE.test(phone.replace(/\s/g, ''))) {
      if (err) { err.textContent = t('badPhone'); err.hidden = false; }
      return;
    }

    if (SERVER) {
      const sbtn = reviewFormEl.querySelector('[type=submit]'); if (sbtn) sbtn.disabled = true;
      let r = null; try { r = await api('add_review', { name, phone, rating: rvRating, text, photos: [...rvImages] }); } catch {}
      if (sbtn) sbtn.disabled = false;
      if (!r || !r.ok) { toast((r && r.msg) || 'تعذر إرسال الرأي، جربي تاني'); return; }
      SHARED.reviews = r.reviews; reviews = r.reviews;
    } else {
      const saved = store.get('reviews', SEED_REVIEWS);
      const currentList = Array.isArray(saved) ? saved : [...SEED_REVIEWS];
      currentList.unshift({
        id: 'rev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name,
        date: new Date().toISOString().slice(0, 10),
        rating: rvRating,
        text,
        photos: [...rvImages],
        mine: !!user
      });
      if (!store.set('reviews', currentList)) { toast('مساحة التخزين اتملت، قلّلي حجم الصور'); return; }
      reviews = currentList;
    }

    reviewFormEl.reset();
    rvImages = []; rvRating = 5; paintStars(5);
    el('rvCount').textContent = '0'; el('rvPreviews').innerHTML = '';

    renderReviews();
    if (typeof window.renderAdminReviewsBox === 'function') window.renderAdminReviewsBox();
    toast(t('reviewThanks'));
  });
}

// المتجر
el('filtersBtn').addEventListener('click', () => openLayer(el('filtersDrawer')));
[1, 2, 3].forEach(n => el('view' + n).addEventListener('click', () => { shopState.cols = n; store.set('shopCols', n); updateShopGrid(); }));
el('loadMoreBtn').addEventListener('click', () => { shopState.shown += CONFIG.pageSize; updateShopGrid(); });
el('fApply').addEventListener('click', () => {
  shopState.sort = el('fSort').value;
  shopState.cats = $$('#fCategories input:checked').map(c => c.value);
  shopState.min = el('fMin').value; shopState.max = el('fMax').value;
  shopState.inStock = el('fInStock').checked; shopState.onSale = el('fOnSale').checked; shopState.newOnly = el('fNewOnly').checked;
  closeLayers(); updateShopGrid();
});
el('fReset').addEventListener('click', () => {
  shopState = { ...shopState, sort: 'newest', cats: [], min: '', max: '', inStock: false, onSale: false, newOnly: false };
  $$('#fCategories input').forEach(c => c.checked = false);
  el('fMin').value = el('fMax').value = ''; el('fInStock').checked = el('fOnSale').checked = el('fNewOnly').checked = false;
  el('fSort').value = 'newest'; closeLayers(); updateShopGrid();
});

// صفحة المنتج
// سحب الشريط بالماوس (على الموبايل بيتسحب بالإصبع عادي)
(function () {
  const sc = el('galleryThumbs'); let down = false, moved = false, x0 = 0, l0 = 0;
  sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; l0 = sc.scrollLeft; });
  sc.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) { moved = true; sc.scrollLeft = l0 - dx; } });
  window.addEventListener('pointerup', () => { down = false; });
  sc.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
})();
// سحب شريط الدرجات بالماوس (على الموبايل بالإصبع عادي)
(function () {
  let sc = null, moved = false, x0 = 0, l0 = 0;
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; const t = e.target.closest('.opt-values'); if (!t) return; sc = t; moved = false; x0 = e.clientX; l0 = t.scrollLeft; });
  document.addEventListener('pointermove', e => { if (!sc) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) { moved = true; sc.scrollLeft = l0 - dx; } });
  window.addEventListener('pointerup', () => { sc = null; });
  document.addEventListener('click', e => { if (moved && e.target.closest('.opt-values')) { e.stopPropagation(); e.preventDefault(); } moved = false; }, true);
})();
// اختيار صورة مصغّرة: تظهر كبيرة وتتوسّط في الشريط
function pickGalleryImage(src) {
  el('galleryMain').src = src;
  let hit = null;
  $$('.gallery-thumb').forEach(x => { const on = x.dataset.thumb === src; x.classList.toggle('active', on); if (on && !hit) hit = x; });
  if (hit) hit.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}
el('galleryThumbs').addEventListener('click', e => {
  const b = e.target.closest('[data-thumb]');
  if (b) pickGalleryImage(b.dataset.thumb);
});
el('pOptions').addEventListener('click', e => {
  const c = e.target.closest('[data-optk]');
  if (c && !c.disabled) {
    curOpts[c.dataset.optk] = c.dataset.optv;
    $$(`[data-optk="${c.dataset.optk}"]`, el('pOptions')).forEach(x => x.classList.toggle('active', x === c));
    if (c.dataset.optimg) pickGalleryImage(c.dataset.optimg);
    c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    updateProductPriceBox();
  }
});
el('qtyMinus').addEventListener('click', () => { if (curQty > 1) { curQty--; el('qtyVal').textContent = curQty; updateProductPriceBox(); } });
el('qtyPlus').addEventListener('click', () => {
  const lim = stockLimitFor(curProd, curOpts);
  if (lim != null && curQty >= lim) { toast(limitMsg(lim)); return; }
  curQty++; el('qtyVal').textContent = curQty; updateProductPriceBox();
});
const handleAddCurrent = () => {
  if (!curProd) return;
  if (curProd.options && curProd.options.some(g => !curOpts[g.k])) { toast(t('pickOpts')); return; }
  addToCart(curProd.id, curQty, { ...curOpts });
};
el('addToCartBtn').addEventListener('click', handleAddCurrent);
el('stickyAddBtn').addEventListener('click', handleAddCurrent);
el('favBtn').addEventListener('click', () => {
  if (!curProd) return;
  const i = favs.indexOf(curProd.id);
  if (i >= 0) { favs.splice(i, 1); el('favBtn').textContent = '🤍'; toast(t('unfav')); }
  else { favs.push(curProd.id); el('favBtn').textContent = '❤️'; toast(t('fav')); }
  store.set('favs', favs);
});
el('shareBtn').addEventListener('click', async () => {
  const url = location.href;
  if (navigator.share) { try { await navigator.share({ title: pname(curProd), url }); return; } catch {} }
  navigator.clipboard?.writeText(url); toast(t('linkCopied'));
});
window.addEventListener('scroll', () => {
  if (el('page-product').hidden) return;
  const r = el('addToCartBtn').getBoundingClientRect();
  el('stickyBuy').classList.toggle('show', r.bottom < 0);
}, { passive: true });

// مودال الاختيارات
let modalProd = null, modalQty = 1, modalOpts = {};
function openOptionsModal(id) {
  const p = prodById(id); if (!p) return;
  modalProd = p; modalQty = 1; modalOpts = {};
  if (p.options) {
    p.options.forEach(g => {
      const firstAvail = g.values.find(v => !v[4]) || g.values[0];
      if (firstAvail) modalOpts[g.k] = firstAvail[0];
    });
  }
  el('omTitle').textContent = pname(p);
  el('omPrice').textContent = fmt(unitPriceOf(p, modalOpts));
  el('omQty').textContent = '1';
  fill('omOptions', renderOptionsHTML(p, modalOpts));
  openLayer(el('optionsModal'));
}
el('omOptions').addEventListener('click', e => {
  const c = e.target.closest('[data-optk]');
  if (c && !c.disabled) {
    modalOpts[c.dataset.optk] = c.dataset.optv;
    $$(`[data-optk="${c.dataset.optk}"]`, el('omOptions')).forEach(x => x.classList.toggle('active', x === c));
    el('omPrice').textContent = fmt(unitPriceOf(modalProd, modalOpts));
    const lim = stockLimitFor(modalProd, modalOpts);
    if (lim != null && modalQty > Math.max(1, lim)) { modalQty = Math.max(1, lim); el('omQty').textContent = modalQty; }
  }
});
el('omMinus').addEventListener('click', () => { if (modalQty > 1) el('omQty').textContent = --modalQty; });
el('omPlus').addEventListener('click', () => {
  const lim = stockLimitFor(modalProd, modalOpts);
  if (lim != null && modalQty >= lim) { toast(limitMsg(lim)); return; }
  el('omQty').textContent = ++modalQty;
});
el('omAdd').addEventListener('click', () => {
  if (modalProd.options && modalProd.options.some(g => !modalOpts[g.k])) { toast(t('pickOpts')); return; }
  addToCart(modalProd.id, modalQty, { ...modalOpts }); closeLayers();
});

// السلة
el('cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-cqty]');
  if (q) {
    const i = +q.dataset.cqty, d = +q.dataset.d;
    const lim = stockLimitFor(prodById(cart[i].id), cart[i].opts);
    if (d > 0 && lim != null && cart[i].qty >= lim) { toast(limitMsg(lim)); return; }
    cart[i].qty += d; if (cart[i].qty <= 0) cart.splice(i, 1); saveCart(); renderCart();
  }
  const r = e.target.closest('[data-crem]');
  if (r) { cart.splice(+r.dataset.crem, 1); saveCart(); renderCart(); }
});
el('cartActionsBtn').addEventListener('click', () => el('cartActionsMenu').hidden = !el('cartActionsMenu').hidden);
el('shareCartBtn').addEventListener('click', () => {
  const code = btoa(encodeURIComponent(JSON.stringify(cart.map(i => [i.id, i.qty, i.opts]))));
  const url = `${location.origin}${location.pathname}#/cart?import=${code}`;
  navigator.clipboard?.writeText(url); toast(t('linkCopied'));
});
el('exportCartBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(cart, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'leyla-cart.json'; a.click();
});
[el('importCartBtn'), el('importCartBtn2')].forEach(b => { if (b) b.addEventListener('click', () => el('importCartFile').click()); });
el('importCartFile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const arr = JSON.parse(await f.text());
    if (!Array.isArray(arr)) throw 0;
    arr.forEach(i => { if (i && prodById(i.id)) addToCart(i.id, Math.max(1, +i.qty || 1), i.opts || {}); });
    renderCart(); toast(t('cartImported'));
  } catch { toast(t('cartImportErr')); }
  e.target.value = '';
});

// الحساب وتسجيل الدخول (يتعرف تلقائيًا على إيميل وباسورد المالكة)
$$('[data-tab]').forEach(b => b.addEventListener('click', () => {
  $$('[data-tab]').forEach(x => x.classList.remove('active')); b.classList.add('active');
  el('signinForm').hidden = b.dataset.tab !== 'signin'; el('signupForm').hidden = b.dataset.tab !== 'signup';
}));
// الإيميل مسجل قبل كده: نحوّلها لتبويب تسجيل الدخول والإيميل جاهز
function gotoSignin(email, msg) {
  const tab = document.querySelector('[data-tab="signin"]'); if (tab) tab.click();
  if (el('siEmail')) el('siEmail').value = email;
  const e = el('siError'); if (e) { e.textContent = msg; e.hidden = false; }
  if (el('siPass')) el('siPass').focus();
}
el('googleBtn').addEventListener('click', () => {
  if (!SERVER || !GOOGLE_CLIENT_ID) return toast(t('googleSoon'));
  if (!gTokenClient) { loadGsi(); return toast(tr('استني ثانية وجربي تاني', 'One moment, then try again')); }
  gTokenClient.requestAccessToken({ prompt: 'select_account' });     // لازم يتنادى مباشرة من الضغطة
});
el('forgotLink').addEventListener('click', e => { e.preventDefault(); toast(t('forgotSoon')); });

el('signupForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = el('suName').value.trim(), email = el('suEmail').value.trim().toLowerCase(), phone = el('suPhone').value.trim(), pass = el('suPass').value;
  const err = el('suError'); err.hidden = true;
  if (!name || !email || !phone || !pass) { err.textContent = t('fillReq'); err.hidden = false; return; }
  if (pass.length < 6) { err.textContent = t('passMin'); err.hidden = false; return; }
  if (SERVER) {
    let sr = null; try { sr = await api('signup', { name, email, phone, pass }); } catch {}
    if (sr && sr.ok && sr.user) { afterAuth(sr.user); return; }
    if (sr && sr.error === 'exists') { gotoSignin(email, t('userExists') + ' — ' + tr('سجّلي دخول بنفس الإيميل', 'please sign in with this email')); return; }
    err.textContent = ((sr && sr.msg) || tr('تعذر إنشاء الحساب، جربي تاني', 'Could not create the account, please try again'));
    err.hidden = false; return;
  }
  const users = store.get('users', []);
  if (users.some(u => u.email === email)) { gotoSignin(email, t('userExists') + ' — ' + tr('سجّلي دخول بنفس الإيميل', 'please sign in with this email')); return; }
  const u = { name, email, phone, pass: await sha(pass) };
  users.push(u); store.set('users', users);
  user = { name, email, phone }; store.set('user', user); el('signInLink').hidden = true; renderTopCatBar();
  toast(t('signedIn')); location.hash = '#/account';
});

el('signinForm').addEventListener('submit', async e => {
  e.preventDefault();
  const email = el('siEmail').value.trim().toLowerCase(), pass = el('siPass').value;
  const err = el('siError'); err.hidden = true;

  if (SERVER) {
    let lr = null; try { lr = await api('signin', { email, pass }); } catch {}
    if (lr && lr.ok && lr.admin) {
      sessionStorage.setItem('leyla_admin_ok', '1');
      el('siPass').value = '';
      try { await refreshAdminData(); } catch {}
      enterAdminMode();
      return;
    }
    if (lr && lr.ok && lr.user) { el('siPass').value = ''; afterAuth(lr.user); return; }
    if (lr && lr.error === 'rate') { err.textContent = 'محاولات كتير، جربي بعد شوية'; err.hidden = false; return; }
    err.textContent = lr && lr.error === 'google'
      ? tr('الحساب ده مسجّل بجوجل، اضغطي "المتابعة بحساب Google"', 'This account uses Google — tap "Continue with Google"')
      : t('badCreds');
    err.hidden = false; return;
  } else {
    await ensureDefaultOwner();
    const adminAcc = store.get('admin', null);
    if (adminAcc && await ownerEmailMatches(adminAcc, email) && adminAcc.hash === await adminSha(pass)) {
      sessionStorage.setItem('leyla_admin_ok', '1');
      el('siPass').value = '';
      enterAdminMode();
      return;
    }
  }

  const u = store.get('users', []).find(x => x.email === email);
  if (!u || u.pass !== await sha(pass)) { err.textContent = t('badCreds'); err.hidden = false; return; }
  user = { name: u.name, email: u.email, phone: u.phone }; store.set('user', user); el('signInLink').hidden = true; renderTopCatBar();
  toast(t('signedIn')); location.hash = '#/account';
});

el('signOutBtn').addEventListener('click', () => {
  if (SERVER) { api('user_logout', {}).catch(() => {}); orders = []; store.set('orders', []); }   // طلباتها بتفضل على حسابها
  user = null; store.set('user', null); el('signInLink').hidden = false; try { renderTopCatBar(); } catch {} toast(t('signedOut')); location.hash = '#/'; });


el('accProfileForm').addEventListener('submit', async e => {
  e.preventDefault();
  const err = el('acProfileErr'); err.hidden = true; el('acProfileMsg').hidden = true;
  const name = el('acName').value.trim(), phone = el('acPhone').value.replace(/\s/g, '');
  if (!name) { err.textContent = t('fillReq'); err.hidden = false; return; }
  if (phone && !PHONE_RE.test(phone)) { err.textContent = tr('رقم الهاتف غير صحيح', 'Invalid phone number'); err.hidden = false; return; }
  let r = null; try { r = await api('update_profile', { name, phone }); } catch {}
  if (r && r.ok && r.user) { user = r.user; store.set('user', user); renderAccount(); flashMsg('acProfileMsg', tr('تم الحفظ ✓', 'Saved ✓')); }
  else { err.textContent = (r && r.msg) || tr('تعذر الحفظ، جربي تاني', 'Could not save, try again'); err.hidden = false; }
});

el('accAddrForm').addEventListener('submit', async e => {
  e.preventDefault();
  const err = el('adErr'); err.hidden = true; el('adMsg').hidden = true;
  const saved = { gov: el('adGov').value };
  Object.entries(AD_FIELDS).forEach(([id, k]) => { saved[k] = el(id).value.trim(); });
  for (const k of ['phone', 'phone2', 'senderWallet']) {
    saved[k] = (saved[k] || '').replace(/\s/g, '');
    if (saved[k] && !PHONE_RE.test(saved[k])) { err.textContent = tr('رقم الهاتف غير صحيح', 'Invalid phone number'); err.hidden = false; return; }
  }
  let r = null; try { r = await api('update_profile', { saved }); } catch {}
  if (r && r.ok && r.user) { user = r.user; store.set('user', user); renderAccount(); flashMsg('adMsg', tr('تم حفظ العنوان ✓ وهيتعبّى لوحده في الطلبات الجاية', 'Address saved ✓ — it will be filled in automatically at checkout')); }
  else { err.textContent = (r && r.msg) || tr('تعذر الحفظ، جربي تاني', 'Could not save, try again'); err.hidden = false; }
});

/* ═════════════ قسم 36: إتمام الطلب (توصيل فقط) والدفع وإثبات التحويل ═════════════ */
let shipData = null;

// كل خانات الموافقة = أي checkbox بكلاس consent-check في الـ HTML
function getActiveAgreements() { return $$('.consent-check'); }
function areAllAgreementsChecked() { return getActiveAgreements().every(n => n.checked); }

function syncPayBtnState() {
  const payBtn = el('payBtn');
  if (!payBtn) return;
  payBtn.disabled = !areAllAgreementsChecked();
}

// عرض سعر الشحن للمحافظة المختارة (للمعلومة فقط — بيتدفع للمندوب)
function updateGovernorateShippingNotice() {
  const govSelect = el('shGov');
  const priceEl = el('currentShippingPrice');
  if (!govSelect || !priceEl) return;
  const v = govShipping(govSelect.value);
  if (typeof v === 'number') priceEl.textContent = lang === 'ar' ? `${v} جنيه (تُدفع للمندوب)` : `${v} EGP (paid to the courier)`;
  else if (typeof v === 'string') priceEl.textContent = t('noDelivery');
  else priceEl.textContent = lang === 'ar' ? 'يُحدَّد حسب المحافظة / المندوب' : 'Depends on governorate / courier';
}

// الخطوة 1: بيانات الشحن (الإلزامي: الاسم، المحافظة، المنطقة، الشارع، رقم الواتساب)
const shippingFormEl = el('shippingForm');
if (shippingFormEl) {
  shippingFormEl.addEventListener('submit', e => {
    e.preventDefault();
    const req = ['shName', 'shGov', 'shArea', 'shStreet', 'shPhone', 'shPhone2'];
    const err = el('shError');
    if (err) err.hidden = true;
    const fail = msg => { if (err) { err.textContent = msg; err.hidden = false; } };

    if (req.some(id => !el(id) || !el(id).value.trim())) return fail(t('fillReq'));
    if (!PHONE_RE.test(el('shPhone').value.replace(/\s/g, ''))) return fail(t('badPhone'));
    const p2 = el('shPhone2') ? el('shPhone2').value.trim() : '';
    if (!PHONE_RE.test(p2.replace(/\s/g, ''))) return fail(t('badPhone'));
    if (typeof govShipping(el('shGov').value) === 'string') return fail(t('noDelivery'));

    const val = id => (el(id) ? el(id).value.trim() : '');
    shipData = {
      name: val('shName'), area: val('shArea'), district: val('shDistrict'), street: val('shStreet'),
      building: val('shBuilding'), floor: val('shFloor'), apt: val('shApt'),
      gov: el('shGov').value, country: 'Egypt',
      phone: val('shPhone'), phone2: p2,
      fulfillment: 'delivery'
    };

    // حفظ البيانات كملف جديد (لحد 5 ملفات) — تقدر تستدعيه أو تحذفه من الأزرار فوق الفورم
    saveShipping({ ...shipData, senderWallet: val('senderWallet') });
    renderProfilesBar();

    el('shippingForm').hidden = true;
    if (el('reviewStep')) el('reviewStep').hidden = false;
    if (el('stepDot1')) el('stepDot1').className = 'step done';
    if (el('stepDot2')) el('stepDot2').className = 'step active';

    updateCheckoutSummary();
    syncPayBtnState();
    window.scrollTo(0, 0);
  });
}

const backToShippingEl = el('backToShipping');
if (backToShippingEl) {
  backToShippingEl.addEventListener('click', () => {
    if (el('shippingForm')) el('shippingForm').hidden = false;
    if (el('reviewStep')) el('reviewStep').hidden = true;
    if (el('stepDot1')) el('stepDot1').className = 'step active';
    if (el('stepDot2')) el('stepDot2').className = 'step';
    if (el('payBtn')) el('payBtn').disabled = true;
  });
}

getActiveAgreements().forEach(checkbox => checkbox.addEventListener('change', syncPayBtnState));

$$('input[name="payMethod"]').forEach(r => {
  r.addEventListener('change', () => {
    updateCheckoutSummary();
    if (el('reviewStep') && !el('reviewStep').hidden) syncPayBtnState();
  });
});

if (el('shGov')) el('shGov').addEventListener('change', () => { updateGovernorateShippingNotice(); updateCheckoutSummary(); });

// كود الخصم (اختياري)
const promoApplyEl = el('promoApply');
if (promoApplyEl) {
  promoApplyEl.addEventListener('click', async () => {
    const code = (el('promoInput').value || '').trim().toUpperCase();
    if (!code) {
      if (promoApplied) toast(t('promoCleared'));
      promoApplied = null; updateCheckoutSummary(); return;
    }
    let rule = null;
    if (SERVER) { try { const pr = await api('promo', { code }); if (pr && pr.ok) rule = pr.rule; } catch {} }
    else rule = getPromo(code);
    if (!rule || rule.active === false) { promoApplied = null; updateCheckoutSummary(); toast(t('promoBad')); return; }
    if (rule.minOrder && cartSubtotal() < +rule.minOrder) { promoApplied = null; updateCheckoutSummary(); toast(`${t('promoMin')} ${fmt(rule.minOrder)}`); return; }
    if (promoEligibleSubtotal(rule) <= 0) { promoApplied = null; updateCheckoutSummary(); toast(t('promoNA')); return; }
    promoApplied = { code, rule };
    updateCheckoutSummary();
    toast(`${t('promoOk')} (-${fmt(promoDiscount(cartSubtotal()))})`);
  });
}

function finalizeOrder(order) {
  orders.unshift(order);
  if (SERVER && user && !user.saved && order.address) {      // أول طلب: العنوان اتحفظ في حسابها (السيرفر عمل كده كمان)
    user.saved = { ...order.address, senderWallet: order.senderWallet || '' };
    if (!user.phone) user.phone = order.address.phone || '';
    store.set('user', user);
  }
  if (!store.set('orders', orders)) {
    // لو المساحة اتملت: نحفظ الطلب بدون صورة التحويل (الصورة اتبعتت بالفعل)
    delete order.proof; delete order.proofImages;
    store.set('orders', orders);
  }
  cart = [];
  saveCart();
  pendingOrder = null;
  promoApplied = null;
  if (el('promoInput')) el('promoInput').value = '';
  sessionStorage.removeItem('leyla_pending');
  clearProofPreview();
  location.hash = `#/thanks?id=${order.id}`;
}

// تفريغ خانة الملاحظة بعد إرسال الطلب
function clearDetails() {
  if (el('orderNotes')) el('orderNotes').value = '';
}

// معاينة صورة إثبات التحويل بعد اختيارها (وتتمسح بعد الطلب)
// صور إثبات التحويل: لحد 5 صور (معاينة + حذف صورة صورة)
const MAX_PROOF = 5;
let proofFiles = [], proofUrls = [];
const proofLimitMsg = () => lang === 'ar' ? `أقصى عدد 5 صور لإثبات التحويل` : 'You can upload up to 5 proof images';
function renderProofPreview() {
  const inp = el('transferScreenshot'); if (!inp) return;
  let box = el('proofPreview');
  if (!box) {
    box = document.createElement('div'); box.id = 'proofPreview';
    (inp.closest('label') || inp).insertAdjacentElement('afterend', box);
  }
  box.className = 'proof-preview';
  proofUrls.forEach(u => URL.revokeObjectURL(u)); proofUrls = [];
  box.innerHTML = '';
  proofFiles.forEach((f, i) => {
    const u = URL.createObjectURL(f); proofUrls.push(u);
    const d = document.createElement('div'); d.className = 'dp';
    const im = document.createElement('img'); im.src = u; im.alt = '';
    const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'remove');
    x.addEventListener('click', () => { proofFiles.splice(i, 1); renderProofPreview(); });
    d.append(im, x); box.appendChild(d);
  });
  if (proofFiles.length) {
    const cnt = document.createElement('small'); cnt.className = 'proof-count'; cnt.textContent = `${proofFiles.length} / ${MAX_PROOF}`;
    box.appendChild(cnt);
  }
}
function clearProofPreview() {
  clearDetails();
  proofFiles = [];
  const inp = el('transferScreenshot'); if (inp) inp.value = '';
  renderProofPreview();
}
const proofInputEl = el('transferScreenshot');
if (proofInputEl) {
  proofInputEl.addEventListener('change', () => {
    const picked = [...(proofInputEl.files || [])];
    proofInputEl.value = '';
    picked.forEach(f => {
      if (!isImageFile(f)) { toast(t('needProof')); return; }
      if (proofFiles.length >= MAX_PROOF) { toast(proofLimitMsg()); return; }
      proofFiles.push(f);
    });
    renderProofPreview();
  });
}

// تأكيد الطلب: التحقق من رقم المحفظة وصورة التحويل → ضغط الصورة → الإشعار → صفحة الشكر
const payBtnEl = el('payBtn');
if (payBtnEl) {
  payBtnEl.addEventListener('click', async () => {
    const payError = el('payError');
    const fail = msg => { if (payError) { payError.textContent = msg; payError.hidden = false; } };
    if (payError) payError.hidden = true;

    if (!areAllAgreementsChecked()) return fail(t('agreeAll'));
    if (!shipData) { location.hash = '#/checkout'; return; }

    const wallet = (el('senderWallet') ? el('senderWallet').value : '').trim();
    if (!PHONE_RE.test(wallet.replace(/\s/g, ''))) return fail(t('needWallet'));

    if (!proofFiles.length) return fail(t('needProof'));

    const oldLabel = payBtnEl.textContent;
    payBtnEl.disabled = true; payBtnEl.textContent = t('sending');

    let proof = '', proofImages = [];
    try {
      const imgs = [];
      for (const f of proofFiles.slice(0, MAX_PROOF)) {
        payBtnEl.textContent = `${t('sending')} ${imgs.length + 1}/${Math.min(proofFiles.length, MAX_PROOF)}`;
        imgs.push(await prepImage(f, 'proof', 1000, 0.7));
      }
      proof = imgs[0]; proofImages = imgs.slice(1);
    }
    catch { payBtnEl.disabled = false; payBtnEl.textContent = oldLabel; return fail(t('proofRead')); }

    const detailImages = [];   // رفع صور التفاصيل اتشال من صفحة الدفع
    const notes = (el('orderNotes') ? el('orderNotes').value : '').trim().slice(0, 300);

    const sub = cartSubtotal();
    const discount = promoDiscount(sub);
    const total = Math.max(0, sub - discount);
    const methodEl = $('input[name="payMethod"]:checked');
    const method = methodEl ? methodEl.value : 'instapay';
    const fee = currentShippingFee();
    const id = Math.random().toString(36).slice(2, 9).toUpperCase();

    const order = {
      id,
      createdAt: new Date().toISOString(),
      expectedAt: new Date(Date.now() + 8 * 864e5).toISOString(),
      status: 'pending',
      payMethod: method,
      payOption: 'full',
      payStatus: 'pending',
      fulfillment: 'delivery',
      address: shipData,
      senderWallet: wallet,
      proof,
      proofImages,
      notes,
      detailImages,
      promo: promoApplied ? promoApplied.code : '',
      discount,
      items: cartLines().map(i => ({
        id: i.id,
        name: pname(i.p),
        qty: i.qty,
        price: unitPriceOf(i.p, i.opts),
        opts: i.opts,
        variant: optsText(i.p, i.opts, 'ar')       // الدرجة / الحجم بالعربي للإشعار
      })),
      subtotal: sub,
      shipping: fee || 0,      // للمعلومة فقط — بيتدفع للمندوب عند الاستلام
      total,                   // المطلوب تحويله = قيمة الأوردر فقط
      grandTotal: total + (fee || 0),   // الإجمالي شامل الشحن
      dueNow: total
    };

    saveShipping({ ...shipData, senderWallet: wallet });

    // الموقع بيبعت الإشعار بنفسه عبر بوت التليجرام (قسم 15)، ولو مش متظبط وفعّلتي openWhatsAppFallback بنفتح واتساب برسالة جاهزة
    if (SERVER) {
      // السيرفر بيحفظ الطلب وبيبعت إشعار تليجرام بنفسه
      let sr = null; try { sr = await api('submit_order', { order }); } catch {}
      if (!sr || !sr.ok) {
        payBtnEl.disabled = false; payBtnEl.textContent = oldLabel;
        return fail((sr && sr.msg) || 'تعذر إرسال الطلب، اتأكدي من النت وجربي تاني');
      }
      order.id = sr.id || order.id; order.createdAt = sr.createdAt || order.createdAt;
    } else {
      const via = await sendOrderNotification(order);
      if (via === 'none' && NOTIFY.openWhatsAppFallback) {
        try { window.open(orderWaUrl(order), '_blank'); } catch {}
      }
    }
    finalizeOrder(order);
  });
}

// بوابة الدفع القديمة (غير مستخدمة حاليًا) — آمنة لو العناصر مش موجودة
el('payDetailsBtn')?.addEventListener('click', () => { const d = el('payDetails'); if (d) d.hidden = !d.hidden; });
$$('[data-paytab]').forEach(b => b.addEventListener('click', () => {
  $$('[data-paytab]').forEach(x => x.classList.remove('active')); b.classList.add('active');
  if (el('payCardForm')) el('payCardForm').hidden = b.dataset.paytab !== 'card';
  if (el('payWalletForm')) el('payWalletForm').hidden = b.dataset.paytab !== 'wallet';
}));
el('cardNum')?.addEventListener('input', e => e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim());
el('cardExp')?.addEventListener('input', e => { let v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); e.target.value = v; });
el('payCardForm')?.addEventListener('submit', e => {
  e.preventDefault();
  if (el('cardNum').value.replace(/\s/g, '').length < 13 || el('cardExp').value.length < 5 || el('cardCvv').value.length < 3) { toast(t('badCard')); return; }
  if (pendingOrder) finalizeOrder(pendingOrder);
});
el('payWalletForm')?.addEventListener('submit', e => {
  e.preventDefault();
  if (!/^1[0125]\d{8}$/.test(el('walletNum').value.replace(/\s/g, ''))) { toast(t('badWallet')); return; }
  if (pendingOrder) finalizeOrder(pendingOrder);
});

/* ═════════════ قسم 37: صفحة طلباتي (أحداث) ═════════════ */
el('orderSearch').addEventListener('input', renderOrders);
el('orderFiltersBtn').addEventListener('click', () => openLayer(el('orderFiltersDrawer')));
el('ordersViewToggle').addEventListener('click', e => {
  const b = e.target.closest('[data-oview]');
  if (b) { ordersView = b.dataset.oview; store.set('ordersView', ordersView); $$('[data-oview]').forEach(x => x.classList.toggle('active', x === b)); renderOrders(); }
});
el('ordersList').addEventListener('click', e => {
  const one = e.target.closest('[data-oview-one]');
  if (one) { el('orderSearch').value = one.dataset.oviewOne; ordersView = 'large'; renderOrders(); }
});
el('ofStartDay').addEventListener('click', () => { const d = new Date().toISOString().slice(0, 10); el('ofFrom').value = d + 'T00:00'; });
el('ofEndDay').addEventListener('click', () => { const d = new Date().toISOString().slice(0, 10); el('ofTo').value = d + 'T23:59'; });
el('ofApply').addEventListener('click', () => { closeLayers(); renderOrders(); });
el('ofReset').addEventListener('click', () => {
  el('ofSort').value = 'newest'; $$('#ofStatuses input, #ofPayStatuses input').forEach(c => c.checked = false);
  el('ofFulfill').value = el('ofFrom').value = el('ofTo').value = el('ofGov').value = el('ofArea').value = el('ofDistrict').value = '';
  closeLayers(); renderOrders();
});
/* ═════════════ قسم 38: منطق لوحة إدارة المنتجات (للمالكة فقط) ═════════════ */
let adminInitialized = false;

function initAdminPanel() {
  const ORDER_STAGE_LIST = [
    { key: 'processing', label: 'قيد التجهيز', color: '#f59e0b' },
    { key: 'confirmed', label: 'تم التأكيد', color: '#3b82f6' },
    { key: 'shipped', label: 'تم الشحن', color: '#8b5cf6' },
    { key: 'out_for_delivery', label: 'خرج للتوصيل', color: '#ec4899' },
    { key: 'delivered', label: 'تم التسليم', color: '#10b981' }
  ];

  const CATS = CATEGORIES.map(c => ({
    id: c.id,
    ar: c.ar,
    en: c.en,
    subs: c.subs ? c.subs.filter(s => s.id !== 'all').map(s => [s.id, s.ar]) : null
  }));
  const admCatById = id => CATS.find(c => c.id === id);
  const catLabel = id => (admCatById(id) ? admCatById(id).ar : id);
  const subLabel = (cid, sid) => { const c = admCatById(cid), s = c && c.subs && c.subs.find(x => x[0] === sid); return s ? s[1] : ''; };
  const showErr = (id, msg) => { const n = el(id); if (n) { n.textContent = msg || ''; n.hidden = !msg; } };

  function confirmBox(msg, okText = 'تأكيد') {
    return new Promise(res => {
      el('cfMsg').textContent = msg; el('cfOk').textContent = okText;
      const m = el('confirmModal'); m.classList.add('open');
      const done = v => { m.classList.remove('open'); el('cfOk').onclick = el('cfNo').onclick = null; res(v); };
      el('cfOk').onclick = () => done(true); el('cfNo').onclick = () => done(false);
    });
  }

  let products = store.get('products', []);
  if (!Array.isArray(products)) products = [];

  function persist() {
    if (!store.set('products', products)) {
      alert('مساحة التخزين في المتصفح اتملت. قلّلي عدد/حجم الصور أو استخدمي روابط صور بدل الرفع من الجهاز.');
      products = store.get('products', []); return false;
    }
    rebuildStoreProducts();
    return true;
  }

  function priceHTML(a) {
    if (a.type === 'sizes' && a.sizes && a.sizes.length) {
      const v = a.sizes.map(s => effOf(s).p), mn = Math.min(...v), mx = Math.max(...v);
      return mn === mx ? `${mn} جنيه` : `${mn} – ${mx} جنيه`;
    }
    const e = effOf(a); return e.old ? `${e.p} <s>${e.old}</s> جنيه` : `${e.p} جنيه`;
  }

  function fillCatFilter() {
    el('fCat').innerHTML = '<option value="">كل الأقسام</option>' + CATS.map(c => `<option value="${c.id}">${esc(c.ar)} · ${esc(c.en)}</option>`).join('');
  }

  // قايمة المنتجات في اللوحة: كل المنتجات بتظهر دايمًا (جديد/خصم مش شرط)،
  // ولو اخترتي قسم من الفلتر بيظهر كل منتج اتحط فيه، وقسم "عروض" بيشمل كمان أي منتج عليه خصم
  function filtered() {
    const q = norm(el('fSearch').value.trim()), c = el('fCat').value, s = el('fStock').value;
    return products.slice().reverse().filter(a => {
      if (q && !(norm(a.nameAr).includes(q) || norm(a.nameEn).includes(q) || norm(a.sku).includes(q))) return false;
      if (c && a.cat !== c && !(c === 'offers' && effOf(a).old > 0)) return false;
      if (s === 'in' && isAdminSoldOut(a)) return false;
      if (s === 'out' && !isAdminSoldOut(a)) return false;
      if (s === 'hidden' && !a.hidden) return false;
      return true;
    });
  }

  function rowHTML(a) {
    const so = isAdminSoldOut(a);
    return `<div class="ap-row${a.hidden ? ' is-hidden' : ''}">
      <img src="${esc((a.images && a.images[0]) || '')}" alt="" onerror="this.style.visibility='hidden'">
      <div class="ap-info"><div class="ap-name">${esc(a.nameAr || a.nameEn)}</div>
        ${a.nameAr && a.nameEn ? `<div class="ap-name-en">${esc(a.nameEn)}</div>` : ''}
        <div class="ap-sub">${esc(catLabel(a.cat))}${a.sub ? ' › ' + esc(subLabel(a.cat, a.sub)) : ''} • SKU: <span dir="ltr">${esc(a.sku)}</span></div>
        <div class="ap-price">${priceHTML(a)}</div>
        <div class="ap-badges">${so ? '<span class="badge soldout">SOLD OUT</span>' : '<span class="badge new">In Stock</span>'}
          ${a.hidden ? '<span class="badge hide">مخفي</span>' : ''}${a.isNew ? '<span class="badge tag">NEW</span>' : ''}${a.best ? '<span class="badge tag">Best Seller</span>' : ''}
          ${a.type === 'sizes' ? '<span class="badge tag">أحجام</span>' : ''}</div></div>
      <div class="ap-actions">
        <label class="tgl" title="تبديل المخزون"><input type="checkbox" data-act="stock" data-id="${esc(a.id)}"${so ? '' : ' checked'}><span class="trk"></span><span>${so ? 'SOLD OUT' : 'In Stock'}</span></label>
        <button class="btn btn-outline btn-sm" data-act="vis" data-id="${esc(a.id)}">${a.hidden ? '👁 إظهار' : '🙈 إخفاء'}</button>
        <button class="btn btn-outline btn-sm" data-act="edit" data-id="${esc(a.id)}">✎ Edit</button>
        <button class="btn btn-outline btn-sm btn-danger" data-act="del" data-id="${esc(a.id)}">🗑 Delete</button>
      </div></div>`;
  }

  function renderList() {
    products = store.get('products', []);
    if (!Array.isArray(products)) products = [];
    const list = filtered();
    el('prodCount').textContent = `(${products.length})`;
    el('prodList').innerHTML = list.length ? list.map(rowHTML).join('')
      : `<div class="empty-list">${products.length ? 'مفيش منتجات مطابقة للبحث' : 'لسه مفيش منتجات مضافة. اضغطي "+ إضافة منتج" لإضافة أول منتج.'}</div>`;
  }

  function setAdminSection(secName) {
    if (el('listView')) el('listView').hidden = secName !== 'products';
    if (el('formView')) el('formView').hidden = true;
    if (el('admOrdersView')) el('admOrdersView').hidden = secName !== 'orders';
    if (el('admReviewsView')) el('admReviewsView').hidden = secName !== 'reviews';
    if (el('admPromosView')) el('admPromosView').hidden = secName !== 'promos';

    $$('[data-adm-tab]').forEach(btn => {
      const active = btn.dataset.admTab === secName;
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-outline', !active);
    });

    if (secName === 'orders') { renderAdminOrdersList(); if (SERVER) refreshAdminOrders(); }
    if (secName === 'reviews') window.renderAdminReviewsBox && window.renderAdminReviewsBox();
    if (secName === 'promos') { renderPromoCats([]); renderPromos(); }
    window.scrollTo(0, 0);
  }

  // تفاصيل الطلب كاملة زي رسالة التليجرام
  function orderDetailsHTML(o) {
    const a = o.address || {};
    const row = (k, v) => v ? `<div><span style="color:#8a6b75;">${k}:</span> ${v}</div>` : '';
    // صورة المنتج: صورة الدرجة لو مختارة، وإلا الصورة الرئيسية (حتى لو المنتج مخفي دلوقتي)
    const itemImg = i => {
      if (i.img) return i.img;
      const p = prodById(i.id);
      if (p) {
        const shade = p.options && p.options.find(g => g.k === 'shade');
        const sv = shade && i.opts && shade.values.find(v => v[0] === i.opts.shade);
        return (sv && sv[6]) || p.imgs[0] || '';
      }
      const raw = (store.get('products', []) || []).find(x => x.id === i.id);
      return (raw && raw.images && raw.images[0]) || '';
    };
    const items = (o.items || []).map(i => {
      const img = itemImg(i);
      return `<li style="display:flex;gap:10px;align-items:center;margin-bottom:8px;list-style:none;">
        ${img ? `<img class="adm-proof" src="${esc(img)}" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:8px;flex:none;">` : ''}
        <div>${esc(i.name)}${i.variant ? `<br><small>↳ ${esc(i.variant)}</small>` : ''}<br><small>الكمية: ${esc(i.qty)} × ${esc(i.price)} = <b>${esc(i.qty * i.price)}</b> جنيه</small></div></li>`;
    }).join('');
    const addr = [a.street, a.building && ('عمارة ' + a.building), a.floor && ('دور ' + a.floor), a.apt && ('شقة ' + a.apt), a.district, a.area, GOV_AR_BY_EN[a.gov] || a.gov].filter(Boolean).map(esc).join('، ');
    return `<div style="margin-top:10px;font-size:.92rem;line-height:1.9;">
      ${row('الوقت', o.createdAt ? esc(new Date(o.createdAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })) : '')}
      <hr style="border:0;border-top:1px dashed #e7b7c4;margin:6px 0;">
      ${row('الاسم', esc(a.name || ''))}
      ${row('رقم الهاتف الأول', `<span dir="ltr">${esc(a.phone || '')}</span>`)}
      ${row('رقم الواتساب الثاني', a.phone2 ? `<span dir="ltr">${esc(a.phone2)}</span>` : '')}
      ${row('المحافظة', esc(GOV_AR_BY_EN[a.gov] || a.gov || ''))}
      ${row('العنوان', addr)}
      <hr style="border:0;border-top:1px dashed #e7b7c4;margin:6px 0;">
      <b>المنتجات</b>
      <ul style="padding:0;margin:6px 0;">${items}</ul>
      <hr style="border:0;border-top:1px dashed #e7b7c4;margin:6px 0;">
      ${row('إجمالي المنتجات', `${esc(o.subtotal ?? '')} جنيه`)}
      ${o.discount ? row(`خصم (${esc(o.promo)})`, `-${esc(o.discount)} جنيه`) : ''}
      ${row('الشحن', `${o.shipping ? esc(o.shipping) + ' جنيه' : 'يُحدد'} (يُدفع للمندوب)`)}
      ${row('المطلوب تحويله (قيمة الأوردر)', `<b>${esc(o.total)}</b> جنيه`)}
      ${row('الإجمالي شامل الشحن', `<b>${esc(o.grandTotal != null ? o.grandTotal : (+o.total || 0) + (+o.shipping || 0))}</b> جنيه`)}
      <hr style="border:0;border-top:1px dashed #e7b7c4;margin:6px 0;">
      ${row('طريقة الدفع', esc(payLabel(o.payMethod)))}
      ${row('محوَّل من رقم', o.senderWallet ? `<span dir="ltr">${esc(o.senderWallet)}</span>` : '')}
      ${o.notes ? `<hr style="border:0;border-top:1px dashed #e7b7c4;margin:6px 0;"><div><b>ملاحظة:</b></div><div style="white-space:pre-wrap;">${esc(o.notes)}</div>` : ''}
      ${(o.detailImages && o.detailImages.length) ? `<div style="margin-top:6px;"><b>صور التفاصيل (${o.detailImages.length}):</b></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">${o.detailImages.map(u => `<img class="adm-proof" src="${esc(u)}" alt="" style="width:80px;height:80px;object-fit:cover;border-radius:8px;">`).join('')}</div>` : ''}
      ${o.proof ? `<div>صور إثبات التحويل (${1 + (o.proofImages || []).length}):</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">${[o.proof, ...(o.proofImages || [])].map(u => `<img class="adm-proof" src="${esc(u)}" alt="إثبات التحويل" style="width:110px;height:110px;object-fit:cover;border-radius:8px;">`).join('')}</div>` : '<div>صورة إثبات التحويل: غير مرفقة</div>'}
    </div>`;
  }

  function renderAdminOrdersList() {
    const box = el('admOrdersList');
    if (!box) return;

    if (!el('admOrdersSearch')) {
      const inp = document.createElement('input');
      inp.type = 'search';
      inp.id = 'admOrdersSearch';
      inp.placeholder = 'ابحثي بكود الطلب (أو الاسم / الموبايل)';
      inp.setAttribute('dir', 'rtl');
      inp.style.cssText = 'width:100%;max-width:420px;padding:10px 14px;margin:0 0 14px;border:1.5px solid #e7b7c4;border-radius:999px;font:inherit;background:#fff;';
      inp.addEventListener('input', renderAdminOrdersList);
      box.parentNode.insertBefore(inp, box);
    }

    const savedOrders = SERVER ? ADMIN_ORDERS : store.get('orders', orders);
    const all = Array.isArray(savedOrders) ? savedOrders : [];
    const q = norm((el('admOrdersSearch').value || '').trim().replace(/^#/, ''));
    const list = q
      ? all.filter(o => norm(o.id).includes(q)
          || norm(o.address && o.address.name).includes(q)
          || String((o.address && o.address.phone) || '').replace(/\s/g, '').includes(q.replace(/\s/g, '')))
      : all;
    if (el('admOrdersCount')) el('admOrdersCount').textContent = q ? `(${list.length} من ${all.length})` : `(${all.length})`;

    if (!list.length) {
      box.innerHTML = `<div class="empty-list">${q ? 'مفيش طلب مطابق للبحث.' : 'لا توجد طلبات حالياً.'}</div>`;
      return;
    }

    box.innerHTML = list.map(o => {
      const cancelled = o.status === 'cancelled';
      const idx = cancelled ? -1 : Math.max(0, ORDER_STAGE_LIST.findIndex(s => s.key === o.status));
      const active = cancelled ? { key: 'cancelled', label: 'ملغي', color: '#ef4444' } : (ORDER_STAGE_LIST[idx] || ORDER_STAGE_LIST[0]);
      const a = o.address || {};
      const itemsHtml = (o.items || []).map(i => `<li>${esc(i.name)}${i.variant ? ` — ${esc(i.variant)}` : ''} × ${i.qty}</li>`).join('');
      return `
        <article class="card" style="border-right:5px solid ${active.color};margin-bottom:14px;position:relative;">
          <button type="button" title="حذف الطلب" aria-label="حذف الطلب" onclick="window.deleteAdminOrder && window.deleteAdminOrder('${esc(o.id)}')" style="position:absolute;top:8px;left:10px;width:28px;height:28px;border-radius:50%;border:1.5px solid #ef4444;background:#fff;color:#ef4444;font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center;">×</button>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-left:38px;">
            <strong>طلب #${esc(o.id)}</strong>
            <span style="background:${active.color}22;color:${active.color};padding:4px 12px;border-radius:999px;font-weight:700;">${active.label}</span>
          </div>
          ${orderDetailsHTML(o)}
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            ${ORDER_STAGE_LIST.map((st, i) => {
              const reached = i <= idx;
              return `<button type="button" onclick="window.setAdminOrderStage && window.setAdminOrderStage('${esc(o.id)}', ${i})" style="padding:6px 12px;border-radius:999px;border:1.5px solid ${st.color};cursor:pointer;font-weight:600;background:${reached ? st.color : 'transparent'};color:${reached ? '#fff' : st.color};">${st.label}</button>`;
            }).join('')}
            <button type="button" onclick="window.setAdminOrderStage && window.setAdminOrderStage('${esc(o.id)}', 'cancelled')" style="padding:6px 12px;border-radius:999px;border:1.5px solid #ef4444;cursor:pointer;font-weight:600;background:${cancelled ? '#ef4444' : 'transparent'};color:${cancelled ? '#fff' : '#ef4444'};">${cancelled ? 'تم إلغاء الأوردر' : 'إلغاء الأوردر'}</button>
           </div>
        </article>
      `;
    }).join('');
  }

  async function refreshAdminOrders() {
    const r = await api('list_orders').catch(() => null);
    if (r && r.ok) { ADMIN_ORDERS = r.orders; renderAdminOrdersList(); }
  }

  const stageInfo = v => v === 'cancelled' ? { key: 'cancelled', label: 'ملغي' }
    : ORDER_STAGE_LIST[Math.max(0, Math.min(ORDER_STAGE_LIST.length - 1, Number(v)))];

   window.setAdminOrderStage = async function(orderId, stageIdx) {
    const st = stageInfo(stageIdx);
    if (st.key === 'cancelled' && !await confirmBox(`إلغاء الطلب #${orderId}؟ العميلة هتشوف إنه اتلغى.`, 'تم إلغاء الأوردر')) return;
    if (SERVER) {
      const rr = await api('set_order_status', { id: String(orderId), status: st.key }).catch(() => null);
      if (!rr || !rr.ok) { toast('تعذر تحديث حالة الطلب'); return; }
      const oo = ADMIN_ORDERS.find(x => String(x.id) === String(orderId)); if (oo) oo.status = st.key;
    } else {
      const savedOrders = store.get('orders', orders);
      const list = Array.isArray(savedOrders) ? savedOrders : [];
      const idx = list.findIndex(o => String(o.id) === String(orderId));
      if (idx === -1) return;
      list[idx].status = st.key;
      store.set('orders', list);
      orders = list;
    }
    renderAdminOrdersList();
    toast(st.key === 'cancelled' ? 'تم إلغاء الأوردر' : `تم تحديث حالة الطلب #${orderId} إلى: ${st.label}`);
  };
  window.deleteAdminOrder = async function(orderId) {
    if (!await confirmBox(`حذف الطلب #${orderId} نهائيًا؟ مينفعش التراجع.`, 'حذف')) return;
    if (SERVER) {
      const rr = await api('delete_order', { id: String(orderId) }).catch(() => null);
      if (!rr || !rr.ok) { toast('تعذر حذف الطلب'); return; }
      ADMIN_ORDERS = ADMIN_ORDERS.filter(x => String(x.id) !== String(orderId));
    } else {
      const list = (store.get('orders', orders) || []).filter(x => String(x.id) !== String(orderId));
      store.set('orders', list);
      orders = list;
    }
    renderAdminOrdersList();
    toast('تم حذف الطلب');
  };

  function getReviewsArray() {
    const saved = store.get('reviews', null);
    if (Array.isArray(saved)) return saved;
    return Array.isArray(reviews) ? reviews : [...SEED_REVIEWS];
  }

  window.deleteAdminReview = function(reviewId) {
    if (SERVER) {
      api('delete_review', { id: String(reviewId) }).then(r => {
        if (r && r.ok) { SHARED.reviews = r.reviews; reviews = r.reviews; renderReviews(); window.renderAdminReviewsBox(); toast('تم حذف الرأي من الموقع'); }
        else toast('تعذر الحذف');
      }).catch(() => toast('تعذر الحذف'));
      return;
    }
    const next = getReviewsArray().filter((r, i) => String(r.id ?? i) !== String(reviewId));
    store.set('reviews', next);
    reviews = next;
    renderReviews();
    window.renderAdminReviewsBox();
    toast('تم حذف الرأي من الموقع');
  };

  window.renderAdminReviewsBox = function() {
    const box = el('admReviewsList');
    if (!box) return;
    const list = getReviewsArray();
    if (el('admReviewsCount')) el('admReviewsCount').textContent = `(${list.length})`;

    if (!list.length) {
      box.innerHTML = '<div class="empty-list">لا توجد آراء عملاء معروضة حالياً.</div>';
      return;
    }

    box.innerHTML = list.map((r, i) => {
      const id = r.id ?? i;
      const imgs = Array.isArray(r.photos) ? r.photos : [];
      return `
        <article class="card" style="margin-bottom:14px;">
          <div style="margin-bottom:8px;">
            <button type="button" class="btn btn-outline btn-sm btn-danger" data-del-rev="${esc(id)}">حذف</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${esc(r.name || 'عميلة')}</strong>
            <span style="color:#f59e0b;">${'★'.repeat(Math.min(5, Math.max(1, Number(r.rating || 5))))}</span>
          </div>
          ${r.text ? `<p style="margin-top:8px;">${esc(r.text)}</p>` : ''}
          ${imgs.length ? `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              ${imgs.map(src => `<img src="${src}" alt="" style="width:84px;height:84px;object-fit:cover;border-radius:8px;">`).join('')}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  };

  /* ===== أكواد الخصم: إضافة / تعديل / حذف / إيقاف + نسخ للموقع ===== */
  let editingPromo = null;
  const getLocalPromos = () => { const a = store.get('promos', []); return Array.isArray(a) ? a : []; };
  const scopeText = p => p.scope === 'products' ? `منتجات (SKU): ${(p.skus || []).map(esc).join('، ')}`
    : p.scope === 'categories' ? `أقسام: ${(p.cats || []).map(c => esc(catLabel(c))).join('، ')}` : 'كل الموقع';

  function renderPromoCats(sel) {
    if (!el('promoCats')) return;
    el('promoCats').innerHTML = CATS.map(c => `<label class="chip-check"><input type="checkbox" value="${c.id}"${(sel || []).includes(c.id) ? ' checked' : ''}><span>${esc(c.ar)}</span></label>`).join('');
  }
  function syncPromoScope() {
    const sc = el('promoScope').value;
    el('promoSkusWrap').hidden = sc !== 'products';
    el('promoCatsWrap').hidden = sc !== 'categories';
  }
  function fillPromoForm(p) {
    editingPromo = p ? p.id : null;
    el('promoFormTitle').textContent = p ? 'تعديل كود خصم' : 'إضافة كود خصم';
    el('promoCode').value = p ? p.code : '';
    el('promoType').value = p ? p.type : 'fixed';
    el('promoValue').value = p ? p.value : '';
    el('promoScope').value = p ? (p.scope || 'all') : 'all';
    el('promoSkus').value = p ? (p.skus || []).join(', ') : '';
    el('promoMin').value = p && p.minOrder ? p.minOrder : '';
    el('promoMax').value = p && p.max ? p.max : '';
    el('promoActive').checked = p ? p.active !== false : true;
    renderPromoCats(p ? p.cats : []);
    syncPromoScope();
    showErr('promoError', '');
  }
  function renderPromos() {
    const box = el('admPromosList'); if (!box) return;
    const list = getLocalPromos();
    if (el('admPromosCount')) el('admPromosCount').textContent = `(${list.length})`;
    box.innerHTML = list.length ? list.map(p => `
      <article class="card" style="margin-bottom:12px;${p.active === false ? 'opacity:.55;' : ''}">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
          <strong dir="ltr" style="font-size:1.05rem;">${esc(p.code)}</strong>
          <span style="font-weight:700;">${p.type === 'percent' ? esc(p.value) + '%' : esc(p.value) + ' جنيه'}</span>
        </div>
        <div style="font-size:.9rem;line-height:1.8;margin-top:6px;">
          <div>ينطبق على: ${scopeText(p)}</div>
          ${p.minOrder ? `<div>أقل أوردر: ${esc(p.minOrder)} جنيه</div>` : ''}
          ${p.max ? `<div>أقصى خصم: ${esc(p.max)} جنيه</div>` : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="btn btn-outline btn-sm" data-pact="tgl" data-id="${esc(p.id)}">${p.active === false ? '▶ تشغيل' : '⏸ إيقاف'}</button>
          <button type="button" class="btn btn-outline btn-sm" data-pact="edit" data-id="${esc(p.id)}">✎ تعديل</button>
          <button type="button" class="btn btn-outline btn-sm btn-danger" data-pact="del" data-id="${esc(p.id)}">🗑 حذف</button>
        </div>
      </article>`).join('') : '<div class="empty-list">لسه مفيش أكواد خصم. املي الفورم فوق واضغطي "حفظ الكود".</div>';
  }
  function promoSnippet() {
    const rows = getLocalPromos().map(p => `  ${JSON.stringify(String(p.code).toUpperCase())}: ${JSON.stringify({
      type: p.type, value: +p.value, scope: p.scope || 'all', skus: p.skus || [], cats: p.cats || [],
      minOrder: +p.minOrder || 0, max: +p.max || 0, active: p.active !== false })},`);
    return `const PROMO_CODES = {\n${rows.join('\n')}\n};`;
  }
  function savePromo() {
    const code = el('promoCode').value.trim().toUpperCase();
    const type = el('promoType').value, value = +el('promoValue').value, scope = el('promoScope').value;
    const skus = el('promoSkus').value.split(/[\s,،;]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
    const cats = $$('#promoCats input:checked').map(c => c.value);
    const list = getLocalPromos();
    if (!/^[A-Z0-9_-]+$/.test(code)) return showErr('promoError', 'اكتبي الكود بحروف إنجليزي وأرقام بس (بدون مسافات)');
    if (list.some(p => String(p.code).toUpperCase() === code && p.id !== editingPromo)) return showErr('promoError', 'الكود ده موجود قبل كده');
    if (!(value > 0)) return showErr('promoError', 'اكتبي قيمة الخصم');
    if (type === 'percent' && value > 100) return showErr('promoError', 'النسبة لازم تكون من 1 لـ 100');
    if (scope === 'products') {
      if (!skus.length) return showErr('promoError', 'اكتبي SKU منتج واحد على الأقل');
      const known = [...(store.get('products', []) || []).map(a => String(a.sku).toUpperCase()), ...SEED_PRODUCTS.map(p => String(p.sku).toUpperCase())];
      const bad = skus.filter(s => !known.includes(s));
      if (bad.length) return showErr('promoError', 'SKU مش موجود في المنتجات: ' + bad.join('، '));
    }
    if (scope === 'categories' && !cats.length) return showErr('promoError', 'اختاري قسم واحد على الأقل');
    const rule = { id: editingPromo || 'pr' + Date.now(), code, type, value, scope,
      skus: scope === 'products' ? skus : [], cats: scope === 'categories' ? cats : [],
      minOrder: +el('promoMin').value || 0, max: +el('promoMax').value || 0, active: el('promoActive').checked };
    const i = list.findIndex(p => p.id === rule.id);
    if (i >= 0) list[i] = rule; else list.push(rule);
    if (!store.set('promos', list)) return showErr('promoError', 'تعذر الحفظ (مساحة التخزين ممتلئة)');
    toast('تم حفظ كود الخصم ✅');
    fillPromoForm(null); renderPromos();
  }

  let f = null;
  const showView = v => {
    if (v === 'form') {
      if (el('listView')) el('listView').hidden = true;
      if (el('admOrdersView')) el('admOrdersView').hidden = true;
      if (el('admReviewsView')) el('admReviewsView').hidden = true;
      if (el('admPromosView')) el('admPromosView').hidden = true;
      if (el('formView')) el('formView').hidden = false;
      window.scrollTo(0, 0);
      return;
    }
    setAdminSection('products');
  };

  function genSku() {
    let s; do { s = 'LY-' + Math.floor(1000 + Math.random() * 9000); } while (products.some(p => p.sku === s) || (f && f.sku === s));
    return s;
  }

  const blank = () => ({ id: null, nameAr: '', nameEn: '', descAr: '', descEn: '', cat: '', sub: '', sku: '', images: [], type: 'simple',
    price: '', salePrice: '', qty: '', inStock: true, sizes: [], shades: [], isNew: false, best: false, hidden: false });

  const newSize = () => ({ name: '', price: '', salePrice: '', qty: '', available: true });
  const newShade = () => ({ nameAr: '', nameEn: '', color: '', image: '', available: true });

  function fillSubs() {
    const c = admCatById(f.cat);
    el('subWrap').hidden = !(c && c.subs);
    el('subSel').innerHTML = '<option value="">— اختاري —</option>' + ((c && c.subs) || []).map(s => `<option value="${s[0]}">${esc(s[1])}</option>`).join('');
    el('subSel').value = f.sub || '';
    el('catHint').hidden = f.cat !== 'offers';
  }

  function toggleType() {
    el('simpleBox').hidden = f.type !== 'simple';
    el('sizesBox').hidden = f.type !== 'sizes';
    if (f.type === 'sizes' && !f.sizes.length) { f.sizes.push(newSize()); renderSizes(); }
  }

  function discountPreview() {
    const p = +f.price, s = +f.salePrice, n = el('discPreview');
    if (!(s > 0) || !(p > 0)) { n.hidden = true; return; }
    n.hidden = false; n.classList.toggle('bad', s >= p);
    n.textContent = s < p ? `خصم ${Math.round((1 - s / p) * 100)}% — الموقع هيشطب السعر القديم ويظهر بادج أحمر` : 'السعر بعد الخصم لازم يكون أقل من السعر الأساسي';
  }

 function renderImages() {
    el('imgCount').textContent = `${f.images.length}`;
    el('imgList').innerHTML = f.images.map((s, i) => `<div class="img-item${i === 0 ? ' main' : ''}"><img src="${esc(s)}" alt="">
      ${i === 0 ? '<span class="main-tag">الرئيسية</span>' : ''}
      <div class="img-ctl"><button type="button" data-img="main" data-i="${i}" title="تعيين كصورة رئيسية">★</button>
      <button type="button" data-img="prev" data-i="${i}" title="تقديم">›</button><button type="button" data-img="next" data-i="${i}" title="تأخير">‹</button>
      <button type="button" data-img="del" data-i="${i}" title="حذف">×</button></div></div>`).join('');
  }

  function renderSizes() {
    el('sizesList').innerHTML = f.sizes.map((s, i) => `<div class="row-ed">
      <label class="field"><span>اسم الحجم/السعة</span><input type="text" data-sz="${i}" data-f="name" value="${esc(s.name)}" placeholder="30ml / Mini Size" dir="ltr"></label>
      <label class="field"><span>السعر الأساسي</span><input type="number" min="0" step="any" data-sz="${i}" data-f="price" value="${esc(s.price)}"></label>
      <label class="field"><span>بعد الخصم (اختياري)</span><input type="number" min="0" step="any" data-sz="${i}" data-f="salePrice" value="${esc(s.salePrice)}"></label>
      <label class="field"><span>الكمية (فاضي = بدون حد)</span><input type="number" min="0" step="1" data-sz="${i}" data-f="qty" value="${esc(s.qty)}"></label>
      <label class="check"><input type="checkbox" data-sz="${i}" data-f="available"${s.available !== false ? ' checked' : ''}> <span>متوفر</span></label>
      <button type="button" class="btn btn-outline btn-sm btn-danger" data-del-sz="${i}">حذف الحجم</button></div>`).join('');
  }

  // الدرجة: خانة واحدة (رقم أو اسم زي 103 أو Rose) + صورة اختيارية — بدون لون
  function renderShades() {
    el('shadesList').innerHTML = f.shades.map((s, i) => `<div class="row-ed">
      <label class="field"><span>رقم أو اسم الدرجة</span><input type="text" data-sh="${i}" data-f="name" value="${esc(s.nameAr || s.nameEn)}" placeholder="103 / Rose" dir="ltr"></label>
      <div class="field"><span>صورة الدرجة (رابط أو رفع)</span><div class="shade-img">
        ${s.image ? `<img src="${esc(s.image)}" alt="">` : ''}
        <input type="text" data-sh="${i}" data-f="image" value="${s.image && !s.image.startsWith('data:') ? esc(s.image) : ''}" placeholder="${s.image && s.image.startsWith('data:') ? '(صورة مرفوعة)' : 'https://...'}" dir="ltr">
        <label class="file-btn" title="رفع صورة">📷<input type="file" accept="image/*" data-sh-file="${i}" hidden></label></div></div>
      <label class="check"><input type="checkbox" data-sh="${i}" data-f="available"${s.available !== false ? ' checked' : ''}> <span>متوفرة</span></label>
      <button type="button" class="btn btn-outline btn-sm btn-danger" data-del-sh="${i}">حذف الدرجة</button></div>`).join('');
  }

  function openForm(id) {
    f = id ? JSON.parse(JSON.stringify(products.find(p => p.id === id))) : blank();
    if (f.inStock === undefined) f.inStock = true;
    f.sizes = f.sizes || []; f.shades = f.shades || []; f.images = f.images || [];
    if (!f.sku) f.sku = genSku();
    el('formTitle').textContent = id ? 'تعديل المنتج' : 'إضافة منتج جديد';
    el('saveBtn').textContent = id ? 'حفظ التعديلات' : 'حفظ ونشر المنتج';
    el('catSel').innerHTML = '<option value="">— اختاري القسم —</option>' + CATS.map(c => `<option value="${c.id}">${esc(c.ar)} · ${esc(c.en)}</option>`).join('');
    $$('[data-bind]', el('productForm')).forEach(n => { const v = f[n.dataset.bind]; if (n.type === 'checkbox') n.checked = !!v; else n.value = v ?? ''; });
    fillSubs(); renderImages(); renderSizes(); renderShades(); toggleType(); discountPreview(); showErr('formError', '');
    $$('[name=ptype]', el('productForm')).forEach(r => r.checked = r.value === f.type);
    showView('form');
  }

  const compress = (file, max = 800) => prepImage(file, 'product', max, 0.75);   // على السيرفر بيرجّع رابط

  function validate() {
    if (!f.nameAr.trim() && !f.nameEn.trim()) return 'اكتبي اسم المنتج (عربي أو إنجليزي)';
    if (!f.cat) return 'اختاري القسم الرئيسي';
    const c = admCatById(f.cat); if (c && c.subs && !f.sub) return 'اختاري القسم الفرعي';
    if (!f.sku.trim()) return 'اكتبي كود المنتج أو اضغطي توليد تلقائي';
    if (products.some(p => p.sku === f.sku.trim() && p.id !== f.id)) return 'كود المنتج (SKU) مستخدم قبل كده';
    if (!f.images.length) return 'ارفعي صورة واحدة على الأقل';
    const priceErr = (o, who) => {
      if (!(+o.price > 0)) return `${who}اكتبي السعر الأساسي`;
      if (o.salePrice !== '' && !(+o.salePrice > 0 && +o.salePrice < +o.price)) return `${who}السعر بعد الخصم لازم يكون أقل من الأساسي`;
      if (o.qty !== '' && +o.qty < 0) return `${who}الكمية غير صحيحة`;
      return '';
    };
    if (f.type === 'simple') { const e = priceErr(f, ''); if (e) return e; }
    else {
      if (!f.sizes.length) return 'ضيفي حجم واحد على الأقل';
      for (const [i, s] of f.sizes.entries()) {
        if (!s.name.trim()) return `الحجم رقم ${i + 1}: اكتبي اسم الحجم`;
        const e = priceErr(s, `الحجم رقم ${i + 1}: `); if (e) return e;
      }
    }
    for (const [i, s] of f.shades.entries()) if (!s.nameAr.trim() && !s.nameEn.trim()) return `الدرجة رقم ${i + 1}: اكتبي رقم أو اسم الدرجة`;
    return '';
  }

  function saveProduct() {
    const err = validate(); showErr('formError', err);
    if (err) { el('formError').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const num = v => (v === '' || v == null ? '' : +v);
    const out = {
      id: f.id || 'a' + Date.now(), sku: f.sku.trim(), nameAr: f.nameAr.trim(), nameEn: f.nameEn.trim(), descAr: f.descAr.trim(), descEn: f.descEn.trim(),
      cat: f.cat, sub: (admCatById(f.cat) && admCatById(f.cat).subs) ? f.sub : '', images: f.images.slice(), type: f.type,
      price: f.type === 'simple' ? +f.price : '', salePrice: f.type === 'simple' ? num(f.salePrice) : '', qty: f.type === 'simple' ? num(f.qty) : '',
      inStock: f.inStock !== false,
      sizes: f.type === 'sizes' ? f.sizes.map(s => ({ name: s.name.trim(), price: +s.price, salePrice: num(s.salePrice), qty: num(s.qty), available: s.available !== false })) : [],
      shades: f.shades.map(s => {
        const nm = (s.nameAr || s.nameEn || '').trim();
        return { nameAr: nm, nameEn: nm, color: s.color || '', image: s.image || '', available: s.available !== false };
      }),
      // جديد / الأكثر مبيعًا: إضافات اختيارية، لو مش معلّمة المنتج بيظهر عادي في قسمه
      isNew: !!f.isNew, best: !!f.best, hidden: !!f.hidden
    };
    const i = products.findIndex(p => p.id === out.id);
    if (i >= 0) products[i] = out; else products.push(out);
    if (!persist()) { if (i < 0) products = store.get('products', []); return; }
    toast(f.id ? 'تم حفظ التعديلات ✅' : 'تم نشر المنتج ✅'); f = null; showView('list'); renderList();
  }

  if (!adminInitialized) {
    adminInitialized = true;

    document.addEventListener('click', e => {
      const delRevBtn = e.target.closest('[data-del-rev]');
      if (delRevBtn) {
        window.deleteAdminReview(delRevBtn.dataset.delRev);
        return;
      }

      const tabBtn = e.target.closest('[data-adm-tab]');
      if (!tabBtn) return;
      setAdminSection(tabBtn.dataset.admTab);
    });

    el('logoutBtn').addEventListener('click', exitAdminMode);

    // أكواد الخصم
    el('promoScope').addEventListener('change', syncPromoScope);
    el('promoForm').addEventListener('submit', e => { e.preventDefault(); savePromo(); });
    el('promoCancel').addEventListener('click', () => fillPromoForm(null));
    el('promoCopyBtn').addEventListener('click', async () => {
      const txt = promoSnippet(), ta = el('promoExport');
      ta.value = txt; ta.hidden = false; ta.select();
      try { await navigator.clipboard.writeText(txt); toast('تم نسخ الأكواد — الصقيها في قسم 14 في script.js ✅'); }
      catch { toast('انسخي النص اللي ظهر يدويًا'); }
    });
    el('admPromosList').addEventListener('click', async e => {
      const b = e.target.closest('[data-pact]'); if (!b) return;
      const list = getLocalPromos(), p = list.find(x => x.id === b.dataset.id); if (!p) return;
      if (b.dataset.pact === 'edit') { fillPromoForm(p); window.scrollTo(0, 0); }
      else if (b.dataset.pact === 'tgl') { p.active = p.active === false; store.set('promos', list); renderPromos(); }
      else if (b.dataset.pact === 'del' && await confirmBox(`حذف الكود "${p.code}"؟`, 'حذف')) {
        store.set('promos', list.filter(x => x.id !== p.id)); renderPromos(); toast('تم حذف الكود');
      }
    });

    el('accountBtn').addEventListener('click', async () => {
      await ensureDefaultOwner();
      const curAdmin = store.get('admin', null) || {};
      el('accCurEmail').textContent = curAdmin.email || '(الإيميل الافتراضي — اكتبي إيميل جديد لو عايزة تغيريه)';
      ['accCurPass', 'accNewEmail', 'accNewPass', 'accNewPass2'].forEach(id => el(id).value = '');
      showErr('accError', '');
      el('accModal').classList.add('open');
    });

    el('accCancel').addEventListener('click', () => el('accModal').classList.remove('open'));

    el('accForm').addEventListener('submit', async e => {
      e.preventDefault();
      if (SERVER) {
        const cur2 = el('accCurPass').value, ne2 = el('accNewEmail').value.trim().toLowerCase(), np2 = el('accNewPass').value;
        if (!cur2) return showErr('accError', 'اكتبي كلمة المرور الحالية');
        if (!ne2 && !np2) return showErr('accError', 'اكتبي إيميل جديد أو كلمة مرور جديدة');
        if (np2 && np2 !== el('accNewPass2').value) return showErr('accError', 'كلمتا المرور الجديدتان غير متطابقتين');
        const cr = await api('change_admin', { cur: cur2, newEmail: ne2, newPass: np2 }).catch(() => null);
        if (!cr || !cr.ok) return showErr('accError', (cr && cr.msg) || 'تعذر الحفظ');
        el('accModal').classList.remove('open');
        toast('تم حفظ بيانات الدخول الجديدة ✅');
        return;
      }
      await ensureDefaultOwner();
      const a = store.get('admin', null);
      const cur = el('accCurPass').value;
      const ne = el('accNewEmail').value.trim().toLowerCase();
      const np = el('accNewPass').value;

      if (!a || !a.hash) return showErr('accError', 'تعذر قراءة بيانات الحساب الحالية');
      if (!cur) return showErr('accError', 'اكتبي كلمة المرور الحالية');
      if (a.hash !== await adminSha(cur)) return showErr('accError', 'كلمة المرور الحالية غلط');
      if (!ne && !np) return showErr('accError', 'اكتبي إيميل جديد أو كلمة مرور جديدة');
      if (ne && !/^\S+@\S+\.\S+$/.test(ne)) return showErr('accError', 'الإيميل الجديد غير صحيح');
      if (np) {
        if (np.length < 6) return showErr('accError', 'كلمة المرور الجديدة لازم تكون 6 حروف على الأقل');
        if (np !== el('accNewPass2').value) return showErr('accError', 'كلمتا المرور الجديدتان غير متطابقتين');
      }

      const next = { hash: np ? await adminSha(np) : a.hash };
      if (ne) next.email = ne;
      else if (a.email) next.email = a.email;
      else next.emailHash = a.emailHash;
      store.set('admin', next);
      rebuildStoreProducts();
      renderList();
      el('accModal').classList.remove('open');
      toast('تم حفظ بيانات الدخول الجديدة بنجاح دون المساس بالمنتجات ✅');
    });

    ['fSearch', 'fCat', 'fStock'].forEach(id => el(id).addEventListener('input', renderList));

    el('prodList').addEventListener('change', e => {
      const n = e.target.closest('[data-act="stock"]'); if (!n) return;
      const a = products.find(p => p.id === n.dataset.id); if (!a) return;
      const so = isAdminSoldOut(a);
      if (a.type === 'sizes' && a.sizes) {
        a.sizes.forEach(s => { s.available = so; if (so && hasQtyLimit(s.qty) && +s.qty <= 0) s.qty = ''; });
      } else {
        a.inStock = so; if (so && hasQtyLimit(a.qty) && +a.qty <= 0) a.qty = '';
      }
      if (persist()) { renderList(); toast(isAdminSoldOut(a) ? 'تم تحويل المنتج إلى SOLD OUT' : 'تم تحويل المنتج إلى In Stock'); }
    });

    el('prodList').addEventListener('click', async e => {
      const n = e.target.closest('button[data-act]'); if (!n) return;
      const a = products.find(p => p.id === n.dataset.id); if (!a) return;
      if (n.dataset.act === 'vis') { a.hidden = !a.hidden; if (persist()) { renderList(); toast(a.hidden ? 'تم إخفاء المنتج من المتجر' : 'المنتج ظاهر في المتجر'); } }
      else if (n.dataset.act === 'edit') openForm(a.id);
      else if (n.dataset.act === 'del') {
        if (await confirmBox(`حذف "${a.nameAr || a.nameEn}" نهائيًا؟ مينفعش التراجع.`, 'حذف')) {
          products = products.filter(p => p.id !== a.id); if (persist()) { renderList(); toast('تم حذف المنتج'); }
        }
      }
    });

    el('exportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'leyla-products-backup.json'; a.click(); URL.revokeObjectURL(a.href);
    });
    el('importBtn').addEventListener('click', () => el('importFile').click());
    el('importFile').addEventListener('change', async e => {
      const file = e.target.files[0]; e.target.value = ''; if (!file) return;
      try {
        const arr = JSON.parse(await file.text());
        if (!Array.isArray(arr) || arr.some(x => !x || !x.id || !x.cat)) throw 0;
        if (!await confirmBox(`استبدال المنتجات الحالية بـ ${arr.length} منتج من الملف؟`, 'استبدال')) return;
        products = arr; if (persist()) { renderList(); toast('تم الاستيراد'); }
      } catch { toast('الملف غير صالح'); }
    });

    const onField = e => {
      const trg = e.target; if (!f) return;
      if (trg.dataset.bind) {
        const k = trg.dataset.bind; f[k] = trg.type === 'checkbox' ? trg.checked : trg.value;
        if (k === 'cat') { f.sub = ''; fillSubs(); }
        if (k === 'price' || k === 'salePrice') discountPreview();
        return;
      }
      if (trg.name === 'ptype') { f.type = trg.value; toggleType(); return; }
      if (trg.dataset.sz !== undefined) { f.sizes[+trg.dataset.sz][trg.dataset.f] = trg.type === 'checkbox' ? trg.checked : trg.value; return; }
      if (trg.dataset.sh !== undefined) {
        const sh = f.shades[+trg.dataset.sh];
        if (trg.dataset.f === 'name') { sh.nameAr = trg.value; sh.nameEn = trg.value; }
        else sh[trg.dataset.f] = trg.type === 'checkbox' ? trg.checked : trg.value;
        if (e.type === 'change' && trg.dataset.f === 'image') renderShades();
      }
    };
    el('productForm').addEventListener('input', onField);
    el('productForm').addEventListener('change', onField);
    el('genSku').addEventListener('click', () => { f.sku = genSku(); el('skuInput').value = f.sku; });

    el('imgList').addEventListener('click', e => {
      const b = e.target.closest('[data-img]'); if (!b) return;
      const i = +b.dataset.i, a = f.images;
      if (b.dataset.img === 'del') a.splice(i, 1);
      else if (b.dataset.img === 'main') a.unshift(a.splice(i, 1)[0]);
      else if (b.dataset.img === 'prev' && i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]];
      else if (b.dataset.img === 'next' && i < a.length - 1) [a[i + 1], a[i]] = [a[i], a[i + 1]];
      renderImages();
    });

  el('imgFiles').addEventListener('change', async e => {
      const files = [...e.target.files]; e.target.value = '';
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;
        try { f.images.push(await compress(file)); } catch { toast('تعذر قراءة الصورة'); }
      }
      renderImages();
    });

    el('imgUrlAdd').addEventListener('click', () => {
      const u = el('imgUrl').value.trim();
      if (!/^https?:\/\//i.test(u)) return toast('الصقي رابط صورة صحيح يبدأ بـ https://');
      f.images.push(u); el('imgUrl').value = ''; renderImages();
    });

    el('addSize').addEventListener('click', () => { f.sizes.push(newSize()); renderSizes(); });
    el('addShade').addEventListener('click', () => { f.shades.push(newShade()); renderShades(); });
    el('productForm').addEventListener('click', e => {
      const a = e.target.closest('[data-del-sz]'), b = e.target.closest('[data-del-sh]');
      if (a) { f.sizes.splice(+a.dataset.delSz, 1); renderSizes(); }
      if (b) { f.shades.splice(+b.dataset.delSh, 1); renderShades(); }
    });
    el('productForm').addEventListener('change', async e => {
      const n = e.target.closest('[data-sh-file]'); if (!n || !n.files[0]) return;
      try { f.shades[+n.dataset.shFile].image = await compress(n.files[0], 600); renderShades(); } catch { toast('تعذر قراءة الصورة'); }
    });

    el('productForm').addEventListener('submit', e => { e.preventDefault(); saveProduct(); });
    el('cancelBtn').addEventListener('click', () => { f = null; showView('list'); });
    el('addBtn').addEventListener('click', () => openForm(null));
  }

  fillCatFilter();
  setAdminSection('products');
  renderList();
  renderAdminOrdersList();
  window.renderAdminReviewsBox();
}

/* ═════════════ قسم 39: تكبير صور آراء العملاء وإثباتات التحويل ═════════════ */
(() => {
  if (document.getElementById('rvLightboxModal')) return;

  const style = document.createElement('style');
  style.id = 'rvLightboxStyle';
  style.textContent = `
    #reviewsSlider .rv-photos img,
    #reviewsSlider .review-photos img,
    #admReviewsList img,
    #admOrdersList img.adm-proof {
      cursor: zoom-in;
      transition: transform 0.2s ease;
    }
    #reviewsSlider .rv-photos img:hover,
    #reviewsSlider .review-photos img:hover,
    #admReviewsList img:hover,
    #admOrdersList img.adm-proof:hover {
      transform: scale(1.04);
    }
    .rv-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(18, 12, 15, 0.82);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 10000;
    }
    .rv-lightbox.open { display: flex; }
    .rv-lightbox-box {
      position: relative;
      max-width: min(92vw, 720px);
      max-height: 88vh;
      background: var(--card, #fff);
      padding: 12px;
      border-radius: 16px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .rv-lightbox-box img {
      max-width: 100%;
      max-height: 80vh;
      object-fit: contain;
      border-radius: 10px;
      display: block;
    }
    .rv-lightbox-close {
      position: absolute;
      top: -12px;
      inset-inline-end: -12px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: #2b1d22;
      color: #fff;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
  `;
  document.head.appendChild(style);

  const modal = document.createElement('div');
  modal.id = 'rvLightboxModal';
  modal.className = 'rv-lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="rv-lightbox-box">
      <button type="button" class="rv-lightbox-close" id="rvLightboxClose" aria-label="Close">&times;</button>
      <img id="rvLightboxImg" src="" alt="">
    </div>
  `;
  document.body.appendChild(modal);

  const imgEl = modal.querySelector('#rvLightboxImg');
  const closeBtn = modal.querySelector('#rvLightboxClose');

  function openLightbox(src) {
    if (!src) return;
    imgEl.src = src;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    imgEl.src = '';
    if (!document.querySelector('.drawer.open, .search-screen.open, .modal.open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', e => { if (e.target === modal) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeLightbox();
  });

  document.addEventListener('click', e => {
    const clickedImg = e.target.closest('#reviewsSlider .rv-photos img, #reviewsSlider .review-photos img, #admReviewsList img, #admOrdersList img.adm-proof');
    if (!clickedImg) return;
    e.preventDefault();
    openLightbox(clickedImg.currentSrc || clickedImg.getAttribute('src'));
  });
})();

/* ═════════════ قسم 40: التشغيل الأولي (آخر حاجة في الملف) ═════════════ */
(async () => {
  await ensureDefaultOwner();
  await initServer();

  const initQs = new URLSearchParams((location.hash.split('?')[1]) || '');
  if (initQs.get('import')) {
    try {
      const arr = JSON.parse(decodeURIComponent(atob(initQs.get('import'))));
      arr.forEach(([id, q, o]) => { if (prodById(id)) addToCart(id, q, o || {}); });
    } catch {}
  }

  applyTheme();
  applyLang();
  renderStatic();
  updateCartUI();

  if (sessionStorage.getItem('leyla_admin_ok') === '1' && (!SERVER || ADMIN_SESSION)) {
    enterAdminMode();
  } else {
    route();
  }

  window.addEventListener('hashchange', route);
})();

})();