const languageSelect = document.getElementById("language-select");
const bodyEl = document.body;
const htmlEl = document.documentElement;
const mobileMenuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

const translations = {
  en: {
    navService: "Service",
    navPricing: "Pricing",
    navTrack: "Track",
    navAbout: "About",
    navSignIn: "Sign In",
    navTrackPackage: "Track Package",
    heroTitleLine1: "Intelligence at",
    heroTitleLine2: "Every Mile",
    heroDescription:
      "BEX is a Saudi-born, technology-driven logistics platform redefining how businesses move goods across the Kingdom. Our asset-light, data-powered solutions deliver speed, visibility, and scalability — turning logistics into your competitive advantage.",
    heroTrackPackage: "Track Package",
    languageLabel: "Language",
    menuToggle: "Menu",
    whyTitle: "Why choose BEX",
    whyLead: "BEX delivers logistics that work smarter, not harder. With an asset-light model, AI-powered planning, and real-time tracking, we help businesses move faster, scale effortlessly, and stay in full control — anywhere across Saudi Arabia.",
    whyFeature1Title: "Real-Time Tracking",
    whyFeature1Body: "Track every shipment live with instant updates and ePOD confirmation.",
    whyFeature2Title: "Availability 24/7",
    whyFeature2Body: "Always on — logistics that never sleep, powered by technology and agility.",
    whyFeature3Title: "Lightning Fast Express",
    whyFeature3Body: "Same-day pickup and nationwide delivery at lightning speed.",
    whyFeature4Title: "GPS Visibility",
    whyFeature4Body: "Follow every parcel every step of the way with live GPS tracking.",
    whyFeature5Title: "Expert Support",
    whyFeature5Body: "Our logistics experts are available around the clock to keep your business moving.",
    whyFeature6Title: "Best Rate",
    whyFeature6Body: "Smart, asset-light operations deliver cost-efficient solutions without compromise.",
    processTitle: "Simple Process",
    processBody:
      "At BEX, we simplify logistics through intelligent automation and seamless digital workflows. From order creation to delivery confirmation, every step is managed efficiently within one unified platform — ensuring speed, accuracy, and complete visibility.",
    processStep1Title: "Pack Your Item",
    processStep1Body: "Securely package your item and schedule a pickup at your convenience.",
    processStep2Title: "Handoff to BEX",
    processStep2Body: "Our couriers collect, scan, and assign your shipment to the optimal delivery route.",
    processStep3Title: "Track & Deliver",
    processStep3Body: "Monitor real-time progress with live status updates through to proof of delivery.",
    testimonialsTitle: "Testimonial",
    testimonialsSubtitle: "What Our Customers Say",
    testimonialsLead: "Join thousands of satisfied customers who trust BEX for their shipping needs.",
    testimonial1Quote:
      "“BEX transformed our last-mile operations — faster deliveries and real-time visibility that actually works.”",
    testimonial1Name: "Sara Al-Harthi",
    testimonial1Role: "Operations Lead, Noor Retail (Riyadh)",
    testimonial2Quote:
      "“We’ve used several logistics providers before, but BEX stands out for its reliability and clear communication. Everything just works.”",
    testimonial2Name: "Faisal Mansour",
    testimonial2Role: "Supply Chain Manager, Gulf Pharma",
    testimonial3Quote:
      "“Our shipments are now faster, transparent, and stress-free. BEX’s platform really simplified the whole process for our team.”",
    testimonial3Name: "Maya Kader",
    testimonial3Role: "Founder, Little Loft Market (Jeddah)",
    contactFirstNameLabel: "First name",
    contactLastNameLabel: "Last name",
    contactEmailLabel: "Email",
    contactCompanyLabel: "Company name",
    contactPhoneLabel: "Phone number",
    contactShipmentsLabel: "Number of shipments",
    contactShipmentsPlaceholder: "Number of shipments",
    contactSubmit: "Send",
    footerIntro: "Delivering excellence across the globe with speed, security, and reliability.",
    footerServices: "Services",
    footerService1: "Express Delivery",
    footerService2: "Standard Shipping",
    footerService3: "International",
    footerService4: "Freight",
    footerCompany: "Company",
    footerAbout: "About Us",
    footerCareers: "Careers",
    footerPress: "Press",
    footerBlog: "Blog",
    footerSupport: "Support",
    footerHelp: "Help Center",
    footerTrack: "Track Package",
    footerContact: "Contact Us",
    footerFaq: "FAQs"
  },
  ar: {
    navService: "الخدمات",
    navPricing: "التسعير",
    navTrack: "تتبع",
    navAbout: "من نحن",
    navSignIn: "تسجيل الدخول",
    navTrackPackage: "تتبع الشحنة",
    heroTitleLine1: "الذكاء في",
    heroTitleLine2: "كل ميل",
    heroDescription:
      "بيكس منصة سعودية تعتمد على التقنية لإعادة تعريف كيفية نقل الأعمال للبضائع عبر المملكة. حلولنا الخفيفة القائمة على البيانات تقدم السرعة والوضوح والقابلية للتوسع، مما يحول اللوجستيات إلى ميزة تنافسية لديك.",
    heroTrackPackage: "تتبع الشحنة",
    languageLabel: "اللغة",
    menuToggle: "القائمة",
    whyTitle: "لماذا تختار بيكس",
    whyLead: "بيكس تقدم خدمات لوجستية تعمل بذكاء وليس بجهد أكبر. مع نموذج خفيف الأصول والتخطيط المدعوم بالذكاء الاصطناعي والتتبع في الوقت الفعلي، نساعد الشركات على التحرك بشكل أسرع والتوسع بسهولة والبقاء في سيطرة كاملة — في أي مكان عبر المملكة العربية السعودية.",
    whyFeature1Title: "تتبع فوري",
    whyFeature1Body: "تتبع كل شحنة مباشرة مع تحديثات فورية وتأكيد إيصال إلكتروني.",
    whyFeature2Title: "متاح 24/7",
    whyFeature2Body: "دائمًا متاح — خدمات لوجستية لا تنام، مدعومة بالتكنولوجيا والمرونة.",
    whyFeature3Title: "توصيل سريع البرق",
    whyFeature3Body: "استلام في نفس اليوم وتوصيل على مستوى المملكة بسرعة البرق.",
    whyFeature4Title: "رؤية GPS",
    whyFeature4Body: "تابع كل طرد في كل خطوة مع تتبع GPS مباشر.",
    whyFeature5Title: "دعم الخبراء",
    whyFeature5Body: "خبراؤنا اللوجستيون متاحون على مدار الساعة لإبقاء عملك مستمرًا.",
    whyFeature6Title: "أفضل سعر",
    whyFeature6Body: "عمليات ذكية خفيفة الأصول تقدم حلولاً فعالة من حيث التكلفة دون مساومة.",
    processTitle: "عملية بسيطة",
    processBody:
      "في بيكس، نبسّط الخدمات اللوجستية من خلال الأتمتة الذكية وتدفقات العمل الرقمية السلسة. من إنشاء الطلب حتى تأكيد التسليم، يتم إدارة كل خطوة بكفاءة داخل منصة موحدة لضمان السرعة والدقة والرؤية الشاملة.",
    processStep1Title: "تجهيز الشحنة",
    processStep1Body: "قم بتغليف شحنتك بإحكام وحدد موعد الاستلام المناسب لك.",
    processStep2Title: "تسليمها إلى بيكس",
    processStep2Body: "يقوم مندوبونا بالاستلام والمسح وتحديد أفضل مسار للتسليم.",
    processStep3Title: "تتبع وتسليم",
    processStep3Body: "تابع تقدّم الشحنة في الوقت الفعلي وصولاً إلى إثبات التسليم.",
    testimonialsTitle: "آراء العملاء",
    testimonialsSubtitle: "ماذا يقول عملاؤنا",
    testimonialsLead: "انضم إلى آلاف العملاء الراضين الذين يثقون ببيكس لتلبية احتياجاتهم اللوجستية.",
    testimonial1Quote:
      "“بيكس أحدثت تحولاً في عمليات التوصيل للكيلو الأخير لدينا — تسليمات أسرع ورؤية لحظية تعمل فعلاً.”",
    testimonial1Name: "سارة الحارثي",
    testimonial1Role: "قائدة العمليات، نور للتجزئة (الرياض)",
    testimonial2Quote:
      "“تعاملنا مع مزودي خدمات لوجستية عدة، لكن بيكس تميزت بالموثوقية وسهولة التواصل. كل شيء يعمل بسلاسة.”",
    testimonial2Name: "فيصل منصور",
    testimonial2Role: "مدير سلسلة الإمداد، جلف فارما",
    testimonial3Quote:
      "“شحناتنا أصبحت الآن أسرع وأكثر شفافية وخالية من التوتر. منصة بيكس سهّلت العملية بالكامل لفريقنا.”",
    testimonial3Name: "مايا قادر",
    testimonial3Role: "مؤسِسة، Little Loft Market (جدة)",
    contactFirstNameLabel: "الاسم الأول",
    contactLastNameLabel: "الاسم الأخير",
    contactEmailLabel: "البريد الإلكتروني",
    contactCompanyLabel: "اسم الشركة",
    contactPhoneLabel: "رقم الهاتف",
    contactShipmentsLabel: "عدد الشحنات",
    contactShipmentsPlaceholder: "عدد الشحنات",
    contactSubmit: "إرسال",
    footerIntro: "نقدّم التميّز حول العالم بسرعة وأمان وموثوقية.",
    footerServices: "الخدمات",
    footerService1: "التسليم السريع",
    footerService2: "الشحن القياسي",
    footerService3: "الدولي",
    footerService4: "الشحن الثقيل",
    footerCompany: "الشركة",
    footerAbout: "من نحن",
    footerCareers: "الوظائف",
    footerPress: "الصحافة",
    footerBlog: "المدونة",
    footerSupport: "الدعم",
    footerHelp: "مركز المساعدة",
    footerTrack: "تتبع الشحنة",
    footerContact: "تواصل معنا",
    footerFaq: "الأسئلة الشائعة"
  }
};

