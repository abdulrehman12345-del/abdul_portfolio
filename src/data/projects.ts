export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  stackNote?: string;
  liveUrl: string;
  mockupTheme: 'heritage' | 'finance' | 'coffee';
}

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'heritage-antiques',
    number: '01',
    title: 'Heritage Antiques',
    category: 'Full Stack E-Commerce',
    description:
      'Antique e-commerce platform featuring product collections, customer inquiries, saved shortlists, orders, and an administration dashboard.',
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'Supabase'],
    liveUrl: 'https://heritage-three-indol.vercel.app/',
    mockupTheme: 'heritage',
  },
  {
    id: 'financeoo',
    number: '02',
    title: 'Financeoo',
    category: 'Finance Web Project',
    description: 'A finance-related web project with a modern digital experience.',
    stack: ['Next.js', 'React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    stackNote: 'Portfolio presentation stack.',
    liveUrl: 'https://financeoo.netlify.app/',
    mockupTheme: 'finance',
  },
  {
    id: 'zal-coffee-shop',
    number: '03',
    title: 'Zal & Co. Coffee Shop',
    category: 'Coffee Shop Website',
    description: 'A coffee shop website designed to establish an attractive digital presence.',
    stack: ['HTML5', 'JavaScript', 'Tailwind CSS', 'Bootstrap'],
    liveUrl: 'https://zalncoffeeshop.netlify.app/',
    mockupTheme: 'coffee',
  },
];
