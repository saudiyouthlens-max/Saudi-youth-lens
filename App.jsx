import React, { useState, useEffect, useMemo } from "react";
import {
  Menu,
  X,
  Search,
  Linkedin,
  Instagram,
  Youtube,
  ArrowRight,
  ArrowLeft,
  Clock,
} from "lucide-react";

// ---------------------------------------------------------------------------
// TRANSLATIONS — single source of truth. Every visible string pulls from here.
// ---------------------------------------------------------------------------
const translations = {
  en: {
    dir: "ltr",
    langSwitchLabel: "العربية",
    nav: {
      home: "Home",
      about: "About",
      articles: "Articles",
      stories: "Stories",
      opportunities: "Opportunities",
      magazine: "Magazine",
      contact: "Contact",
    },
    search: "Search",
    menu: "Menu",
    logoAriaLabel: "Saudi Youth Lens home",
    langSwitchAriaLabel: "Switch language to Arabic",
    socialAria: {
      linkedin: "LinkedIn",
      instagram: "Instagram",
      youtube: "YouTube",
    },
    hero: {
      eyebrow: "A youth-led health & radiology platform",
      title: "Saudi Youth Lens",
      description:
        "We look closely — at the scans, the science, and the young people shaping the future of healthcare in Saudi Arabia.",
      ctaPrimary: "Read the Magazine",
      ctaSecondary: "Explore Articles",
    },
    footer: {
      tagline: "A closer look at health, radiology, and the youth behind it.",
      linksHeading: "Explore",
      followHeading: "Follow along",
      rights: "All rights reserved.",
    },
    articlesSection: {
      eyebrow: "From the archive",
      heading: "Health & Radiology Articles",
      description:
        "Clear, well-sourced reporting on imaging, patient care, and the science shaping healthcare in the Kingdom.",
      filterAll: "All",
      readMore: "Read more",
      minRead: "min read",
      viewAll: "View all articles",
    },
    featuredSection: {
      eyebrow: "Editor's picks",
      heading: "Featured Articles",
    },
    categories: {
      radiology: "Diagnostic Radiology",
      mri: "MRI",
      ct: "CT",
      ultrasound: "Ultrasound",
      safety: "Radiation Safety",
      womens: "Women's Imaging",
      ai: "AI in Healthcare",
      awareness: "Patient Awareness",
      public: "Public Health",
      research: "Medical Research",
    },
    storiesSection: {
      eyebrow: "Real people, real work",
      heading: "Youth Stories",
      description:
        "Students, researchers, and volunteers who are already shaping the future they're studying toward.",
      homeEyebrow: "Meet the community",
      homeHeading: "Latest Youth Stories",
      discoverMore: "Discover more stories",
      readStory: "Read their story",
    },
    opportunitiesSection: {
      eyebrow: "Get involved",
      heading: "Opportunities & Events",
      description:
        "Conferences, internships, and volunteer roles worth your time — updated as new ones open.",
      homeEyebrow: "Don't miss these",
      homeHeading: "Upcoming Opportunities",
      viewAll: "View all opportunities",
      applyNow: "Apply now",
      deadline: "Deadline",
      eligibility: "Eligibility",
      filterCity: "City",
      filterCategory: "Category",
      filterStatus: "Status",
      filterFormat: "Format",
      allCities: "All cities",
      allCategories: "All categories",
      allStatuses: "All statuses",
      allFormats: "All formats",
      statusOpen: "Open",
      statusSoon: "Coming soon",
      statusClosed: "Closed",
      formatOnline: "Online",
      formatInPerson: "In person",
    },
    magazineSection: {
      eyebrow: "The full picture",
      heading: "Magazine",
      description:
        "Full digital editions bringing together the reporting, stories, and opportunities of a given season.",
      currentIssue: "Current issue",
      archive: "Past issues",
      readOnline: "Read online",
      downloadPdf: "Download PDF",
    },
    aboutSection: {
      eyebrow: "Who we are",
      heading: "About Us",
      missionLabel: "Our mission",
      mission:
        "To create a youth-led platform that makes health, radiology, innovation, and professional opportunities more accessible to Saudi youth.",
      visionLabel: "Our vision",
      vision:
        "A generation of Saudi youth confident enough in health literacy to ask sharper questions, and equipped enough to answer them.",
      valuesLabel: "Our values",
      values: [
        "Accuracy over speed",
        "Plain language over jargon",
        "Real people over stock stories",
      ],
      teamHeading: "Editorial Team",
    },
    contactSection: {
      eyebrow: "Get in touch",
      heading: "Contact Us",
      description:
        "Questions, story tips, contributor applications, or something to report — this is the place.",
      nameLabel: "Full name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      reasonLabel: "Reason for contacting",
      reasonOptions: {
        question: "General question",
        topic: "Suggest an article topic",
        contributor: "Apply to become a contributor",
        opportunity: "Share an opportunity",
        collaboration: "Request a collaboration",
        error: "Report an error",
      },
      messageLabel: "Message",
      messagePlaceholder: "Tell us more...",
      submit: "Send message",
      submitting: "Sending...",
      successTitle: "Message sent",
      successBody: "Thanks for reaching out — our team will get back to you soon.",
      errorRequired: "This field is required.",
      errorEmail: "Please enter a valid email address.",
    },
    newsletterSection: {
      heading: "Join our newsletter",
      description: "Get new stories, articles, and opportunities in your inbox.",
      emailPlaceholder: "Email address",
      subscribe: "Subscribe",
      subscribing: "Subscribing...",
      success: "You're subscribed!",
      errorEmail: "Please enter a valid email address.",
    },
  },
  ar: {
    dir: "rtl",
    langSwitchLabel: "English",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      articles: "المقالات",
      stories: "القصص",
      opportunities: "الفرص",
      magazine: "المجلة",
      contact: "تواصل معنا",
    },
    search: "بحث",
    menu: "القائمة",
    logoAriaLabel: "عدسة الشباب السعودي — الصفحة الرئيسية",
    langSwitchAriaLabel: "تغيير اللغة إلى الإنجليزية",
    socialAria: {
      linkedin: "لينكدإن",
      instagram: "إنستغرام",
      youtube: "يوتيوب",
    },
    hero: {
      eyebrow: "منصة شبابية تُعنى بالصحة والأشعة",
      title: "عدسة الشباب السعودي",
      description:
        "ننظر عن قرب — إلى الفحوصات، والعلم، والشباب الذين يصنعون مستقبل الرعاية الصحية في المملكة العربية السعودية.",
      ctaPrimary: "اقرأ المجلة",
      ctaSecondary: "استكشف المقالات",
    },
    footer: {
      tagline: "نظرة أقرب إلى الصحة والأشعة، وإلى الشباب الذين يقفون خلفها.",
      linksHeading: "استكشف",
      followHeading: "تابعنا",
      rights: "جميع الحقوق محفوظة.",
    },
    articlesSection: {
      eyebrow: "من الأرشيف",
      heading: "مقالات الصحة والأشعة",
      description:
        "تقارير واضحة وموثوقة عن التصوير الطبي، ورعاية المرضى، والعلم الذي يشكّل مستقبل الرعاية الصحية في المملكة.",
      filterAll: "الكل",
      readMore: "اقرأ المزيد",
      minRead: "دقائق قراءة",
      viewAll: "عرض جميع المقالات",
    },
    featuredSection: {
      eyebrow: "اختيارات التحرير",
      heading: "مقالات مختارة",
    },
    categories: {
      radiology: "الأشعة التشخيصية",
      mri: "الرنين المغناطيسي",
      ct: "الأشعة المقطعية",
      ultrasound: "الموجات فوق الصوتية",
      safety: "السلامة الإشعاعية",
      womens: "تصوير صحة المرأة",
      ai: "الذكاء الاصطناعي في الرعاية الصحية",
      awareness: "توعية المرضى",
      public: "الصحة العامة",
      research: "البحث الطبي",
    },
    storiesSection: {
      eyebrow: "أشخاص حقيقيون، إنجازات حقيقية",
      heading: "قصص الشباب",
      description:
        "طلاب وباحثون ومتطوعون يصنعون بالفعل ملامح المستقبل الذي يدرسون من أجله.",
      homeEyebrow: "تعرّف على المجتمع",
      homeHeading: "أحدث قصص الشباب",
      discoverMore: "اكتشف المزيد من القصص",
      readStory: "اقرأ قصتهم",
    },
    opportunitiesSection: {
      eyebrow: "شارك معنا",
      heading: "الفرص والفعاليات",
      description:
        "مؤتمرات وتدريب وفرص تطوعية تستحق وقتك — تُحدَّث أولًا بأول كلما فُتح باب التسجيل.",
      homeEyebrow: "لا تفوّت هذه الفرص",
      homeHeading: "الفرص القادمة",
      viewAll: "عرض جميع الفرص",
      applyNow: "قدّم الآن",
      deadline: "آخر موعد",
      eligibility: "الأهلية",
      filterCity: "المدينة",
      filterCategory: "التصنيف",
      filterStatus: "الحالة",
      filterFormat: "طريقة الحضور",
      allCities: "جميع المدن",
      allCategories: "جميع التصنيفات",
      allStatuses: "جميع الحالات",
      allFormats: "جميع الطرق",
      statusOpen: "مفتوح",
      statusSoon: "قريبًا",
      statusClosed: "مغلق",
      formatOnline: "عبر الإنترنت",
      formatInPerson: "حضوري",
    },
    magazineSection: {
      eyebrow: "الصورة الكاملة",
      heading: "المجلة",
      description:
        "إصدارات رقمية كاملة تجمع بين التقارير والقصص والفرص الخاصة بكل موسم.",
      currentIssue: "العدد الحالي",
      archive: "الأعداد السابقة",
      readOnline: "اقرأ الآن",
      downloadPdf: "تحميل PDF",
    },
    aboutSection: {
      eyebrow: "من نحن",
      heading: "من نحن",
      missionLabel: "رسالتنا",
      mission:
        "إنشاء منصة يقودها الشباب تسهم في تقديم محتوى صحي وإشعاعي موثوق، وإبراز الابتكار والفرص المهنية للشباب السعودي.",
      visionLabel: "رؤيتنا",
      vision:
        "جيل من الشباب السعودي واثق بما يكفي في الثقافة الصحية ليطرح أسئلة أدق، ومؤهل بما يكفي للإجابة عنها.",
      valuesLabel: "قيمنا",
      values: [
        "الدقة قبل السرعة",
        "اللغة الواضحة بدلًا من المصطلحات المعقدة",
        "أشخاص حقيقيون بدلًا من قصص جاهزة",
      ],
      teamHeading: "فريق التحرير",
    },
    contactSection: {
      eyebrow: "تواصل معنا",
      heading: "تواصل معنا",
      description:
        "أسئلة، اقتراحات لمواضيع، طلبات مساهمة، أو أي شيء تود إبلاغنا به — هذا هو المكان المناسب.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك الكامل",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      reasonLabel: "نوع الاستفسار",
      reasonOptions: {
        question: "سؤال عام",
        topic: "اقتراح موضوع مقال",
        contributor: "التقديم للمساهمة في المحتوى",
        opportunity: "مشاركة فرصة",
        collaboration: "طلب تعاون",
        error: "الإبلاغ عن خطأ",
      },
      messageLabel: "الرسالة",
      messagePlaceholder: "أخبرنا بالمزيد...",
      submit: "إرسال",
      submitting: "جارٍ الإرسال...",
      successTitle: "تم إرسال رسالتك",
      successBody: "شكرًا لتواصلك معنا — سيقوم فريقنا بالرد عليك قريبًا.",
      errorRequired: "هذا الحقل مطلوب.",
      errorEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    },
    newsletterSection: {
      heading: "اشترك في نشرتنا البريدية",
      description: "ليصلك جديد المقالات والقصص والفرص مباشرة إلى بريدك.",
      emailPlaceholder: "البريد الإلكتروني",
      subscribe: "اشتراك",
      subscribing: "جارٍ الاشتراك...",
      success: "تم اشتراكك بنجاح!",
      errorEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    },
  },
};