const updateLanguage = (lang) => {
  const dictionary = translations[lang];
  if (!dictionary) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const translation = dictionary[key];
    if (translation) {
      el.textContent = translation;
    }
  });

  if (lang === "ar") {
    bodyEl.setAttribute("dir", "rtl");
    htmlEl.setAttribute("lang", "ar");
    htmlEl.setAttribute("dir", "rtl");
  } else {
    bodyEl.setAttribute("dir", "ltr");
    htmlEl.setAttribute("lang", "en");
    htmlEl.setAttribute("dir", "ltr");
  }
};

languageSelect?.addEventListener("change", (event) => {
  const selectedLang = event.target.value;
  updateLanguage(selectedLang);
  closeMobileMenu();
});

const closeMobileMenu = () => {
  mobileMenuToggle.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("is-open");
};

mobileMenuToggle?.addEventListener("click", () => {
  const expanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
  mobileMenuToggle.setAttribute("aria-expanded", String(!expanded));
  mobileNav.classList.toggle("is-open");
});

mobileNav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    closeMobileMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMobileMenu();
  }
});

const featureItems = document.querySelectorAll(".why__feature");

featureItems.forEach((feature) => {
  const trigger = feature.querySelector(".why__trigger");
  if (!trigger) return;

  const setExpanded = (value) => trigger.setAttribute("aria-expanded", String(value));

  feature.addEventListener("mouseenter", () => setExpanded(true));
  feature.addEventListener("mouseleave", () => setExpanded(false));
  feature.addEventListener("focusin", () => setExpanded(true));
  feature.addEventListener("focusout", () => setExpanded(false));
});

updateLanguage(languageSelect?.value || "en");

document.getElementById("current-year").textContent = new Date().getFullYear();

