/** Service lines and offerings. Shown on the services page and reused in its structured data and in /llms.txt. */
export const serviceLinesEn = [
  {
    number: "01",
    title: "AI Strategy & Roadmap",
    body: "Best for organizations that need to decide what to build, why it matters, and how to govern it.",
    duration: "2-6 weeks",
    anchor: "#strategy"
  },
  {
    number: "02",
    title: "AI Professional Services",
    body: "Best for organizations ready to build pilots, integrations, platforms, or production AI systems.",
    duration: "8 weeks-10 months",
    anchor: "#build"
  },
  {
    number: "03",
    title: "AI Managed Services",
    body: "Best for organizations that need ongoing monitoring, support, governance, and improvement.",
    duration: "12-36 months",
    anchor: "#operate"
  }
];

export const detailSectionsEn = [
  {
    id: "strategy",
    theme: "light",
    label: "01 · AI Strategy & Roadmap",
    title: "Plan before you build.",
    body: "Advisory engagements that define what to build, in what order, and with what governance before a single line of code gets written.",
    stats: [
      ["Engagement", "2-6 weeks"],
      ["Offerings", "Four"],
      ["Focus", "Executive clarity"]
    ],
    offerings: [
      {
        code: "01.01",
        duration: "2-4 weeks",
        title: "AI Readiness Assessment",
        body: "Diagnostic across data, infrastructure, talent, and governance to identify high-value AI opportunities and blockers.",
        outcome: "Clear view of readiness, gaps, and practical starting points."
      },
      {
        code: "01.02",
        duration: "4-6 weeks",
        title: "AI Investment Roadmap",
        body: "Prioritized 18-36 month roadmap with sequenced initiatives, business cases, dependencies, and ROI logic.",
        outcome: "Board-ready roadmap showing what to fund first and why."
      },
      {
        code: "01.03",
        duration: "3-5 weeks",
        title: "AI Governance & Ethics",
        body: "Risk frameworks, model approval workflows, compliance readiness, and ethical guardrails calibrated to the sector.",
        outcome: "Safer AI adoption with clear controls and accountability."
      },
      {
        code: "01.04",
        duration: "4-6 weeks",
        title: "AI Center of Excellence Design",
        body: "Operating model, team structure, tooling, and capability ladder to scale internal AI adoption.",
        outcome: "A practical model for building AI capability inside the organization."
      }
    ]
  },
  {
    id: "build",
    theme: "dark",
    label: "02 · AI Professional Services",
    title: "Build, integrate, deploy.",
    body: "Delivery services for pilots, integrations, AI-ready data platforms, and MLOps foundations that move projects into production.",
    stats: [
      ["Engagement", "8 weeks-10 months"],
      ["Offerings", "Four"],
      ["Focus", "Implementation"]
    ],
    offerings: [
      {
        code: "02.01",
        duration: "8-12 weeks",
        title: "PoC & Pilot Delivery",
        body: "Structured program from problem definition to a validated working pilot running on real data.",
        outcome: "Proof of value before committing to a wider implementation."
      },
      {
        code: "02.02",
        duration: "3-6 months",
        title: "AI Systems Integration",
        body: "Full-scale AI deployment integrated with enterprise systems, workflows, and existing platforms.",
        outcome: "AI that works inside real business operations, not separately from them."
      },
      {
        code: "02.03",
        duration: "3-6 months",
        title: "Data Platform Engineering",
        body: "Data lakes, warehouses, and AI-ready pipelines that create the foundation every AI system needs.",
        outcome: "Reliable data infrastructure prepared for analytics and AI workloads."
      },
      {
        code: "02.04",
        duration: "2-4 months",
        title: "MLOps & AI Engineering",
        body: "Model versioning, automated retraining pipelines, drift monitoring, and deployment workflows.",
        outcome: "Engineering discipline around AI models running in production."
      }
    ]
  },
  {
    id: "operate",
    theme: "light",
    label: "03 · AI Managed Services",
    title: "Keep it running. Keep it improving.",
    body: "Post-deployment services that keep AI systems monitored, maintained, compliant, and continuously improved.",
    stats: [
      ["Engagement", "12-36 months"],
      ["Offerings", "Four"],
      ["Focus", "Operations"]
    ],
    offerings: [
      {
        code: "03.01",
        duration: "12-36 months",
        title: "AI Operations & Monitoring",
        body: "Model health monitoring, drift detection, performance alerts, and incident response for live systems.",
        outcome: "Visibility into model performance and issues after deployment."
      },
      {
        code: "03.02",
        duration: "12-24 months",
        title: "Continuous Retraining",
        body: "Scheduled retraining cycles, evaluation, controlled rollouts, and rollback safety nets.",
        outcome: "AI systems that adapt as data and business conditions change."
      },
      {
        code: "03.03",
        duration: "12-36 months",
        title: "AI Governance & Compliance",
        body: "Ongoing audits, documentation, audit trails, and compliance reporting maintained over time.",
        outcome: "Governance records that support accountability and oversight."
      },
      {
        code: "03.04",
        duration: "12-36 months",
        title: "Dedicated AI Support Pod",
        body: "Flexible support team of AI, data, and platform specialists working with the internal team.",
        outcome: "Extra delivery and support capacity without building the full team internally."
      }
    ]
  }
];

