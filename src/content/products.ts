import type { Lang } from '../i18n/utils';

export type CoreId = 'logic' | 'memory' | 'comms' | 'canvas' | 'input' | 'flow' | 'pulse';

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductLocaleData {
  name: string;
  futureName?: string;
  platformBadge?: string;
  category: string;
  title: string;
  metaDescription: string;
  tagline: string;
  overview: string[];
  features: { title: string; detail: string }[];
  specs: ProductSpec[];
  imageAlt: string;
  faqs: ProductFaq[];
}

export interface ProductDefinition {
  slug: 'crm' | 'git' | 'pos' | 'press' | 'sentry';
  bentoSpan: 'wide' | 'standard';
  openSource?: boolean;
  applicationCategory: string;
  operatingSystem: string;
  cores: CoreId[];
  relatedNodeSlugs: string[];
  previewImage: string;
  docsSlug: string;
  ar: ProductLocaleData;
  en: ProductLocaleData;
}

export const PRODUCTS: ProductDefinition[] = [
  {
    slug: 'pos',
    bentoSpan: 'standard',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, Linux, macOS, Web (Tailscale)',
    cores: ['input', 'memory', 'flow', 'pulse'],
    relatedNodeSlugs: [],
    previewImage: '/images/basitix-pos-preview.webp',
    docsSlug: 'getting-started-architecture',
    ar: {
      name: 'Basitix POS',
      platformBadge: 'سطح المكتب والويب المحلي',
      category: 'نقاط البيع وإدارة المتاجر والمخزون',
      title: 'Basitix POS — نظام محلي الأولوية لنقاط البيع وإدارة المتاجر',
      metaDescription:
        'Basitix POS نظام محلي الأولوية لنقاط البيع والمخزون والمشتريات والضمانات والتقارير مبني بـ Python وFlask وSQLite مع وصول خاص عن بُعد عبر Tailscale.',
      tagline:
        'تطبيق محلي الأولوية لنقاط البيع وإدارة المتاجر: المخزون، المبيعات، المشتريات، العملاء، الضمانات، والتقارير مع وصول خاص عن بُعد عبر Tailscale.',
      overview: [
        'Basitix POS هو نظام محلي الأولوية لإدارة المتاجر ونقاط البيع يعمل مباشرة على جهاز المتجر الرئيسي حيث تبقى بياناتك تحت سيطرتك الكاملة في قاعدة بيانات SQLite محلية، مع إمكانية تشغيله في نافذة سطح مكتب عبر PyWebView أو عبر المتصفح.',
        'يدعم الوصول الخاص عن بُعد عبر Tailscale دون كشف النظام على الإنترنت العام، ويولّد فواتير وتقارير PDF عربية دقيقة باستخدام Playwright وChromium مع دعم النسخ الاحتياطي والاستعادة المحلية.',
      ],
      features: [
        {
          title: 'المبيعات والمشتريات والضمانات',
          detail: 'إنشاء الفواتير، سجل المبيعات والمرتجعات، استلام المشتريات، وسجل الضمانات والبحث عنها فورًا.',
        },
        {
          title: 'دليل المنتجات وتوافق القطع',
          detail: 'إدارة الأصناف والأقسام والصور والأسعار وسجل تغييرات المخزون مع محرك بحث لتوافق المنتجات.',
        },
        {
          title: 'وصول خاص عن بُعد عبر Tailscale',
          detail: 'متابعة لوحة المالك والتقارير من أي مكان عبر شبكة Tailscale الخاصة دون تعريض الخادم للإنترنت العام.',
        },
        {
          title: 'تقارير وفواتير PDF عربية ونسخ احتياطي',
          detail: 'تصدير فواتير وتقارير يومية ومصروفات بصيغة PDF بدعم كامل للغة العربية مع نسخ احتياطي واستعادة محلية.',
        },
      ],
      specs: [
        { label: 'البنية الخلفية', value: 'Python 3.10+ · Flask · Jinja2' },
        { label: 'قاعدة البيانات', value: 'SQLite محلية (ملف بيانات تحت سيطرتك)' },
        { label: 'واجهة سطح المكتب', value: 'PyWebView + حزمة تثبيت Windows (PyInstaller & Inno Setup)' },
        { label: 'توليد PDF والطباعة', value: 'Playwright + Chromium مع تشكيل كامل للنص العربي' },
        { label: 'الوصول عن بُعد', value: 'شبكة Tailscale الخاصة (بدون استضافة عامة)' },
      ],
      imageAlt: 'لقطة شاشة حقيقية من تطبيق Basitix POS تعرض لوحة المهام السريعة وإدارة المخزون والمبيعات',
      faqs: [
        {
          question: 'هل يحتاج Basitix POS إلى اشتراك سحابي أو اتصال دائم بالإنترنت؟',
          answer: 'لا. يعمل النظام محليًا على جهاز المتجر مع قاعدة بيانات SQLite، ويمكن الوصول إليه عن بُعد بشكل خاص عبر Tailscale عند الحاجة.',
        },
        {
          question: 'هل يدعم النظام فواتير عربية وإدارة الضمانات؟',
          answer: 'نعم، يدعم طباعة وتصدير PDF عربية بالكامل، إلى جانب سجلات الضمانات وتوافق القطع والمصروفات.',
        },
      ],
    },
    en: {
      name: 'Basitix POS',
      platformBadge: 'Desktop & Local Web',
      category: 'Local-First Point of Sale & Shop Management',
      title: 'Basitix POS — Local-First Point of Sale & Shop Management',
      metaDescription:
        'Basitix POS is a local-first point-of-sale and shop management application built with Python, Flask, SQLite, PyWebView, and private Tailscale remote access.',
      tagline:
        'Local-first point of sale and shop management for inventory, sales, purchases, warranties, compatibility search, and reporting with private Tailscale remote access.',
      overview: [
        'Basitix POS runs directly on your shop computer where business data stays locally in SQLite, serving a responsive web interface that also opens natively as a desktop application via PyWebView.',
        'For owners on the move, Tailscale provides encrypted remote access without exposing the shop server to the public internet. Receipts, daily summaries, and Arabic/English PDF reports render cleanly via Playwright and Chromium.',
      ],
      features: [
        {
          title: 'Sales, returns, purchases & warranties',
          detail: 'Full checkout flow, transaction history, receipts, returns/adjustments, stock receiving, and warranty lookup.',
        },
        {
          title: 'Catalog, audit trail & product compatibility',
          detail: 'Manage products, categories, images, pricing, stock audit history, and cross-product compatibility search.',
        },
        {
          title: 'Private remote access over Tailscale',
          detail: 'Access owner dashboards and reports from anywhere on your private Tailscale network without public exposure.',
        },
        {
          title: 'Arabic-capable PDF output & local backups',
          detail: 'Generate formatted PDF receipts, daily reports, expense logs, and one-click local database backups and restores.',
        },
      ],
      specs: [
        { label: 'Backend', value: 'Python 3.10+ · Flask · Jinja2' },
        { label: 'Database', value: 'SQLite (local-first, stored on shop computer)' },
        { label: 'Desktop & Packaging', value: 'PyWebView · PyInstaller · Inno Setup (Windows)' },
        { label: 'PDF Engine', value: 'Playwright + Chromium with bundled Arabic fonts & shaping' },
        { label: 'Remote Access', value: 'Private Tailscale network (zero public internet exposure)' },
      ],
      imageAlt: 'Live screenshot of Basitix POS showing quick actions, sales, inventory, and owner dashboard',
      faqs: [
        {
          question: 'Does Basitix POS require cloud hosting?',
          answer: 'No. It runs locally on the shop machine using SQLite, and owners can connect privately from anywhere using Tailscale.',
        },
        {
          question: 'Can it generate Arabic receipts and track warranties?',
          answer: 'Yes. It includes Chromium-powered PDF receipts with full Arabic text shaping, warranty lookup, and product compatibility search.',
        },
      ],
    },
  },
  {
    slug: 'crm',
    bentoSpan: 'wide',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web PWA, Windows, Linux, macOS',
    cores: ['comms', 'logic', 'memory', 'pulse'],
    relatedNodeSlugs: [],
    previewImage: '/images/basitix-crm-preview.webp',
    docsSlug: 'getting-started-architecture',
    ar: {
      name: 'Basitix CRM',
      platformBadge: 'تطبيق ويب PWA وسطح المكتب',
      category: 'إدارة علاقات العملاء والمخزون العقاري وواتساب',
      title: 'Basitix CRM — نظام إدارة العقارات وفرق المبيعات ومحادثات واتساب',
      metaDescription:
        'Basitix CRM نظام متكامل ثنائي اللغة لإدارة شركات الوساطة العقارية: مخزون مركزي، صلاحيات دقيقة، تكامل واتساب مزدوج، مساعد ذكي عبر Gemini، وتتبع المعاينات.',
      tagline:
        'نظام متكامل ثنائي اللغة (عربي/إنجليزي) لإدارة شركات الوساطة العقارية: مخزون المقر والمخازن الفرعية، تكامل واتساب مزدوج، مساعد ذكي عبر Gemini، وتحليلات استجابة الوكلاء.',
      overview: [
        'Basitix CRM هو منصة كاملة للوساطة العقارية وإدارة فرق المبيعات مبنية بـ Python وFlask وPostgreSQL مع واجهة PWA سريعة وتطبيق سطح مكتب عبر PyWebView، مع دعم كامل للعربية والإنجليزية واتجاه RTL و27 محافظة مصرية.',
        'يدير مخزون المقر المركزي والمخازن الفرعية والحقول المخصصة وسجل تعديلات غير قابل للتغيير، إلى جانب تكامل واتساب عبر Meta Cloud API أو Evolution API v2 مع طابور إرسال آمن مضاد للحظر ومراقبة تعارض العملاء بين الوكلاء.',
      ],
      features: [
        {
          title: 'مخزون المقر المركزي والمخازن الفرعية',
          detail: 'أكواد عقارات ثابتة لا تُعاد تسميتها، حقول مخصصة وخاصة، صلاحيات دقيقة لكل وكيل، وسجل تغييرات كامل.',
        },
        {
          title: 'تكامل واتساب مزدوج وحماية من الحظر',
          detail: 'يدعم Meta WhatsApp Cloud API أو Evolution API v2 مع طابور إرسال متين، تتبع ملكية العميل، وتنبيهات تعارض الوكلاء.',
        },
        {
          title: 'ردود ذكية بـ Gemini ومساعد داخلي',
          detail: 'صياغة ردود آلية أو خاضعة لموافقة الوكيل على محادثات العملاء مع مساعد داخلي لتحليل المخزون والاستفسارات.',
        },
        {
          title: 'المعاينات وتحليلات أداء الوكلاء',
          detail: 'جدولة المعاينات، قياس سرعة ونسبة استجابة كل وكيل، سجل مراجعة شامل، وضغط تلقائي لصور العقارات.',
        },
      ],
      specs: [
        { label: 'البنية الخلفية', value: 'Python 3.12+ · Flask 3.1 · SQLAlchemy · Waitress' },
        { label: 'قاعدة البيانات', value: 'PostgreSQL 16 (JSONB, Alembic migrations, advisory locks)' },
        { label: 'الواجهة الأمامية', value: 'Vanilla ES Modules PWA · RTL/LTR · PyWebView Desktop' },
        { label: 'تكامل واتساب', value: 'Meta WhatsApp Cloud API أو Evolution API v2 + Redis/Celery Gateway' },
        { label: 'الذكاء الاصطناعي', value: 'Google Gemini API للردود المقترحة والمساعد الداخلي' },
      ],
      imageAlt: 'لقطة شاشة حقيقية من Basitix CRM تعرض جدول مخزون المقر العقاري والفلاتر وصلاحيات الوكلاء',
      faqs: [
        {
          question: 'هل يدعم Basitix CRM ربط أرقام واتساب الوكلاء والشركة؟',
          answer: 'نعم، يدعم كلًا من Meta WhatsApp Cloud API الرسمي وEvolution API v2 المستضاف ذاتيًا مع طابور إرسال مضاد للحظر.',
        },
        {
          question: 'كيف يمنع النظام تعارض العملاء بين الوكلاء؟',
          answer: 'يسجل النظام ملكية العميل تلقائيًا لأول وكيل يتواصل معه، ويرصد أي تواصل متقاطع مع تنبيه المالك دون تشويه مؤشرات الأداء.',
        },
      ],
    },
    en: {
      name: 'Basitix CRM',
      platformBadge: 'Web PWA & Desktop',
      category: 'Real-Estate Brokerage CRM & WhatsApp Platform',
      title: 'Basitix CRM — Real-Estate Brokerage CRM, Inventory & WhatsApp Platform',
      metaDescription:
        'Basitix CRM is a full-stack bilingual Arabic/English real-estate CRM built on Flask and PostgreSQL with HQ property inventory, dual WhatsApp providers, and Gemini AI.',
      tagline:
        'Full-stack bilingual real-estate brokerage CRM with HQ & sub-inventories, dual WhatsApp providers, anti-ban outbound queueing, Gemini AI assistance, and agent analytics.',
      overview: [
        'Basitix CRM is a full-stack bilingual (Arabic RTL & English) brokerage platform built on Python 3.12, Flask 3.1, and PostgreSQL, delivered as a zero-bundler ES-module PWA and optional PyWebView desktop shell.',
        'It coordinates centralized HQ property inventory, custom fields, granular 14-key role permissions, dual-provider WhatsApp messaging (Meta Cloud API or self-hosted Evolution API v2), cross-agent client conflict tracking, viewings, and Gemini AI reply drafting.',
      ],
      features: [
        {
          title: 'HQ central inventory & sub-inventories',
          detail: 'Immutable canonical property codes, custom/private fields, per-agent field permissions, and append-only edit diffs.',
        },
        {
          title: 'Dual WhatsApp providers & anti-ban queue',
          detail: 'Run on Meta Cloud API or self-hosted Evolution API v2 with durable outbound leases, client ownership locking, and conflict alerts.',
        },
        {
          title: 'Gemini AI reply drafting & internal assistant',
          detail: 'Approval-gated or automated WhatsApp replies paired with an internal assistant for rapid inventory lookup.',
        },
        {
          title: 'Viewings, agent response analytics & media pipeline',
          detail: 'Track property viewings, agent response latency, full audit logs, and automated 3-stage property image compression.',
        },
      ],
      specs: [
        { label: 'Backend', value: 'Python 3.12+ · Flask 3.1 · SQLAlchemy · Waitress · Alembic' },
        { label: 'Database', value: 'PostgreSQL 16 (JSONB, partial unique indexes, advisory locks)' },
        { label: 'Frontend & Desktop', value: 'Zero-bundler ES Modules PWA · RTL/LTR · PyWebView 5.0' },
        { label: 'WhatsApp Stack', value: 'Meta Cloud API or Evolution API v2 + Docker Mirror Gateway (Redis/Celery)' },
        { label: 'AI & Scraping', value: 'Google Gemini API (circuit-breaker + simulator) · Bright Data Datasets' },
      ],
      imageAlt: 'Live screenshot of Basitix CRM showing the HQ real-estate property inventory table and filters',
      faqs: [
        {
          question: 'Which WhatsApp providers does Basitix CRM support?',
          answer: 'It supports both the official Meta WhatsApp Cloud API and self-hosted Evolution API v2 with a dedicated passive mirror gateway.',
        },
        {
          question: 'How are team permissions and client ownership handled?',
          answer: 'Three strict roles (owner, agent, developer) with 14 granular permissions and atomic first-contact client ownership tracking.',
        },
      ],
    },
  },
  {
    slug: 'sentry',
    bentoSpan: 'standard',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Android (APK), Desktop',
    cores: ['pulse', 'comms', 'logic', 'memory'],
    relatedNodeSlugs: [],
    previewImage: '/images/basitix-sentry-preview.webp',
    docsSlug: 'getting-started-architecture',
    ar: {
      name: 'Basitix Sentry',
      futureName: 'قريبًا باسم مركز تبسيط (Tabsit Center)',
      platformBadge: 'تطبيق للهواتف · Android APK',
      category: 'تطبيق الهواتف لإدارة الحصص والمجموعات والطلاب',
      title: 'Basitix Sentry (مركز تبسيط) — تطبيق الهواتف لإدارة الحصص والطلاب',
      metaDescription:
        'Basitix Sentry — المعروف مستقبلًا باسم مركز تبسيط (Tabsit Center) — تطبيق هواتف محلي الأولوية للمعلمين والمراكز لإدارة الحصص والمجموعات والطلاب وحساب درجات الكتب ومواقيت الصلاة.',
      tagline:
        'تطبيق هواتف محلي الأولوية لإدارة الحصص والمجموعات الدراسية والطلاب وحساب درجات الكتب ومواقيت الصلاة — يُعرف مستقبلًا باسم مركز تبسيط (Tabsit Center).',
      overview: [
        'Basitix Sentry (المعروف مستقبلًا باسم مركز تبسيط / Tabsit Center) هو تطبيق هواتف ذكية يعمل دون الحاجة لإنترنت دائم، مبني بحزمة WebView وFlask وSQLite ومُعدّ كحزمة Android APK عبر Buildozer مع إمكانية تشغيله على الحاسوب أيضًا.',
        'ينظّم الصفوف والمواسم الدراسية والمجموعات وحضور الحصص، ويحسب تلقائيًا درجات الكتب والتقييمات، كما يدمج مواقيت الصلاة المخزّنة محليًا في SQLite لمتابعة اليوم الدراسي بسلاسة.',
      ],
      features: [
        {
          title: 'إدارة الصفوف والمواسم والمجموعات',
          detail: 'تنظيم الطلاب حسب الصف الدراسي والموسم مع إنشاء المجموعات وتتبع الحضور لكل حصة بسهولة من الهاتف.',
        },
        {
          title: 'حساب تلقائي لدرجات الكتب والمتابعة',
          detail: 'حساب دقيق لدرجات المتابعة من عدد الجولات المكتملة والأخطاء مع سجل كامل لكل طالب.',
        },
        {
          title: 'تطبيق Android APK محلي الأولوية',
          detail: 'يعمل مباشرة على الهاتف بقاعدة بيانات SQLite محلية دون انتظار الخوادم السحابية أو انقطاع الشبكة.',
        },
        {
          title: 'مواقيت الصلاة المخزّنة محليًا',
          detail: 'جلب مواقيت الصلاة الشهرية حسب المدينة وتخزينها في SQLite للعمل السريع دون إنترنت.',
        },
      ],
      specs: [
        { label: 'المنصة', value: 'Android APK (Buildozer + WebView) · سطح المكتب (PC)' },
        { label: 'البنية الخلفية', value: 'Python · Flask · SQLite (تخزين محلي كامل)' },
        { label: 'الواجهة واللغات', value: 'واجهة لمسية سريعة · دعم كامل للعربية (RTL) والإنجليزية' },
        { label: 'الميزات المدمجة', value: 'إدارة الحصص والمجموعات · حساب درجات الكتب · مواقيت الصلاة (aladhan.com مع كاش SQLite)' },
      ],
      imageAlt: 'لقطة شاشة حقيقية لتطبيق Basitix Sentry (مركز تبسيط) على الهاتف تعرض تبويبات الصفوف والحصص والمجموعات',
      faqs: [
        {
          question: 'هل يعمل Basitix Sentry على هواتف Android بدون إنترنت؟',
          answer: 'نعم، يعمل التطبيق بقاعدة بيانات SQLite محلية على الهاتف، ويحتاج الإنترنت فقط عند تحديث مواقيت الصلاة الشهرية.',
        },
        {
          question: 'لماذا يظهر اسم مركز تبسيط (Tabsit Center)؟',
          answer: 'سيحمل التطبيق اسم مركز تبسيط (Tabsit Center) في الإصدارات القادمة كاسم رسمي لتطبيق المراكز والمعلمين على الهواتف.',
        },
      ],
    },
    en: {
      name: 'Basitix Sentry',
      futureName: 'Future name: Tabsit Center',
      platformBadge: 'Mobile App · Android APK',
      category: 'Mobile Lesson, Group & Student Management App',
      title: 'Basitix Sentry (Tabsit Center) — Mobile Lesson & Student Assistant App',
      metaDescription:
        'Basitix Sentry (soon Tabsit Center) is an offline-first Android mobile app built with WebView, Flask, and SQLite for managing grades, student groups, lessons, book scores, and prayer times.',
      tagline:
        'Offline-first mobile app for managing student groups, lessons, automated book scoring, and cached prayer times — soon to be called Tabsit Center.',
      overview: [
        'Basitix Sentry (future name: Tabsit Center) is a local-first phone application packaged as an Android APK via Buildozer (WebView + Flask + SQLite), with full desktop compatibility as well.',
        'It organizes academic grades, seasons, groups, and lesson attendance, computes student book scores automatically, and caches monthly city-based prayer times in SQLite so daily schedules stay reliable offline.',
      ],
      features: [
        {
          title: 'Grades, seasons & group management',
          detail: 'Organize students by grade and academic season, manage groups, and log lesson attendance right from your phone.',
        },
        {
          title: 'Automated book score calculation',
          detail: 'Automatically calculates book scores from completed rounds and errors with full per-student history.',
        },
        {
          title: 'Offline-first Android APK architecture',
          detail: 'Built with Buildozer, Android WebView, Flask, and local SQLite storage for zero-latency mobile use.',
        },
        {
          title: 'SQLite-cached prayer times',
          detail: 'Fetches monthly prayer schedules per city/country and caches them locally in SQLite for offline access.',
        },
      ],
      specs: [
        { label: 'Platform', value: 'Android APK (Buildozer + WebView) · Desktop (PC)' },
        { label: 'Backend & Storage', value: 'Python · Flask · Local SQLite database with migrations' },
        { label: 'Interface', value: 'Touch-first mobile UI · Arabic (RTL) & English i18n' },
        { label: 'Integrations', value: 'Automated book scoring · Prayer times (aladhan.com cached in SQLite)' },
      ],
      imageAlt: 'Live mobile screenshot of Basitix Sentry (Tabsit Center) showing grade tabs, lessons, and student navigation',
      faqs: [
        {
          question: 'Is Basitix Sentry built specifically for phones?',
          answer: 'Yes. It is packaged as a touch-first Android APK using WebView, Flask, and local SQLite storage.',
        },
        {
          question: 'Why does it say Tabsit Center?',
          answer: 'Basitix Sentry will be renamed Tabsit Center in upcoming releases as the dedicated mobile app for centers and teachers.',
        },
      ],
    },
  },
  {
    slug: 'press',
    bentoSpan: 'wide',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Linux, Windows, macOS (Electron)',
    cores: ['canvas', 'input', 'logic', 'memory'],
    relatedNodeSlugs: [],
    previewImage: '/images/basitix-press-preview.webp',
    docsSlug: 'getting-started-architecture',
    ar: {
      name: 'Basitix Press',
      platformBadge: 'تطبيق سطح المكتب · Electron',
      category: 'استوديو التأليف التعليمي والنشر المنظّم',
      title: 'Basitix Press — استوديو التأليف التعليمي والنشر المنظّم بدون سحابة',
      metaDescription:
        'Basitix Press استوديو تأليف ونشر تعليمي محلي الأولوية وحتمي (React + TypeScript + Electron) يدعم العربية والإنجليزية ومعادلات LaTeX والمخططات وتصدير PDF بدقة الطباعة.',
      tagline:
        'استوديو سطح مكتب محلي الأولوية وحتمي للتأليف التعليمي وتصميم المذكرات والاختبارات بالعربية والإنجليزية مع معاينة PDF مطابقة للطباعة.',
      overview: [
        'Basitix Press هو استوديو تأليف ونشر تعليمي محلي الأولوية وحتمي بالكامل (لا يعتمد على سحابة أو ذكاء اصطناعي) مبني بـ React وTypeScript وElectron مع دعم أصيل للغتين العربية والإنجليزية.',
        'يعتمد على لغة ترميز نظيفة وسريعة (.sdoc) تضم 22 نوعًا من الكتل (معادلات LaTeX، جداول زمنية، مخططات تدفق، أشجار هرمية، جداول، أسئلة وإجابات) و17 نمطًا مضمّنًا، مع نافذة معاينة فورية مطابقة تمامًا لعدد صفحات الطباعة ووضع ورقة الأسئلة مقابل نموذج الإجابة.',
      ],
      features: [
        {
          title: '22 كتلة تعليمية ومعادلات LaTeX',
          detail: 'دعم أصيل للعناوين والملاحظات والتعريفات والأمثلة ومعادلات LaTeX والمخططات الزمنية والتدفقية والشجرية والجداول.',
        },
        {
          title: 'معاينة فورية مطابقة لمحرك PDF',
          detail: 'نافذة معاينة قابلة للتثبيت مع سحب لإعادة الترتيب وتغيير الحجم وأدلة صفحات مطابقة تمامًا لمحرك الطباعة.',
        },
        {
          title: 'ورقة أسئلة ونموذج إجابة من ملف واحد',
          detail: 'إظهار أو إخفاء الإجابات بضغطة واحدة مع إعدادات اتجاه الصفحة والترويسة والتذييل وأرقام الصفحات.',
        },
        {
          title: 'مكتبة تصميم وتصدير متعدد الصيغ',
          detail: 'قوالب وثيمات وعناصر فنية قابلة للتصدير بصيغة JSON، وتصدير المستندات إلى PDF وملفات .sdoc وصفحات HTML.',
        },
      ],
      specs: [
        { label: 'البنية والتقنيات', value: 'React 18 · TypeScript · Electron 31 · KaTeX' },
        { label: 'العمل والأمان', value: 'محلي الأولوية وحتمي بالكامل (بدون سحابة أو AI داخل البرنامج)' },
        { label: 'اللغة والتنسيق', value: 'عربي (RTL) وإنجليزي (LTR) · 22 كتلة و17 تنسيقًا سطريًا' },
        { label: 'صيغ التصدير', value: 'PDF مطابق للمعاينة · مصدر .sdoc · صفحة ويب .html · مكتبات JSON' },
        { label: 'الاختبارات', value: '133 اختبارًا آليًا عبر Vitest مع توثيق مدمج للمكونات' },
      ],
      imageAlt: 'لقطة شاشة حقيقية من Basitix Press تعرض محرر المذكرات ثنائي اللغة بالترميز المنظّم وشريط التنسيق والثيمات',
      faqs: [
        {
          question: 'هل يدعم Basitix Press اللغة العربية ومعادلات الرياضيات؟',
          answer: 'نعم، يدعم الكتابة بالعربية والإنجليزية مع اتجاه الصفحة RTL/LTR ومعادلات KaTeX/LaTeX المدمجة.',
        },
        {
          question: 'هل يمكن إخراج نسخة للطالب وأخرى بنموذج الإجابة؟',
          answer: 'نعم، يمكنك إظهار أو إخفاء كتل الإجابات من إعدادات الصفحة لتصدير ورقة أسئلة أو نموذج إجابة من نفس المستند.',
        },
      ],
    },
    en: {
      name: 'Basitix Press',
      platformBadge: 'Desktop Studio · Electron',
      category: 'Local-First Educational Authoring & Publishing Studio',
      title: 'Basitix Press — Local-First Educational Authoring & Publishing Studio',
      metaDescription:
        'Basitix Press is a local-first, deterministic React + TypeScript + Electron studio for Arabic and English study sheets, notebooks, LaTeX formulas, diagrams, and print-exact PDF export.',
      tagline:
        'Local-first, deterministic desktop studio for Arabic and English study notebooks, LaTeX formulas, diagrams, and print-exact PDF publishing.',
      overview: [
        'Basitix Press is a React + TypeScript + Electron authoring studio that runs 100% locally and deterministically (no cloud or AI required) with first-class Arabic RTL and English LTR support.',
        'Author cleanly in structured `.sdoc` markup supporting 22 block types (LaTeX formulas, timelines, flowcharts, hierarchy trees, Venn diagrams, tables, questions/answers) and 17 inline styles, paired with a pin-on-top live preview whose page guides match the exact PDF print engine.',
      ],
      features: [
        {
          title: '22 structured blocks & LaTeX formulas',
          detail: 'Built-in support for notes, definitions, examples, KaTeX/LaTeX formulas, timelines, flowcharts, trees, tables, and Q&A blocks.',
        },
        {
          title: 'Print-exact live preview window',
          detail: 'Pin-on-top preview with click-to-select, drag-to-reorder, resize handles, and page guides matched to the PDF engine.',
        },
        {
          title: 'Question sheet vs. answer key toggle',
          detail: 'Show or hide answers from Page Setup alongside direction, headers, footers, and page numbers from a single source file.',
        },
        {
          title: 'Design library & multi-format export',
          detail: 'Custom themes, templates, ornaments, and presets importable/exportable as JSON, with export to PDF, `.sdoc`, and standalone `.html`.',
        },
      ],
      specs: [
        { label: 'Stack', value: 'React 18 · TypeScript · Electron 31 · KaTeX' },
        { label: 'Architecture', value: '100% local-first & deterministic (zero cloud or AI dependency)' },
        { label: 'Authoring Engine', value: '22 block types · 17 inline styles · Arabic RTL & English LTR' },
        { label: 'Exports', value: 'Print-exact PDF · `.sdoc` source · standalone `.html` · JSON themes' },
        { label: 'Quality', value: '133 automated Vitest unit & documentation tests' },
      ],
      imageAlt: 'Live screenshot of Basitix Press showing bilingual structured notebook authoring, toolbar, layout, and theme selectors',
      faqs: [
        {
          question: 'Does Basitix Press work completely offline?',
          answer: 'Yes. It is local-first and deterministic with zero cloud or AI dependencies inside the program.',
        },
        {
          question: 'Can I export both a student worksheet and an answer key?',
          answer: 'Yes. Page Setup lets you toggle answers on or off to export a question sheet or answer key from the same source.',
        },
      ],
    },
  },
  {
    slug: 'git',
    bentoSpan: 'standard',
    openSource: true,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS, Windows (Python CLI)',
    cores: ['logic', 'memory', 'flow', 'pulse'],
    relatedNodeSlugs: [],
    previewImage: '/images/basitix-git-preview.webp',
    docsSlug: 'getting-started-architecture',
    ar: {
      name: 'Basitix Git',
      platformBadge: 'مفتوح المصدر · Python',
      category: 'محرك تحكم في الإصدارات ومخزن كائنات محلي الأولوية',
      title: 'Basitix Git (Basit Git) — محرك تحكم في الإصدارات مفتوح المصدر بـ Python',
      metaDescription:
        'Basitix Git (Basit Git) محرك تحكم في الإصدارات مفتوح المصدر ومبني بـ Python يعتمد على تخزين الكائنات المعنونة بالمحتوى عبر SHA-256 ولقطات خفيفة ومزامنة مساحات العمل.',
      tagline:
        'محرك تحكم في الإصدارات مفتوح المصدر مبني بـ Python بمخزن كائنات معنون بالمحتوى (SHA-256) ولقطات خفيفة ومزامنة محلية لمساحات العمل.',
      overview: [
        'Basitix Git (المعروف بـ Basit Git) هو مشروع مفتوح المصدر مبني بلغة Python يطبّق جوهر أنظمة التحكم في الإصدارات بأسلوب واضح وقابل للقراءة والتطوير.',
        'يعتمد على مخزن كائنات متدفق ومعنون بالمحتوى عبر SHA-256 (`object_store.py`) بحيث تبقى اللقطات خفيفة حتى مع الملفات الكبيرة، إلى جانب محرك فحص ومزامنة مساحات العمل (`workspace_engine.py`, `Sync.py`) وتتبع مؤشر `HEAD`.',
      ],
      features: [
        {
          title: 'مخزن كائنات معنون بالمحتوى (SHA-256)',
          detail: 'تجزئة الملفات بتدفق متدرج (1 MB chunks) وحفظ مراجعها دون تضخيم بيانات اللقطات.',
        },
        {
          title: 'لقطات خفيفة وتتبع HEAD',
          detail: 'تسجيل حالة المستودع ولقطاته عبر ملفات JSON نظيفة وتتبع مباشر لحالة HEAD.',
        },
        {
          title: 'محرك مساحة العمل والمزامنة',
          detail: 'رصد تغييرات الملفات وحساب بصماتها الحتمية ومزامنة مساحة العمل عبر `Sync.py`.',
        },
        {
          title: 'شيفرة Python صافية بدون تبعيات خارجية',
          detail: 'مبني بالكامل بالمكتبة القياسية لـ Python (`hashlib`, `pathlib`, `json`, `tempfile`).',
        },
      ],
      specs: [
        { label: 'اللغة والتبعيات', value: 'Python 3 (المكتبة القياسية فقط · صفر تبعيات خارجية)' },
        { label: 'مخزن الكائنات', value: 'Content-addressed SHA-256 streamed object store' },
        { label: 'الوحدات الأساسية', value: 'object_store.py · workspace_engine.py · Sync.py' },
        { label: 'الترخيص', value: 'مفتوح المصدر (MIT)' },
      ],
      imageAlt: 'معاينة Basitix Git (Basit Git) تعرض مخطط الفروع وتخزين الكائنات المعنون بالمحتوى',
      faqs: [
        {
          question: 'ما التبعيات المطلوبة لتشغيل Basit Git؟',
          answer: 'لا يتطلب أي حزم خارجية؛ فهو مبني بالكامل باستخدام مكتبات Python القياسية.',
        },
      ],
    },
    en: {
      name: 'Basitix Git',
      platformBadge: 'Open Source · Python',
      category: 'Open-Source Local-First Version Control Engine',
      title: 'Basitix Git (Basit Git) — Open-Source Content-Addressed VCS in Python',
      metaDescription:
        'Basitix Git (Basit Git) is an open-source Python version control engine built around a streamed SHA-256 content-addressed object store, lightweight snapshots, and workspace sync.',
      tagline:
        'Open-source Python version control engine featuring a streamed SHA-256 content-addressed object store, lightweight snapshots, and workspace sync.',
      overview: [
        'Basitix Git (Basit Git) is a clean, readable open-source version control engine written in pure Python with zero third-party dependencies.',
        'It streams file contents into a SHA-256 content-addressed object store (`object_store.py`) so snapshot metadata stays tiny even for large files, paired with `HEAD` tracking and workspace synchronization (`workspace_engine.py`, `Sync.py`).',
      ],
      features: [
        {
          title: 'Streamed SHA-256 content-addressed store',
          detail: 'Streams files in chunks into immutable SHA-256 objects so snapshot metadata stays compact.',
        },
        {
          title: 'Lightweight snapshots & HEAD tracking',
          detail: 'Stores structured JSON snapshot references and tracks repository HEAD state cleanly.',
        },
        {
          title: 'Deterministic workspace & sync engine',
          detail: 'Computes deterministic file hashes and synchronizes workspace state through `Sync.py`.',
        },
        {
          title: 'Zero-dependency standard-library Python',
          detail: 'Built purely on Python standard modules (`hashlib`, `pathlib`, `json`, `tempfile`).',
        },
      ],
      specs: [
        { label: 'Language & Dependencies', value: 'Pure Python 3 (standard library only, zero dependencies)' },
        { label: 'Object Store', value: 'Streamed SHA-256 content-addressed storage' },
        { label: 'Core Modules', value: 'object_store.py · workspace_engine.py · Sync.py' },
        { label: 'License', value: 'Open Source (MIT)' },
      ],
      imageAlt: 'Preview of Basitix Git (Basit Git) open-source version control and commit graph',
      faqs: [
        {
          question: 'Does Basit Git require external packages?',
          answer: 'No. It is written entirely with Python standard library modules.',
        },
      ],
    },
  },
];

const MAIN_ORDER: ProductDefinition['slug'][] = ['pos', 'crm', 'sentry', 'press'];

export const MAIN_PRODUCTS: ProductDefinition[] = MAIN_ORDER.map(
  (slug) => PRODUCTS.find((p) => p.slug === slug)!
).filter(Boolean);

export const OPEN_SOURCE_PRODUCTS: ProductDefinition[] = PRODUCTS.filter((p) => p.openSource);

export function getProductBySlug(slug: string): ProductDefinition | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductLocale(product: ProductDefinition, lang: Lang): ProductLocaleData {
  return product[lang];
}
