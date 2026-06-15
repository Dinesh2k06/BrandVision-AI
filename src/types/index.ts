export interface Project {
  id: string;
  name: string;
  brandName: string;
  category: string;
  description: string;
  status: 'active' | 'archived';
  tags: string[];
  progress: number;
  createdAt: string;
  image?: string;
}

export interface UploadedProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  image: string; // Base64 or ObjectURL string for preview
  uploadProgress: number;
  status: 'uploading' | 'completed' | 'failed';
  createdAt: string;
}

export interface BrandStyle {
  id: string;
  name: string;
  logo?: string;
  colors: string[];
  typography: string;
  productStyle: string;
  backgroundStyle: string;
  cameraStyle: string;
  lightingStyle: string;
  mood: string;
  visualGuidelines: string;
}

export interface PromptTemplate {
  id: string;
  text: string;
  productType: string;
  style: string;
  cameraAngle: string;
  lighting: string;
  background: string;
  resolution: string;
  colorTheme: string;
  mood: string;
  platformTarget: string;
  isFavorite: boolean;
  category: 'Fashion' | 'Jewelry' | 'Cosmetics' | 'Furniture' | 'Food' | 'Electronics' | 'General';
  createdAt: string;
}

export interface GeneratedAsset {
  id: string;
  name: string;
  type: 'image' | 'video';
  url: string;
  promptText: string;
  category: string;
  createdAt: string;
  size: string;
  resolution: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer';
  status: 'active' | 'invited';
  avatar: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  type: 'generate' | 'upload' | 'project' | 'settings';
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  companyName: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  apiUsage: {
    imagesGenerated: number;
    imagesLimit: number;
    videosGenerated: number;
    videosLimit: number;
    storageUsed: string; // e.g. "1.2 GB"
    storageLimit: string; // e.g. "10 GB"
  };
}
