export type ProjectCategory = 'ai-ml' | 'web' | 'game' | 'tools';

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  impact: string;
  category: ProjectCategory;
  tech: string[];
  links?: {
    github?: string;
    live?: string;
    caseStudy?: string;
  };
}

export const projectsData: Project[] = [
  {
    id: 'siteinsite',
    name: 'SiteInsite',
    shortDescription: 'Real-time website analytics and visitor tracking platform with intuitive dashboards and actionable insights.',
    impact: '50K+ websites tracked',
    category: 'web',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSocket'],
    links: {
      github: 'https://github.com/NicholasBurgo/SiteInsite',
      live: 'https://siteinsite.app',
    },
  },
  {
    id: 'ai-stock-forecasting',
    name: 'AI Stock Forecasting Ensemble',
    shortDescription: 'Multi-model ensemble system combining LSTM, GRU, and Transformer networks for accurate stock price predictions.',
    impact: '87% prediction accuracy',
    category: 'ai-ml',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy'],
    links: {
      github: 'https://github.com/NicholasBurgo/StockForecasting',
      caseStudy: '/case-studies/ai-stock-forecasting',
    },
  },
  {
    id: 'image-similarity-search',
    name: 'Image Similarity Search',
    shortDescription: 'Advanced computer vision system for finding visually similar images using deep learning embeddings and efficient indexing.',
    impact: 'Search 1M+ images in <100ms',
    category: 'ai-ml',
    tech: ['Python', 'OpenCV', 'FAISS', 'Flask', 'React'],
    links: {
      github: 'https://github.com/NicholasBurgo/ImageSimilarity',
      live: 'https://imagesearch.demo',
    },
  },
  {
    id: 'unity-hover-car-ai',
    name: 'Unity Hover Car AI',
    shortDescription: 'Autonomous racing AI system for hover vehicles using deep reinforcement learning with Unity ML-Agents framework.',
    impact: 'Beats human players 95% of time',
    category: 'game',
    tech: ['C#', 'Unity', 'ML-Agents', 'Python', 'PyTorch'],
    links: {
      github: 'https://github.com/NicholasBurgo/HoverCarAI',
      live: 'https://hovercar.itch.io',
    },
  },
  {
    id: 'fable-market',
    name: 'Fable Market',
    shortDescription: 'Comprehensive book marketplace platform with advanced search, reviews, and personalized book lists.',
    impact: '10K+ active users',
    category: 'web',
    tech: ['React', 'FastAPI', 'PostgreSQL', 'TailwindCSS'],
    links: {
      github: 'https://github.com/NicholasBurgo/FableMarket',
    },
  },
  {
    id: 'dev-toolkit-pro',
    name: 'Dev Toolkit Pro',
    shortDescription: 'All-in-one developer productivity suite with code snippets, API testing, and project management tools.',
    impact: 'Used by 5K+ developers',
    category: 'tools',
    tech: ['Electron', 'React', 'TypeScript', 'IndexedDB'],
    links: {
      github: 'https://github.com/NicholasBurgo/DevToolkit',
      live: 'https://devtoolkit.pro',
    },
  },
  {
    id: 'vr-space-explorer',
    name: 'VR Space Explorer',
    shortDescription: 'Immersive virtual reality experience exploring the cosmos with realistic physics and stunning visuals.',
    impact: '100K+ downloads',
    category: 'game',
    tech: ['Unity', 'C#', 'VR Toolkit', 'Blender'],
    links: {
      github: 'https://github.com/NicholasBurgo/VRSpaceExplorer',
    },
  },
];

