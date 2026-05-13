import { ProjectNode, LoreNode, SkillNode } from './types';

export const PROJECTS: ProjectNode[] = [
  {
    id: 'p1',
    title: 'ECOMMERCE_CORE',
    category: 'E-COMM',
    x: 260,
    y: 160,
    tech: ['React', 'Node.js', 'Stripe'],
    description: 'A modular e-commerce engine with real-time inventory synchronization.',
    status: 'online'
  },
  {
    id: 'p2',
    title: 'NEURAL_DASH',
    category: 'DASH',
    x: 560,
    y: 110,
    tech: ['D3.js', 'WebGL', 'Vue 3'],
    description: 'High-performance real-time telemetry dashboard for pilot vitals.',
    status: 'online'
  },
  {
    id: 'p3',
    title: 'API_GATEWAY',
    category: 'SYSTEM',
    x: 760,
    y: 360,
    tech: ['Go', 'gRPC', 'Docker'],
    description: 'High-concurrency gateway handling secure neural-link data packets.',
    status: 'online'
  },
  {
    id: 'p4',
    title: 'DATA_LAKE',
    category: 'STORAGE',
    x: 410,
    y: 560,
    tech: ['PostgreSQL', 'Redis', 'Python'],
    description: 'Large-scale distributed database for lore archival storage.',
    status: 'online'
  },
  {
    id: 'p5',
    title: 'ENCRYPTED_NODE',
    category: 'S-7',
    x: 160,
    y: 460,
    tech: [],
    description: 'Classified project node. Access requires Level 10 Clearance.',
    status: 'encrypted'
  }
];

export const LORE: LoreNode[] = [
  {
    id: 'l1',
    date: '2018.04',
    title: 'Systems Awakening',
    description: 'Initial boot sequence completed at Regional Academy Core. Core competencies established in foundational algorithms.',
    type: 'root',
    tags: ['C++', 'LOGIC_GATES']
  },
  {
    id: 'l2',
    date: '2020.09',
    title: 'Neural Net Training',
    description: 'Diverged into specialized machine learning subnetworks. Successfully compiled first predictive model.',
    type: 'branch',
    tags: ['ACADEMIC', 'ML']
  },
  {
    id: 'l3',
    date: '2021.06',
    title: 'Interface Expansion',
    description: 'Merged back into frontend operations. Mastered react-based UI/UX implementation protocols.',
    type: 'root',
    tags: ['REACT', 'TYPESCRIPT']
  }
];

export const SKILL_TREE: SkillNode = {
  id: 'root',
  label: 'ROOT_ACCESS',
  level: 10,
  maxLevel: 10,
  description: 'Core system access point. All subsystems branch from this neural hub.',
  commits: '42K+',
  children: [
    {
      id: 'fe',
      label: 'FRONTEND_OPS',
      level: 10,
      maxLevel: 10,
      description: 'Complete mastery of client-side rendering pipelines, component architecture, and UI state orchestration.',
      commits: '18K+',
      children: [
        {
          id: 'react',
          label: 'REACT_CORE',
          level: 9,
          maxLevel: 10,
          description: 'Advanced React patterns including concurrent rendering, suspense boundaries, server components, and custom hook architectures.',
          commits: '12.4K+',
          children: [
            { id: 'nextjs', label: 'NEXT.JS', level: 8, maxLevel: 10, description: 'Full-stack React framework expertise. App Router, SSR/SSG strategies, middleware, and edge runtime deployment.', commits: '4.2K+' },
            { id: 'state', label: 'STATE_MGMT', level: 8, maxLevel: 10, description: 'Redux, Zustand, Jotai, and React Query. Complex state machines and optimistic update patterns.', commits: '3.1K+' },
          ]
        },
        {
          id: 'motion',
          label: 'MOTION_ENG',
          level: 8,
          maxLevel: 10,
          description: 'Animation frameworks: Framer Motion, GSAP, CSS keyframes. Physics-based transitions and gesture-driven interfaces.',
          commits: '2.8K+',
          children: [
            { id: 'css', label: 'CSS_ARCH', level: 9, maxLevel: 10, description: 'Tailwind CSS, CSS Modules, styled-components. Design system creation and responsive layout engineering.', commits: '5.6K+' },
          ]
        }
      ]
    },
    {
      id: 'be',
      label: 'BACKEND_SYS',
      level: 8,
      maxLevel: 10,
      description: 'Server-side architecture, API design, and distributed systems engineering.',
      commits: '14K+',
      children: [
        {
          id: 'node',
          label: 'RUNTIME_NODE',
          level: 7,
          maxLevel: 10,
          description: 'Node.js runtime internals, event loop optimization, worker threads, and cluster management.',
          commits: '6.2K+',
          children: [
            { id: 'api', label: 'API_DESIGN', level: 8, maxLevel: 10, description: 'RESTful API architecture, GraphQL schema design, gRPC services, and WebSocket real-time communication.', commits: '3.4K+' },
          ]
        },
        {
          id: 'db',
          label: 'DATA_STORES',
          level: 7,
          maxLevel: 10,
          description: 'Relational and NoSQL database design, query optimization, and data modeling.',
          commits: '4.8K+',
          children: [
            { id: 'pg', label: 'POSTGRESQL', level: 7, maxLevel: 10, description: 'Advanced PostgreSQL: indexing strategies, CTEs, window functions, JSONB operations, and replication.', commits: '2.1K+' },
            { id: 'redis', label: 'REDIS_CACHE', level: 6, maxLevel: 10, description: 'In-memory caching strategies, pub/sub messaging, session management, and rate limiting.', commits: '1.4K+' },
          ]
        }
      ]
    },
    {
      id: 'devops',
      label: 'DEPLOY_OPS',
      level: 6,
      maxLevel: 10,
      description: 'Infrastructure automation, containerization, and continuous delivery pipelines.',
      commits: '3.2K+',
      children: [
        { id: 'docker', label: 'CONTAINERS', level: 7, maxLevel: 10, description: 'Docker multi-stage builds, Docker Compose orchestration, and container security hardening.', commits: '1.8K+' },
        { id: 'cicd', label: 'CI/CD_PIPE', level: 6, maxLevel: 10, description: 'GitHub Actions, automated testing pipelines, deployment strategies, and infrastructure as code.', commits: '980+' },
      ]
    }
  ]
};
