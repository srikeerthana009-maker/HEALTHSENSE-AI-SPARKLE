export type IndicatorId = 'hr' | 'spo2' | 'temp' | 'bp';

export interface IndicatorSpec {
  id: IndicatorId;
  shortName: string;
  name: string;
  unit: string;
  accent: string;
  secondaryAccent: string;
  stageLabel: string;
  tagline: string;
  sensingConcept: string;
  awarenessRole: string;
  demoTypical: string;
  caveat: string;
  orbitAngle: number;
}

export const INDICATORS: IndicatorSpec[] = [
  {
    id: 'hr',
    shortName: 'HR',
    name: 'Heart Rate',
    unit: 'BPM',
    accent: '#ff2e93',
    secondaryAccent: '#ffb3d9',
    stageLabel: 'Core Concept Indicator',
    tagline: 'Continuous rhythm awareness across rest, movement, and recovery.',
    sensingConcept:
      'Envisions optical photoplethysmography (PPG) pulse-wave sensing at the wrist to capture beat-to-beat timing intervals and resting-to-active shifts.',
    awarenessRole:
      'Helps highlight unusual baseline elevations, recovery delays, or sustained stress patterns between occasional check-ups.',
    demoTypical: '62 – 78 BPM (Demo Rest)',
    caveat: 'Motion artifacts and sensor fit affect wrist PPG readings. Demo values shown are simulated.',
    orbitAngle: -45,
  },
  {
    id: 'spo2',
    shortName: 'SpO₂',
    name: 'Blood Oxygen',
    unit: '%',
    accent: '#c4a1ff',
    secondaryAccent: '#8f65f5',
    stageLabel: 'Core Concept Indicator',
    tagline: 'Optical saturation trend monitoring for everyday respiratory awareness.',
    sensingConcept:
      'Conceptually uses dual-wavelength red and infrared light absorption to estimate peripheral oxygen saturation trends during rest and sleep.',
    awarenessRole:
      'Supports proactive awareness of sudden drops from a personal baseline so users know when to double-check with certified tools or consult a clinician.',
    demoTypical: '96 – 99 % (Demo Rest)',
    caveat: 'Wrist SpO₂ is sensitive to perfusion and ambient light. Concept only — not clinically validated.',
    orbitAngle: 45,
  },
  {
    id: 'temp',
    shortName: 'TEMP',
    name: 'Skin Temperature',
    unit: '°C',
    accent: '#f2b5a4',
    secondaryAccent: '#ff8cc6',
    stageLabel: 'Core Concept Indicator',
    tagline: 'Subtle thermal baseline tracking that notices drift before you feel it.',
    sensingConcept:
      'Pairs a contact thermistor concept with ambient temperature compensation to follow relative skin temperature fluctuations over days and nights.',
    awarenessRole:
      'Relative thermal deviations alongside heart-rate shifts may offer early personal wellness cues for fatigue, poor recovery, or strain.',
    demoTypical: '33.1 – 34.4 °C (Demo Skin)',
    caveat: 'Skin temperature differs from core body temperature and responds to room climate. Simulated demo data.',
    orbitAngle: 135,
  },
  {
    id: 'bp',
    shortName: 'BP*',
    name: 'Exploratory Blood Pressure',
    unit: 'mmHg',
    accent: '#ff63b1',
    secondaryAccent: '#f7d8ce',
    stageLabel: 'Exploratory Research Concept',
    tagline: 'Non-invasive pulse-wave trend exploration — never a clinical cuff replacement.',
    sensingConcept:
      'Investigates whether future multi-sensor timing features (such as pulse transit / pulse-wave morphology) could estimate relative blood-pressure trends without a cuff.',
    awarenessRole:
      'Positioned strictly as an exploratory research direction to study whether periodic trend shifts can encourage timely checks with validated medical cuffs.',
    demoTypical: '112–122 / 72–80 mmHg (Demo)',
    caveat: 'Highly exploratory. Cuffless BP sensing remains an open research problem and requires strict calibration and regulatory study. Not diagnostic.',
    orbitAngle: 225,
  },
];

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  accent: string;
  summary: string;
  inputs: string;
  processing: string;
  outputs: string;
  safetyNote: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'sensors',
    step: '01',
    title: 'Wearable Sensors',
    subtitle: 'Multi-modal wrist capture concept',
    accent: '#ff2e93',
    summary:
      'A sleek, low-profile wearable concept combining optical PPG, dual-wavelength SpO₂, skin temperature, and motion-awareness sensing.',
    inputs: 'Optical light reflections, skin surface temperature, motion context',
    processing: 'Low-power sampling synchronization at the wrist edge',
    outputs: 'Timestamped raw physiological wave packets (concept)',
    safetyNote: 'No hardware prototype completed yet; currently in concept & sensor-selection research.',
  },
  {
    id: 'acquisition',
    step: '02',
    title: 'Data Acquisition',
    subtitle: 'Encrypted, power-conscious transport',
    accent: '#ff63b1',
    summary:
      'Buffered packet framing and low-energy wireless relay concept (BLE) designed for resilience during intermittent connectivity.',
    inputs: 'Edge-buffered sensor frames & battery/contact quality flags',
    processing: 'Packet integrity checks, offline queuing, encrypted transit design',
    outputs: 'Structured, quality-tagged time-series streams',
    safetyNote: 'Designed around privacy-by-default and explicit user consent architecture.',
  },
  {
    id: 'processing',
    step: '03',
    title: 'Signal Processing',
    subtitle: 'Noise filtering & feature extraction',
    accent: '#c4a1ff',
    summary:
      'Mathematical denoising separates genuine physiological rhythms from everyday movement artifacts, ambient light, and sensor drift.',
    inputs: 'Raw optical, thermal, and motion time-series signals',
    processing: 'Band-pass filtering, motion compensation, baseline normalization, quality scoring',
    outputs: 'Clean physiological features & confidence indicators',
    safetyNote: 'Low-confidence windows are flagged rather than extrapolated into misleading readings.',
  },
  {
    id: 'ai',
    step: '04',
    title: 'AI Pattern Analysis',
    subtitle: 'Personal baseline & anomaly awareness',
    accent: '#f2b5a4',
    summary:
      'Rather than rigid population thresholds alone, models aim to learn individual baseline patterns and detect multi-signal drift over time.',
    inputs: 'Cleaned trend features across HR, SpO₂, skin temp & exploratory BP cues',
    processing: 'Rolling baseline modeling, correlation scoring, drift detection (research scope)',
    outputs: 'Explainable wellness pattern observations — never medical diagnoses',
    safetyNote: 'All observations displayed in this app are illustrative simulated examples.',
  },
  {
    id: 'dashboard',
    step: '05',
    title: 'Secure Dashboard & Smart Alerts',
    subtitle: 'Human-centered proactive clarity',
    accent: '#ffb3d9',
    summary:
      'Translates complex waveforms into calm, glanceable timelines, configurable alert nudges, and exportable summaries for personal awareness.',
    inputs: 'Pattern observations, user alert thresholds, historical trend curves',
    processing: 'Threshold evaluation, alert de-duplication, privacy-scoped rendering',
    outputs: 'Interactive visual dashboard & gentle proactive awareness prompts',
    safetyNote: 'Always encourages verification with certified devices and licensed professionals.',
  },
];