const NAV_ORDER = ["home", "about", "articles", "stories", "opportunities", "magazine", "contact"];
const LANG_KEY = "syl-language";

// ---------------------------------------------------------------------------
// ARTICLES — sample bilingual dataset. category is a key into t.categories.
// ---------------------------------------------------------------------------
const articles = [
  {
    id: "incidental-findings",
    category: "radiology",
    date: { en: "July 14, 2026", ar: "١٤ يوليو ٢٠٢٦" },
    readMinutes: 6,
    author: { en: "Wurayf Alotaibi", ar: "وريف العتيبي" },
    title: {
      en: "When Radiology Finds More Than Expected",
      ar: "عندما تكشف الأشعة ما لم يكن متوقعًا",
    },
    summary: {
      en: "Incidental findings can reveal important health information unrelated to the original reason for the scan.",
      ar: "قد تكشف الفحوصات الإشعاعية معلومات صحية مهمة لا ترتبط بالسبب الأساسي لإجراء الفحص.",
    },
    featured: true,
  },
  {
    id: "mri-without-fear",
    category: "mri",
    date: { en: "July 2, 2026", ar: "٢ يوليو ٢٠٢٦" },
    readMinutes: 5,
    author: { en: "Lujain Al-Harbi", ar: "لجين الحربي" },
    title: {
      en: "Your First MRI: What Actually Happens Inside the Machine",
      ar: "أول تجربة رنين مغناطيسي: ماذا يحدث فعلًا داخل الجهاز؟",
    },
    summary: {
      en: "A plain-language walkthrough of the scan, the noise, and why lying still matters more than you'd think.",
      ar: "شرح مبسّط لمراحل الفحص وأسباب الضجيج، ولماذا يُعد الثبات أثناء التصوير أكثر أهمية مما نتصور.",
    },
    featured: true,
  },
  {
    id: "ct-radiation-myths",
    category: "safety",
    date: { en: "June 24, 2026", ar: "٢٤ يونيو ٢٠٢٦" },
    readMinutes: 4,
    author: { en: "Faisal Al-Dossari", ar: "فيصل الدوسري" },
    title: {
      en: "CT Scans and Radiation: Separating Risk From Rumor",
      ar: "الأشعة المقطعية والإشعاع: الفرق بين الخطر الحقيقي والشائعات",
    },
    summary: {
      en: "How radiologists weigh diagnostic benefit against radiation dose, and what patients should actually ask.",
      ar: "كيف يوازن أخصائيو الأشعة بين الفائدة التشخيصية والجرعة الإشعاعية، وما الذي يجب أن يسأل عنه المريض.",
    },
    featured: false,
  },
  {
    id: "ultrasound-pregnancy",
    category: "ultrasound",
    date: { en: "June 18, 2026", ar: "١٨ يونيو ٢٠٢٦" },
    readMinutes: 5,
    author: { en: "Dana Al-Qahtani", ar: "دانة القحطاني" },
    title: {
      en: "Beyond the First Photo: What Prenatal Ultrasound Really Tracks",
      ar: "أبعد من الصورة الأولى: ما الذي يتابعه تصوير الحمل بالموجات فوق الصوتية فعليًا؟",
    },
    summary: {
      en: "A trimester-by-trimester look at what sonographers check, and why timing changes what they can see.",
      ar: "نظرة على كل ثلث من الحمل وما يتحقق منه أخصائيو السونار، ولماذا يغيّر التوقيت ما يمكن رؤيته.",
    },
    featured: false,
  },
  {
    id: "womens-imaging-access",
    category: "womens",
    date: { en: "June 9, 2026", ar: "٩ يونيو ٢٠٢٦" },
    readMinutes: 7,
    author: { en: "Reem Al-Shehri", ar: "ريم الشهري" },
    title: {
      en: "Closing the Gap in Women's Imaging Access Across the Kingdom",
      ar: "سد الفجوة في الوصول إلى تصوير صحة المرأة في أنحاء المملكة",
    },
    summary: {
      en: "Mobile mammography units and community outreach are reaching patients who once had to travel for basic screening.",
      ar: "وحدات التصوير الشعاعي المتنقلة والمبادرات المجتمعية تصل اليوم إلى مريضات كنّ يضطررن للسفر لإجراء الفحوصات الأساسية.",
    },
    featured: false,
  },
  {
    id: "ai-reading-scans",
    category: "ai",
    date: { en: "May 30, 2026", ar: "٣٠ مايو ٢٠٢٦" },
    readMinutes: 6,
    author: { en: "Omar Al-Zahrani", ar: "عمر الزهراني" },
    title: {
      en: "Can AI Read a Scan Better Than a Radiologist? Wrong Question.",
      ar: "هل يقرأ الذكاء الاصطناعي الأشعة أفضل من الطبيب؟ سؤال غير دقيق",
    },
    summary: {
      en: "The real story is triage speed and second opinions, not replacement — and Saudi hospitals are already testing it.",
      ar: "القصة الحقيقية تتعلق بسرعة الفرز والرأي الثاني وليس الاستبدال، والمستشفيات السعودية بدأت تجربة ذلك بالفعل.",
    },
    featured: true,
  },
  {
    id: "patient-questions",
    category: "awareness",
    date: { en: "May 21, 2026", ar: "٢١ مايو ٢٠٢٦" },
    readMinutes: 4,
    author: { en: "Noura Al-Ghamdi", ar: "نورة الغامدي" },
    title: {
      en: "Five Questions to Ask Before Any Imaging Test",
      ar: "خمسة أسئلة يجب طرحها قبل أي فحص تصويري",
    },
    summary: {
      en: "A short checklist that helps patients understand why a scan is ordered and what happens to the results.",
      ar: "قائمة مختصرة تساعد المريض على فهم سبب طلب الفحص ومصير نتائجه بعد ذلك.",
    },
    featured: false,
  },
  {
    id: "rural-screening",
    category: "public",
    date: { en: "May 12, 2026", ar: "١٢ مايو ٢٠٢٦" },
    readMinutes: 8,
    author: { en: "Yousef Al-Anazi", ar: "يوسف العنزي" },
    title: {
      en: "Bringing Early Screening to Saudi Arabia's Smaller Cities",
      ar: "نقل الفحص المبكر إلى المدن الصغيرة في المملكة",
    },
    summary: {
      en: "A look at volunteer-run screening days and what it takes to scale them nationally.",
      ar: "نظرة على أيام الفحص التطوعية وما يتطلبه توسيع نطاقها على المستوى الوطني.",
    },
    featured: false,
  },
];

