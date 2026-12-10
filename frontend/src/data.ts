export type Project = {
  title: string;
  index: string;
  state: string;
  year: string;
  description: string;
  detail: string;
  stack: string[];
  href: string;
  live?: string;
  tone: 'lime' | 'blue' | 'coral' | 'violet';
};

export const projects: Project[] = [
  {
    title: 'Leetim Meeting Companion', index: '01', state: 'Open source preview', year: '2026', tone: 'lime',
    description: 'A consent-forward macOS recorder with local, speaker-aware transcription.',
    detail: 'Captures microphone and system audio separately, transcribes locally with whisper.cpp, marks overlaps and preserves editable timestamped captions without sending meeting audio to a cloud model.',
    stack: ['Swift', 'SwiftUI', 'ScreenCaptureKit', 'whisper.cpp'],
    href: 'https://github.com/Larriemoses/leetim-meeting-companion',
  },
  {
    title: 'Sycrely', index: '02', state: 'Experimental prototype', year: '2026', tone: 'violet',
    description: 'A privacy-first gateway that explores protection before prompts reach external models.',
    detail: 'The prototype identifies and transforms potentially sensitive content, keeps protected session data in an encrypted browser vault and tests practical safeguards for AI-assisted work.',
    stack: ['TypeScript', 'Privacy UX', 'AES-GCM', 'LLM integration'],
    href: 'https://github.com/Larriemoses/sycrely',
  },
  {
    title: 'Irinabo', index: '03', state: 'Proof of concept', year: '2026', tone: 'blue',
    description: 'WhatsApp-first journey reporting with protected routing and accountable follow-up.',
    detail: 'A role-aware reporting workflow with signed Twilio webhooks, structured extraction and a deterministic fallback when model output is unavailable.',
    stack: ['Next.js', 'Supabase', 'Twilio', 'RLS'],
    href: 'https://github.com/Larriemoses/irinabo',
  },
  {
    title: 'FaithCine Selah', index: '04', state: 'In progress', year: '2026', tone: 'coral',
    description: 'A scripture meditation and reflection app designed for deliberate, quiet use.',
    detail: 'Product structure, user journeys and application architecture for guided sessions, journaling, audio meditation and carefully bounded AI-assisted reflection.',
    stack: ['React Native', 'Expo', 'Supabase', 'Product architecture'],
    href: 'https://github.com/Larriemos/faithcine-selah',
  },
  {
    title: 'Healthcare growth systems', index: '05', state: 'Client systems', year: '2026', tone: 'lime',
    description: 'Connected websites, CRM, voice agents and follow-up for healthcare brands.',
    detail: 'Built conversion pages, webinar registration, GoHighLevel workflows, appointment routing, nurture sequences and a Retell AI voice concierge across a portfolio of US healthcare brands.',
    stack: ['GoHighLevel', 'Retell AI', 'Webhooks', 'Lifecycle automation'],
    href: 'https://quenva.co',
    live: 'https://healthcarepracticegrowth.com',
  },
  {
    title: 'Survica', index: '06', state: 'In progress', year: '2026', tone: 'blue',
    description: 'A voice-first survey experience for respondents who prefer speaking to typing.',
    detail: 'Explores a more accessible survey flow built around recorded responses, authenticated sessions and a focused respondent experience.',
    stack: ['React', 'TypeScript', 'Supabase', 'Voice UX'],
    href: 'https://github.com/Larriemos/Voice-First-Survey-App',
  },
  {
    title: 'Content Route', index: '07', state: 'Private workflow', year: '2026', tone: 'violet',
    description: 'An owner-only publishing workspace for evidence-backed LinkedIn content.',
    detail: 'A controlled content operation that keeps sources, drafting and approval boundaries visible before anything is published.',
    stack: ['TypeScript', 'Editorial workflow', 'Research', 'Approval gates'],
    href: 'https://github.com/Larriemos/content-route',
  },
  {
    title: 'Apexium Consult', index: '08', state: 'Delivered website', year: '2025', tone: 'coral',
    description: 'A responsive corporate presence for a regulatory and business support consultancy.',
    detail: 'Translated an approved business brief into a structured, mobile-first interface with motion, routing and search-ready metadata.',
    stack: ['React', 'TypeScript', 'Vite', 'Framer Motion'],
    href: 'https://github.com/Larriemos/Apexium-Website',
  },
];

export const writing = [
  ['Measuring success: new SEO KPIs for the AI-first era', 'https://www.clickrank.ai/new-seo-kpis-for-the-ai-first-era/'],
  ['How AI is changing SEO in 2026', 'https://www.clickrank.ai/how-ai-is-changing-seo/'],
  ['AI SEO content optimisation: the 2026 strategy guide', 'https://www.clickrank.ai/ai-seo-content-optimisation/'],
  ["Your MCP server is an API you didn't audit", 'https://www.linkedin.com/in/olarewajuadebulu/recent-activity/articles/'],
];

export const experience = [
  ['2026 — now', 'FaithCine', 'Chief Technology Officer', 'Leading product and technical development across web, mobile and carefully bounded AI-enabled features.'],
  ['2026', 'Independent healthcare work', 'Marketing & Automation Specialist', 'Built CRM workflows, voice-agent routing, webinar infrastructure and follow-up systems for healthcare brands.'],
  ['2026', 'Southeastern Chamber', 'Lead Social Media Coordinator', 'Content planning, team coordination, quality assurance and publishing across multiple chamber brands.'],
  ['2026', 'Mercor', 'AI Training Expert, contract', 'Designed professional computer-use tasks, recorded narrated walkthroughs and performed quality checks.'],
  ['2025 — 2026', 'ClickRank', 'SEO Consultant & Content Strategist', 'Research, content briefs, on-page SEO, internal linking and published writing on AI search.'],
  ['2019 — 2024', 'El-Cybersol HUB', 'Frontend Engineer', 'Built responsive client websites from approved designs and business requirements.'],
];
