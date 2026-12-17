// Central site configuration — edit here to update the whole site.

export const site = {
  name: 'Sayman Rifat',
  title: 'Sayman Rifat — Software Developer in Dhaka, Bangladesh',
  description:
    'I’m Sayman Rifat, a software developer in Dhaka. Explore my mobile and web projects and read my notes on building software and experimenting with AI.',
  email: 'contact@saymanrifat.com',
  company: 'Umber Lab Limited',
  companyUrl: 'https://www.umberlab.com/members',
  github: 'https://github.com/saymanrifat',
} as const;

export const navigation = [
  { href: '/about', label: 'About' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

export const projects = [
  {
    title: 'CalMyPenny',
    icon: 'wallet',
    detail: 'A money manager app for Android, built with Kotlin.',
    href: 'https://github.com/saymanrifat/CalMyPenny',
  },
  {
    title: 'AI speaking practice',
    icon: 'speech',
    detail: 'A way to practice spoken English with an AI partner.',
    href: '/writing/speaking-is-the-most-skill',
  },
] as const;
// ── Skills & tools ──
export const skillGroups = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Kotlin', 'Swift', 'Java', 'Dart', 'SQL'],
  },
  {
    label: 'Web',
    skills: ['SvelteKit', 'Svelte', 'React', 'Node.js', 'Vite', 'HTML/CSS', 'Tailwind'],
  },
  {
    label: 'Mobile',
    skills: ['Kotlin / Compose', 'Flutter', 'Swift / SwiftUI', 'Native iOS & Android'],
  },
  {
    label: 'Tools & infra',
    skills: ['Git & GitHub', 'Vercel', 'Firebase', 'PostgreSQL', 'REST & APIs', 'WordPress'],
  },
  {
    label: 'AI & integrations',
    skills: ['LLM APIs', 'Speech / STT', 'Prompt engineering', 'Agent tooling'],
  },
];

// ── Work experience ──
export const experience = [
  {
    role: 'Software Developer',
    company: site.company,

    summary:
      'Building web and mobile products in a small team — from feature work to shipping releases.',
  },
  {
    role: 'Independent Builder',
    company: 'Personal projects',

    summary:
      'Research, prototypes, and small tools that explore AI, speaking practice, and developer productivity.',
  },
];

// ── Now (what I'm focused on) ──
export const now = {
  updated: '2026',
  items: [
    {
      title: 'AI speaking practice',
      detail: 'I’m building tools that let people practice speaking English out loud.',
    },
    {
      title: 'Calm productivity software',
      detail: 'Software that reduces noise instead of adding to it.',
    },
    { title: 'This site', detail: 'A quiet corner of the web for writing and public R&D notes.' },
    { title: 'Reading', detail: 'Design systems and how small teams ship big things.' },
  ],
};

// ── Principles ──
export const principles = [
  {
    title: 'Calm over clever',
    body: 'Software should reduce mental load, not add to it.',
  },
  {
    title: 'Done is a process',
    body: 'Ship small, real increments and iterate — momentum beats perfection.',
  },
  {
    title: 'Code for humans',
    body: 'The measure of good software is how it feels.',
  },
];
