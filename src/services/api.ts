// Mock Service Layer to simulate future API endpoints (Supabase, Clerk, AI Providers)

export interface GenerationResult {
  url: string;
  resolution: string;
  size: string;
  success: boolean;
}

export const apiService = {
  // Simulate AI Image generation with latency
  generateImage: async (
    prompt: string,
    settings: Record<string, string>
  ): Promise<GenerationResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Select a premium background based on user choices or fallback
        const mockImages = [
          '/mock/fashion_model.png',
          '/mock/jewelry_ring.png',
          '/mock/cosmetics_bottle.png'
        ];
        
        // Randomly pick one or match product category keywords
        let selectedUrl = mockImages[0];
        const lowerPrompt = prompt.toLowerCase();
        
        if (lowerPrompt.includes('ring') || lowerPrompt.includes('jewelry') || lowerPrompt.includes('gold') || lowerPrompt.includes('silver')) {
          selectedUrl = mockImages[1];
        } else if (lowerPrompt.includes('bottle') || lowerPrompt.includes('cosmetic') || lowerPrompt.includes('cream') || lowerPrompt.includes('serum') || lowerPrompt.includes('shampoo')) {
          selectedUrl = mockImages[2];
        } else if (lowerPrompt.includes('sofa') || lowerPrompt.includes('chair') || lowerPrompt.includes('table') || lowerPrompt.includes('furniture')) {
          selectedUrl = '/mock/furniture_chair.png'; // will generate/map
        } else if (lowerPrompt.includes('model') || lowerPrompt.includes('dress') || lowerPrompt.includes('apparel') || lowerPrompt.includes('jacket')) {
          selectedUrl = mockImages[0];
        } else {
          // default cycle based on string length
          selectedUrl = mockImages[prompt.length % mockImages.length];
        }

        resolve({
          url: selectedUrl,
          resolution: settings.resolution === '8K UHD' || settings.resolution === '8K' ? '4096 x 4096' : '1920 x 1080',
          size: `${(2.5 + Math.random() * 5).toFixed(1)} MB`,
          success: true
        });
      }, 3000); // 3 seconds latency simulation
    });
  },

  // Simulate AI Video generation with latency
  generateVideo: async (
    prompt: string,
    settings: Record<string, string>
  ): Promise<GenerationResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          url: '/mock/furniture_video.mp4',
          resolution: '1920 x 1080',
          size: `${(15.4 + Math.random() * 15).toFixed(1)} MB`,
          success: true
        });
      }, 5000); // 5 seconds latency simulation
    });
  },

  // Simulate File Upload Progress
  uploadProductFile: async (
    fileName: string,
    onProgress: (progress: number) => void
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
          progress = 100;
          onProgress(progress);
          clearInterval(interval);
          
          // Generate a mock storage URL representing Supabase Storage or S3
          const extension = fileName.split('.').pop() || 'png';
          resolve(`/mock/uploaded_product_${Date.now()}.${extension}`);
        } else {
          onProgress(progress);
        }
      }, 250);
    });
  },

  // Mock Authentication APIs
  auth: {
    signIn: async (email: string, password: string): Promise<{ user: { email: string, name: string }, token: string }> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (email && password.length >= 6) {
            resolve({
              user: {
                email,
                name: email.split('@')[0].toUpperCase()
              },
              token: 'mock-jwt-token-string-xyz'
            });
          } else {
            reject(new Error('Invalid email or password. Password must be at least 6 characters.'));
          }
        }, 1200);
      });
    },

    signUp: async (email: string, password: string): Promise<{ user: { email: string }, success: boolean }> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (email && password.length >= 6) {
            resolve({
              user: { email },
              success: true
            });
          } else {
            reject(new Error('Sign up failed. Please enter a valid email and 6+ character password.'));
          }
        }, 1500);
      });
    },

    forgotPassword: async (email: string): Promise<{ success: boolean }> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ success: true });
        }, 1000);
      });
    },

    resetPassword: async (password: string): Promise<{ success: boolean }> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ success: true });
        }, 1000);
      });
    }
  }
};
