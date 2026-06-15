'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { apiService } from '@/services/api';
import { 
  Sparkles, 
  Video, 
  SlidersHorizontal, 
  Image as ImageIcon, 
  Play, 
  Download, 
  Share2, 
  Bookmark, 
  Loader2,
  RefreshCw,
  Info,
  Maximize2,
  Rotate3d,
  ZoomIn,
  Droplet
} from 'lucide-react';
import { motion } from 'framer-motion';

const videoMotionTemplates = [
  {
    id: 'spin',
    name: '360° Orbital Spin',
    desc: 'Orbital camera rotation showcasing all angles of product.',
    promptSuffix: ', 360-degree orbital pan, seamless rotation loop, premium studio product photography',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-spinning-gold-ring-on-black-surface-42289-large.mp4',
    icon: Rotate3d,
    settings: { aspectRatio: '16:9', engine: 'Runway Gen-3 Alpha', steps: 40, creativity: 80 }
  },
  {
    id: 'zoom',
    name: 'Cinematic Texture Zoom',
    desc: 'Macro push-in focusing on material surfaces and details.',
    promptSuffix: ', macro close-up, cinematic slow push-in, detailed gloss surface texture, shallow depth of field',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-skin-cream-being-squeezed-from-a-tube-41804-large.mp4',
    icon: ZoomIn,
    settings: { aspectRatio: '9:16', engine: 'Luma Dream Machine', steps: 35, creativity: 70 }
  },
  {
    id: 'splash',
    name: 'Dynamic Fluid Splash',
    desc: 'High-speed capture of water drops or gel splashes.',
    promptSuffix: ', liquid refraction splash, high-speed camera, macro water droplets, slow motion, clean studio backdrop',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-water-splash-on-blue-background-42171-large.mp4',
    icon: Droplet,
    settings: { aspectRatio: '4:5', engine: 'Sora Studio v2', steps: 45, creativity: 90 }
  },
  {
    id: 'lights',
    name: 'Specular Light Shift',
    desc: 'Moving studio spotlights revealing reflections and gloss.',
    promptSuffix: ', moving studio spotlight reflections, specular gloss, rim lighting, atmospheric glow',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-light-leak-passing-over-a-surface-41904-large.mp4',
    icon: Sparkles,
    settings: { aspectRatio: '16:9', engine: 'Kling AI Motion', steps: 30, creativity: 75 }
  }
];

