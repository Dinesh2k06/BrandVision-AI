# BrandVision AI

**BrandVision AI** is a professional Next.js workspace designed to maintain visual consistency across AI image and video generators (like Midjourney, Stable Diffusion, Luma, and Sora). It helps design studios and marketing teams lock in color hex codes, camera styles, and lighting guides to enforce visual guidelines at scale.

---

## 🚀 Key Features

* **AI Prompt Builder**: Select lighting, mood, camera angle, and style parameters to generate syntax-perfect prompt text rules.
* **Visual Consistency Workflows**: Lockable aesthetic presets directly in the Prompt Builder for:
  - *Jewelry Photography (Macro & High-Reflectivity)*
  - *Fashion Catalog (Model & Lighting Uniformity)*
  - *Cosmetics Advertising (Liquid Drops & Translucency)*
  - Shows dynamic *Consistency Engineering Checklists* for each style.
* **AI Video Studio Motion Templates**: specialized presets in the Video Studio that lock optimized settings (Aspect Ratio, Engine Model, Steps, Creativity) and play corresponding loops:
  - *360° Orbital Spin* (orbital camera rotation around product)
  - *Cinematic Texture Zoom* (macro push-in on materials)
  - *Dynamic Fluid Splash* (liquid splash and refraction capture)
  - *Specular Light Shift* (spotlight transitions revealing reflections)
* **Product Upload Queue**: Upload transparent product assets to serve as reference constraints for generative models.
* **Brand Style Guides**: Create swatches, typography mappings, and layout instructions per client campaign.
* **Centralized Dashboard**: Track credits, active projects, image/video assets, and workspace activities with Recharts analytics.
* **Auth System (Dynamic Themes)**: Full responsive design for Sign In, Sign Up, and Password Reset screens conforming to system themes.

---

## 🎨 Premium Theme Configuration

Generic cold greys have been replaced with a high-contrast, cohesive **Indigo-Violet theme** defined in [`globals.css`](file:///c:/BrandVision%20AI/src/app/globals.css):

### 1. Daytime (Light Mode)
* **Background**: `#f5f7ff` (a very soft off-white with warm lavender-indigo undertones).
* **Text Color**: **Pure Black (`#000000`)** and dark charcoal (`#1a1a1a`) for optimal contrast and WCAG AAA compliance.
* **Card Borders**: `rgba(99, 102, 241, 0.12)` (soft indigo-tinted borders).
* **Active Highlights**: Smooth indigo gradient background (`#4f46e5` to `#6366f1`).

### 2. Nighttime (Dark Mode)
* **Background**: `#050614` (deep midnight blue-indigo).
* **Text Color**: `#f4f4f5` (soft light-gray) and `#fafafa` (bright white).
* **Card Panels**: `rgba(16, 20, 56, 0.75)` (dark indigo-navy layers).

---

## 🛠️ Technology Stack

* **Framework**: [Next.js](https://nextjs.org) (App Router, Turbopack)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com) + Custom PostCSS configuration
* **State Management**: [Zustand](https://github.com/pmndrs/zustand)
* **Animations**: [Framer Motion](https://www.framer.com/motion/)
* **Analytics**: [Recharts](https://recharts.org)
* **Icons**: [Lucide React](https://lucide.dev)

---

## 💻 Running the App Locally

### 1. Installation
Ensure dependencies are installed:
```bash
npm install
```

### 2. Running in Development
Start the local Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port specified in your console logs) in your browser.

#### Port Conflict Resolution
If port `3000` is already in use by another Next.js workspace, you can:
* Let Next.js bind to the fallback port (e.g. `3001` or `3002`).
* Terminate the blocking process by using its PID:
  ```powershell
  # On Windows
  taskkill /PID <PID_NUMBER> /F
  ```

### 3. Production Build
To validate correct compilation and run the production server:
```bash
# Build the production assets
npm run build

# Start the server
npm run start
```