export const serviceLinesAr = [
  {
    number: "01",
    title: "إستراتيجية ومخطط الذكاء الاصطناعي",
    body: "الأنسب للمؤسسات التي تحتاج إلى تحديد ما يجب بناؤه، وأهميته والجدوى منه، وكيفية حوكمته.",
    duration: "المدة: 2–6 أسابيع",
    anchor: "#strategy"
  },
  {
    number: "02",
    title: "الخدمات الاحترافية للذكاء الاصطناعي",
    body: "الأنسب للمؤسسات المستعدة لبناء مشاريع تجريبية، أو دمج الأنظمة والمنصات، أو تطوير أنظمة ذكاء اصطناعي إنتاجية.",
    duration: "المدة: 8 أسابيع – 10 أشهر",
    anchor: "#build"
  },
  {
    number: "03",
    title: "الخدمات المُدارة للذكاء الاصطناعي",
    body: "الأنسب للمؤسسات التي تحتاج إلى مراقبة مستمرة، ودعم فني، وحوكمة، وتحسين دائم للأنظمة.",
    duration: "المدة: 12–36 شهراً",
    anchor: "#operate"
  }
];

export const detailSectionsAr: typeof detailSectionsEn = [
  {
    id: "strategy",
    theme: "light",
    label: "01 · إستراتيجية ومخطط الذكاء الاصطناعي",
    title: "التخطيط قبل البناء والتنفيذ",
    body: "استشارات استراتيجية تساعد على تحديد ما يجب بناؤه، وبأي ترتيب، وتحت أي إطار حوكمة قبل كتابة أي سطر برمجي.",
    stats: [
      ["مدة التنفيذ", "2–6 أسابيع"],
      ["عدد الخدمات", "4"],
      ["ركيزة التركيز", "وضوح الرؤية التنفيذية"]
    ],
    offerings: [
      {
        code: "01.01",
        duration: "2–4 أسابيع",
        title: "تقييم جاهزية الذكاء الاصطناعي",
        body: "تقييم شامل للبيانات والبنية التحتية والكفاءات والحوكمة لتحديد الفرص ذات القيمة العالية والعوائق المحتملة.",
        outcome: "النتيجة: رؤية واضحة لمستوى الجاهزية والفجوات ونقاط الانطلاق العملية."
      },
      {
        code: "01.02",
        duration: "4–6 أسابيع",
        title: "مخطط الاستثمار في الذكاء الاصطناعي",
        body: "خارطة طريق مرتبة حسب الأولوية لمدة 18–36 شهرًا تتضمن المبادرات، وحالات الأعمال، والاعتماديات، ومنطق العائد على الاستثمار.",
        outcome: "النتيجة: خطة جاهزة للإدارة التنفيذية توضح ما يجب الاستثمار فيه أولًا ولماذا."
      },
      {
        code: "01.03",
        duration: "3–5 أسابيع",
        title: "حوكمة وأخلاقيات الذكاء الاصطناعي",
        body: "أطر إدارة المخاطر، ومسارات اعتماد النماذج، والاستعداد للامتثال، والضوابط الأخلاقية الملائمة للقطاع.",
        outcome: "النتيجة: اعتماد أكثر أمانًا للذكاء الاصطناعي مع ضوابط ومسؤوليات واضحة."
      },
      {
        code: "01.04",
        duration: "4–6 أسابيع",
        title: "تصميم مركز التميز للذكاء الاصطناعي",
        body: "تصميم نموذج التشغيل، وهيكل الفريق، والأدوات، ومسار تطوير القدرات اللازمة لتوسيع تبني الذكاء الاصطناعي داخليًا.",
        outcome: "النتيجة: نموذج عملي لبناء قدرات الذكاء الاصطناعي داخل المؤسسة."
      }
    ]
  },
  {
    id: "build",
    theme: "dark",
    label: "02 · الخدمات الاحترافية للذكاء الاصطناعي",
    title: "البناء، التكامل، والنشر",
    body: "خدمات تنفيذية للنماذج التجريبية والتكاملات ومنصات البيانات الجاهزة للذكاء الاصطناعي وأسس MLOps لنقل المشاريع إلى بيئة الإنتاج.",
    stats: [
      ["مدة التنفيذ", "8 أسابيع – 10 أشهر"],
      ["عدد الخدمات", "4"],
      ["ركيزة التركيز", "التنفيذ"]
    ],
    offerings: [
      {
        code: "02.01",
        duration: "8–10 أسابيع",
        title: "تنفيذ إثبات المفهوم والنماذج التجريبية",
        body: "برنامج منظم يبدأ بتحديد المشكلة وينتهي بنموذج تجريبي يعمل على بيانات حقيقية.",
        outcome: "النتيجة: إثبات القيمة قبل الالتزام بالتنفيذ على نطاق أوسع."
      },
      {
        code: "02.02",
        duration: "3–9 أشهر",
        title: "تكامل أنظمة الذكاء الاصطناعي",
        body: "تنفيذ متكامل للذكاء الاصطناعي وربطه بالأنظمة وسير العمل والمنصات القائمة.",
        outcome: "النتيجة: ذكاء اصطناعي يعمل داخل العمليات الفعلية للمؤسسة وليس بمعزل عنها."
      },
      {
        code: "02.03",
        duration: "2–6 أشهر",
        title: "هندسة منصات البيانات",
        body: "بناء بحيرات البيانات، والمستودعات، ومسارات التدفق المهيأة للذكاء الاصطناعي، والتي تمثل الأساس الهيكلي لأي نظام ذكاء اصطناعي.",
        outcome: "النتيجة: بنية بيانات موثوقة تدعم التحليلات وأحمال العمل الخاصة بالذكاء الاصطناعي."
      },
      {
        code: "02.04",
        duration: "2–4 أشهر",
        title: "هندسة الذكاء الاصطناعي وعمليات MLOps",
        body: "إدارة إصدارات النماذج، وخطوط إعادة التدريب الآلية، ومراقبة الانحراف، وعمليات النشر.",
        outcome: "النتيجة: منهجية هندسية موثوقة لإدارة النماذج في بيئات الإنتاج."
      }
    ]
  },
  {
    id: "operate",
    theme: "light",
    label: "03 · الخدمات المُدارة للذكاء الاصطناعي",
    title: "ضمان استمرارية التشغيل. ومواصلة التطوير.",
    body: "خدمات ما بعد النشر والتشغيل لضمان مراقبة أنظمة الذكاء الاصطناعي، وصيانتها، وامتثالها، وتحسين كفاءتها بشكل مستمر.",
    stats: [
      ["مدة التنفيذ", "12–36 شهرًا"],
      ["عدد الخدمات", "4"],
      ["ركيزة التركيز", "العمليات"]
    ],
    offerings: [
      {
        code: "03.01",
        duration: "12–36 شهرًا",
        title: "عمليات ومراقبة الذكاء الاصطناعي",
        body: "مراقبة سلامة النماذج، ورصد الانحراف الاستجابي، وتنبيهات الأداء، والاستجابة للحوادث والمشكلات التقنية في الأنظمة المشغلة فعلياً.",
        outcome: "النتيجة: رؤية مستمرة لأداء النماذج والمشكلات المحتملة بعد النشر."
      },
      {
        code: "03.02",
        duration: "12–24 شهرًا",
        title: "إعادة التدريب المستمرة",
        body: "دورات إعادة تدريب مجدولة، وتقييمات دورية، وعمليات نشر وتحكم آمنة.",
        outcome: "النتيجة: أنظمة ذكاء اصطناعي تتكيف مع تغير البيانات ومتطلبات الأعمال."
      },
      {
        code: "03.03",
        duration: "12–36 شهرًا",
        title: "الحوكمة والامتثال",
        body: "تدقيقات دورية، ووثائق تشغيلية، وسجلات تدقيق، وتقارير امتثال مستمرة.",
        outcome: "النتيجة: سجلات حوكمة تدعم المساءلة والرقابة المؤسسية."
      },
      {
        code: "03.04",
        duration: "12–36 شهرًا",
        title: "فريق دعم متخصص للذكاء الاصطناعي",
        body: "فريق مرن من خبراء الذكاء الاصطناعي والبيانات والمنصات يعمل جنبًا إلى جنب مع فريقك الداخلي.",
        outcome: "النتيجة: قدرات إضافية للتنفيذ والدعم دون الحاجة إلى بناء فريق كامل داخليًا."
      }
    ]
  }
];
