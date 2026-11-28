import type { CoreId } from './products';

export interface NodeLocaleData {
  name: string;
  shortDesc: string;
  longDesc: string;
  useCases: string[];
  platform: 'CLI' | 'Web' | 'Desktop' | 'Mobile';
  availability: string;
}

export interface NodeDefinition {
  slug: string;
  core: CoreId;
  secondaryCore?: CoreId;
  icon: 'route' | 'index' | 'stream' | 'layout' | 'scan' | 'sync' | 'pulse';
  relatedProduct: 'crm' | 'git' | 'pos' | 'press';
  ar: NodeLocaleData;
  en: NodeLocaleData;
}

export const NODES: NodeDefinition[] = [
  {
    slug: 'commit-guard',
    core: 'logic',
    icon: 'route',
    relatedProduct: 'git',
    ar: {
      name: 'Commit Guard',
      shortDesc: 'فحص قواعد الفروع والالتزامات قبل الدمج.',
      longDesc:
        'أداة قواعد مبنية على نواة Logic Core للتحقق من تنسيق الالتزامات وسياسات مراجعة الشيفرة في مستودعات Basitix Git.',
      useCases: [
        'منع دمج الفروع التي لا تستوفي شروط المراجعة أو الفحص.',
        'تطبيق قواعد تسمية موحّدة عبر مستودعات الفريق.',
      ],
      platform: 'CLI',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Commit Guard',
      shortDesc: 'Enforces branch and commit rules pre-merge.',
      longDesc:
        'A rules utility on Logic Core that verifies commit conventions and review policies across Basitix Git repositories.',
      useCases: [
        'Block merges that miss required code reviews or passing checks.',
        'Keep commit metadata consistent across multi-repo teams.',
      ],
      platform: 'CLI',
      availability: 'Available via demo request',
    },
  },
  {
    slug: 'vault-index',
    core: 'memory',
    icon: 'index',
    relatedProduct: 'crm',
    ar: {
      name: 'Vault Index',
      shortDesc: 'فهرسة محلية واسترجاع فوري للسجلات والأصول.',
      longDesc:
        'أداة فهرسة سريعة مبنية على نواة Memory Core للبحث اللحظي في آلاف السجلات والملفات المحلية.',
      useCases: [
        'البحث الفوري في أرشيف العقود والمستندات وسجلات العملاء.',
        'مزامنة الفهارس المحلية مع Basitix CRM وBasitix Press.',
      ],
      platform: 'Desktop',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Vault Index',
      shortDesc: 'Local indexing and instant record recall.',
      longDesc:
        'A high-speed indexing companion built on Memory Core for sub-second recall across local records and archives.',
      useCases: [
        'Search tens of thousands of archived contracts and customer records locally.',
        'Keep local lookup snapshots synchronized with Basitix CRM and Press.',
      ],
      platform: 'Desktop',
      availability: 'Available via demo request',
    },
  },
  {
    slug: 'inbox-bridge',
    core: 'comms',
    secondaryCore: 'pulse',
    icon: 'stream',
    relatedProduct: 'crm',
    ar: {
      name: 'Inbox Bridge',
      shortDesc: 'توجيه رسائل القنوات إلى سجل الفريق.',
      longDesc:
        'أداة خفيفة مبنية على نواة Comms Core لربط قنوات التواصل الواردة وتوزيعها على أعضاء الفريق دون فقدان السياق.',
      useCases: [
        'استقبال الرسائل الواردة وتصنيفها تلقائيًا قبل دخولها إلى Basitix CRM.',
        'توحيد التنبيهات الفورية بين فرق المبيعات والدعم.',
      ],
      platform: 'Web',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Inbox Bridge',
      shortDesc: 'Routes channel messages into team queues.',
      longDesc:
        'A lightweight utility built on Comms Core that connects incoming messaging channels to your team queue while preserving thread context.',
      useCases: [
        'Normalize incoming customer messages before routing into Basitix CRM.',
        'Deliver concise real-time alerts to sales and support desks.',
      ],
      platform: 'Web',
      availability: 'Available via demo request',
    },
  },
  {
    slug: 'media-pack',
    core: 'canvas',
    icon: 'layout',
    relatedProduct: 'press',
    ar: {
      name: 'Media Pack',
      shortDesc: 'تحويل الصور وتجهيز المعاينات للنشر السريع.',
      longDesc:
        'أداة معالجة وسائط تعمل على نواة Canvas Core لتحويل الصور إلى WebP وAVIF بأبعاد متجاوبة قبل النشر في Basitix Press.',
      useCases: [
        'تقليل حجم صور المقالات والمنتجات دون التأثير على وضوح العرض.',
        'توليد معاينات متسقة لمحركات البحث والشبكات الاجتماعية.',
      ],
      platform: 'Desktop',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Media Pack',
      shortDesc: 'Optimizes images and previews for publishing.',
      longDesc:
        'A media utility on Canvas Core that converts assets into responsive WebP and AVIF formats for Basitix Press.',
      useCases: [
        'Shrink article and product imagery while keeping visual detail crisp.',
        'Prepare consistent social preview images for Arabic and English pages.',
      ],
      platform: 'Desktop',
      availability: 'Available via demo request',
    },
  },
  {
    slug: 'barcode-intake',
    core: 'input',
    secondaryCore: 'memory',
    icon: 'scan',
    relatedProduct: 'pos',
    ar: {
      name: 'Barcode Intake',
      shortDesc: 'إدخال سريع للأصناف والأرقام التسلسلية بالباركود.',
      longDesc:
        'أداة إدخال سريعة فوق نواة Input Core لجرد المخزون ومسح الأرقام التسلسلية في متاجر الأجهزة والتجزئة.',
      useCases: [
        'تسجيل دفعات الأجهزة الواردة وأرقامها التسلسلية في ثوانٍ.',
        'مطابقة الجرد الفعلي مع رصيد Basitix POS مباشرة من الهاتف أو القارئ.',
      ],
      platform: 'Mobile',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Barcode Intake',
      shortDesc: 'Fast barcode and serial number stock intake.',
      longDesc:
        'A focused capture utility on Input Core designed for rapid barcode scanning and serial-number inventory intake.',
      useCases: [
        'Log incoming hardware batches and individual serial numbers in seconds.',
        'Reconcile physical shelf counts directly against Basitix POS stock.',
      ],
      platform: 'Mobile',
      availability: 'Available via demo request',
    },
  },
  {
    slug: 'sheet-sync',
    core: 'flow',
    secondaryCore: 'logic',
    icon: 'sync',
    relatedProduct: 'crm',
    ar: {
      name: 'Sheet Sync',
      shortDesc: 'مزامنة الجداول والتقارير الدورية في الخلفية.',
      longDesc:
        'عقدة خلفية تعمل فوق نواة Flow Core لاستيراد وتصدير ملفات CSV وExcel ومزامنة الجداول الدورية بأمان.',
      useCases: [
        'تصدير تقارير المبيعات والمخزون اليومية من Basitix POS وBasitix CRM.',
        'استيراد قوائم المنتجات والعملاء مع التحقق من الأعمدة قبل الحفظ.',
      ],
      platform: 'CLI',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Sheet Sync',
      shortDesc: 'Syncs spreadsheets and scheduled exports cleanly.',
      longDesc:
        'A background utility powered by Flow Core for validating CSV and spreadsheet imports and running scheduled exports.',
      useCases: [
        'Export daily shift and pipeline reports from Basitix POS and Basitix CRM.',
        'Validate column schemas before importing bulk customer or stock sheets.',
      ],
      platform: 'CLI',
      availability: 'Available via demo request',
    },
  },
  {
    slug: 'cli-runner',
    core: 'pulse',
    icon: 'pulse',
    relatedProduct: 'git',
    ar: {
      name: 'Pulse Watch',
      shortDesc: 'مراقبة حالة العقد والاتصال من الطرفية.',
      longDesc:
        'أداة طرفية خفيفة مبنية على نواة Pulse Core لفحص جاهزية الخدمات والاتصال من سطر الأوامر.',
      useCases: [
        'التحقق من استقرار نقاط النهاية وحالة المزامنة في بيئات الإنتاج.',
        'إصدار تنبيهات فورية عند انقطاع الاتصال أو بطء الاستجابة.',
      ],
      platform: 'CLI',
      availability: 'متاح عبر طلب العرض',
    },
    en: {
      name: 'Pulse Watch',
      shortDesc: 'Monitors node connectivity and service heartbeats.',
      longDesc:
        'A lightweight CLI utility powered by Pulse Core to inspect service availability and connection health.',
      useCases: [
        'Verify endpoint availability and sync readiness from the terminal.',
        'Surface immediate alerts on connection drops or latency spikes.',
      ],
      platform: 'CLI',
      availability: 'Available via demo request',
    },
  },
];

export function getNodeBySlug(slug: string): NodeDefinition | undefined {
  return NODES.find((n) => n.slug === slug);
}