// ---------------------------------------------------------------------------
// YOUTH STORIES — sample bilingual dataset.
// ---------------------------------------------------------------------------
const stories = [
  {
    id: "wurayf-radiology",
    field: { en: "Radiology Student & Content Creator", ar: "طالبة أشعة وصانعة محتوى صحي" },
    name: { en: "Wurayf Alotaibi", ar: "وريف العتيبي" },
    achievement: {
      en: "Built a following of young Saudis by translating radiology concepts into everyday language.",
      ar: "بنت جمهورًا من الشباب السعودي عبر ترجمة مفاهيم الأشعة إلى لغة يومية مبسّطة.",
    },
    excerpt: {
      en: "\"I used to explain scans to my own family after clinic hours. I realized the real gap wasn't knowledge — it was translation.\"",
      ar: "\"كنت أشرح الفحوصات لعائلتي بعد ساعات العيادة. أدركت أن الفجوة الحقيقية لم تكن في المعرفة، بل في طريقة إيصالها.\"",
    },
    featured: true,
  },
  {
    id: "faisal-research",
    field: { en: "Radiation Safety Researcher", ar: "باحث في السلامة الإشعاعية" },
    name: { en: "Faisal Al-Dossari", ar: "فيصل الدوسري" },
    achievement: {
      en: "Co-authored a national dose-optimization study adopted by two regional hospitals.",
      ar: "شارك في تأليف دراسة وطنية لتحسين الجرعات الإشعاعية تبنّتها مستشفيان إقليميان.",
    },
    excerpt: {
      en: "\"Every milliSievert we shave off adds up across a hospital's whole year of scans.\"",
      ar: "\"كل جزء نقلله من الجرعة الإشعاعية يُحدث فرقًا تراكميًا على مدى عام كامل من الفحوصات.\"",
    },
    featured: false,
  },
  {
    id: "dana-volunteer",
    field: { en: "Volunteer Coordinator", ar: "منسقة تطوع" },
    name: { en: "Dana Al-Qahtani", ar: "دانة القحطاني" },
    achievement: {
      en: "Organized free ultrasound screening days across three smaller cities in under a year.",
      ar: "نظّمت أيام فحص مجانية بالموجات فوق الصوتية في ثلاث مدن صغيرة خلال أقل من عام.",
    },
    excerpt: {
      en: "\"The hardest part was never the medical logistics — it was convincing people screening wasn't only for when something feels wrong.\"",
      ar: "\"لم يكن التحدي الأصعب في اللوجستيات الطبية، بل في إقناع الناس أن الفحص ليس فقط عند الشعور بالألم.\"",
    },
    featured: false,
  },
  {
    id: "omar-innovator",
    field: { en: "Health-Tech Entrepreneur", ar: "رائد أعمال في التقنية الصحية" },
    name: { en: "Omar Al-Zahrani", ar: "عمر الزهراني" },
    achievement: {
      en: "Co-founded a triage-assist tool now piloted in two Riyadh clinics.",
      ar: "شارك في تأسيس أداة لدعم الفرز الطبي تُجرَّب حاليًا في عيادتين بالرياض.",
    },
    excerpt: {
      en: "\"We're not replacing the radiologist's judgment. We're buying them back their time.\"",
      ar: "\"نحن لا نستبدل قرار أخصائي الأشعة، بل نمنحه وقته مرة أخرى.\"",
    },
    featured: false,
  },
];

// ---------------------------------------------------------------------------
// OPPORTUNITIES & EVENTS — sample bilingual dataset.
// status: "open" | "soon" | "closed". format: "online" | "inPerson".
// ---------------------------------------------------------------------------
const opportunities = [
  {
    id: "intl-healthcare-conf",
    title: { en: "International Healthcare Conference", ar: "المؤتمر الدولي للرعاية الصحية" },
    org: { en: "Saudi Health Council", ar: "المجلس الصحي السعودي" },
    city: { en: "Riyadh", ar: "الرياض" },
    date: { en: "15–17 September 2026", ar: "١٥–١٧ سبتمبر ٢٠٢٦" },
    deadline: { en: "15 September 2026", ar: "١٥ سبتمبر ٢٠٢٦" },
    eligibility: { en: "Open to students and early-career professionals", ar: "متاح للطلاب والمهنيين في بداية مسيرتهم" },
    category: "research",
    status: "open",
    format: "inPerson",
  },
  {
    id: "mri-workshop",
    title: { en: "Hands-On MRI Safety Workshop", ar: "ورشة عملية عن سلامة الرنين المغناطيسي" },
    org: { en: "King Faisal Specialist Hospital", ar: "مستشفى الملك فيصل التخصصي" },
    city: { en: "Jeddah", ar: "جدة" },
    date: { en: "3 October 2026", ar: "٣ أكتوبر ٢٠٢٦" },
    deadline: { en: "20 September 2026", ar: "٢٠ سبتمبر ٢٠٢٦" },
    eligibility: { en: "Radiology and imaging students", ar: "طلاب الأشعة والتصوير الطبي" },
    category: "mri",
    status: "open",
    format: "inPerson",
  },
  {
    id: "screening-volunteer",
    title: { en: "Community Screening Day Volunteers", ar: "متطوعون ليوم الفحص المجتمعي" },
    org: { en: "Saudi Youth Lens Community", ar: "مجتمع عدسة الشباب السعودي" },
    city: { en: "Abha", ar: "أبها" },
    date: { en: "8 November 2026", ar: "٨ نوفمبر ٢٠٢٦" },
    deadline: { en: "25 October 2026", ar: "٢٥ أكتوبر ٢٠٢٦" },
    eligibility: { en: "Open to all — no medical background required", ar: "متاح للجميع — لا يشترط خلفية طبية" },
    category: "public",
    status: "soon",
    format: "inPerson",
  },
  {
    id: "ai-healthcare-webinar",
    title: { en: "AI in Healthcare: A Beginner's Webinar", ar: "الذكاء الاصطناعي في الرعاية الصحية: ندوة للمبتدئين" },
    org: { en: "Saudi Digital Health Society", ar: "الجمعية السعودية للصحة الرقمية" },
    city: { en: "Online", ar: "عبر الإنترنت" },
    date: { en: "22 August 2026", ar: "٢٢ أغسطس ٢٠٢٦" },
    deadline: { en: "20 August 2026", ar: "٢٠ أغسطس ٢٠٢٦" },
    eligibility: { en: "Open to all students", ar: "متاح لجميع الطلاب" },
    category: "ai",
    status: "open",
    format: "online",
  },
  {
    id: "womens-health-internship",
    title: { en: "Women's Imaging Summer Internship", ar: "برنامج تدريب صيفي في تصوير صحة المرأة" },
    org: { en: "National Guard Health Affairs", ar: "الشؤون الصحية للحرس الوطني" },
    city: { en: "Dammam", ar: "الدمام" },
    date: { en: "1–30 June 2027", ar: "١–٣٠ يونيو ٢٠٢٧" },
    deadline: { en: "1 April 2027", ar: "١ أبريل ٢٠٢٧" },
    eligibility: { en: "Final-year radiology students", ar: "طلاب السنة الأخيرة في تخصص الأشعة" },
    category: "womens",
    status: "soon",
    format: "inPerson",
  },
  {
    id: "radiation-safety-training",
    title: { en: "Radiation Safety Certification Training", ar: "دورة اعتماد السلامة الإشعاعية" },
    org: { en: "Saudi FDA", ar: "الهيئة العامة للغذاء والدواء" },
    city: { en: "Riyadh", ar: "الرياض" },
    date: { en: "12 July 2026", ar: "١٢ يوليو ٢٠٢٦" },
    deadline: { en: "5 July 2026", ar: "٥ يوليو ٢٠٢٦" },
    eligibility: { en: "Licensed radiographers and students", ar: "الفنيون المرخصون وطلاب الأشعة" },
    category: "safety",
    status: "closed",
    format: "inPerson",
  },
];

