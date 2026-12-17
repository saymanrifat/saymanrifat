// Central site configuration — edit here to update the whole site.

export const site = {
  name: 'Sayman Rifat',
  title: 'Sayman Rifat — Software Developer in Dhaka, Bangladesh',
  description:
    'I’m Sayman Rifat, a software developer in Dhaka. Explore my mobile and web projects and read my notes on building software and experimenting with AI.',
  email: 'contact@saymanrifat.com',
  company: 'Umber Lab Limited',
  companyUrl: 'https://www.umberlab.com/members',
} as const;

export const navigation = [
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/now', label: 'Now' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Let’s talk ↗' },
] as const;

// ── Skills & tools ──
export const skillGroups = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Kotlin', 'Swift', 'Java', 'Dart', 'SQL'],
  },
  {
    label: 'Web',
    skills: ['Astro', 'SvelteKit', 'Svelte', 'React', 'Node.js', 'Vite', 'HTML/CSS', 'Tailwind'],
  },
  {
    label: 'Mobile',
    skills: ['Kotlin / Compose', 'Flutter', 'Swift / SwiftUI', 'Native iOS & Android'],
  },
  {
    label: 'Tools & infra',
    skills: ['Git', 'Vercel', 'Firebase', 'PostgreSQL', 'REST & APIs', 'WordPress'],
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
      detail:
        'I’m thinking about which updates need a notification and which can wait until someone opens the app.',
    },
    {
      title: 'This site',
      detail:
        'I’m documenting the move to Astro and connecting short technical notes to the work behind them.',
    },
    {
      title: 'Reading',
      detail:
        'I’m reading about design systems and how small teams keep the same interaction consistent across mobile and web.',
    },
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
