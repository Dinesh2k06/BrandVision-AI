'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  UploadCloud, 
  Palette, 
  ShieldCheck, 
  Image as ImageIcon, 
  Video, 
  Layers, 
  ChevronDown,
  Menu,
  X,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  const steps = [
    {
      title: 'Upload Product',
      desc: 'Import your raw product photography, logos, and textures into your secure workspace asset queue.',
      details: 'Automatic background removal trims pixels to create transparent product layouts.',
      icon: UploadCloud
    },
    {
      title: 'Configure Brand Style',
      desc: 'Set color swatches, camera parameters, and specific visual guidelines to guarantee consistent model rendering.',
      details: 'Save styling restrictions to ensure future AI generations match brand requirements.',
      icon: Palette
    },
    {
      title: 'Build Dynamic Prompts',
      desc: 'Select parameters (lighting, angle, mood, background) to generate syntax-perfect prompt text rules.',
      details: 'No engineering required. The Prompt Builder builds Midjourney syntax parameters automatically.',
      icon: Layers
    },
    {
      title: 'Generate Assets',
      desc: 'Execute image and video generations using stable diffusion, luma, or sora motion studio versions.',
      details: 'Renders complete inside 3 seconds and align perfectly to specified brand guidelines.',
      icon: Sparkles
    },
    {
      title: 'Download & Share',
      desc: 'Export high-resolution assets or copy sharable URLs to sync creations directly with marketing teams.',
      details: 'Includes support for 8K resolution and commercial file size downloads.',
      icon: CheckCircle2
    }
  ];

  const features = [
    {
      title: 'AI Prompt Builder',
      desc: 'Build Midjourney syntax rules from selectors without writing a single line of code.',
      icon: Layers,
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      title: 'Product Uploads',
      desc: 'Drag, drop, and queue transparent product assets to train AI model constraints.',
      icon: UploadCloud,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Brand Style Guides',
      desc: 'Define hex color swatches and photorealistic styles to enforce style integrity.',
      icon: Palette,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Motion Video Studio',
      desc: 'Animate products inside high-end cinematic scenes using modern AI generators.',
      icon: Video,
      color: 'from-pink-500 to-pink-600'
    },
    {
      title: 'High-Res Asset Vault',
      desc: 'Organize generated images and videos inside grid structures with resolution details.',
      icon: ImageIcon,
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      title: 'Team Collaborations',
      desc: 'Invite designers, adjust editorial roles, and audit workspace event history.',
      icon: ShieldCheck,
      color: 'from-amber-500 to-amber-600'
    }
  ];

  const faqs = [
    {
      q: 'How does BrandVision AI ensure styling consistency?',
      a: 'We combine uploaded transparent product assets, hex color code restrictions, and typography/lighting parameters to build structured prompts. This guides AI diffusion models to generate matching outputs.'
    },
    {
      q: 'Do I need a paid API key to use BrandVision AI?',
      a: 'No. BrandVision AI provides a fully functional workspace out of the box. You can prototype prompts and organize assets completely free. Modern AI engine subscriptions can be connected when ready.'
    },
    {
      q: 'Can I collaborate with my marketing team?',
      a: 'Yes. The workspace provides complete Team settings to invite collaborators, assign Editor/Viewer roles, and trace history modifications.'
    },
    {
      q: 'What resolutions does the asset download support?',
      a: 'We support standard 4K and 8K commercial resolution outputs, including detailed file size metadata logs.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans relative overflow-x-hidden">
      
      {/* Background radial highlight rings */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-[800px] -left-64 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-[1600px] -right-64 w-[600px] h-[600px] bg-emerald-500/3 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Floating Navbar */}
      <header className="fixed top-0 inset-x-0 h-16 z-50 glass-panel border-b border-slate-900 bg-[#030712]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="BrandVision AI" className="h-8 w-auto object-contain" />
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-400">
            <a href="#features" className="hover:text-slate-200 transition">Features</a>
            <a href="#workflow" className="hover:text-slate-200 transition">Workflow</a>
            <a href="#faq" className="hover:text-slate-200 transition">FAQ</a>
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/auth/signin" 
              className="text-xs font-semibold text-slate-300 hover:text-white transition"
            >
              Sign In
            </Link>
            <Link 
              href="/auth/signup" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2 text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
            >
              Sign Up Free
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 bg-[#030712] border-b border-slate-900 z-40 p-6 flex flex-col gap-4 text-sm font-semibold md:hidden"
          >
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-400 hover:text-white py-2 border-b border-slate-900"
            >
              Features
            </a>
            <a 
              href="#workflow" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-400 hover:text-white py-2 border-b border-slate-900"
            >
              Workflow
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-400 hover:text-white py-2 border-b border-slate-900"
            >
              FAQ
            </a>
            <div className="flex gap-4 pt-4">
              <Link 
                href="/auth/signin" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl border border-slate-800 text-slate-300"
              >
                Sign In
              </Link>
              <Link 
                href="/auth/signup" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl bg-indigo-600 text-white"
              >
                Sign Up
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center z-10 relative">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Visual Enforcer for Brands</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.15]">
            Maintain Visual Consistency Across{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Generators
            </span>
          </h1>

          {/* Value Prop */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            BrandVision AI helps designers, studios, and agencies lock in color codes, camera angles, and background lighting guides to render identical product visuals in seconds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => router.push('/auth/signup')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-6 py-3.5 text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
            >
              Start Building Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => router.push('/auth/signin')}
              className="border border-slate-800 hover:bg-slate-900/60 text-slate-300 rounded-xl px-6 py-3.5 text-xs font-bold transition cursor-pointer"
            >
              Access Workspace
            </button>
          </div>
        </div>

        {/* Product preview screenshot mock */}
        <div className="mt-16 max-w-5xl mx-auto rounded-3xl overflow-hidden border border-slate-900 bg-slate-950/40 p-3 shadow-2xl z-10 relative">
          <div className="w-full aspect-[16/10] bg-[#0b0f19] rounded-2xl border border-slate-900 overflow-hidden relative">
            
            {/* Mock Dashboard Graphics */}
            <div className="absolute inset-0 bg-grid-dots p-6 flex flex-col gap-6 text-left">
              
              {/* Header inside preview */}
              <div className="flex justify-between items-center border-b border-slate-900 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded bg-indigo-500 flex items-center justify-center font-bold text-white text-xs">BV</div>
                  <div className="h-3 w-24 bg-slate-800 rounded" />
                </div>
                <div className="flex gap-2">
                  <div className="h-6 w-16 bg-slate-900 border border-slate-800 rounded-lg" />
                  <div className="h-6 w-8 bg-slate-900 border border-slate-800 rounded-lg" />
                </div>
              </div>

              {/* Split inside preview */}
              <div className="flex-1 grid grid-cols-3 gap-6">
                
                {/* Left panel */}
                <div className="border border-slate-900 bg-[#070b12] rounded-xl p-4 space-y-4">
                  <div className="h-3 w-16 bg-slate-800 rounded" />
                  <div className="h-8 w-full bg-slate-900 border border-slate-800 rounded-lg" />
                  <div className="h-3 w-20 bg-slate-800 rounded" />
                  <div className="h-24 w-full bg-slate-900 border border-slate-800 rounded-lg" />
                  <div className="h-8 w-full bg-indigo-600 rounded-lg" />
                </div>

                {/* Center preview image */}
                <div className="col-span-2 border border-slate-900 bg-[#070b12] rounded-xl overflow-hidden relative flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="/mock/fashion_model.png" 
                    alt="Aura Model" 
                    className="w-full h-full object-cover opacity-60" 
                  />
                  
                  <div className="absolute bottom-4 left-4 bg-slate-950/80 border border-slate-800 text-[10px] px-2 py-1 rounded font-mono text-slate-300">
                    Aura Linen Guide • 3840 x 2160
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY SECTION */}
      <section className="py-12 border-y border-slate-950/40 bg-slate-950/20 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-6">TRUSTED BY DESIGN TEAMS AT</p>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-6 text-sm font-semibold text-slate-400">
            <span className="hover:text-indigo-400 transition cursor-pointer">AURA FASHION</span>
            <span className="hover:text-indigo-400 transition cursor-pointer">VESPERA STUDIOS</span>
            <span className="hover:text-indigo-400 transition cursor-pointer">GLOWLAB BEAUTY</span>
            <span className="hover:text-indigo-400 transition cursor-pointer">MODERNA LIVING</span>
            <span className="hover:text-indigo-400 transition cursor-pointer">VESPER CO.</span>
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-white">Full-Featured Workspace</h2>
          <p className="text-sm text-slate-400">Everything you need to compile, verify, and run asset generations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx} 
                className="glass-panel p-6 rounded-3xl border border-slate-900 flex flex-col justify-between h-[210px] hover:border-indigo-500/20 transition duration-200"
              >
                <div className="space-y-4">
                  <div className={`p-3 rounded-2xl w-fit bg-gradient-to-tr ${feat.color} text-white shadow`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. WORKFLOW SECTION */}
      <section id="workflow" className="py-24 border-t border-slate-900 bg-slate-950/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left instructions (Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white leading-tight">Interactive Workflow Steps</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Enforce consistency rules at every phase. Click the steps to preview how assets evolve.
            </p>

            <div className="space-y-2">
              {steps.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition flex gap-3.5 items-center cursor-pointer ${
                    activeStep === idx
                      ? 'border-indigo-500/30 bg-indigo-500/5 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    activeStep === idx ? 'bg-indigo-500 text-white' : 'bg-slate-900 text-slate-400'
                  }`}>
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold">{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Preview Box (Span 7) */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-slate-900 min-h-[300px] flex flex-col justify-between relative overflow-hidden bg-slate-950/40">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl" />

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-400">
                {/* eslint-disable-next-line @typescript-eslint/no-shadow */}
                {(() => {
                  const Icon = steps[activeStep].icon;
                  return <Icon className="w-5 h-5" />;
                })()}
                <span className="text-xs font-bold uppercase tracking-wider">Step {activeStep + 1} Preview</span>
              </div>
              <h3 className="text-base font-bold text-white mt-2">{steps[activeStep].title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{steps[activeStep].desc}</p>
            </div>

            <div className="mt-8 p-4 bg-slate-950/80 border border-slate-900 rounded-2xl text-[11px] text-slate-400 leading-relaxed font-mono">
              <span className="text-indigo-400 font-bold block mb-1">System Action Detail:</span>
              {steps[activeStep].details}
            </div>
          </div>

        </div>
      </section>

      {/* 5. BENEFITS SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-12 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-white">Why Creative Agencies Choose Us</h2>
          <p className="text-sm text-slate-400">Achieve visual excellence and speed up campaign asset delivery.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white">90% Reduction in Quota Waste</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Avoid wasting generation credits on prompts that don&apos;t match lighting rules. Pre-validate syntax guidelines first.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white">100% Brand Consistency</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Define background structures and color swatches once, locking models inside narrow stylistic parameters.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white">Scale and Automate Later</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              API-first architecture ensures our frontend coordinates seamlessly with database backends or AI scripts in the future.
            </p>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 border-t border-slate-900 bg-slate-950/20 text-center px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-base text-slate-300 italic font-medium leading-relaxed">
            &ldquo;BrandVision AI completely changed how we pitch social visuals. We locked in lighting and angle constraints for our cosmetics clients, and generated 200 identical variants inside one hour.&rdquo;
          </p>
          <div>
            <span className="block font-bold text-white text-xs">Emma Watson</span>
            <span className="text-[10px] text-indigo-400 mt-1 block">Lead Creative, GlowLab Studios</span>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section id="faq" className="py-24 max-w-3xl mx-auto px-6 space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-white">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-400">Got questions? We have answers.</p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="glass-panel rounded-2xl border border-slate-900 overflow-hidden transition"
            >
              <button
                onClick={() => setFaqOpenIndex(faqOpenIndex === idx ? null : idx)}
                className="w-full text-left p-5 flex justify-between items-center text-xs font-semibold text-white hover:bg-slate-900/20 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${
                  faqOpenIndex === idx ? 'rotate-180 text-indigo-400' : ''
                }`} />
              </button>
              
              <AnimatePresence>
                {faqOpenIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="p-5 pt-0 text-xs text-slate-400 leading-relaxed border-t border-slate-900/40">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="py-24 text-center px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-panel p-12 rounded-3xl border border-slate-900 relative overflow-hidden bg-gradient-to-r from-indigo-950/20 to-purple-950/20 shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Get Brand-Consistent Renders Today</h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Unlock prompt parameters generators, team access, and transparent product galleries absolutely free.
            </p>
            <button
              onClick={() => router.push('/auth/signup')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-6 py-3 text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer mx-auto"
            >
              Initialize Free Space
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="border-t border-slate-900/60 bg-slate-950/30 text-xs text-slate-500 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <img src="/logo.png" alt="BrandVision AI" className="h-7 w-auto object-contain" />
            </div>
            <p className="text-[11px] leading-relaxed">
              Visual consistency rules for generative AI workflows. Built for students, studios, and freelance design clients.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Product Scope</span>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-slate-300 transition">Features</a></li>
              <li><a href="#workflow" className="hover:text-slate-300 transition">Workflow</a></li>
              <li><Link href="/auth/signin" className="hover:text-slate-355 transition">Sign In</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Integration Layer</span>
            <ul className="space-y-2">
              <li className="hover:text-slate-300 transition">Supabase ready</li>
              <li className="hover:text-slate-300 transition">Clerk Auth ready</li>
              <li className="hover:text-slate-300 transition">Midjourney API ready</li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">License info</span>
            <p className="text-[11px] leading-relaxed">
              Open source MIT template. Developed completely with free libraries (Next.js, Tailwind v4, Recharts, Zustand).
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-slate-900/40 flex justify-between items-center text-[10px]">
          <span>© 2026 BrandVision AI. All rights reserved.</span>
          <span className="text-slate-400">Built with Next.js 15 App Router</span>
        </div>
      </footer>

    </div>
  );
}
