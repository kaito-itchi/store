/* بيانات المنتجات — عدّل من هنا فقط.
   كل منتج: id, title, cat, price, desc, icon, gradient, img (اختياري), badge (اختياري)
   لو حطيت img بحط مسار الصورة زي "assets/img/p1.jpg" هتظهر بدل الشكل الملوّن. */
window.KAITO_PRODUCTS = [
  {
    id: "p1",
    icon: "image",
    title: "حزمة صور احترافية (20 صورة)",
    cat: "صور",
    price: 150,
    desc: "٢٠ صورة عالية الجودة جاهزة للسوشيال ميديا، مقاس ١٠٨٠×١٠٨٠، بترخيص استخدام تجاري.",
    emoji: "🖼️",
    gradient: "linear-gradient(135deg,#7c5cff,#22d3ee)",
    badge: "منتج تجريبي"
  },
  {
    id: "p2",
    icon: "globe",
    title: "قالب موقع شخصي HTML/CSS",
    cat: "HTML",
    price: 120,
    desc: "قالب صفحة شخصية كامل: ملف HTML + CSS، متجاوب مع الموبايل، تعديل الاسم والصور في دقيقتين.",
    emoji: "🌐",
    gradient: "linear-gradient(135deg,#f472b6,#7c5cff)",
    badge: "منتج تجريبي"
  },
  {
    id: "p3",
    icon: "python",
    title: "سكربت بايثون لتنظيم الملفات",
    cat: "Python",
    price: 80,
    desc: "سكربت بيرتّب مجلد التحميلات تلقائيًا: صور، فيديو، مستندات — مع ملف شرح بالعربي.",
    emoji: "🐍",
    gradient: "linear-gradient(135deg,#22c55e,#0ea5e9)",
    badge: "منتج تجريبي"
  },
  {
    id: "p4",
    icon: "bot",
    title: "بوت واتساب جاهز (Node.js)",
    cat: "JavaScript",
    price: 250,
    desc: "بوت واتساب بأوامر جاهزة، يشتغل على أي استضافة Node، مع دليل تشغيل خطوة بخطوة.",
    emoji: "🤖",
    gradient: "linear-gradient(135deg,#25d366,#0ea5e9)",
    badge: "منتج تجريبي"
  },
  {
    id: "p5",
    icon: "pen",
    title: "حزمة أيقونات SVG (60 أيقونة)",
    cat: "تصاميم",
    price: 60,
    desc: "٦٠ أيقونة SVG نظيفة قابلة للتلوين والتكبير بدون فقدان جودة، للمواقع والتطبيقات.",
    emoji: "✒️",
    gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
    badge: "منتج تجريبي"
  },
  {
    id: "p6",
    icon: "cart",
    title: "قالب متجر إلكتروني كامل",
    cat: "قوالب",
    price: 200,
    desc: "متجر جاهز بسلة وطلب على واتساب — نفس قالب المتجر ده، تعدّل المنتجات وتبدأ تبيع.",
    emoji: "🛒",
    gradient: "linear-gradient(135deg,#6366f1,#ec4899)",
    badge: "منتج تجريبي"
  }
];

/* رقم الواتساب بتاعك — بالصيغة الدولية بدون + وبدون مسافات */
window.KAITO_WHATSAPP = "201026091617";
