import type { Locale } from "@/lib/locales";

export type Faq = { q: string; a: string };

/**
 * Company questions published in /llms.txt only, not on any page.
 * Every answer must match what the site says: assistants may quote these word for word.
 */
export const companyFaqs: Record<Locale, Faq[]> = {
  en: [
    {
      q: "What does Adopters AI do?",
      a: "Adopters AI is an enterprise AI systems integrator based in Ramallah, Palestine. It helps organizations move from AI ideas to working systems across the full lifecycle: strategy, design, engineering, deployment, monitoring, and continuous improvement."
    },
    {
      q: "What services does Adopters AI offer?",
      a: "Three service lines: AI Strategy & Roadmap, which defines what to build and how to govern it; AI Professional Services, which designs, builds, and integrates AI systems; and AI Managed Services, which keeps AI systems performing after go-live."
    },
    {
      q: "How long does an AI engagement take?",
      a: "Strategy engagements take 2-6 weeks. Build and integration projects take 8 weeks to 10 months. Managed services run for 12-36 months."
    },
    {
      q: "What is Adopters Intelligent?",
      a: "Adopters Intelligent is a white-label intelligence platform, currently in development. It collects data from many sources, connects it in a knowledge graph, and delivers source-backed answers, dashboards, and briefings in Arabic and English under the partner's own brand."
    },
    {
      q: "What is Adopters Pulse?",
      a: "Adopters Pulse is an upcoming product for monitoring deployed AI models, designed to keep production AI reliable, explainable, and governed. You can contact the team to register interest in a pilot."
    },
    {
      q: "Which industries does Adopters AI work with?",
      a: "Adopters AI has reference AI patterns for retail and consumer, healthcare, public sector, finance, legal, compliance, manufacturing, and industrial organizations."
    },
    {
      q: "Where is Adopters AI based?",
      a: "Adopters AI is based in Ramallah, Palestine. Its Adopters Intelligent platform is designed for partners across the Levant and the GCC."
    },
    {
      q: "Is there an enterprise AI systems integrator in Palestine?",
      a: "Yes. Adopters AI is an enterprise AI systems integrator based in Ramallah, Palestine. It covers AI strategy, building and integrating AI systems, and managed AI operations."
    },
    {
      q: "What does an enterprise AI systems integrator do?",
      a: "An enterprise AI systems integrator connects AI to the systems, data, and workflows an organization already uses, and takes it from a pilot into production. At Adopters AI this includes readiness assessment, pilots on real data, integration with enterprise systems, data platforms, MLOps, and monitoring after launch."
    },
    {
      q: "How does a company start working with Adopters AI?",
      a: "There are two ways to start: take the 60-second assessment at https://adoptersai.com/assessment, which recommends a starting point, or book a call at https://adoptersai.com/contact."
    },
    {
      q: "Does Adopters AI work in Arabic?",
      a: "Yes. The website and contact channels are available in Arabic and English, and the Adopters Intelligent platform is designed to process sources in both languages."
    },
    {
      q: "Does Adopters AI offer AI training?",
      a: "Adopters AI Academy is in preparation and has not launched yet. Planned tracks cover AI foundations for leaders, applied AI engineering, and agentic AI systems. Teams can join the waitlist at https://adoptersai.com/ai-academy."
    }
  ],
  ar: [
    {
      q: "ماذا تفعل Adopters AI؟",
      a: "Adopters AI مكامل أنظمة ذكاء اصطناعي للمؤسسات، مقرها رام الله، فلسطين. تساعد المؤسسات على الانتقال من أفكار الذكاء الاصطناعي إلى أنظمة عاملة، من الاستراتيجية والتصميم إلى البناء والنشر والمراقبة والتحسين المستمر."
    },
    {
      q: "هل توجد شركة متخصصة في تكامل أنظمة الذكاء الاصطناعي للمؤسسات في فلسطين؟",
      a: "نعم. Adopters AI شركة مقرها رام الله، فلسطين، وتقدم استراتيجية الذكاء الاصطناعي، وبناء الأنظمة ودمجها، والتشغيل المُدار بعد الإطلاق."
    },
    {
      q: "ما الخدمات التي تقدمها Adopters AI؟",
      a: "ثلاثة خطوط خدمة: استراتيجية الذكاء الاصطناعي وخارطة الطريق، والخدمات الاحترافية لبناء الأنظمة ودمجها، والخدمات المُدارة لتشغيل الأنظمة ومراقبتها بعد الإطلاق."
    },
    {
      q: "كم تستغرق مشاريع الذكاء الاصطناعي؟",
      a: "تستغرق مشاريع الاستراتيجية من أسبوعين إلى 6 أسابيع، ومشاريع البناء والتكامل من 8 أسابيع إلى 10 أشهر، وتمتد الخدمات المُدارة من 12 إلى 36 شهرًا."
    },
    {
      q: "ما هي منصة Adopters Intelligent؟",
      a: "منصة ذكاء مؤسسي بعلامة تجارية خاصة، قيد التطوير حاليًا. تجمع البيانات من مصادر متعددة، وتربطها في رسم بياني معرفي، وتقدم إجابات موثقة بالمصادر بالعربية والإنجليزية."
    },
    {
      q: "كيف أبدأ مع Adopters AI؟",
      a: "يمكنك إجراء التقييم السريع خلال 60 ثانية على https://adoptersai.com/ar/assessment أو حجز مكالمة على https://adoptersai.com/ar/contact."
    }
  ]
};

export const contactFaqs: Record<Locale, Faq[]> = {
  en: [
    {
      q: "What should I include in the message?",
      a: "A short description of the challenge or opportunity you want to address, your goals, and any details about your current data or systems. This helps the team understand your needs and point you to the right path."
    },
    {
      q: "Can I ask for an Adopters Intelligent demo?",
      a: "Yes — select 'Products' in the Topic field and mention Adopters Intelligent in your message. We'll set up a walkthrough."
    },
    {
      q: "Can I ask about Pulse even though it is coming soon?",
      a: "Absolutely. Share your interest and use case in the message and we'll loop you in when Pulse is available for pilots."
    },
    {
      q: "Can I start with the assessment instead?",
      a: "Yes. The 60-second assessment is a great first step if you're not sure which service fits your context."
    }
  ],
  ar: [
    {
      q: "ما المعلومات التي يُفضل تضمينها في الرسالة؟",
      a: "وصف مختصر للتحدي أو الفرصة التي تسعى لمعالجتها، والأهداف المرجوة، وأي معلومات حول البيانات أو الأنظمة الحالية. يساعد ذلك الفريق على فهم احتياجاتك وتوجيهك إلى المسار الأنسب."
    },
    {
      q: "هل يمكنني طلب عرض توضيحي لـ Adopters Intelligent؟",
      a: "نعم — اختر 'المنتجات' في حقل الموضوع واذكر Adopters Intelligent في رسالتك، وسنقوم بترتيب جلسة استعراض للمنتج."
    },
    {
      q: "هل يمكنني الاستفسار عن Pulse رغم أنه لم يُطلق بعد؟",
      a: "بالتأكيد. شاركنا اهتمامك وحالة الاستخدام في الرسالة، وسنتواصل معك فور توفر Pulse للتجربة."
    },
    {
      q: "هل يمكنني البدء بالتقييم أولًا؟",
      a: "نعم. يُعد التقييم السريع (60 ثانية) نقطة انطلاق ممتازة إذا لم تكن متأكدًا من الخدمة الأنسب لوضعك."
    }
  ]
};
