/** Industries and reference use cases. Shown on the use cases page and reused in its structured data and in /llms.txt. */
export const useCaseCategories = [
  {
    id: "all",
    en: {
      label: "All",
      title: "Find the use cases most relevant to your sector.",
      body: "Each card shows the challenge, the AI workflow, and the operational result in a simple format."
    },
    ar: {
      label: "الكل",
      title: "ابحث عن حالات الاستخدام الأكثر ملاءمة لقطاعك المؤسسي.",
      body: "تعرض كل بطاقة التحدي، وآلية عمل الذكاء الاصطناعي، والنتيجة التشغيلية المتوقعة ضمن قالب مبسط وسهل الاستعراض."
    }
  },
  {
    id: "retail",
    en: {
      label: "Retail & Consumer",
      title: "Margins are made in milliseconds.",
      body: "Six implementations for retailers, brands, and consumer platforms — built to handle peak-day traffic, regulated promotions, and multi-channel inventory."
    },
    ar: {
      label: "التجزئة والمستهلك",
      title: "الهوامش الربحية تُصنع في أجزاء من الثانية.",
      body: "ستة تطبيقات عملية مخصصة لقطاع التجزئة والعلامات التجارية والمنصات الاستهلاكية، صُممت للتعامل مع ذروة الطلب، والعروض الترويجية الخاضعة للضوابط، وإدارة المخزون عبر القنوات المتعددة."
    }
  },
  {
    id: "healthcare",
    en: {
      label: "Healthcare & Public",
      title: "Better triage. Faster service.",
      body: "Six implementations for hospitals, payers, ministries, and municipalities — built to clinical safety standards and audited for fairness, transparency, and PDPL/GDPR compliance."
    },
    ar: {
      label: "الرعاية الصحية والقطاع العام",
      title: "رعاية أفضل. خدمة أسرع.",
      body: "ستة تطبيقات عملية للمستشفيات وشركات التأمين والوزارات والبلديات، مصممة وفق معايير السلامة السريرية، ومدققة من حيث العدالة والشفافية، ومتوافقة مع لوائح PDPL وGDPR."
    }
  },
  {
    id: "finance",
    en: {
      label: "Finance, Legal & Compliance",
      title: "Audit-grade by default.",
      body: "Six implementations for banks, insurers, law firms, and regulators — every model documented, explainable, and rebuildable. Built to survive Basel, SAMA, DFSA, and EU AI Act scrutiny."
    },
    ar: {
      label: "التمويل والقانون والامتثال",
      title: "جاهزية فورية للتدقيق والمطابقة بشكل تلقائي.",
      body: "ستة تطبيقات للمصارف وشركات التأمين والمكاتب القانونية والجهات التنظيمية — جميع النماذج موثّقة، وقابلة للتفسير، وقابلة لإعادة البناء. مصممة لتكون متوافقة مع متطلبات التدقيق مثل Basel وSAMA وDFSA وEU AI Act."
    }
  },
  {
    id: "manufacturing",
    en: {
      label: "Manufacturing & Industrial",
      title: "Ship faster. Break less.",
      body: "Six implementations for software companies, telcos, energy operators, and engineering-led organizations — embedding AI directly into the build, run, and operate lifecycle."
    },
    ar: {
      label: "التصنيع والصناعة",
      title: "إنتاج أسرع. وأعطال أقل.",
      body: "ستة تطبيقات عملية للمصانع والمشغلين الصناعيين وشركات الطاقة والمؤسسات الهندسية — تدمج الذكاء الاصطناعي مباشرةً في دورة التصميم والتشغيل والتحسين المستمر للعمليات."
    }
  }
] as const;

export type UseCaseCategory = (typeof useCaseCategories)[number]["id"];
type IndustryCategory = Exclude<UseCaseCategory, "all">;