export default function AIStudioPage() {
  const { brandStyles, addAsset, addToast } = useStore();

  const [activeTab, setActiveTab] = useState<'image' | 'video'>('image');
  const [selectedBrand, setSelectedBrand] = useState(brandStyles[0]?.name || '');
  const [promptText, setPromptText] = useState('A professional commercial photo of a cosmetic dropper bottle sitting on pastel blocks, high key soft diffuse lighting, clean aesthetic');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  
  // Advanced generation controls
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [steps, setSteps] = useState(30);
  const [engineVersion, setEngineVersion] = useState('Stable Diffusion XL');
  const [creativity, setCreativity] = useState(70);

  // Render State
  const [generating, setGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{ url: string, resolution: string, size: string } | null>(null);

  const handleTemplateSelect = (templateId: string) => {
    // If clicking already selected, toggle it off
    if (selectedTemplateId === templateId) {
      setSelectedTemplateId(null);
      addToast('info', 'Motion Template Removed', 'Advanced parameters unlocked.');
      return;
    }

    setSelectedTemplateId(templateId);
    const template = videoMotionTemplates.find(t => t.id === templateId);
    if (template) {
      setAspectRatio(template.settings.aspectRatio);
      setEngineVersion(template.settings.engine);
      setSteps(template.settings.steps);
      setCreativity(template.settings.creativity);
      addToast('success', `${template.name} Selected`, 'Optimized video motion settings locked.');
    }
  };

  const handleGenerate = async () => {
    if (!promptText.trim()) {
      addToast('warning', 'Input Required', 'Please enter a generation prompt.');
      return;
    }

    setGenerating(true);
    setGeneratedResult(null);
    addToast('info', 'Rendering Started', `Synthesizing ${activeTab} using ${engineVersion}...`);

    try {
      if (activeTab === 'image') {
        const res = await apiService.generateImage(promptText, {
          resolution: '4K',
          aspectRatio: aspectRatio,
          engine: engineVersion
        });
        
        setGeneratedResult({
          url: res.url,
          resolution: res.resolution,
          size: res.size
        });

        // Add to Zustand Asset Library
        addAsset({
          name: `Studio Generation #${Date.now().toString().slice(-4)}`,
          type: 'image',
          url: res.url,
          promptText: promptText,
          category: selectedBrand,
          size: res.size,
          resolution: res.resolution
        });

        addToast('success', 'Image Rendered', 'Successfully added to assets library.');
      } else {
        const template = videoMotionTemplates.find(t => t.id === selectedTemplateId);
        const finalPrompt = template ? `${promptText}${template.promptSuffix}` : promptText;

        const res = await apiService.generateVideo(finalPrompt, {
          resolution: '1080p',
          aspectRatio: aspectRatio,
          engine: engineVersion
        });

        // Use preset's preview video for interactive visual fidelity
        const videoUrl = template ? template.previewUrl : res.url;

        setGeneratedResult({
          url: videoUrl,
          resolution: res.resolution,
          size: res.size
        });

        addAsset({
          name: `Studio Video Motion #${Date.now().toString().slice(-4)}`,
          type: 'video',
          url: videoUrl,
          promptText: finalPrompt,
          category: selectedBrand,
          size: res.size,
          resolution: res.resolution
        });

        addToast('success', 'Video Rendered', 'Successfully added motion asset to library.');
      }
    } catch (error) {
      addToast('error', 'Generation Error', 'Something went wrong during rendering.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedResult) return;
    addToast('success', 'Download Started', 'Exporting asset at high fidelity.');
  };

  const handleShare = () => {
    if (!generatedResult) return;
    addToast('info', 'Link Copied', 'Asset public sharing link copied to clipboard.');
  };

  return (
    <div className="space-y-6">
      {/* Header Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">AI Generation Studio</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Create brand-aligned images and videos in real-time.
          </p>
        </div>

        {/* Studio Generator Mode tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          <button
            onClick={() => {
              setActiveTab('image');
              setGeneratedResult(null);
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'image'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Image Studio
          </button>
          <button
            onClick={() => {
              setActiveTab('video');
              setGeneratedResult(null);
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'video'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            Video Studio
          </button>
        </div>
      </div>

      {/* Workspace split columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Input Settings (Span 3) */}
        <div className="lg:col-span-3 glass-card p-5 rounded-2xl flex flex-col justify-between h-full min-h-[450px]">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-500" />
              Studio Inputs
            </h3>

            {/* Select Brand Style */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">Apply Brand Guide</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-2.5 py-2 focus:outline-none focus:border-indigo-500 transition"
              >
                {brandStyles.map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </div>

            {/* Direct Prompt Text area */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">Direct Render Prompt</label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                rows={8}
                placeholder="Enter prompt description..."
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3 focus:outline-none focus:border-indigo-500 transition leading-relaxed resize-none h-[180px]"
              />
            </div>

            {/* Video Motion Presets Grid */}
            {activeTab === 'video' && (
              <div className="space-y-2">
                <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">
                  Motion Template Presets
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {videoMotionTemplates.map((template) => {
                    const Icon = template.icon;
                    const isSelected = selectedTemplateId === template.id;
                    return (
                      <button
                        key={template.id}
                        onClick={() => handleTemplateSelect(template.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between h-24 transition cursor-pointer ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-500/5 text-indigo-900 dark:text-indigo-300'
                            : 'border-slate-200 dark:border-slate-800 bg-transparent hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-indigo-500' : 'text-slate-400'}`} />
                          {isSelected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold block truncate">{template.name}</span>
                          <span className="text-[8px] text-slate-500 block line-clamp-2 leading-snug mt-0.5">
                            {template.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Aspect Ratio choice */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">Aspect Ratio</label>
              <div className="grid grid-cols-4 gap-1.5">
                {['1:1', '16:9', '4:5', '9:16'].map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`border text-[10px] py-1.5 rounded-lg font-semibold transition ${
                      aspectRatio === ratio
                        ? 'border-indigo-500 bg-indigo-500/5 text-indigo-500 dark:text-indigo-400'
                        : 'border-slate-250 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-650 dark:text-slate-400'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating}
            className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-xl py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] transition mt-6"
          >
            {generating ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                Rendering...
              </>
            ) : (
              <>
                <Sparkles className="w-4.5 h-4.5" />
                Generate {activeTab === 'image' ? 'Image' : 'Motion'}
              </>
            )}
          </button>
        </div>

        {/* Center Column: Render Preview Canvas (Span 6) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="glass-panel rounded-3xl flex-1 flex flex-col justify-center items-center p-6 border border-slate-200/50 dark:border-slate-800 min-h-[350px] relative overflow-hidden bg-slate-950/20">
            {/* Generating Loading View */}
            {generating && (
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin mx-auto" />
                  <Sparkles className="w-4.5 h-4.5 text-indigo-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Generating Canvas Asset</h4>
                  <p className="text-[10px] text-slate-400 mt-1 animate-pulse">Running brand guidelines matching rules...</p>
                </div>
              </div>
            )}

            {/* Generated Output View */}
            {!generating && generatedResult && (
              <div className="w-full h-full flex flex-col justify-between items-center gap-4">
                {/* Render canvas image/video */}
                <div className="flex-1 w-full flex items-center justify-center relative group min-h-[220px]">
                  {activeTab === 'image' ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={generatedResult.url} 
                      alt="Generated Asset" 
                      className="max-h-[260px] object-contain rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800"
                    />
                  ) : (
                    <video 
                      src={generatedResult.url} 
                      controls 
                      autoPlay
                      loop
                      className="max-h-[260px] object-contain rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800"
                    />
                  )}
                  
                  {/* Floating resolutions stats */}
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur text-[9px] font-mono text-slate-200 px-2 py-0.5 rounded shadow">
                    {generatedResult.resolution} • {generatedResult.size}
                  </div>
                </div>

                {/* Actions row */}
                <div className="flex gap-2.5 w-full justify-center">
                  <button
                    onClick={handleDownload}
                    className="border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-750 dark:text-slate-300 hover:text-indigo-500 rounded-xl px-4 py-2 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download File
                  </button>
                  <button
                    onClick={handleShare}
                    className="border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-750 dark:text-slate-300 hover:text-indigo-500 rounded-xl px-4 py-2 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share Link
                  </button>
                  <button
                    onClick={handleGenerate}
                    className="border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 rounded-xl px-4 py-2 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Regenerate
                  </button>
                </div>
              </div>
            )}

            {/* Idle Empty View */}
            {!generating && !generatedResult && (
              <div className="text-center space-y-3 py-12">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/5 dark:bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto shadow-sm">
                  {activeTab === 'image' ? <ImageIcon className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Preview Canvas</h4>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto leading-normal">
                    Adjust prompt inputs and styling variables on the side panel, then click generate.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Generation Controls (Span 3) */}
        <div className="lg:col-span-3 glass-card p-5 rounded-2xl flex flex-col justify-between h-full min-h-[450px]">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-500" />
              Advanced Controls
            </h3>

            {/* Select Render Engine */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">Generation Model</label>
              <select
                value={engineVersion}
                onChange={(e) => setEngineVersion(e.target.value)}
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-xl px-2.5 py-2 focus:outline-none focus:border-indigo-500 transition"
              >
                {activeTab === 'image' ? (
                  ['Stable Diffusion XL', 'Midjourney v6.0', 'DALL-E 3 Turbo', 'Flux.1 Pro'].map((engine) => (
                    <option key={engine} value={engine}>{engine}</option>
                  ))
                ) : (
                  ['Luma Dream Machine', 'Runway Gen-3 Alpha', 'Sora Studio v2', 'Kling AI Motion'].map((engine) => (
                    <option key={engine} value={engine}>{engine}</option>
                  ))
                )}
              </select>
            </div>

            {/* Inference Steps Slider */}
            <div>
              <div className="flex justify-between items-center text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">
                <span>Inference Steps</span>
                <span className="font-mono">{steps}</span>
              </div>
              <input
                type="range"
                min={20}
                max={50}
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            {/* Creativity Weight Slider */}
            <div>
              <div className="flex justify-between items-center text-[10px] font-semibold text-slate-500 mb-1.5 uppercase">
                <span>Stylization Weight</span>
                <span className="font-mono">{creativity}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                value={creativity}
                onChange={(e) => setCreativity(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

          <div className="p-3 bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200/30 dark:border-slate-800 rounded-2xl text-[10px] text-slate-400 leading-normal flex items-start gap-2 mt-6">
            <Info className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <span>Generating assets uses mock render time. Renders update global usage caps dynamically.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
