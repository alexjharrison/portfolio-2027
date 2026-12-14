// Typed static data for the portfolio site. Populated in later phases;
// Phase 1 defines the shapes only (empty/partial constants).

export interface ExperienceEntry {
  role: string
  company: string
  dates: string
  bullets: string[]
  /** Optional path to a logo in public/ (e.g. '/logos/cigna.svg'). When absent,
   *  CompanyLogo renders a monogram placeholder instead. */
  logo?: string
  /** Artwork tone for the fixed-contrast plate behind the logo:
   *  'light' = white/light artwork on an off-black plate,
   *  'dark' = dark artwork on an off-white plate. Omit for no plate. */
  logoBg?: 'light' | 'dark'
}

export interface ProjectEntry {
  title: string
  blurb: string
  tech: string[]
  /** Screenshot path under public/, if one exists. */
  image?: string
}

export interface ExperimentEntry {
  title: string
  /** Tech used, shown as a small mono meta label. */
  note: string
  /** One short sentence on what the experiment did / accomplished. */
  outcome: string
}

export interface SkillEntry {
  name: string
  /** Path to a logo in public/ (e.g. '/skills/typescript.svg'). */
  logo: string
  /** Optional external URL the logo links to (opens in a new tab). */
  url?: string
}

export interface SkillGroupData {
  category: string
  skills: SkillEntry[]
}

export interface InterestImage {
  src: string
  alt: string
  /** 'logo' renders as a small chip; 'photo' gets a larger frame. Defaults to 'logo'. */
  variant?: 'logo' | 'photo'
  /** Optional external URL the logo links to (opens in a new tab). */
  url?: string
}

export interface InterestEntry {
  title: string
  blurb: string
  images?: InterestImage[]
}

// Featured deep-dive role — rendered expanded by default.
export const featuredExperience: ExperienceEntry = {
  role: 'Software Developer',
  company: 'Incyte Studios',
  logo: '/experience/incyte.webp',
  logoBg: 'light',
  dates: 'Mar 2021 – Sep 2023; Mar 2024 – Sep 2026',
  bullets: [
    'Core developer on Spyglass, a web app that simulates oil-well configurations from component parts, used by sales engineers to spec parts for prospective wells.',
    'Built offline-first functionality with custom URQL exchanges that cache mutations in IndexedDB and sync seamlessly when connectivity returns, including conflict resolution for divergent edits.',
    'Implemented the Okta OAuth login flow integrated with the SK Login Service, auto-triggering sign-in when credentials were missing or expired.',
    'Created GraphQL codegen tooling so the introspected schema stayed the single source of truth for TypeScript types across every operation.',
    'Extracted the calculation engine into a private npm library published through an automated versioning/changelog pipeline, with a companion verification app to catch breaking changes.',
  ],
}

// Other roles — rendered as expandable cards (collapsed by default).
export const experience: ExperienceEntry[] = [
  {
    role: 'Full Stack Engineer',
    company: 'Cigna Healthcare',
    logo: '/experience/cigna.svg',
    logoBg: 'dark',
    dates: 'Sep 2023 – Jan 2024',
    bullets: [
      'Built Cigna’s internal developer portal on Spotify Backstage.',
      'Centralized access to tools that previously lived in many different locations into one React + TypeScript experience.',
      'Worked with Node/Express services and enterprise GitHub Actions pipelines.',
    ],
  },
  {
    role: 'Web Developer (Junior → Web Developer)',
    company: 'Specified Technologies',
    logo: '/experience/sti.svg',
    logoBg: 'dark',
    dates: 'Oct 2018 – Mar 2021',
    bullets: [
      'Single-handedly rewrote the public-facing STIFirestop.com site in Nuxt, statically generated across five regions and three languages, pixel-perfect to designer specs.',
      'Built a barrier management portal end-to-end (Vue frontend + Laravel backend) that generates PDF inspection reports for approval workflows.',
      'Maintained the React Native Firestop Locator app between mobile developers and shipped new versions to both app stores.',
      'Delivered an admin site letting authorized users manage product data without developer involvement.',
    ],
  },
  {
    role: 'QC Technician / Automation Engineering',
    company: 'Ivoclar Vivadent',
    logo: '/experience/ivoclar.svg',
    logoBg: 'dark',
    dates: 'May 2012 – May 2018',
    bullets: [
      'Hired as a QC lab technician testing dental ceramics, including zirconia and lithium disilicate used for dental restorations.',
      'Self-taught C# and VBA to automate repetitive testing and packaging tasks across the QC and manufacturing sections.',
      'Built CLI tools that upload CMM measurement and scale data into the LIMS system, plus a WinForms GUI for reprinting individualized RFID/box labels.',
      'Reverse-engineered the proprietary RFID label code algorithm, replacing vendor software with in-house tooling.',
      'Partnered with the LEAN team to increase material output from 10k/month to 100k/month.',
    ],
  },
]

