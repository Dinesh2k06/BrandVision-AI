'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { 
  Sparkles, 
  Copy, 
  Bookmark, 
  BookmarkCheck, 
  RotateCcw, 
  SlidersHorizontal,
  ChevronRight,
  ExternalLink,
  Keyboard
} from 'lucide-react';
import { motion } from 'framer-motion';

const workflowPresets = [
  {
    name: 'Custom Configuration',
    description: 'Manual adjustment of all visual parameters.',
    settings: null,
    guidelines: null
  },
  {
    name: 'Jewelry Photography (Macro & High-Reflectivity)',
    description: 'Optimized for metallic luster, gem reflections, and extreme close-ups.',
    settings: {
      productType: 'Handcrafted Gold Ring',
      style: 'Macro Luxury Details',
      cameraAngle: 'Macro Extreme Close Up',
      lighting: 'Spotlight Chiaroscuro',
      background: 'Reflective black obsidian glass',
      resolution: 'Hasselblad medium format detail',
      colorTheme: 'Obsidian black & Gold highlights',
      mood: 'Opulent & Opulent',
      platformTarget: 'Brand lookbook catalog'
    },
    guidelines: [
      'Use dark high-contrast environments (obsidian glass, slate) to reflect jewelry metal outlines cleanly.',
      'Employ macro close-ups to capture precise facets and stone details.',
      'Add soft highlights in prompts ("soft diffused specular glow") to control overly bright spots.'
    ]
  },
  {
    name: 'Fashion Catalog (Model & Lighting Uniformity)',
    description: 'Enforce identical studio backgrounds, angles, and lighting parameters.',
    settings: {
      productType: 'Linen Linen Apparel',
      style: 'Editorial Fashion Shot',
      cameraAngle: 'Three-Quarter Angle',
      lighting: 'High-Key Studio diffuser',
      background: 'Abstract geometric pedestal',
      resolution: '8K UHD photorealistic',
      colorTheme: 'Peach, Cream & Terracotta',
      mood: 'Effortless & Raw',
      platformTarget: 'Brand lookbook catalog'
    },
    guidelines: [
      'Maintain background similarity by enforcing flat color parameters or simple pedestals.',
      'Use studio diffuser lighting to prevent harsh model facial shadows.',
      'Enforce consistent framing ("Three-Quarter Angle" or "Full-Length Portrait") in all generations.'
    ]
  },
  {
    name: 'Cosmetics Advertising (Liquid Drops & Translucency)',
    description: 'Highlight gel, cream, and fluid textures under clean rim-lighting.',
    settings: {
      productType: 'Moisture Lip Gloss',
      style: 'Commercial Advertising',
      cameraAngle: 'Eye Level Shot',
      lighting: 'Soft box rim-light',
      background: 'Smooth pastel block ripples',
      resolution: '4K cinematic render',
      colorTheme: 'Peach, Cream & Terracotta',
      mood: 'Serene & Pure',
      platformTarget: 'Instagram Grid Post'
    },
    guidelines: [
      'Apply ripple/pedestal backgrounds to refract light through translucent bottle glass.',
      'Select rim-lighting to outline glossy droplets and highlight material density.',
      'Keep color palettes warm and clean to complement skin tones.'
    ]
  }
];