export interface TargetSegment {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  accent: string;
  orbitRadius: string;
}

export const TARGET_SEGMENTS: TargetSegment[] = [
  {
    id: 'adults',
    title: 'Health-Conscious Adults',
    eyebrow: 'Preventive Awareness',
    description:
      'Everyday individuals who want calm, continuous insight into sleep, resting rhythm, and thermal trends instead of waiting for annual visits.',
    accent: '#ff2e93',
    orbitRadius: 'Everyday',
  },
  {
    id: 'active',
    title: 'Active & Wellness Enthusiasts',
    eyebrow: 'Recovery & Pacing',
    description:
      'Students, runners, and working professionals exploring how activity, hydration, rest, and stress show up across connected daily indicators.',
    accent: '#c4a1ff',
    orbitRadius: 'Performance',
  },
  {
    id: 'aging',
    title: 'Aging Adults & Caregivers',
    eyebrow: 'Shared Peace of Mind',
    description:
      'Families interested in opt-in awareness summaries that help keep loved ones connected and spot unusual baseline shifts earlier.',
    accent: '#f2b5a4',
    orbitRadius: 'Care Circle',
  },
  {
    id: 'research',
    title: 'Academic & Research Communities',
    eyebrow: 'Collaborative Exploration',
    description:
      'Engineering mentors, student labs, and preventive-health educators studying ethical, low-cost multi-indicator wearable sensing.',
    accent: '#ff8cc6',
    orbitRadius: 'Research',
  },
];

export interface BusinessModelLayer {
  id: string;
  title: string;
  horizon: string;
  accent: string;
  description: string;
  note: string;
}

