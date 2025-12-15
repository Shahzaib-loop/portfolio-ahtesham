import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import projectEcommerce from '@/assets/project-ecommerce.jpg';
import projectTaskmanager from '@/assets/project-taskmanager.jpg';
import projectAnalytics from '@/assets/project-analytics.jpg';
import projectDevops from '@/assets/project-devops.jpg';

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  technologies: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface PortfolioState {
  activeSection: string;
  isMenuOpen: boolean;
  projects: Project[];
  workExperience: WorkExperience[];
  testimonials: Testimonial[];
  contactForm: ContactForm;
  isSubmitting: boolean;
}

const initialState: PortfolioState = {
  activeSection: 'home',
  isMenuOpen: false,
  projects: [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, payment processing, and analytics dashboard.',
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
      image: projectEcommerce,
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      id: '2',
      title: 'AI Task Manager',
      description: 'Intelligent task management app with AI-powered prioritization and natural language processing for task creation.',
      techStack: ['TypeScript', 'Next.js', 'OpenAI', 'Prisma', 'Tailwind'],
      image: projectTaskmanager,
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      id: '3',
      title: 'Real-time Analytics Dashboard',
      description: 'High-performance dashboard processing millions of events with real-time visualization and alerting.',
      techStack: ['Vue.js', 'D3.js', 'WebSocket', 'ClickHouse', 'Docker'],
      image: projectAnalytics,
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      id: '4',
      title: 'DevOps Automation Suite',
      description: 'Comprehensive CI/CD pipeline management tool with infrastructure as code and monitoring capabilities.',
      techStack: ['Go', 'Kubernetes', 'Terraform', 'Prometheus', 'Grafana'],
      image: projectDevops,
      githubUrl: 'https://github.com',
    },
  ],
  workExperience: [
    {
      id: '1',
      company: 'TechCorp Inc.',
      role: 'Senior Software Engineer',
      duration: '2022 - Present',
      description: 'Leading development of microservices architecture serving 10M+ users. Mentoring junior developers and establishing best practices.',
      technologies: ['TypeScript', 'React', 'Node.js', 'AWS', 'Kubernetes'],
    },
    {
      id: '2',
      company: 'StartupXYZ',
      role: 'Mobile App Developer',
      duration: '2020 - 2022',
      description: 'Built core product features from ground up. Implemented real-time collaboration features and optimized database performance.',
      technologies: ['React', 'Python', 'Django', 'PostgreSQL', 'Redis'],
    },
    {
      id: '3',
      company: 'Digital Agency Co.',
      role: 'Frontend Developer',
      duration: '2018 - 2020',
      description: 'Developed responsive web applications for enterprise clients. Created reusable component libraries and design systems.',
      technologies: ['JavaScript', 'Vue.js', 'SASS', 'Webpack', 'Jest'],
    },
    {
      id: '4',
      company: 'Freelance',
      role: 'Web Developer',
      duration: '2016 - 2018',
      description: 'Delivered 20+ projects for clients across various industries. Specialized in WordPress and custom PHP solutions.',
      technologies: ['PHP', 'WordPress', 'MySQL', 'jQuery', 'Bootstrap'],
    },
  ],
  testimonials: [
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'CTO',
      company: 'TechStartup Inc.',
      content: 'Exceptional technical skills combined with great communication. Delivered our project ahead of schedule with outstanding quality.',
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'Enterprise Corp',
      content: 'A rare developer who truly understands both the technical and business aspects. Highly recommended for complex projects.',
    },
    {
      id: '3',
      name: 'Emily Davis',
      role: 'Design Lead',
      company: 'Creative Agency',
      content: 'Fantastic collaboration experience. Translated our designs into pixel-perfect implementations with smooth animations.',
    },
  ],
  contactForm: {
    name: '',
    email: '',
    subject: '',
    message: '',
  },
  isSubmitting: false,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload;
    },
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    closeMenu: (state) => {
      state.isMenuOpen = false;
    },
    updateContactForm: (state, action: PayloadAction<Partial<ContactForm>>) => {
      state.contactForm = { ...state.contactForm, ...action.payload };
    },
    resetContactForm: (state) => {
      state.contactForm = initialState.contactForm;
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
  },
});

export const {
  setActiveSection,
  toggleMenu,
  closeMenu,
  updateContactForm,
  resetContactForm,
  setSubmitting,
} = portfolioSlice.actions;

export default portfolioSlice.reducer;