export default function PromptBuilderPage() {
  const { generatorSettings, updateGeneratorSettings, addPrompt, addToast } = useStore();
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);
  
  const buildPrompt = (settings: typeof generatorSettings) => {
    return `A professional product photograph of a ${settings.productType.toLowerCase()}, styled in a ${settings.style.toLowerCase()} aesthetic. Positioned at ${settings.cameraAngle.toLowerCase()} against a background of ${settings.background.toLowerCase()}. Lit by ${settings.lighting.toLowerCase()}, expressing a ${settings.mood.toLowerCase()} mood with a ${settings.colorTheme.toLowerCase()} color palette. Rendered in ${settings.resolution.toLowerCase()} resolution. Optimized for ${settings.platformTarget.toLowerCase()} --ar 16:9`;
  };

  // Custom prompt edit state
  const [prevSettings, setPrevSettings] = useState(generatorSettings);
  const [promptText, setPromptText] = useState(() => buildPrompt(generatorSettings));
  const [isSaved, setIsSaved] = useState(false);

  if (generatorSettings !== prevSettings) {
    setPrevSettings(generatorSettings);
    setPromptText(buildPrompt(generatorSettings));
    setIsSaved(false);
  }

  // Selector choices
  const productTypes = ['Luxury Skincare Bottle', 'Linen Linen Apparel', 'Handcrafted Gold Ring', 'Oak Dining Chair', 'Stainless steel wristwatch', 'Moisture Lip Gloss'];
  const styles = ['Commercial Advertising', 'Editorial Fashion Shot', 'Macro Luxury Details', 'Minimalist Catalog Layout', 'Cinematic Still Frame'];
  const cameraAngles = ['Eye Level Shot', 'Overhead Flat Lay', 'Macro Extreme Close Up', 'Low Angle Hero Shot', 'Three-Quarter Angle'];
  const lightings = ['High-Key Studio diffuser', 'Golden Hour Sunset side-lit', 'Spotlight Chiaroscuro', 'Soft box rim-light', 'Natural morning sunlight'];
  const backgrounds = ['Smooth pastel block ripples', 'Rustic Mediterranean street', 'Reflective black obsidian glass', 'Warm concrete residential living room', 'Abstract geometric pedestal'];
  const resolutions = ['8K UHD photorealistic', '4K cinematic render', 'Hasselblad medium format detail', 'Super-resolution 3D scan'];
  const colorThemes = ['Peach, Cream & Terracotta', 'Olive green & Sand', 'Obsidian black & Gold highlights', 'Clean matte white', 'Vibrant cyan & violet'];
  const moods = ['Serene & Pure', 'Opulent & Opulent', 'Effortless & Raw', 'Cozy & Welcoming', 'Futuristic & Clean'];
  const platformTargets = ['Instagram Grid Post', 'E-commerce Listing View', 'Website Hero Header', 'Brand lookbook catalog'];

  // Handle manual input edit
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPromptText(e.target.value);
    setIsSaved(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    addToast('success', 'Copied to Clipboard', 'AI generation prompt copied successfully.');
  };

  const handleSavePrompt = () => {
    // Add to Zustand promptTemplates library
    addPrompt({
      text: promptText,
      productType: generatorSettings.productType,
      style: generatorSettings.style,
      cameraAngle: generatorSettings.cameraAngle,
      lighting: generatorSettings.lighting,
      background: generatorSettings.background,
      resolution: generatorSettings.resolution,
      colorTheme: generatorSettings.colorTheme,
      mood: generatorSettings.mood,
      platformTarget: generatorSettings.platformTarget,
      category: activeWorkflowIndex > 0 ? workflowPresets[activeWorkflowIndex].name.split(' (')[0] : 'General'
    });
    setIsSaved(true);
    addToast('success', 'Saved to Library', 'Prompt template saved to your prompt collection.');
  };

  const handleWorkflowChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const idx = parseInt(e.target.value, 10);
    setActiveWorkflowIndex(idx);
    const preset = workflowPresets[idx];
    if (preset.settings) {
      updateGeneratorSettings(preset.settings);
      addToast('success', `${preset.name.split(' (')[0]} Preset Loaded`, 'Visual consistency parameters applied.');
    }
  };

  const handleReset = () => {
    setActiveWorkflowIndex(0);
    updateGeneratorSettings({
      productType: 'Luxury Skincare Bottle',
      style: 'Commercial Advertising',
      cameraAngle: 'Eye Level Shot',
      lighting: 'High-Key Studio diffuser',
      background: 'Smooth pastel block ripples',
      resolution: '8K UHD photorealistic',
      colorTheme: 'Peach, Cream & Terracotta',
      mood: 'Serene & Pure',
      platformTarget: 'Instagram Grid Post'
    });
    addToast('info', 'Settings Reset', 'Configuration inputs restored to template defaults.');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">AI Prompt Builder</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Build syntax-perfect generation rules mapped to brand guides.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer transition self-start sm:self-auto"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Parameters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Parameter controls (Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card p-6 rounded-3xl space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/50 pb-3 mb-2">
              <SlidersHorizontal className="w-4.5 h-4.5 text-indigo-500" />
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Aesthetic Parameters</h3>
            </div>

            {/* Preset Workflow Selector */}
            <div className="bg-indigo-50/50 dark:bg-indigo-950/20 p-4.5 rounded-2xl border border-indigo-100/50 dark:border-indigo-900/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-indigo-800 dark:text-indigo-400 block uppercase tracking-wider">
                  Visual Consistency Workflows
                </label>
                {activeWorkflowIndex > 0 && (
                  <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200/20 animate-pulse">
                    Workflow Active
                  </span>
                )}
              </div>
              <select
                value={activeWorkflowIndex}
                onChange={handleWorkflowChange}
                className="w-full bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition cursor-pointer font-medium"
              >
                {workflowPresets.map((w, idx) => (
                  <option key={idx} value={idx}>{w.name}</option>
                ))}
              </select>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-normal">
                {workflowPresets[activeWorkflowIndex].description}
              </p>

              {/* Dynamic Checklists/Guidelines */}
              {workflowPresets[activeWorkflowIndex].guidelines && (
                <div className="pt-2 border-t border-indigo-100/40 dark:border-indigo-900/40 mt-2 space-y-1.5">
                  <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 block">
                    Consistency Engineering Checklist:
                  </span>
                  <ul className="space-y-1 list-disc list-inside text-[10px] text-slate-700 dark:text-slate-350">
                    {workflowPresets[activeWorkflowIndex].guidelines.map((g, gIdx) => (
                      <li key={gIdx} className="leading-relaxed">{g}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Product Type select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Product Type</label>
                <select
                  value={generatorSettings.productType}
                  onChange={(e) => updateGeneratorSettings({ productType: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {productTypes.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Style select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Photography Style</label>
                <select
                  value={generatorSettings.style}
                  onChange={(e) => updateGeneratorSettings({ style: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {styles.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Camera angle select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Camera Angle</label>
                <select
                  value={generatorSettings.cameraAngle}
                  onChange={(e) => updateGeneratorSettings({ cameraAngle: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {cameraAngles.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Lighting select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Lighting Setup</label>
                <select
                  value={generatorSettings.lighting}
                  onChange={(e) => updateGeneratorSettings({ lighting: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {lightings.map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              {/* Background select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Environment / Background</label>
                <select
                  value={generatorSettings.background}
                  onChange={(e) => updateGeneratorSettings({ background: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {backgrounds.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Resolution select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Target Detail Resolution</label>
                <select
                  value={generatorSettings.resolution}
                  onChange={(e) => updateGeneratorSettings({ resolution: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {resolutions.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              {/* Color Theme select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Color Palette Hues</label>
                <select
                  value={generatorSettings.colorTheme}
                  onChange={(e) => updateGeneratorSettings({ colorTheme: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {colorThemes.map(col => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
              </div>

              {/* Mood select */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Mood & Tone</label>
                <select
                  value={generatorSettings.mood}
                  onChange={(e) => updateGeneratorSettings({ mood: e.target.value })}
                  className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                >
                  {moods.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Platform Target select */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Marketing Platform Target</label>
              <select
                value={generatorSettings.platformTarget}
                onChange={(e) => updateGeneratorSettings({ platformTarget: e.target.value })}
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
              >
                {platformTargets.map(pl => (
                  <option key={pl} value={pl}>{pl}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Right Column: Prompt Output & Live Preview (Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-full min-h-[360px] relative overflow-hidden">
            {/* Visual glow backdrop bubble */}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-3">
                <div className="flex items-center gap-2">
                  <Keyboard className="w-4.5 h-4.5 text-purple-500" />
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Generated Prompt</h3>
                </div>
                <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-200/20">Midjourney Ready</span>
              </div>

              {/* Editable Prompt Area */}
              <textarea
                value={promptText}
                onChange={handleTextChange}
                rows={10}
                className="w-full bg-slate-50/50 dark:bg-slate-950/50 text-xs text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 focus:outline-none focus:border-indigo-500 transition font-mono leading-relaxed resize-none h-56"
              />
            </div>

            {/* Prompt Actions bar */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 mt-4">
              {/* Copy prompt */}
              <button
                onClick={handleCopy}
                className="w-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-xl py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition active:scale-[0.98]"
              >
                <Copy className="w-4 h-4" />
                Copy String
              </button>

              {/* Save template */}
              <button
                onClick={handleSavePrompt}
                disabled={isSaved}
                className={`w-full text-white rounded-xl py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition active:scale-[0.98] ${
                  isSaved
                    ? 'bg-emerald-600 hover:bg-emerald-600/90'
                    : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    Save Template
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
