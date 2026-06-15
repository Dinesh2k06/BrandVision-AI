import { create } from 'zustand';
import { 
  Project, 
  UploadedProduct, 
  BrandStyle, 
  PromptTemplate, 
  GeneratedAsset, 
  TeamMember, 
  UserProfile,
  ActivityLog
} from '../types';

// Mock Initial Data
const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Spring 2026 Editorial',
    brandName: 'Aura Fashion',
    category: 'Fashion',
    description: 'High-end outdoor editorial shoot for the spring linen collection.',
    status: 'active',
    tags: ['Linen', 'Spring', 'Outdoor'],
    progress: 75,
    createdAt: '2026-04-10',
    image: '/mock/fashion_model.png'
  },
  {
    id: 'proj-2',
    name: 'Luxe Pearl Collection',
    brandName: 'Vespera',
    category: 'Jewelry',
    description: 'Macro studio photography for the handcrafted freshwater pearl line.',
    status: 'active',
    tags: ['Pearls', 'Macro', 'Luxe'],
    progress: 40,
    createdAt: '2026-05-18',
    image: '/mock/jewelry_ring.png'
  },
  {
    id: 'proj-3',
    name: 'Matte Lip Campaign',
    brandName: 'GlowLab',
    category: 'Cosmetics',
    description: 'Vibrant studio closeups showing various shades of matte lipstick.',
    status: 'active',
    tags: ['Lipstick', 'Cosmetics', 'Matte'],
    progress: 95,
    createdAt: '2026-06-01',
    image: '/mock/cosmetics_bottle.png'
  },
  {
    id: 'proj-4',
    name: 'Minimalist Oak Series',
    brandName: 'Moderna',
    category: 'Furniture',
    description: 'Warm residential settings featuring the oak dining table and chairs.',
    status: 'archived',
    tags: ['Oak', 'Furniture', 'Minimalist'],
    progress: 100,
    createdAt: '2026-02-15',
    image: '/mock/furniture_chair.png'
  }
];

const initialBrandStyles: BrandStyle[] = [
  {
    id: 'brand-1',
    name: 'Aura Fashion',
    colors: ['#312e81', '#4f46e5', '#a5b4fc', '#f3f4f6'],
    typography: 'Outfit',
    productStyle: 'Linen apparel worn by models in motion, natural look',
    backgroundStyle: 'Sunkissed Mediterranean outdoor backdrops, coastal arches',
    cameraStyle: '50mm portrait lens, slight depth of field, warm highlights',
    lightingStyle: 'Golden hour sunset, side-lit, natural harsh shadows',
    mood: 'Effortless, elegant, earthy',
    visualGuidelines: 'Avoid synthetic lighting or over-saturated backgrounds. Focus on raw textures.'
  },
  {
    id: 'brand-2',
    name: 'Vespera Jewelers',
    colors: ['#1e1b4b', '#db2777', '#fbcfe8', '#020617'],
    typography: 'Playfair Display',
    productStyle: 'Macro details of gold, silver, and pearls',
    backgroundStyle: 'Reflective dark obsidian glass, soft velvet ripples',
    cameraStyle: '100mm macro lens, ultra-shallow depth of field, pin-sharp focus',
    lightingStyle: 'Focus spotlights, soft diffuser bounce, high contrast reflections',
    mood: 'Mysterious, luxury, opulent',
    visualGuidelines: 'Background must always remain dark and decluttered to accentuate metal sheen.'
  },
  {
    id: 'brand-3',
    name: 'GlowLab Beauty',
    colors: ['#065f46', '#10b981', '#d1fae5', '#fef2f2'],
    typography: 'Inter',
    productStyle: 'Cosmetic bottles and tubes with water droplets',
    backgroundStyle: 'Matte pastel blocks, soft floating cream swirls, water ripples',
    cameraStyle: '85mm commercial lens, clean flat-lay angles',
    lightingStyle: 'High-key studio lighting, no harsh shadows, bright and airy',
    mood: 'Fresh, clean, organic',
    visualGuidelines: 'Keep compositions minimal, clean pastel colors, emphasis on hydration and freshness.'
  }
];