export const useCaseCards: Array<{
  category: IndustryCategory;
  icon: string;
  en: { title: string; body: string; tags: [string, string] };
  ar: { title: string; body: string; tags: [string, string] };
}> = [
  { category: "retail", icon: "demand-forecasting", en: { title: "Demand Forecasting", body: "Inventory and demand signals are scattered across channels.", tags: ["Inventory", "Planning"] }, ar: { title: "التنبؤ بالطلب", body: "إشارات الطلب والمخزون موزعة عبر قنوات متعددة.", tags: ["المخزون", "التخطيط"] } },
  { category: "retail", icon: "recommendation", en: { title: "Dynamic Pricing", body: "Pricing decisions move slower than market changes.", tags: ["Pricing", "Revenue"] }, ar: { title: "التسعير الديناميكي", body: "قرارات التسعير أبطأ من وتيرة تغيرات السوق.", tags: ["التسعير", "الإيرادات"] } },
  { category: "retail", icon: "customer-copilot", en: { title: "Customer Copilot", body: "Support teams repeat the same answers across channels.", tags: ["Customer Care", "Response Time"] }, ar: { title: "مساعد العملاء الذكي", body: "تكرر فرق الدعم الإجابات نفسها عبر القنوات المختلفة.", tags: ["العملاء", "سرعة الاستجابة"] } },
  { category: "retail", icon: "content", en: { title: "Content Automation", body: "Teams need consistent content for many products and channels.", tags: ["Content", "Production Speed"] }, ar: { title: "أتمتة المحتوى", body: "تحتاج الفرق إلى محتوى متسق عبر عدد كبير من المنتجات والقنوات.", tags: ["المحتوى", "سرعة الإنتاج"] } },
  { category: "retail", icon: "computer-vision", en: { title: "In-store Computer Vision", body: "Operations teams need better visibility into shelves and stores.", tags: ["Store Ops", "Loss Prevention"] }, ar: { title: "الرؤية الحاسوبية داخل المتاجر", body: "تحتاج فرق العمليات إلى رؤية أوضح لحالة الأرفف والمتاجر.", tags: ["عمليات المتاجر", "منع الخسائر وسرقة المخزون"] } },
  { category: "retail", icon: "loyalty", en: { title: "Loyalty Segmentation", body: "Customers receive generic campaigns that do not match behaviour.", tags: ["Retention", "Engagement"] }, ar: { title: "تقسيم العملاء وبرامج الولاء", body: "يتلقى العملاء حملات عامة لا تعكس سلوكهم الفعلي.", tags: ["استبقاء العملاء", "تعزيز التفاعل"] } },
  { category: "healthcare", icon: "clinical-triage", en: { title: "Clinical Triage", body: "Teams need safer prioritization and faster routing.", tags: ["Patient Care", "Patient Flow"] }, ar: { title: "الفرز الطبي", body: "تحتاج الفرق الطبية إلى تحديد الأولويات وتحويل الحالات بشكل أسرع وأكثر أمانًا.", tags: ["رعاية المرضى", "تدفق وحركة المرضى"] } },
  { category: "healthcare", icon: "medical-imaging", en: { title: "Medical Imaging Support", body: "Clinical teams need decision support for high-volume imaging workflows.", tags: ["Radiology", "Review Speed"] }, ar: { title: "دعم تحليل الأشعة والصور الطبية", body: "تحتاج الفرق الطبية إلى أدوات دعم لاتخاذ القرار في بيئات التصوير ذات الأحجام الكبيرة.", tags: ["الأشعة", "سرعة المراجعة والتشخيص"] } },
  { category: "healthcare", icon: "citizen-services", en: { title: "Citizen Services Copilot", body: "Citizens need answers across complex services and regulations.", tags: ["Public Service", "Service Access"] }, ar: { title: "مساعد الخدمات الحكومية", body: "يحتاج المواطنون إلى إجابات واضحة حول الخدمات والأنظمة المعقدة.", tags: ["الخدمات العامة", "الوصول إلى الخدمات"] } },
  { category: "healthcare", icon: "population-health", en: { title: "Population Health Analytics", body: "Health leaders need insight across programs and communities.", tags: ["Population Health", "Planning"] }, ar: { title: "تحليلات صحة المجتمع", body: "يحتاج صناع القرار إلى رؤى شاملة عبر البرامج والمجتمعات المختلفة.", tags: ["صحة المجتمع", "التخطيط الاستراتيجي"] } },
  { category: "healthcare", icon: "document-intel", en: { title: "Document Intelligence", body: "Forms and records create manual bottlenecks.", tags: ["Administration", "Processing Speed"] }, ar: { title: "الذكاء الاصطناعي للمستندات والوثائق", body: "تؤدي النماذج والسجلات إلى اختناقات تشغيلية يدوية.", tags: ["الإدارة", "سرعة معالجة المعاملات"] } },
  { category: "healthcare", icon: "public-forecasting", en: { title: "Public Sector Forecasting", body: "Institutions need to anticipate demand, service pressure, and operational gaps.", tags: ["Service Demand", "Proactive Ops"] }, ar: { title: "التنبؤ في القطاع العام", body: "تحتاج المؤسسات إلى توقع الطلب وضغوط الخدمات والفجوات التشغيلية.", tags: ["الطلب على الخدمات", "العمليات الاستباقية"] } },
  { category: "finance", icon: "fraud-aml", en: { title: "Fraud and AML Detection", body: "Suspicious patterns are hard to catch manually.", tags: ["AML / KYC", "Detection"] }, ar: { title: "كشف الاحتيال ومكافحة غسل الأموال", body: "يصعب اكتشاف الأنماط المشبوهة يدويًا.", tags: ["مكافحة غسل الأموال / اعرف عميلك", "الرصد الذكي"] } },
  { category: "finance", icon: "credit-risk", en: { title: "Credit Risk Intelligence", body: "Risk teams need better views of borrower behaviour and financial signals.", tags: ["Credit Risk", "Risk Review"] }, ar: { title: "ذكاء مخاطر الائتمان", body: "تحتاج فرق المخاطر إلى رؤية أعمق لسلوك المقترضين والمؤشرات المالية.", tags: ["مخاطر الائتمان", "مراجعة وتقييم المخاطر"] } },
  { category: "finance", icon: "contract-review", en: { title: "Contract Review", body: "Legal review is slow and repetitive.", tags: ["Legal", "Workflow Speed"] }, ar: { title: "مراجعة العقود", body: "تستغرق المراجعات القانونية وقتًا طويلًا وتتضمن أعمالًا متكررة.", tags: ["الشؤون القانونية", "سرعة مسار العمل"] } },
  { category: "finance", icon: "regulatory", en: { title: "Regulatory Reporting", body: "Reporting requires multiple data and document sources.", tags: ["Compliance", "Audit-Ready"] }, ar: { title: "التقارير التنظيمية", body: "يتطلب إعداد التقارير الاعتماد على مصادر بيانات ومستندات متعددة.", tags: ["الامتثال", "الجاهزية للتدقيق الرقابي"] } },
  { category: "finance", icon: "kyc", en: { title: "KYC Copilot", body: "Onboarding teams need to review identity, documents, and risk signals.", tags: ["Onboarding", "Review Speed"] }, ar: { title: "مساعد اعرف عميلك (KYC)", body: "تحتاج فرق تسجيل العملاء إلى مراجعة الهوية والمستندات ومؤشرات المخاطر.", tags: ["تسجيل وتأهيل العملاء", "سرعة المراجعة"] } },
  { category: "finance", icon: "compliance", en: { title: "Compliance Surveillance", body: "Teams need to identify risky communication and transaction patterns.", tags: ["Surveillance", "Escalation"] }, ar: { title: "مراقبة الامتثال", body: "تحتاج الفرق إلى اكتشاف أنماط الاتصال والمعاملات عالية المخاطر.", tags: ["الرقابة والمتابعة", "التصعيد والمتابعة"] } },
  { category: "manufacturing", icon: "predictive-maintenance", en: { title: "Predictive Maintenance", body: "Equipment failures are unpredictable and cause unplanned downtime.", tags: ["Asset Health", "Downtime"] }, ar: { title: "الصيانة التنبؤية", body: "أعطال المعدات غير متوقعة وتؤدي إلى توقفات تشغيلية غير مخططة.", tags: ["سلامة الأصول والآلات", "تقليل وقت التوقف"] } },
  { category: "manufacturing", icon: "visual-inspection", en: { title: "Visual Quality Inspection", body: "Manual inspection is slow, inconsistent, and hard to scale.", tags: ["Quality", "Defect Detection"] }, ar: { title: "الفحص البصري للجودة", body: "عمليات الفحص اليدوي بطيئة وغير متسقة ويصعب توسيع نطاقها.", tags: ["الجودة", "رصد العيوب المصنعية"] } },
  { category: "manufacturing", icon: "production-scheduling", en: { title: "Production Scheduling", body: "Schedule optimization requires coordinating many competing constraints.", tags: ["Planning", "Throughput"] }, ar: { title: "جدولة الإنتاج", body: "يتطلب تحسين الجداول التنسيق بين العديد من القيود والمتغيرات.", tags: ["التخطيط", "حجم الإنتاجية الكلية"] } },
  { category: "manufacturing", icon: "supply-chain", en: { title: "Supply Chain Forecasting", body: "Supply chain variability creates excess stock or shortages.", tags: ["Supply Chain", "Inventory"] }, ar: { title: "التنبؤ بسلسلة الإمداد", body: "تؤدي تقلبات سلسلة الإمداد إلى فائض أو نقص في المخزون.", tags: ["سلاسل الإمداد", "المخزون"] } },
  { category: "manufacturing", icon: "energy", en: { title: "Energy & Process Optimization", body: "Energy and process inefficiencies are hard to identify in real time.", tags: ["Sustainability", "OEE"] }, ar: { title: "تحسين الطاقة والعمليات", body: "يصعب تحديد الهدر التشغيلي واستهلاك الطاقة غير الفعّال في الوقت الفعلي.", tags: ["الاستدامة", "الفعالية الإجمالية للمعدات (OEE)"] } },
  { category: "manufacturing", icon: "worker-safety", en: { title: "Worker Safety Monitoring", body: "Safety risks are hard to detect before incidents occur.", tags: ["EHS", "Compliance"] }, ar: { title: "مراقبة سلامة العاملين", body: "يصعب اكتشاف مخاطر السلامة قبل وقوع الحوادث.", tags: ["البيئة والصحة والسلامة (EHS)", "الامتثال"] } },
];
