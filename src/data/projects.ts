export type Project = {
  title: string; pitch: string; category: 'AI & ML' | 'LLM Agents' | 'Backend' | 'Web';
  problem: string; approach: string; stack: string[]; metrics: string[];
  repoUrl: string; demoUrl: string; cover: string; featured: boolean; next: string;
}

export const projects: Project[] = [
  {
    title: 'Lock-in',
    pitch: 'A smart study planner that helps turn deadlines into a realistic weekly routine.',
    category: 'Web',
    problem: 'Students often juggle deadlines, study sessions, and progress across disconnected tools.',
    approach: 'Built a responsive planner with calendar scheduling, personal notes, analytics, and Supabase-backed authentication and storage.',
    stack: ['React', 'TypeScript', 'Supabase', 'Recharts'],
    metrics: ['Study planning', 'Progress insights'],
    featured: true,
    repoUrl: 'https://github.com/iKaelx/lock-in',
    demoUrl: 'https://lock-in-teal-six.vercel.app/',
    cover: '/project-previews/lock-in-website.png',
    next: 'Expand collaborative planning and personalized study recommendations.',
  },
  {
    title: 'Stillwell',
    pitch: 'A private personal AI planner for goals, daily tasks, memories, and reflection.',
    category: 'AI & ML',
    problem: 'Personal goals and daily plans are difficult to keep connected and easy to revisit.',
    approach: 'Built a local-first planning assistant with goal management, AI-generated yearly plans, daily task execution, memory, conversation history, and analytics.',
    stack: ['Python', 'Starlette', 'SQLite', 'Groq'],
    metrics: ['Local-first privacy', 'AI-assisted planning'],
    featured: true,
    repoUrl: 'https://github.com/iKaelx/stillWell',
    demoUrl: '',
    cover: '/project-previews/stillwell.png',
    next: 'Add encrypted backups and more planning integrations.',
  },
  {
    title: 'QRMenu',
    pitch: 'A restaurant menu platform customers can open instantly with a QR code.',
    category: 'Web',
    problem: 'Restaurants need an easy way to keep menus current without reprinting them or asking customers to install an app.',
    approach: 'Built a multi-tenant menu manager with restaurant dashboards, customizable public menus, QR downloads, and live order workflows.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    metrics: ['Live menu updates', 'QR code ordering'],
    featured: true,
    repoUrl: 'https://github.com/iKaelx/restorent',
    demoUrl: 'https://menu-qr-olive.vercel.app/',
    cover: '/project-previews/qrmenu-website.png',
    next: 'Continue refining restaurant workflows and menu customization.',
  },
]