export const BUSINESS_MODEL_LAYERS: BusinessModelLayer[] = [
  {
    id: 'core',
    title: 'Companion Wearable + Free Awareness Core',
    horizon: 'Potential Core Concept',
    accent: '#ff2e93',
    description:
      'Accessible entry concept pairing a lightweight wearable module with essential real-time trend views and basic threshold nudges.',
    note: 'Pricing & hardware BOM to be evaluated during prototyping.',
  },
  {
    id: 'insights',
    title: 'Optional Intelligent Insights Tier',
    horizon: 'Potential Subscription',
    accent: '#c4a1ff',
    description:
      'Extended multi-week baseline reports, customizable alert routines, and richer cross-indicator trend explanations.',
    note: 'Exploratory SaaS model contingent on validated usefulness.',
  },
  {
    id: 'family',
    title: 'Care-Circle Awareness Sharing',
    horizon: 'Future Expansion Concept',
    accent: '#f2b5a4',
    description:
      'Privacy-first opt-in sharing allowing families or caregivers to receive gentle summary nudges for consenting members.',
    note: 'Requires explicit consent controls and strong data security.',
  },
  {
    id: 'academic',
    title: 'Research & Institutional Collaboration',
    horizon: 'Long-Term Exploration',
    accent: '#ff8cc6',
    description:
      'Potential anonymized dataset tooling or educational kits for universities exploring wearable signal processing and wellness AI.',
    note: 'No existing commercial partnerships claimed.',
  },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  status: 'current' | 'planned' | 'future';
  statusLabel: string;
  accent: string;
  summary: string;
  focusAreas: string[];
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'PHASE 01',
    title: 'Concept, Research & Architecture',
    status: 'current',
    statusLabel: 'Current Stage',
    accent: '#ff2e93',
    summary:
      'Literature review on multi-modal optical sensing, user-centered dashboard prototyping with simulated data, and architectural framing.',
    focusAreas: [
      'Define the four indicator concepts & caveats',
      'Design simulated interactive dashboard experience',
      'Identify sensor feasibility & noise challenges',
      'Document privacy, ethics & non-diagnostic scope',
    ],
  },
  {
    phase: 'PHASE 02',
    title: 'Sensor Feasibility & Hardware Prototyping',
    status: 'planned',
    statusLabel: 'Next Milestone',
    accent: '#ff63b1',
    summary:
      'Evaluate off-the-shelf optical PPG, SpO₂, and temperature evaluation kits with microcontroller logging in a lab environment.',
    focusAreas: [
      'Benchmark sensor modules & power budgets',
      'Test wrist contact & motion-artifact sensitivity',
      'Build initial breadboard / bench data logger',
      'Validate encrypted BLE streaming concept',
    ],
  },
  {
    phase: 'PHASE 03',
    title: 'Signal Processing & AI Pattern Pipeline',
    status: 'future',
    statusLabel: 'Planned Exploration',
    accent: '#c4a1ff',
    summary:
      'Develop filtering pipelines and personal-baseline drift models using ethical, consented benchmark datasets.',
    focusAreas: [
      'Adaptive motion & light noise suppression',
      'Individualized baseline normalization',
      'Exploratory cuffless BP trend feasibility study',
      'Explainable alert confidence scoring',
    ],
  },
  {
    phase: 'PHASE 04',
    title: 'Ethical Review & Pilot Study Planning',
    status: 'future',
    statusLabel: 'Long-Term Horizon',
    accent: '#f2b5a4',
    summary:
      'Prepare structured comparison protocols against certified reference devices and consult regulatory/clinical advisors before any real-world claims.',
    focusAreas: [
      'Institutional ethics & safety review',
      'Reference-device accuracy benchmarking plan',
      'Accessibility & usability testing across ages',
      'Clear regulatory pathway assessment',
    ],
  },
];

export interface SupportPillar {
  id: string;
  title: string;
  detail: string;
  accent: string;
  iconKey: 'compass' | 'cpu' | 'sparkles' | 'cloud' | 'shield' | 'users';
}

export const SUPPORT_PILLARS: SupportPillar[] = [
  {
    id: 'mentorship',
    title: 'Technical & Domain Mentorship',
    detail: 'Guidance from biomedical engineers, wearable designers, and healthcare educators to sharpen our feasibility decisions.',
    accent: '#ff2e93',
    iconKey: 'compass',
  },
  {
    id: 'hardware',
    title: 'Sensor & Prototyping Lab Access',
    detail: 'Access to evaluation boards, optical sensor modules, oscilloscopes, and enclosures to progress from concept to bench testing.',
    accent: '#ff63b1',
    iconKey: 'cpu',
  },
  {
    id: 'ai',
    title: 'Signal Processing & AI Guidance',
    detail: 'Support refining denoising techniques, time-series anomaly modeling, and honest confidence-interval reporting.',
    accent: '#c4a1ff',
    iconKey: 'sparkles',
  },
  {
    id: 'compute',
    title: 'Cloud & Development Resources',
    detail: 'Modest compute credits and secure storage sandboxes for prototyping encrypted ingestion and dashboard pipelines.',
    accent: '#f2b5a4',
    iconKey: 'cloud',
  },
  {
    id: 'ethics',
    title: 'Ethical & Safety Review Guidance',
    detail: 'Advisers who help uphold privacy-by-design, non-diagnostic boundaries, and responsible exploratory research standards.',
    accent: '#ffb3d9',
    iconKey: 'shield',
  },
  {
    id: 'feedback',
    title: 'Community & Evaluator Feedback',
    detail: 'Constructive feedback from judges, peers, and potential end users to shape calm, trustworthy, accessible UX.',
    accent: '#d8c2ff',
    iconKey: 'users',
  },
];

export const CHAPTER_NAV = [
  { id: 'beginning', num: '01', label: 'Beginning' },
  { id: 'problem', num: '02', label: 'Problem' },
  { id: 'vision', num: '03', label: 'Vision' },
  { id: 'indicators', num: '04', label: 'Indicators' },
  { id: 'intelligence', num: '05', label: 'Intelligence' },
  { id: 'dashboard', num: '06', label: 'Experience' },
  { id: 'bigger-vision', num: '07', label: 'Roadmap' },
  { id: 'future', num: '08', label: 'Future' },
];
