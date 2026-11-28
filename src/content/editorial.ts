export interface EditorialEntry {
  slug: string;
  date: string;
  ar: {
    title: string;
    summary: string;
    metaDescription: string;
    body: string[];
  };
  en: {
    title: string;
    summary: string;
    metaDescription: string;
    body: string[];
  };
}

export const DOCS_ENTRIES: EditorialEntry[] = [
  {
    slug: 'getting-started-architecture',
    date: '2026-11-28',
    ar: {
      title: 'مقدمة إلى بنية الأنوية السبع في بسيطكس (Basitix)',
      summary: 'كيف تعمل الأنوية السبع معًا لتشغيل Basitix CRM وGit وPOS وPress من أساس معماري واحد.',
      metaDescription:
        'دليل تعريفي ببنية الأنوية السبع في بسيطكس (Basitix): Logic وMemory وComms وCanvas وInput وFlow وPulse.',
      body: [
        'تعتمد منتجات بسيطكس (Basitix) على سبع أنوية معيارية مستقلة في مسؤولياتها ومترابطة في عملها: Logic وMemory وComms وCanvas وInput وFlow وPulse.',
        'بدل تكرار كتابة طبقات التخزين والاتصال والصلاحيات في كل تطبيق، يستدعي كل منتج الأنوية التي يحتاجها فقط. هذا يقلّل الأعطال ويجعل تجربة الاستخدام متسقة عبر العائلة كلها.',
        '[TODO: إضافة أمثلة الربط البرمجي وتوثيق كل منتج بالتفصيل قبل الإطلاق العام.]',
      ],
    },
    en: {
      title: 'Introduction to the Seven-Core Basitix Architecture',
      summary: 'How the seven modular Cores work together to power Basitix CRM, Git, POS, and Press.',
      metaDescription:
        'Introductory documentation for the seven Basitix modular Cores: Logic, Memory, Comms, Canvas, Input, Flow, and Pulse.',
      body: [
        'Every Basitix product is built on seven clearly scoped modular Cores: Logic, Memory, Comms, Canvas, Input, Flow, and Pulse.',
        'Instead of re-implementing record indexing, messaging, permissions, and background pipelines in every application, each product composes the exact Cores it needs.',
        '[TODO: Expand with product-specific setup guides and API reference sections before launch.]',
      ],
    },
  },
];

export const BLOG_ENTRIES: EditorialEntry[] = [
  {
    slug: 'why-one-architecture-matters',
    date: '2026-11-28',
    ar: {
      title: 'لماذا بنينا منتجات بسيطكس على بنية معيارية واحدة',
      summary: 'السبب الهندسي وراء تحويل التعقيد الخلفي إلى سبع أنوية واضحة بدل منتجات متفرقة.',
      metaDescription:
        'مقال من فريق بسيطكس (Basitix) يشرح لماذا نعتمد على سبع أنوية معيارية مشتركة لتشغيل CRM وGit وPOS وPress.',
      body: [
        'عندما تبني أربعة منتجات برمجية مختلفة، يظهر التعقيد سريعًا في الأماكن نفسها: إدارة السجلات، البحث، التنبيهات، صلاحيات الفرق، والمهام الخلفية.',
        'في بسيطكس (Basitix)، قررنا عزل هذه المسؤوليات في سبع أنوية واضحة ومحددة الدور. كل تحسين في الأداء أو الأمان داخل نواة واحدة ينعكس مباشرة على كل منتج يعتمد عليها.',
        '[TODO: مراجعة المقال وتوسيعه بأمثلة تقنية إضافية من الفريق قبل النشر.]',
      ],
    },
    en: {
      title: 'Why We Built Basitix on One Shared Core Architecture',
      summary: 'The engineering reasoning behind turning backend complexity into seven clear modular Cores.',
      metaDescription:
        'An engineering note from Basitix explaining why CRM, Git, POS, and Press share seven modular Cores.',
      body: [
        'When building multiple operational products, the hardest engineering problems repeat in the same places: record indexing, team messaging, rule routing, layout rendering, and background sync.',
        'At Basitix, we isolated those responsibilities into seven clearly defined Cores. Reliability and performance improvements in one Core benefit every product built on top of it.',
        '[TODO: Review and expand with concrete architecture diagrams before public launch.]',
      ],
    },
  },
];

export const CHANGELOG_ENTRIES: EditorialEntry[] = [
  {
    slug: 'v1-foundation',
    date: '2026-11-28',
    ar: {
      title: 'إطلاق المرحلة الأولى من موقع بسيطكس (Basitix)',
      summary: 'البنية ثنائية اللغة الكاملة، صفحات المنتجات الأربعة، العُقد، ونظام التصميم الموحّد.',
      metaDescription:
        'سجل تحديثات بسيطكس (Basitix): تفاصيل إطلاق المرحلة الأولى من الموقع الرسمي باللغتين العربية والإنجليزية.',
      body: [
        'إطلاق الهيكل الرسمي لموقع بسيطكس (Basitix) بدعم كامل للعربية (افتراضيًا) والإنجليزية.',
        'إضافة صفحات المنتجات الأربعة (Basitix CRM وBasitix Git وBasitix POS وBasitix Press) وصفحات العُقد (Nodes) وهيكل التوثيق والمدونة.',
        'تطبيق معايير الأداء وإمكانية الوصول (WCAG 2.2 AA) وترويسات الأمان على Cloudflare Pages.',
      ],
    },
    en: {
      title: 'Basitix Phase 1 Website Foundation',
      summary: 'Full bilingual routing, four product pages, Nodes directory, and unified design tokens.',
      metaDescription:
        'Basitix changelog: Phase 1 launch foundation with bilingual Arabic and English pages, SEO, and accessibility.',
      body: [
        'Launched the bilingual Basitix website structure with Arabic as the default locale and English as the secondary locale.',
        'Published dedicated pages for Basitix CRM, Basitix Git, Basitix POS, Basitix Press, and the Nodes directory.',
        'Configured Cloudflare Pages security headers, static performance budgets, and WCAG 2.2 AA accessibility defaults.',
      ],
    },
  },
];