// ---------------------------------------------------------------------------
// MAGAZINE EDITIONS — sample bilingual dataset. First entry is the current issue.
// ---------------------------------------------------------------------------
const magazineEditions = [
  {
    id: "issue-01",
    issueNumber: 1,
    date: { en: "July 2026", ar: "يوليو ٢٠٢٦" },
    theme: { en: "The Future of Radiology", ar: "مستقبل الأشعة" },
    summary: {
      en: "How AI, mobile screening, and a new generation of radiographers are reshaping imaging in the Kingdom.",
      ar: "كيف يعيد الذكاء الاصطناعي والفحص المتنقل وجيل جديد من فنيي الأشعة تشكيل التصوير الطبي في المملكة.",
    },
    hasPdf: true,
  },
  {
    id: "issue-02",
    issueNumber: 2,
    date: { en: "April 2026", ar: "أبريل ٢٠٢٦" },
    theme: { en: "Women in Imaging", ar: "المرأة في التصوير الطبي" },
    summary: {
      en: "Profiles of Saudi women leading imaging departments, plus a look at access gaps still being closed.",
      ar: "ملامح لسعوديات يقدن أقسام التصوير الطبي، ونظرة على فجوات الوصول التي لا تزال تُعالَج.",
    },
    hasPdf: true,
  },
  {
    id: "issue-03",
    issueNumber: 3,
    date: { en: "January 2026", ar: "يناير ٢٠٢٦" },
    theme: { en: "Youth in Public Health", ar: "الشباب في الصحة العامة" },
    summary: {
      en: "Volunteer-led screening days, a first look at rural outreach data, and five students to watch.",
      ar: "أيام فحص بقيادة متطوعين، وأول قراءة لبيانات التوعية في المناطق الريفية، وخمسة طلاب يستحقون المتابعة.",
    },
    hasPdf: false,
  },
];

// ---------------------------------------------------------------------------
// EDITORIAL TEAM — sample bilingual dataset for About page.
// ---------------------------------------------------------------------------
const teamMembers = [
  {
    id: "wurayf",
    name: { en: "Wurayf Alotaibi", ar: "وريف العتيبي" },
    role: { en: "Founder & Editor-in-Chief", ar: "المؤسسة ورئيسة التحرير" },
    bio: {
      en: "Radiology student and youth health content creator.",
      ar: "طالبة أشعة وصانعة محتوى صحي للشباب.",
    },
  },
  {
    id: "lujain",
    name: { en: "Lujain Al-Harbi", ar: "لجين الحربي" },
    role: { en: "Science Editor", ar: "محررة علمية" },
    bio: {
      en: "MRI technologist focused on making imaging science approachable.",
      ar: "أخصائية رنين مغناطيسي تركز على تبسيط علم التصوير الطبي.",
    },
  },
  {
    id: "faisal",
    name: { en: "Faisal Al-Dossari", ar: "فيصل الدوسري" },
    role: { en: "Research Lead", ar: "رئيس قسم الأبحاث" },
    bio: {
      en: "Radiation safety researcher and occasional contributor.",
      ar: "باحث في السلامة الإشعاعية ومساهم بين الحين والآخر.",
    },
  },
  {
    id: "dana",
    name: { en: "Dana Al-Qahtani", ar: "دانة القحطاني" },
    role: { en: "Community Editor", ar: "محررة المجتمع" },
    bio: {
      en: "Coordinates volunteer screening days and community stories.",
      ar: "تنسّق أيام الفحص التطوعية وقصص المجتمع.",
    },
  },
];