export const projects: ProjectEntry[] = [
  {
    title: 'Roller Derby Slack Eventbot',
    blurb:
      'A Slack bot for my local roller derby team that lists upcoming events, lets players RSVP, and posts notifications when new events are added. An admin-only section manages the event roster, with the UI built in Slack\'s "Blocks" layout engine.',
    tech: ['TypeScript', 'Bolt-JS', 'Express (Netlify function)', 'Supabase', 'Slack Blocks'],
    image: '/projects/eventbot.png',
  },
  {
    title: 'Rolling Woods POA Site',
    blurb:
      'A statically generated Astro site for the Rolling Woods Property Owners Association, with Decap CMS so admins can update content without touching code. Every CMS change is saved as a repo commit that regenerates and redeploys the site.',
    tech: ['Astro', 'Decap CMS', 'Git-based deploys'],
    image: '/projects/rwpoa.png',
  },
]

export const experiments: ExperimentEntry[] = [
  {
    title: 'Halloween Doorbell',
    note: 'WebAudio API',
    outcome:
      'A pandemic-era app that let us hand out candy to trick-or-treaters while staying socially distanced.',
  },
  {
    title: 'Secret Santa Matcher',
    note: 'Compute + Email',
    outcome: 'A double-blind matcher for family Secret Santa, pairing gift-givers and emailing the results.',
  },
  {
    title: 'Easter Trivia',
    note: 'Real-time chat + sockets',
    outcome:
      'A pandemic app that put a real-time trivia game inside a video call with family.',
  },
  {
    title: 'TV Exercise Game',
    note: 'First WebSocket, audio',
    outcome:
      'A companion app for watching shows together: spot something on the predetermined list and buzz in to make the other person do an exercise, with rarer events meaning harder tasks.',
  },
  {
    title: 'Roller Derby Practice App',
    note: 'PWA, text-to-speech',
    outcome:
      'An installable, audio-first app that calls out roller derby drills and exercises while you skate them.',
  },
]

export const skillGroups: SkillGroupData[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'Vue/Nuxt', logo: '/skills/vuedotjs.svg', url: 'https://vuejs.org/' },
      { name: 'React', logo: '/skills/react.svg', url: 'https://react.dev/' },
      { name: 'TypeScript', logo: '/skills/typescript.svg', url: 'https://www.typescriptlang.org/' },
      { name: 'Vite', logo: '/skills/vite.svg', url: 'https://vite.dev/' },
      { name: 'SCSS', logo: '/skills/sass.svg', url: 'https://sass-lang.com/' },
    ],
  },
  {
    category: 'Backend & APIs',
    skills: [
      { name: 'Node.js/Express', logo: '/skills/nodedotjs.svg', url: 'https://nodejs.org/' },
      { name: 'GraphQL', logo: '/skills/graphql.svg', url: 'https://graphql.org/' },
      { name: 'Python', logo: '/skills/python.svg', url: 'https://www.python.org/' },
      { name: 'C#', logo: '/skills/csharp.svg', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/' },
      { name: 'Laravel', logo: '/skills/laravel.svg', url: 'https://laravel.com/' },
    ],
  },
  {
    category: 'Data, Infra & AI',
    skills: [
      { name: 'Docker', logo: '/skills/docker.svg', url: 'https://www.docker.com/' },
      { name: 'Claude', logo: '/skills/claude.svg', url: 'https://claude.com/' },
      { name: 'GitHub Actions', logo: '/skills/githubactions.svg', url: 'https://github.com/features/actions' },
      { name: 'PostgreSQL', logo: '/skills/postgresql.svg', url: 'https://www.postgresql.org/' },
      { name: 'SQL Server', logo: '/skills/microsoftsqlserver.svg', url: 'https://www.microsoft.com/en-us/sql-server' },
    ],
  },
]

