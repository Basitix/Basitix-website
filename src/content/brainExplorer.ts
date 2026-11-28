import type { CoreId } from './products';

export interface BrainExplorerRegion {
  id: CoreId;
  chipLabel: string;
  en: {
    coreName: string;
    regionName: string;
    body: string;
    coreLine: string;
  };
  ar: {
    coreName: string;
    regionName: string;
    body: string;
    coreLine: string;
  };
}

export const BRAIN_EXPLORER_REGIONS: BrainExplorerRegion[] = [
  {
    id: 'logic',
    chipLabel: 'Logic',
    en: {
      coreName: 'Logic Core',
      regionName: 'Prefrontal cortex',
      body: 'Handles planning, decision-making and working memory. It weighs options, holds back impulses and keeps a goal in mind while we act.',
      coreLine: 'Routes decisions, filters data and enforces rules.',
    },
    ar: {
      coreName: 'نواة المنطق',
      regionName: 'القشرة الجبهية الأمامية',
      body: 'مسؤولة عن التخطيط واتخاذ القرار والذاكرة العاملة. توازن بين الخيارات، وتكبح الاندفاع، وتُبقي الهدف حاضرًا أثناء التنفيذ.',
      coreLine: 'توجّه القرارات وتصفّي البيانات وتنفّذ القواعد.',
    },
  },
  {
    id: 'memory',
    chipLabel: 'Memory',
    en: {
      coreName: 'Memory Core',
      regionName: 'Hippocampus',
      body: 'Forms new long-term memories and supports spatial navigation. It consolidates experiences, then gradually hands them to the cortex for storage.',
      coreLine: 'Stores, indexes and retrieves records.',
    },
    ar: {
      coreName: 'نواة الذاكرة',
      regionName: 'الحُصين',
      body: 'يكوّن الذكريات طويلة المدى ويدعم التوجّه المكاني. يثبّت الخبرات ثم ينقلها تدريجيًا إلى القشرة المخية لتُخزَّن.',
      coreLine: 'تخزّن السجلات وتفهرسها وتسترجعها.',
    },
  },
  {
    id: 'comms',
    chipLabel: 'Comms',
    en: {
      coreName: 'Comms Core',
      regionName: 'Temporal lobe',
      body: 'Processes hearing, language comprehension and the recognition of faces and objects. Wernicke’s area, which decodes speech, sits here.',
      coreLine: 'Manages messages, alerts and live broadcast.',
    },
    ar: {
      coreName: 'نواة الاتصال',
      regionName: 'الفص الصدغي',
      body: 'يعالج السمع وفهم اللغة والتعرّف على الوجوه والأشياء. وتقع هنا منطقة فيرنيكه التي تفكّ شفرة الكلام.',
      coreLine: 'تدير الرسائل والتنبيهات والبث المباشر.',
    },
  },
  {
    id: 'canvas',
    chipLabel: 'Canvas',
    en: {
      coreName: 'Canvas Core',
      regionName: 'Occipital lobe',
      body: 'Home of the visual cortex. It turns signals from the eyes into edges, motion, colour and shape.',
      coreLine: 'Draws workspaces, diagrams and previews.',
    },
    ar: {
      coreName: 'نواة المساحة',
      regionName: 'الفص القذالي',
      body: 'تقع هنا القشرة البصرية. تحوّل إشارات العينين إلى حواف وحركة وألوان وأشكال.',
      coreLine: 'ترسم مساحات العمل والمخططات والمعاينات.',
    },
  },
  {
    id: 'input',
    chipLabel: 'Input',
    en: {
      coreName: 'Input Core',
      regionName: 'Parietal lobe',
      body: 'Combines touch, pressure and body position into one map of the world, and guides the hands toward what we sense.',
      coreLine: 'Captures typing, files and commands.',
    },
    ar: {
      coreName: 'نواة الإدخال',
      regionName: 'الفص الجداري',
      body: 'يدمج اللمس والضغط ووضع الجسم في خريطة واحدة للعالم، ويوجّه حركة اليد نحو ما نستشعره.',
      coreLine: 'تلتقط الكتابة والملفات والأوامر.',
    },
  },
  {
    id: 'flow',
    chipLabel: 'Flow',
    en: {
      coreName: 'Flow Core',
      regionName: 'Cerebellum',
      body: 'Coordinates balance and the timing of movement. It refines every motion through constant error correction.',
      coreLine: 'Runs pipelines, syncs and triggers.',
    },
    ar: {
      coreName: 'نواة التدفق',
      regionName: 'المخيخ',
      body: 'ينسّق التوازن وتوقيت الحركة. يصقل كل حركة عبر تصحيح مستمر للأخطاء.',
      coreLine: 'تشغّل خطوط المعالجة والمزامنات والمشغّلات.',
    },
  },
  {
    id: 'pulse',
    chipLabel: 'Pulse',
    en: {
      coreName: 'Pulse Core',
      regionName: 'Brainstem',
      body: 'Automatically controls breathing, heart rate and wakefulness, and relays signals between the brain and the body.',
      coreLine: 'Monitors presence, connectivity and status.',
    },
    ar: {
      coreName: 'نواة النبض',
      regionName: 'جذع الدماغ',
      body: 'يتحكم تلقائيًا في التنفس ونبض القلب واليقظة، ويمرّر الإشارات بين الدماغ والجسم.',
      coreLine: 'تراقب الحضور والاتصال والحالة.',
    },
  },
];