// ---------------------------------------------------------------------------
// ArticleCard — reusable across Articles page and Featured section.
// Pulls all labels from the active translations object; never hardcodes text.
// ---------------------------------------------------------------------------
function ArticleCard({ article, language, t }) {
  return (
    <article
      className="syl-article-card"
      style={{
        background: "#FFFFFF",
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid #e9e7df",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <div
        style={{
          aspectRatio: "16 / 10",
          background:
            "linear-gradient(135deg, #0B3D2E 0%, #1F7A5C 60%, #16543f 100%)",
          position: "relative",
        }}
        role="img"
        aria-label={
          language === "ar"
            ? `صورة توضيحية لمقال: ${article.title.ar}`
            : `Illustrative image for article: ${article.title.en}`
        }
      >
        <span
          style={{
            position: "absolute",
            top: 14,
            insetInlineStart: 14,
            background: "rgba(247,245,240,0.92)",
            color: "#0B3D2E",
            fontSize: "0.72rem",
            fontWeight: 700,
            padding: "5px 12px",
            borderRadius: 999,
          }}
        >
          {t.categories[article.category]}
        </span>
      </div>

      <div style={{ padding: "22px 22px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3
          style={{
            fontSize: "1.15rem",
            fontWeight: 700,
            lineHeight: 1.35,
            color: "#0B3D2E",
            margin: "0 0 10px",
          }}
        >
          {article.title[language]}
        </h3>
        <p
          style={{
            fontSize: "0.95rem",
            lineHeight: 1.6,
            color: "#54524c",
            margin: "0 0 18px",
            flex: 1,
          }}
        >
          {article.summary[language]}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "0.82rem",
            color: "#8a877e",
            marginBottom: 16,
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span>{article.author[language]}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Clock size={13} aria-hidden="true" />
            {article.readMinutes} {t.articlesSection.minRead}
          </span>
        </div>

        <a
          href={`#article-${article.id}`}
          className="syl-focus"
          style={{
            color: "#1F7A5C",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {t.articlesSection.readMore}
          {language === "ar" ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
        </a>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// StoryCard — reusable across Youth Stories page and home "Latest Stories".
// ---------------------------------------------------------------------------
function StoryCard({ story, language, t, featuredLayout }) {
  return (
    <article
      className="syl-article-card"
      style={{
        background: "#FFFFFF",
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid #e9e7df",
        display: "flex",
        flexDirection: featuredLayout ? (language === "ar" ? "row-reverse" : "row") : "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <div
        style={{
          aspectRatio: featuredLayout ? "1 / 1" : "16 / 11",
          minWidth: featuredLayout ? "38%" : undefined,
          background: "linear-gradient(135deg, #C9A227 0%, #1F7A5C 55%, #0B3D2E 100%)",
        }}
        role="img"
        aria-label={
          language === "ar"
            ? `صورة شخصية لـ ${story.name.ar}`
            : `Portrait photo of ${story.name.en}`
        }
      />
      <div style={{ padding: featuredLayout ? "28px 28px" : "22px 22px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
        <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1F7A5C", marginBottom: 6 }}>
          {story.field[language]}
        </span>
        <h3
          style={{
            fontSize: featuredLayout ? "1.4rem" : "1.1rem",
            fontWeight: 700,
            color: "#0B3D2E",
            margin: "0 0 10px",
          }}
        >
          {story.name[language]}
        </h3>
        <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "#54524c", margin: "0 0 12px" }}>
          {story.achievement[language]}
        </p>
        <p
          style={{
            fontSize: "0.9rem",
            lineHeight: 1.6,
            color: "#3d3d3a",
            fontStyle: "italic",
            margin: "0 0 18px",
            flex: 1,
          }}
        >
          {story.excerpt[language]}
        </p>
        <a
          href={`#story-${story.id}`}
          className="syl-focus"
          style={{
            color: "#1F7A5C",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {t.storiesSection.readStory}
          {language === "ar" ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
        </a>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// EventCard — reusable across Opportunities page and home "Upcoming".
// ---------------------------------------------------------------------------
function EventCard({ event, language, t }) {
  const statusStyles = {
    open: { bg: "#e7f3ee", fg: "#0B3D2E", label: t.opportunitiesSection.statusOpen },
    soon: { bg: "#fbf3de", fg: "#8a6a12", label: t.opportunitiesSection.statusSoon },
    closed: { bg: "#f1efe9", fg: "#8a877e", label: t.opportunitiesSection.statusClosed },
  };
  const status = statusStyles[event.status];

  return (
    <article
      style={{
        background: "#FFFFFF",
        borderRadius: 20,
        border: "1px solid #e9e7df",
        padding: "24px 24px 22px",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      className="syl-article-card"
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#8a877e" }}>{event.org[language]}</span>
        <span
          style={{
            background: status.bg,
            color: status.fg,
            fontSize: "0.75rem",
            fontWeight: 700,
            padding: "4px 12px",
            borderRadius: 999,
            whiteSpace: "nowrap",
          }}
        >
          {status.label}
        </span>
      </div>

      <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0B3D2E", margin: "0 0 14px" }}>
        {event.title[language]}
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.88rem", color: "#54524c", marginBottom: 16 }}>
        <span>{event.city[language]} · {event.date[language]}</span>
        <span>{t.opportunitiesSection.deadline}: {event.deadline[language]}</span>
        <span>{t.opportunitiesSection.eligibility}: {event.eligibility[language]}</span>
      </div>

      <a
        href={`#opportunity-${event.id}`}
        className="syl-focus"
        style={{
          marginTop: "auto",
          textAlign: "center",
          textDecoration: "none",
          background: event.status === "closed" ? "#EDEBE4" : "#0B3D2E",
          color: event.status === "closed" ? "#8a877e" : "#F7F5F0",
          fontWeight: 600,
          fontSize: "0.9rem",
          padding: "11px 18px",
          borderRadius: 999,
          pointerEvents: event.status === "closed" ? "none" : "auto",
        }}
        aria-disabled={event.status === "closed"}
      >
        {t.opportunitiesSection.applyNow}
      </a>
    </article>
  );
}

// ---------------------------------------------------------------------------
// MagazineEdition — reusable for current issue + archive list.
// ---------------------------------------------------------------------------
function MagazineEdition({ edition, language, t, featured }) {
  return (
    <article
      className="syl-article-card"
      style={{
        background: "#FFFFFF",
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid #e9e7df",
        display: "flex",
        flexDirection: featured ? (language === "ar" ? "row-reverse" : "row") : "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <div
        style={{
          aspectRatio: featured ? "3 / 4" : "3 / 4",
          minWidth: featured ? "34%" : undefined,
          background: "linear-gradient(160deg, #0B3D2E 0%, #1F7A5C 65%, #C9A227 130%)",
          display: "flex",
          alignItems: "flex-end",
          padding: 18,
        }}
        role="img"
        aria-label={
          language === "ar"
            ? `غلاف العدد رقم ${edition.issueNumber}: ${edition.theme.ar}`
            : `Cover of Issue ${edition.issueNumber}: ${edition.theme.en}`
        }
      >
        <span style={{ color: "rgba(247,245,240,0.85)", fontWeight: 800, fontSize: featured ? "1.1rem" : "0.95rem" }}>
          {String(edition.issueNumber).padStart(2, "0")}
        </span>
      </div>
      <div style={{ padding: featured ? "28px" : "20px 20px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#8a877e", marginBottom: 8 }}>
          {edition.date[language]}
        </span>
        <h3 style={{ fontSize: featured ? "1.5rem" : "1.1rem", fontWeight: 700, color: "#0B3D2E", margin: "0 0 12px" }}>
          {edition.theme[language]}
        </h3>
        {featured && (
          <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "#54524c", margin: "0 0 20px", flex: 1 }}>
            {edition.summary[language]}
          </p>
        )}
        <div style={{ display: "flex", gap: 10, marginTop: featured ? 0 : "auto", flexWrap: "wrap" }}>
          <a
            href={`#magazine-${edition.id}`}
            className="syl-focus"
            style={{
              textDecoration: "none",
              background: "#0B3D2E",
              color: "#F7F5F0",
              fontWeight: 600,
              fontSize: "0.85rem",
              padding: "9px 16px",
              borderRadius: 999,
            }}
          >
            {t.magazineSection.readOnline}
          </a>
          {edition.hasPdf && (
            <a
              href={`#magazine-${edition.id}-pdf`}
              className="syl-focus"
              style={{
                textDecoration: "none",
                background: "transparent",
                color: "#0B3D2E",
                border: "1.5px solid #0B3D2E",
                fontWeight: 600,
                fontSize: "0.85rem",
                padding: "9px 16px",
                borderRadius: 999,
              }}
            >
              {t.magazineSection.downloadPdf}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// AuthorProfile — reusable for About page editorial team.
// ---------------------------------------------------------------------------
function AuthorProfile({ member, language }) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 20,
        border: "1px solid #e9e7df",
        padding: "22px 20px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #1F7A5C, #0B3D2E)",
          margin: "0 auto 16px",
        }}
        role="img"
        aria-label={
          language === "ar" ? `صورة شخصية لـ ${member.name.ar}` : `Portrait photo of ${member.name.en}`
        }
      />
      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0B3D2E", margin: "0 0 4px" }}>
        {member.name[language]}
      </h3>
      <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#1F7A5C", margin: "0 0 10px" }}>
        {member.role[language]}
      </p>
      <p style={{ fontSize: "0.88rem", color: "#54524c", lineHeight: 1.55, margin: 0 }}>{member.bio[language]}</p>
    </div>
  );
}

export default function SaudiYouthLens() {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const stored = window.localStorage.getItem(LANG_KEY);
      if (stored === "en" || stored === "ar") return stored;
    }
    return "ar";
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [oppCity, setOppCity] = useState("all");
  const [oppCategory, setOppCategory] = useState("all");
  const [oppStatus, setOppStatus] = useState("all");
  const [oppFormat, setOppFormat] = useState("all");

  const [contactForm, setContactForm] = useState({ name: "", email: "", reason: "question", message: "" });
  const [contactErrors, setContactErrors] = useState({});
  const [contactStatus, setContactStatus] = useState("idle"); // idle | submitting | success

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle"); // idle | submitting | success

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(LANG_KEY, language);
    }
  }, [language]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = translations[language];
  const isRTL = t.dir === "rtl";
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ar" ? "en" : "ar"));
    setMobileMenuOpen(false);
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!contactForm.name.trim()) errors.name = t.contactSection.errorRequired;
    if (!contactForm.email.trim()) errors.email = t.contactSection.errorRequired;
    else if (!isValidEmail(contactForm.email)) errors.email = t.contactSection.errorEmail;
    if (!contactForm.message.trim()) errors.message = t.contactSection.errorRequired;

    setContactErrors(errors);
    if (Object.keys(errors).length > 0) return;

    // NOTE: no backend is connected yet. Wire this to a real endpoint
    // (e.g. a serverless function or a form service like Formspree) before
    // going live — this only simulates the submit/success UI states.
    setContactStatus("submitting");
    setTimeout(() => {
      setContactStatus("success");
      setContactForm({ name: "", email: "", reason: "question", message: "" });
    }, 700);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError(t.newsletterSection.errorEmail);
      return;
    }
    setNewsletterError("");
    // NOTE: same as the contact form — no backend connected yet.
    setNewsletterStatus("submitting");
    setTimeout(() => {
      setNewsletterStatus("success");
      setNewsletterEmail("");
    }, 700);
  };

  const categoryKeys = useMemo(() => Object.keys(translations.en.categories), []);
  const featuredArticles = useMemo(() => articles.filter((a) => a.featured), []);
  const filteredArticles = useMemo(
    () => (activeCategory === "all" ? articles : articles.filter((a) => a.category === activeCategory)),
    [activeCategory]
  );

  const featuredStory = useMemo(() => stories.find((s) => s.featured), []);
  const otherStories = useMemo(() => stories.filter((s) => !s.featured), []);

  const oppCities = useMemo(() => [...new Set(opportunities.map((o) => o.city.en))], []);
  const filteredOpportunities = useMemo(
    () =>
      opportunities.filter((o) => {
        if (oppCity !== "all" && o.city.en !== oppCity) return false;
        if (oppCategory !== "all" && o.category !== oppCategory) return false;
        if (oppStatus !== "all" && o.status !== oppStatus) return false;
        if (oppFormat !== "all" && o.format !== oppFormat) return false;
        return true;
      }),
    [oppCity, oppCategory, oppStatus, oppFormat]
  );
  const upcomingOpportunities = useMemo(
    () => opportunities.filter((o) => o.status !== "closed").slice(0, 3),
    []
  );

  return (
    <div
      dir={t.dir}
      lang={language}
      style={{
        fontFamily:
          language === "ar"
            ? "'IBM Plex Sans Arabic', 'Noto Kufi Arabic', sans-serif"
            : "'Inter', sans-serif",
        background: "#F7F5F0",
        color: "#1C1C1C",
        minHeight: "100vh",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }

        .syl-focus:focus-visible {
          outline: 2px solid #1F7A5C;
          outline-offset: 3px;
          border-radius: 4px;
        }

        .syl-scanline {
          position: relative;
          overflow: hidden;
        }
        .syl-scanline::after {
          content: "";
          position: absolute;
          top: 0;
          inset-inline-start: -30%;
          width: 30%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(31,122,92,0.35), transparent);
          animation: syl-sweep 5s ease-in-out infinite;
        }
        [dir="rtl"] .syl-scanline::after {
          background: linear-gradient(270deg, transparent, rgba(31,122,92,0.35), transparent);
        }
        @keyframes syl-sweep {
          0% { inset-inline-start: -30%; }
          50% { inset-inline-start: 100%; }
          100% { inset-inline-start: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .syl-scanline::after { animation: none; display: none; }
        }

        .syl-navlink {
          position: relative;
          text-decoration: none;
          color: #1C1C1C;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 8px 2px;
        }
        .syl-navlink::after {
          content: "";
          position: absolute;
          bottom: 2px;
          left: 0;
          right: 0;
          height: 2px;
          background: #1F7A5C;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.25s ease;
        }
        .syl-navlink:hover::after { transform: scaleX(1); }

        .syl-btn-primary {
          background: #0B3D2E;
          color: #F7F5F0;
          border: none;
          padding: 14px 28px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s ease, transform 0.15s ease;
        }
        .syl-btn-primary:hover { background: #124d3a; transform: translateY(-1px); }

        .syl-btn-secondary {
          background: transparent;
          color: #0B3D2E;
          border: 1.5px solid #0B3D2E;
          padding: 14px 28px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s ease, transform 0.15s ease;
        }
        .syl-btn-secondary:hover { background: rgba(11,61,46,0.06); transform: translateY(-1px); }

        .syl-lang-switch {
          background: #EDEBE4;
          border: 1px solid #d9d6cc;
          color: #0B3D2E;
          padding: 8px 16px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .syl-lang-switch:hover { background: #e2dfd5; }

        .syl-social-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(247,245,240,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #F7F5F0;
          transition: background 0.2s ease;
        }
        .syl-social-icon:hover { background: rgba(247,245,240,0.18); }

        .syl-article-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(11,61,46,0.1);
        }

        .syl-input, .syl-textarea, .syl-select {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid #d9d6cc;
          background: #F7F5F0;
          color: #1C1C1C;
          font-family: inherit;
          font-size: 0.95rem;
        }
        .syl-input:focus, .syl-textarea:focus, .syl-select:focus {
          outline: 2px solid #1F7A5C;
          outline-offset: 2px;
          border-color: #1F7A5C;
        }
        .syl-input-error {
          border-color: #b23b3b;
        }

        @media (max-width: 860px) {
          .syl-desktop-nav { display: none !important; }
          .syl-mobile-toggle { display: flex !important; }
          .syl-hero-title { font-size: 2.6rem !important; }
          .syl-footer-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 861px) {
          .syl-mobile-panel { display: none !important; }
        }
      `}</style>

      {/* ================= NAV ================= */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: scrolled ? "rgba(247,245,240,0.92)" : "#F7F5F0",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          borderBottom: scrolled ? "1px solid #e4e1d8" : "1px solid transparent",
          transition: "all 0.25s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            className="syl-focus"
            style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
            aria-label={t.logoAriaLabel}
          >
            <div
              aria-hidden="true"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: "#0B3D2E",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid #F7F5F0" }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "#0B3D2E", letterSpacing: "-0.01em" }}>
              {language === "ar" ? "عدسة الشباب" : "Saudi Youth Lens"}
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            className="syl-desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: 28 }}
            aria-label={language === "ar" ? "التنقل الرئيسي" : "Main navigation"}
          >
            {NAV_ORDER.map((key) => (
              <a key={key} href={`#${key}`} className="syl-navlink syl-focus">
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              className="syl-focus"
              aria-label={t.search}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#1C1C1C",
                display: "flex",
                padding: 6,
              }}
            >
              <Search size={20} />
            </button>

            <button onClick={toggleLanguage} className="syl-lang-switch syl-focus" aria-label={t.langSwitchAriaLabel}>
              {t.langSwitchLabel}
            </button>

            <button
              className="syl-mobile-toggle syl-focus"
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#0B3D2E",
                padding: 6,
              }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? (language === "ar" ? "إغلاق القائمة" : "Close menu") : t.menu}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {mobileMenuOpen && (
          <div
            className="syl-mobile-panel"
            style={{
              borderTop: "1px solid #e4e1d8",
              padding: "12px 24px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              background: "#F7F5F0",
            }}
          >
            {NAV_ORDER.map((key) => (
              <a
                key={key}
                href={`#${key}`}
                className="syl-focus"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  color: "#1C1C1C",
                  fontWeight: 500,
                  padding: "12px 4px",
                  borderBottom: "1px solid #e9e7df",
                }}
              >
                {t.nav[key]}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="syl-scanline"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "88px 24px 96px",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        <p
          style={{
            color: "#1F7A5C",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            textTransform: language === "ar" ? "none" : "uppercase",
            marginBottom: 20,
          }}
        >
          {t.hero.eyebrow}
        </p>
        <h1
          className="syl-hero-title"
          style={{
            fontSize: "4.2rem",
            lineHeight: 1.05,
            fontWeight: 800,
            letterSpacing: language === "ar" ? "0" : "-0.03em",
            color: "#0B3D2E",
            margin: "0 0 28px",
            maxWidth: 780,
          }}
        >
          {t.hero.title}
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: 1.6,
            color: "#3d3d3a",
            maxWidth: 620,
            margin: "0 0 40px",
          }}
        >
          {t.hero.description}
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#magazine" style={{ textDecoration: "none" }}>
            <button className="syl-btn-primary syl-focus">
              {t.hero.ctaPrimary}
              <ArrowIcon size={16} />
            </button>
          </a>
          <a href="#articles" style={{ textDecoration: "none" }}>
            <button className="syl-btn-secondary syl-focus">{t.hero.ctaSecondary}</button>
          </a>
        </div>

        {/* Signature strip: subtle imaging-pass motif, echoes radiology without a literal icon */}
        <div
          style={{
            marginTop: 72,
            height: 1,
            background: "linear-gradient(90deg, #0B3D2E 0%, #1F7A5C 35%, #C9A227 60%, transparent 100%)",
            opacity: 0.5,
          }}
        />
      </section>

      {/* ================= FEATURED ARTICLES (home page) ================= */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "20px 24px 80px",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        <p
          style={{
            color: "#1F7A5C",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            textTransform: language === "ar" ? "none" : "uppercase",
            marginBottom: 10,
          }}
        >
          {t.featuredSection.eyebrow}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <h2 style={{ fontSize: "2.1rem", fontWeight: 800, color: "#0B3D2E", margin: 0 }}>
            {t.featuredSection.heading}
          </h2>
          <a
            href="#articles"
            className="syl-focus"
            style={{
              color: "#1F7A5C",
              fontWeight: 600,
              fontSize: "0.95rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {t.articlesSection.viewAll}
            {isRTL ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {featuredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} language={language} t={t} />
          ))}
        </div>
      </section>

      {/* ================= ARTICLES (full page section) ================= */}
      <section
        id="articles"
        style={{
          background: "#EDEBE4",
          borderTop: "1px solid #e4e1d8",
          padding: "72px 24px 88px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: isRTL ? "right" : "left" }}>
          <p
            style={{
              color: "#1F7A5C",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.06em",
              textTransform: language === "ar" ? "none" : "uppercase",
              marginBottom: 10,
            }}
          >
            {t.articlesSection.eyebrow}
          </p>
          <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "#0B3D2E", margin: "0 0 14px" }}>
            {t.articlesSection.heading}
          </h2>
          <p style={{ fontSize: "1.05rem", color: "#54524c", maxWidth: 620, margin: "0 0 36px", lineHeight: 1.6 }}>
            {t.articlesSection.description}
          </p>

          {/* Category filter tabs */}
          <div
            role="tablist"
            aria-label={language === "ar" ? "تصفية حسب التصنيف" : "Filter by category"}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 36,
            }}
          >
            <button
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className="syl-focus"
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                fontSize: "0.88rem",
                fontWeight: 600,
                cursor: "pointer",
                border: activeCategory === "all" ? "1px solid #0B3D2E" : "1px solid #d9d6cc",
                background: activeCategory === "all" ? "#0B3D2E" : "#F7F5F0",
                color: activeCategory === "all" ? "#F7F5F0" : "#1C1C1C",
                transition: "all 0.2s ease",
              }}
            >
              {t.articlesSection.filterAll}
            </button>
            {categoryKeys.map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeCategory === key}
                onClick={() => setActiveCategory(key)}
                className="syl-focus"
                style={{
                  padding: "9px 18px",
                  borderRadius: 999,
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: activeCategory === key ? "1px solid #0B3D2E" : "1px solid #d9d6cc",
                  background: activeCategory === key ? "#0B3D2E" : "#F7F5F0",
                  color: activeCategory === key ? "#F7F5F0" : "#1C1C1C",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {t.categories[key]}
              </button>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} language={language} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= LATEST YOUTH STORIES (home page) ================= */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        <p
          style={{
            color: "#1F7A5C",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            textTransform: language === "ar" ? "none" : "uppercase",
            marginBottom: 10,
          }}
        >
          {t.storiesSection.homeEyebrow}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <h2 style={{ fontSize: "2.1rem", fontWeight: 800, color: "#0B3D2E", margin: 0 }}>
            {t.storiesSection.homeHeading}
          </h2>
          <a
            href="#stories"
            className="syl-focus"
            style={{
              color: "#1F7A5C",
              fontWeight: 600,
              fontSize: "0.95rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {t.storiesSection.discoverMore}
            {isRTL ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
          </a>
        </div>

        {featuredStory && (
          <div style={{ marginBottom: 24 }}>
            <StoryCard story={featuredStory} language={language} t={t} featuredLayout />
          </div>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {otherStories.slice(0, 3).map((story) => (
            <StoryCard key={story.id} story={story} language={language} t={t} />
          ))}
        </div>
      </section>

      {/* ================= UPCOMING OPPORTUNITIES (home page) ================= */}
      <section
        style={{
          background: "#EDEBE4",
          borderTop: "1px solid #e4e1d8",
          padding: "72px 24px 80px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: isRTL ? "right" : "left" }}>
          <p
            style={{
              color: "#1F7A5C",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.06em",
              textTransform: language === "ar" ? "none" : "uppercase",
              marginBottom: 10,
            }}
          >
            {t.opportunitiesSection.homeEyebrow}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <h2 style={{ fontSize: "2.1rem", fontWeight: 800, color: "#0B3D2E", margin: 0 }}>
              {t.opportunitiesSection.homeHeading}
            </h2>
            <a
              href="#opportunities"
              className="syl-focus"
              style={{
                color: "#1F7A5C",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {t.opportunitiesSection.viewAll}
              {isRTL ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
            </a>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {upcomingOpportunities.map((event) => (
              <EventCard key={event.id} event={event} language={language} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= YOUTH STORIES (full page section) ================= */}
      <section
        id="stories"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        <p
          style={{
            color: "#1F7A5C",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            textTransform: language === "ar" ? "none" : "uppercase",
            marginBottom: 10,
          }}
        >
          {t.storiesSection.eyebrow}
        </p>
        <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "#0B3D2E", margin: "0 0 14px" }}>
          {t.storiesSection.heading}
        </h2>
        <p style={{ fontSize: "1.05rem", color: "#54524c", maxWidth: 620, margin: "0 0 40px", lineHeight: 1.6 }}>
          {t.storiesSection.description}
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} language={language} t={t} />
          ))}
        </div>
      </section>

      {/* ================= OPPORTUNITIES & EVENTS (full page section) ================= */}
      <section
        id="opportunities"
        style={{
          background: "#EDEBE4",
          borderTop: "1px solid #e4e1d8",
          padding: "72px 24px 88px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: isRTL ? "right" : "left" }}>
          <p
            style={{
              color: "#1F7A5C",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.06em",
              textTransform: language === "ar" ? "none" : "uppercase",
              marginBottom: 10,
            }}
          >
            {t.opportunitiesSection.eyebrow}
          </p>
          <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "#0B3D2E", margin: "0 0 14px" }}>
            {t.opportunitiesSection.heading}
          </h2>
          <p style={{ fontSize: "1.05rem", color: "#54524c", maxWidth: 620, margin: "0 0 36px", lineHeight: 1.6 }}>
            {t.opportunitiesSection.description}
          </p>

          {/* Filters */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 14,
              marginBottom: 36,
              background: "#FFFFFF",
              border: "1px solid #e4e1d8",
              borderRadius: 16,
              padding: 18,
            }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.82rem", fontWeight: 600, color: "#54524c" }}>
              {t.opportunitiesSection.filterCity}
              <select
                className="syl-focus"
                value={oppCity}
                onChange={(e) => setOppCity(e.target.value)}
                style={{ padding: "9px 10px", borderRadius: 10, border: "1px solid #d9d6cc", background: "#F7F5F0", color: "#1C1C1C" }}
              >
                <option value="all">{t.opportunitiesSection.allCities}</option>
                {oppCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.82rem", fontWeight: 600, color: "#54524c" }}>
              {t.opportunitiesSection.filterCategory}
              <select
                className="syl-focus"
                value={oppCategory}
                onChange={(e) => setOppCategory(e.target.value)}
                style={{ padding: "9px 10px", borderRadius: 10, border: "1px solid #d9d6cc", background: "#F7F5F0", color: "#1C1C1C" }}
              >
                <option value="all">{t.opportunitiesSection.allCategories}</option>
                {categoryKeys.map((key) => (
                  <option key={key} value={key}>
                    {t.categories[key]}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.82rem", fontWeight: 600, color: "#54524c" }}>
              {t.opportunitiesSection.filterStatus}
              <select
                className="syl-focus"
                value={oppStatus}
                onChange={(e) => setOppStatus(e.target.value)}
                style={{ padding: "9px 10px", borderRadius: 10, border: "1px solid #d9d6cc", background: "#F7F5F0", color: "#1C1C1C" }}
              >
                <option value="all">{t.opportunitiesSection.allStatuses}</option>
                <option value="open">{t.opportunitiesSection.statusOpen}</option>
                <option value="soon">{t.opportunitiesSection.statusSoon}</option>
                <option value="closed">{t.opportunitiesSection.statusClosed}</option>
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.82rem", fontWeight: 600, color: "#54524c" }}>
              {t.opportunitiesSection.filterFormat}
              <select
                className="syl-focus"
                value={oppFormat}
                onChange={(e) => setOppFormat(e.target.value)}
                style={{ padding: "9px 10px", borderRadius: 10, border: "1px solid #d9d6cc", background: "#F7F5F0", color: "#1C1C1C" }}
              >
                <option value="all">{t.opportunitiesSection.allFormats}</option>
                <option value="online">{t.opportunitiesSection.formatOnline}</option>
                <option value="inPerson">{t.opportunitiesSection.formatInPerson}</option>
              </select>
            </label>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {filteredOpportunities.map((event) => (
              <EventCard key={event.id} event={event} language={language} t={t} />
            ))}
          </div>
          {filteredOpportunities.length === 0 && (
            <p style={{ color: "#8a877e", fontSize: "0.95rem" }}>
              {language === "ar" ? "لا توجد فرص مطابقة لهذه الفلاتر حاليًا." : "No opportunities match these filters right now."}
            </p>
          )}
        </div>
      </section>

      {/* ================= MAGAZINE (full page section) ================= */}
      <section
        id="magazine"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        <p
          style={{
            color: "#1F7A5C",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            textTransform: language === "ar" ? "none" : "uppercase",
            marginBottom: 10,
          }}
        >
          {t.magazineSection.eyebrow}
        </p>
        <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "#0B3D2E", margin: "0 0 14px" }}>
          {t.magazineSection.heading}
        </h2>
        <p style={{ fontSize: "1.05rem", color: "#54524c", maxWidth: 620, margin: "0 0 40px", lineHeight: 1.6 }}>
          {t.magazineSection.description}
        </p>

        <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "#8a877e", marginBottom: 18 }}>
          {t.magazineSection.currentIssue}
        </h3>
        <div style={{ marginBottom: 48 }}>
          <MagazineEdition edition={magazineEditions[0]} language={language} t={t} featured />
        </div>

        <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "#8a877e", marginBottom: 18 }}>
          {t.magazineSection.archive}
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {magazineEditions.slice(1).map((edition) => (
            <MagazineEdition key={edition.id} edition={edition} language={language} t={t} />
          ))}
        </div>
      </section>

      {/* ================= ABOUT US (full page section) ================= */}
      <section
        id="about"
        style={{
          background: "#EDEBE4",
          borderTop: "1px solid #e4e1d8",
          padding: "80px 24px 88px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: isRTL ? "right" : "left" }}>
          <p
            style={{
              color: "#1F7A5C",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.06em",
              textTransform: language === "ar" ? "none" : "uppercase",
              marginBottom: 10,
            }}
          >
            {t.aboutSection.eyebrow}
          </p>
          <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "#0B3D2E", margin: "0 0 40px" }}>
            {t.aboutSection.heading}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
              marginBottom: 56,
            }}
          >
            <div style={{ background: "#FFFFFF", borderRadius: 20, border: "1px solid #e4e1d8", padding: 28 }}>
              <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "#1F7A5C", marginBottom: 14 }}>
                {t.aboutSection.missionLabel}
              </h3>
              <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#1C1C1C", margin: 0 }}>
                {t.aboutSection.mission}
              </p>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 20, border: "1px solid #e4e1d8", padding: 28 }}>
              <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "#1F7A5C", marginBottom: 14 }}>
                {t.aboutSection.visionLabel}
              </h3>
              <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#1C1C1C", margin: 0 }}>
                {t.aboutSection.vision}
              </p>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 20, border: "1px solid #e4e1d8", padding: 28 }}>
              <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "#1F7A5C", marginBottom: 14 }}>
                {t.aboutSection.valuesLabel}
              </h3>
              <ul style={{ margin: 0, paddingInlineStart: 20, color: "#1C1C1C", lineHeight: 1.9 }}>
                {t.aboutSection.values.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#0B3D2E", marginBottom: 24 }}>
            {t.aboutSection.teamHeading}
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 20,
            }}
          >
            {teamMembers.map((member) => (
              <AuthorProfile key={member.id} member={member} language={language} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section
        style={{
          background: "#0B3D2E",
          padding: "64px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "1.7rem", fontWeight: 800, color: "#F7F5F0", margin: "0 0 10px" }}>
            {t.newsletterSection.heading}
          </h2>
          <p style={{ color: "rgba(247,245,240,0.75)", fontSize: "1rem", margin: "0 0 28px", lineHeight: 1.6 }}>
            {t.newsletterSection.description}
          </p>

          {newsletterStatus === "success" ? (
            <p
              role="status"
              style={{
                background: "rgba(247,245,240,0.12)",
                color: "#F7F5F0",
                fontWeight: 600,
                padding: "14px 20px",
                borderRadius: 12,
                margin: 0,
              }}
            >
              {t.newsletterSection.success}
            </p>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}
            >
              <label htmlFor="newsletter-email" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>
                {t.newsletterSection.emailPlaceholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="syl-input syl-focus"
                style={{
                  maxWidth: 320,
                  background: "#F7F5F0",
                  borderColor: newsletterError ? "#e5a3a3" : "transparent",
                }}
                placeholder={t.newsletterSection.emailPlaceholder}
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-invalid={Boolean(newsletterError)}
                aria-describedby={newsletterError ? "newsletter-error" : undefined}
              />
              <button
                type="submit"
                className="syl-focus"
                disabled={newsletterStatus === "submitting"}
                style={{
                  background: "#C9A227",
                  color: "#1C1C1C",
                  border: "none",
                  fontWeight: 700,
                  padding: "12px 24px",
                  borderRadius: 999,
                  cursor: newsletterStatus === "submitting" ? "default" : "pointer",
                  opacity: newsletterStatus === "submitting" ? 0.7 : 1,
                }}
              >
                {newsletterStatus === "submitting" ? t.newsletterSection.subscribing : t.newsletterSection.subscribe}
              </button>
            </form>
          )}
          {newsletterError && (
            <p id="newsletter-error" role="alert" style={{ color: "#f2b8b8", fontSize: "0.85rem", marginTop: 10 }}>
              {newsletterError}
            </p>
          )}
        </div>
      </section>

      {/* ================= CONTACT US (full page section) ================= */}
      <section
        id="contact"
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: "80px 24px 96px",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        <p
          style={{
            color: "#1F7A5C",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
            textTransform: language === "ar" ? "none" : "uppercase",
            marginBottom: 10,
          }}
        >
          {t.contactSection.eyebrow}
        </p>
        <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "#0B3D2E", margin: "0 0 14px" }}>
          {t.contactSection.heading}
        </h2>
        <p style={{ fontSize: "1.05rem", color: "#54524c", margin: "0 0 36px", lineHeight: 1.6 }}>
          {t.contactSection.description}
        </p>

        {contactStatus === "success" ? (
          <div
            role="status"
            style={{
              background: "#e7f3ee",
              border: "1px solid #bfe0d2",
              borderRadius: 16,
              padding: 28,
            }}
          >
            <h3 style={{ color: "#0B3D2E", margin: "0 0 8px", fontSize: "1.15rem" }}>
              {t.contactSection.successTitle}
            </h3>
            <p style={{ color: "#3d3d3a", margin: 0, lineHeight: 1.6 }}>{t.contactSection.successBody}</p>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label htmlFor="contact-name" style={{ display: "block", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6, color: "#1C1C1C" }}>
                {t.contactSection.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                className={`syl-input syl-focus ${contactErrors.name ? "syl-input-error" : ""}`}
                placeholder={t.contactSection.namePlaceholder}
                value={contactForm.name}
                onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                aria-invalid={Boolean(contactErrors.name)}
                aria-describedby={contactErrors.name ? "contact-name-error" : undefined}
              />
              {contactErrors.name && (
                <p id="contact-name-error" role="alert" style={{ color: "#b23b3b", fontSize: "0.85rem", marginTop: 6 }}>
                  {contactErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" style={{ display: "block", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6, color: "#1C1C1C" }}>
                {t.contactSection.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                className={`syl-input syl-focus ${contactErrors.email ? "syl-input-error" : ""}`}
                placeholder={t.contactSection.emailPlaceholder}
                value={contactForm.email}
                onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                aria-invalid={Boolean(contactErrors.email)}
                aria-describedby={contactErrors.email ? "contact-email-error" : undefined}
              />
              {contactErrors.email && (
                <p id="contact-email-error" role="alert" style={{ color: "#b23b3b", fontSize: "0.85rem", marginTop: 6 }}>
                  {contactErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-reason" style={{ display: "block", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6, color: "#1C1C1C" }}>
                {t.contactSection.reasonLabel}
              </label>
              <select
                id="contact-reason"
                className="syl-select syl-focus"
                value={contactForm.reason}
                onChange={(e) => setContactForm((f) => ({ ...f, reason: e.target.value }))}
              >
                {Object.entries(t.contactSection.reasonOptions).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" style={{ display: "block", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6, color: "#1C1C1C" }}>
                {t.contactSection.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={5}
                className={`syl-textarea syl-focus ${contactErrors.message ? "syl-input-error" : ""}`}
                placeholder={t.contactSection.messagePlaceholder}
                value={contactForm.message}
                onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                aria-invalid={Boolean(contactErrors.message)}
                aria-describedby={contactErrors.message ? "contact-message-error" : undefined}
                style={{ resize: "vertical" }}
              />
              {contactErrors.message && (
                <p id="contact-message-error" role="alert" style={{ color: "#b23b3b", fontSize: "0.85rem", marginTop: 6 }}>
                  {contactErrors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="syl-btn-primary syl-focus"
              disabled={contactStatus === "submitting"}
              style={{ alignSelf: isRTL ? "flex-end" : "flex-start", opacity: contactStatus === "submitting" ? 0.7 : 1 }}
            >
              {contactStatus === "submitting" ? t.contactSection.submitting : t.contactSection.submit}
            </button>
          </form>
        )}
      </section>

      {/* ================= FOOTER ================= */}
      <footer style={{ background: "#0B3D2E", color: "#F7F5F0", marginTop: 40 }}>
        <div
          className="syl-footer-grid"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "56px 24px 32px",
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr",
            gap: 40,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div
                aria-hidden="true"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "#F7F5F0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid #0B3D2E" }} />
              </div>
              <span style={{ fontWeight: 800, fontSize: "1.05rem" }}>
                {language === "ar" ? "عدسة الشباب السعودي" : "Saudi Youth Lens"}
              </span>
            </div>
            <p style={{ color: "rgba(247,245,240,0.75)", lineHeight: 1.6, maxWidth: 320, margin: 0 }}>
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "rgba(247,245,240,0.55)", marginBottom: 16 }}>
              {t.footer.linksHeading}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {NAV_ORDER.map((key) => (
                <a
                  key={key}
                  href={`#${key}`}
                  className="syl-focus"
                  style={{ color: "#F7F5F0", textDecoration: "none", fontSize: "0.95rem", opacity: 0.9 }}
                >
                  {t.nav[key]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: "0.85rem", letterSpacing: "0.06em", color: "rgba(247,245,240,0.55)", marginBottom: 16 }}>
              {t.footer.followHeading}
            </h3>
            <div style={{ display: "flex", gap: 10 }}>
              <a href="#" className="syl-social-icon syl-focus" aria-label={t.socialAria.linkedin}>
                <Linkedin size={17} />
              </a>
              <a href="#" className="syl-social-icon syl-focus" aria-label={t.socialAria.instagram}>
                <Instagram size={17} />
              </a>
              <a href="#" className="syl-social-icon syl-focus" aria-label={t.socialAria.youtube}>
                <Youtube size={17} />
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(247,245,240,0.15)",
            padding: "20px 24px",
            textAlign: "center",
            fontSize: "0.85rem",
            color: "rgba(247,245,240,0.55)",
          }}
        >
          © 2026 {language === "ar" ? "عدسة الشباب السعودي" : "Saudi Youth Lens"} — {t.footer.rights}
        </div>
      </footer>
    </div>
  );
}