// Tech hobbies only — running/biking are intentionally excluded.
export const interests: InterestEntry[] = [
  {
    title: 'Home Server',
    blurb:
      'An UnRAID NAS running Pi-Hole for whole-home ad blocking, Docker-hosted apps on the local network, and synced offsite backup in a second build. Plus a cloud VPS with Caddy & Docker for public proof-of-concept apps.',
    images: [
      { src: '/interests/unraid.svg', alt: 'UnRAID logo', url: 'https://unraid.net/' },
      { src: '/interests/docker.svg', alt: 'Docker logo', url: 'https://www.docker.com/' },
      { src: '/interests/pihole.svg', alt: 'Pi-hole logo', url: 'https://pi-hole.net/' },
      { src: '/interests/nextcloud.svg', alt: 'Nextcloud logo', url: 'https://nextcloud.com/' },
      { src: '/interests/immich.svg', alt: 'Immich logo', url: 'https://immich.app/' },
    ],
  },
  {
    title: 'Local LLMs',
    blurb:
      'Privacy keeps me away from cloud chatbots, so I run open-weight models on my own machine instead, including one that helps me work through this very job search.',
    images: [
      { src: '/interests/llama-cpp.svg', alt: 'Llama.cpp logo', url: 'https://llama.app/' },
      { src: '/interests/qwen.svg', alt: 'Qwen logo', url: 'https://chat.qwen.ai/' },
      { src: '/interests/gemma.svg', alt: 'Gemma logo', url: 'https://ai.google.dev/gemma' },
      { src: '/interests/muse.svg', alt: 'Muse logo', url: 'https://ai.meta.com/muse/' },
      { src: '/interests/lmstudio.svg', alt: 'LM Studio logo', url: 'https://lmstudio.ai/' },
    ],
  },
  {
    title: '8-bit Computer',
    blurb:
      'A functioning 8-bit computer with 16 bytes of RAM built across nine breadboards, now hanging on my office wall. It taught me the low-level hardware architecture underneath everything we write code for.',
    images: [
      { src: '/interests/8-bit-computer-1.jpg', alt: 'The 8-bit computer, front view', variant: 'photo' },
      { src: '/interests/8-bit-computer-2.jpg', alt: 'The 8-bit computer, side view', variant: 'photo' },
      { src: '/interests/8-bit-computer-3.jpg', alt: 'The 8-bit computer, detail view', variant: 'photo' },
    ],
  },
  {
    title: 'Hobby Coding',
    blurb:
      'Puzzle solving at its best: I love hunting down the most elegant solution instead of a brute-force one, and the learning paths never run out. A jack of all trades with deep expertise in a few fields.',
    images: [
      { src: '/interests/advent-of-code.svg', alt: 'Advent of Code logo', url: 'https://adventofcode.com/' },
      { src: '/interests/leetcode.svg', alt: 'LeetCode logo', url: 'https://leetcode.com/' },
      { src: '/interests/codingame.svg', alt: 'CodinGame logo', url: 'https://www.codingame.com/' },
    ],
  },
]