const initialPrompts: PromptTemplate[] = [
  {
    id: 'prompt-1',
    text: 'A professional studio product shot of a luxury cosmetic bottle, matte finish, soft pastel pink background, floating cream ripples, high-key bright lighting, 8k resolution, commercial advertising photography style --ar 16:9',
    productType: 'Cosmetics',
    style: 'Commercial Advertising',
    cameraAngle: 'Eye Level',
    lighting: 'High-Key Studio',
    background: 'Pastel blocks with cream ripples',
    resolution: '8K',
    colorTheme: 'Pastel Pink',
    mood: 'Fresh & Clean',
    platformTarget: 'Instagram Ads',
    isFavorite: true,
    category: 'Cosmetics',
    createdAt: '2026-06-05'
  },
  {
    id: 'prompt-2',
    text: 'Editorial fashion photography, model walking in a white linen dress on a rustic coastal street, warm golden hour sunset lighting, soft shadows, 35mm lens --ar 4:5 --stylize 250',
    productType: 'Fashion Apparels',
    style: 'Editorial',
    cameraAngle: 'Medium Shot',
    lighting: 'Golden Hour Sunset',
    background: 'Rustic Coastal Mediterranean Street',
    resolution: '4K',
    colorTheme: 'Warm Terracotta',
    mood: 'Elegant & Carefree',
    platformTarget: 'E-commerce Lookbook',
    isFavorite: false,
    category: 'Fashion',
    createdAt: '2026-06-10'
  },
  {
    id: 'prompt-3',
    text: 'Macro shot of a detailed silver pearl ring resting on reflective dark obsidian glass, soft water ripples, pin-point sharp focus, cinematic lighting, high-contrast shadows, 8k --v 6.0',
    productType: 'Jewelry',
    style: 'Macro Luxury',
    cameraAngle: 'Extreme Close Up',
    lighting: 'Chiaroscuro Spotlight',
    background: 'Dark Obsidian Reflective Glass',
    resolution: '8K',
    colorTheme: 'Monochrome Dark',
    mood: 'Opulent & Mysterious',
    platformTarget: 'Web Banner',
    isFavorite: true,
    category: 'Jewelry',
    createdAt: '2026-06-12'
  }
];

const initialAssets: GeneratedAsset[] = [
  {
    id: 'asset-1',
    name: 'Spring Linen Lookbook #1',
    type: 'image',
    url: '/mock/fashion_model.png',
    promptText: 'Editorial fashion photography, model walking in a white linen dress...',
    category: 'Fashion',
    createdAt: '2026-06-15 14:23',
    size: '4.2 MB',
    resolution: '3072 x 3840'
  },
  {
    id: 'asset-2',
    name: 'Pearl Ring Velvet Macro',
    type: 'image',
    url: '/mock/jewelry_ring.png',
    promptText: 'Macro shot of a detailed silver pearl ring resting on reflective...',
    category: 'Jewelry',
    createdAt: '2026-06-15 11:05',
    size: '6.8 MB',
    resolution: '4096 x 4096'
  },
  {
    id: 'asset-3',
    name: 'Hydrating Serum Pastel Pack',
    type: 'image',
    url: '/mock/cosmetics_bottle.png',
    promptText: 'A professional studio product shot of a luxury cosmetic bottle...',
    category: 'Cosmetics',
    createdAt: '2026-06-14 16:45',
    size: '3.1 MB',
    resolution: '3840 x 2160'
  },
  {
    id: 'asset-4',
    name: 'Minimal Oak Chair Commercial Video',
    type: 'video',
    url: '/mock/furniture_video.mp4',
    promptText: 'Sleek oak dining chair rotating smoothly on a concrete platform, soft shadow details, cinematic 60fps pan --ar 16:9',
    category: 'Furniture',
    createdAt: '2026-06-13 18:12',
    size: '22.4 MB',
    resolution: '1920 x 1080'
  }
];

const initialTeam: TeamMember[] = [
  {
    id: 'user-1',
    name: 'Sarah Jenkins',
    email: 'sarah@brandvision.ai',
    role: 'Owner',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'user-2',
    name: 'Marcus Chen',
    email: 'marcus@brandvision.ai',
    role: 'Admin',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    id: 'user-3',
    name: 'Emma Watson',
    email: 'emma@glowlab.beauty',
    role: 'Editor',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
  },
  {
    id: 'user-4',
    name: 'David Kim',
    email: 'david@brandvision.ai',
    role: 'Viewer',
    status: 'invited',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  }
];

const initialActivity: ActivityLog[] = [
  { id: 'act-1', user: 'Sarah Jenkins', action: 'generated image', target: 'Spring Linen Lookbook #1', time: '10 mins ago', type: 'generate' },
  { id: 'act-2', user: 'Marcus Chen', action: 'uploaded product details', target: 'Luxe Pearl Ring v2', time: '2 hours ago', type: 'upload' },
  { id: 'act-3', user: 'Sarah Jenkins', action: 'created new project', target: 'Matte Lip Campaign', time: '5 hours ago', type: 'project' },
  { id: 'act-4', user: 'Emma Watson', action: 'updated brand guidelines', target: 'GlowLab Beauty', time: '1 day ago', type: 'settings' }
];

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  duration?: number;
}

interface GeneratorSettings {
  productType: string;
  style: string;
  cameraAngle: string;
  lighting: string;
  background: string;
  resolution: string;
  colorTheme: string;
  mood: string;
  platformTarget: string;
}

