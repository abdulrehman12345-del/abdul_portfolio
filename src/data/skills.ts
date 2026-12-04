export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'mobile'
  | 'tools';

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  items: string[];
}

export const SKILL_FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend & Styling' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'tools', label: 'Tools' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'C#', 'Dart', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Styling',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'ASP.NET', '.NET Core'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'Firebase', 'Supabase'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: ['Flutter', 'Dart', 'XML'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Figma'],
  },
];

export const CURRENTLY_EXPLORING = [
  'Python',
  'PostgreSQL',
  'Advanced TypeScript',
  'AI-Powered Applications',
  'AI API Integration',
  'Automation',
] as const;

export const MOBILE_CAPABILITIES = [
  {
    id: 'flutter',
    tech: 'Flutter',
    title: 'Widget-First Interfaces',
    summary: 'Modular UI trees with responsive spacing, smooth transitions, and clean visual hierarchy.',
    previewScreenTitle: 'Mobile Interface Layer',
    previewMetrics: ['Adaptive Layouts', 'Gesture Ready', 'Dark & Light'],
  },
  {
    id: 'dart',
    tech: 'Dart',
    title: 'Typed Application Logic',
    summary: 'Predictable asynchronous flows, clean state models, and structured API communication.',
    previewScreenTitle: 'State & Service Layer',
    previewMetrics: ['Async Streams', 'Type Safety', 'Clean Models'],
  },
  {
    id: 'xml',
    tech: 'XML',
    title: 'Structured View Markup',
    summary: 'Native layout familiarity for disciplined screen composition and resource organization.',
    previewScreenTitle: 'Native Resource Structure',
    previewMetrics: ['Constraint Views', 'Theme Tokens', 'Screen Config'],
  },
] as const;