interface AppState {
  // Theme state
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;

  // Sidebar collapsible state
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // User Profile
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;

  // Projects State
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (project: Project | null) => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'progress'>) => void;
  editProject: (id: string, updated: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  archiveProject: (id: string) => void;

  // Uploaded Products
  uploadedProducts: UploadedProduct[];
  addProduct: (product: Omit<UploadedProduct, 'id' | 'createdAt' | 'uploadProgress' | 'status'>) => string;
  updateProductProgress: (id: string, progress: number, status?: UploadedProduct['status']) => void;
  deleteProduct: (id: string) => void;

  // Brand Styles
  brandStyles: BrandStyle[];
  addBrandStyle: (style: Omit<BrandStyle, 'id'>) => void;
  editBrandStyle: (id: string, updated: Partial<BrandStyle>) => void;
  deleteBrandStyle: (id: string) => void;

  // Prompt Builder State
  generatorSettings: GeneratorSettings;
  updateGeneratorSettings: (settings: Partial<GeneratorSettings>) => void;
  promptTemplates: PromptTemplate[];
  addPrompt: (prompt: Omit<PromptTemplate, 'id' | 'createdAt' | 'isFavorite'>) => void;
  toggleFavoritePrompt: (id: string) => void;
  deletePrompt: (id: string) => void;

  // Generated Assets
  assets: GeneratedAsset[];
  addAsset: (asset: Omit<GeneratedAsset, 'id' | 'createdAt'>) => void;
  deleteAsset: (id: string) => void;

  // Team
  team: TeamMember[];
  inviteMember: (name: string, email: string, role: TeamMember['role']) => void;
  removeMember: (id: string) => void;
  updateMemberRole: (id: string, role: TeamMember['role']) => void;

  // Activity Logs
  activityLogs: ActivityLog[];
  addActivity: (action: string, target: string, type: ActivityLog['type']) => void;

  // Toast System
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, message: string, duration?: number) => void;
  removeToast: (id: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Theme State
  theme: 'dark',
  setTheme: (theme) => {
    if (typeof window !== 'undefined') {
      const root = window.document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
    set({ theme });
  },
  toggleTheme: () => {
    const currentTheme = get().theme;
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    get().setTheme(nextTheme);
  },

  // Sidebar collapse
  sidebarCollapsed: false,
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),

  // User Profile
  profile: {
    name: 'Sarah Jenkins',
    email: 'sarah@brandvision.ai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    companyName: 'Aura Premium Studios',
    plan: 'Pro',
    apiUsage: {
      imagesGenerated: 248,
      imagesLimit: 1000,
      videosGenerated: 14,
      videosLimit: 100,
      storageUsed: '4.8 GB',
      storageLimit: '50 GB'
    }
  },
  updateProfile: (updated) => set((state) => ({ profile: { ...state.profile, ...updated } })),

  // Projects
  projects: initialProjects,
  activeProject: initialProjects[0],
  setActiveProject: (activeProject) => set({ activeProject }),
  addProject: (proj) => set((state) => {
    const newProj: Project = {
      ...proj,
      id: `proj-${Date.now()}`,
      progress: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    get().addActivity('created project', newProj.name, 'project');
    return { 
      projects: [newProj, ...state.projects],
      activeProject: newProj
    };
  }),
  editProject: (id, updated) => set((state) => {
    const updatedProjects = state.projects.map((p) => p.id === id ? { ...p, ...updated } : p);
    const activeProject = state.activeProject?.id === id 
      ? { ...state.activeProject, ...updated } 
      : state.activeProject;
    return { projects: updatedProjects, activeProject };
  }),
  deleteProject: (id) => set((state) => {
    const deleted = state.projects.find(p => p.id === id);
    if (deleted) get().addActivity('deleted project', deleted.name, 'project');
    const updatedProjects = state.projects.filter((p) => p.id !== id);
    const activeProject = state.activeProject?.id === id 
      ? (updatedProjects[0] || null) 
      : state.activeProject;
    return { projects: updatedProjects, activeProject };
  }),
  archiveProject: (id) => set((state) => {
    const archived = state.projects.find(p => p.id === id);
    if (archived) get().addActivity('archived project', archived.name, 'project');
    return {
      projects: state.projects.map((p) => p.id === id ? { ...p, status: 'archived' as const } : p)
    };
  }),

  // Uploaded Products
  uploadedProducts: [],
  addProduct: (product) => {
    const newId = `prod-${Date.now()}`;
    const newProduct: UploadedProduct = {
      ...product,
      id: newId,
      uploadProgress: 0,
      status: 'uploading',
      createdAt: new Date().toISOString().split('T')[0]
    };
    set((state) => ({ uploadedProducts: [newProduct, ...state.uploadedProducts] }));
    get().addActivity('uploaded raw product asset', product.name, 'upload');
    return newId;
  },
  updateProductProgress: (id, progress, status) => set((state) => ({
    uploadedProducts: state.uploadedProducts.map((p) => {
      if (p.id === id) {
        return { 
          ...p, 
          uploadProgress: progress, 
          status: status || (progress >= 100 ? 'completed' : 'uploading') 
        };
      }
      return p;
    })
  })),
  deleteProduct: (id) => set((state) => ({
    uploadedProducts: state.uploadedProducts.filter((p) => p.id !== id)
  })),

  // Brand Styles
  brandStyles: initialBrandStyles,
  addBrandStyle: (style) => set((state) => {
    const newStyle: BrandStyle = {
      ...style,
      id: `brand-${Date.now()}`
    };
    get().addActivity('created brand guide', newStyle.name, 'settings');
    return { brandStyles: [...state.brandStyles, newStyle] };
  }),
  editBrandStyle: (id, updated) => set((state) => ({
    brandStyles: state.brandStyles.map((b) => b.id === id ? { ...b, ...updated } : b)
  })),
  deleteBrandStyle: (id) => set((state) => {
    const deleted = state.brandStyles.find(b => b.id === id);
    if (deleted) get().addActivity('deleted brand guide', deleted.name, 'settings');
    return { brandStyles: state.brandStyles.filter((b) => b.id !== id) };
  }),

  // Generator Settings
  generatorSettings: {
    productType: 'Luxury Skincare Bottle',
    style: 'Commercial Advertising',
    cameraAngle: 'Eye Level',
    lighting: 'Soft Studio Box',
    background: 'Abstract Pastel Waves',
    resolution: '8K UHD',
    colorTheme: 'Nude Peach & Terracotta',
    mood: 'Serene & Pure',
    platformTarget: 'Instagram Grid Banner'
  },
  updateGeneratorSettings: (settings) => set((state) => ({
    generatorSettings: { ...state.generatorSettings, ...settings }
  })),

  // Saved Prompts Library
  promptTemplates: initialPrompts,
  addPrompt: (prompt) => set((state) => {
    const newPrompt: PromptTemplate = {
      ...prompt,
      id: `prompt-${Date.now()}`,
      isFavorite: false,
      createdAt: new Date().toISOString().split('T')[0]
    };
    get().addActivity('saved prompt to library', newPrompt.productType, 'generate');
    return { promptTemplates: [newPrompt, ...state.promptTemplates] };
  }),
  toggleFavoritePrompt: (id) => set((state) => ({
    promptTemplates: state.promptTemplates.map((p) => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p)
  })),
  deletePrompt: (id) => set((state) => ({
    promptTemplates: state.promptTemplates.filter((p) => p.id !== id)
  })),

  // Assets
  assets: initialAssets,
  addAsset: (asset) => set((state) => {
    const newAsset: GeneratedAsset = {
      ...asset,
      id: `asset-${Date.now()}`,
      createdAt: new Date().toLocaleString()
    };
    get().addActivity(`generated ${asset.type}`, asset.name, 'generate');
    
    // Increment profile statistics
    const isImage = asset.type === 'image';
    const profile = { ...state.profile };
    if (isImage) {
      profile.apiUsage.imagesGenerated += 1;
    } else {
      profile.apiUsage.videosGenerated += 1;
    }

    return { 
      assets: [newAsset, ...state.assets],
      profile
    };
  }),
  deleteAsset: (id) => set((state) => {
    const deleted = state.assets.find(a => a.id === id);
    if (deleted) get().addActivity(`deleted ${deleted.type}`, deleted.name, 'generate');
    return { assets: state.assets.filter((a) => a.id !== id) };
  }),

  // Team
  team: initialTeam,
  inviteMember: (name, email, role) => set((state) => {
    const newMember: TeamMember = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      status: 'invited',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?w=150`
    };
    get().addActivity('invited team member', email, 'settings');
    return { team: [...state.team, newMember] };
  }),
  removeMember: (id) => set((state) => ({
    team: state.team.filter((m) => m.id !== id)
  })),
  updateMemberRole: (id, role) => set((state) => ({
    team: state.team.map((m) => m.id === id ? { ...m, role } : m)
  })),

  // Activity Logs
  activityLogs: initialActivity,
  addActivity: (action, target, type) => set((state) => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      user: state.profile.name,
      action,
      target,
      time: 'Just now',
      type
    };
    return { activityLogs: [newLog, ...state.activityLogs.slice(0, 19)] };
  }),

  // Custom Toast System
  toasts: [],
  addToast: (type, title, message, duration = 4000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    set((state) => ({
      toasts: [...state.toasts, { id, type, title, message, duration }]
    }));
    
    if (duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, duration);
    }
  },
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  }))
}));
