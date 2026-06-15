'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { BrandStyle } from '@/types';
import { 
  Plus, 
  Palette, 
  Trash2, 
  Edit3, 
  X, 
  FileText, 
  CheckCircle2, 
  Video, 
  Camera, 
  Sun, 
  Smile
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BrandStylesPage() {
  const { brandStyles, addBrandStyle, editBrandStyle, deleteBrandStyle, addToast } = useStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<BrandStyle | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [colors, setColors] = useState('#4f46e5, #db2777, #10b981');
  const [typography, setTypography] = useState('Inter');
  const [productStyle, setProductStyle] = useState('');
  const [backgroundStyle, setBackgroundStyle] = useState('');
  const [cameraStyle, setCameraStyle] = useState('');
  const [lightingStyle, setLightingStyle] = useState('');
  const [mood, setMood] = useState('');
  const [visualGuidelines, setVisualGuidelines] = useState('');

  const openCreateModal = () => {
    setEditingBrand(null);
    setName('');
    setColors('#6366f1, #a855f7, #ec4899, #0f172a');
    setTypography('Inter');
    setProductStyle('');
    setBackgroundStyle('');
    setCameraStyle('');
    setLightingStyle('');
    setMood('');
    setVisualGuidelines('');
    setModalOpen(true);
  };

  const openEditModal = (b: BrandStyle) => {
    setEditingBrand(b);
    setName(b.name);
    setColors(b.colors.join(', '));
    setTypography(b.typography);
    setProductStyle(b.productStyle);
    setBackgroundStyle(b.backgroundStyle);
    setCameraStyle(b.cameraStyle);
    setLightingStyle(b.lightingStyle);
    setMood(b.mood);
    setVisualGuidelines(b.visualGuidelines);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      addToast('error', 'Validation Error', 'Brand name is required.');
      return;
    }

    const colorsArr = colors
      .split(',')
      .map(c => c.trim())
      .filter(c => c.startsWith('#'));

    if (colorsArr.length === 0) {
      addToast('error', 'Color Error', 'Please input at least one hex color starting with #.');
      return;
    }

    if (editingBrand) {
      editBrandStyle(editingBrand.id, {
        name,
        colors: colorsArr,
        typography,
        productStyle,
        backgroundStyle,
        cameraStyle,
        lightingStyle,
        mood,
        visualGuidelines
      });
      addToast('success', 'Brand Updated', `Successfully saved changes to ${name}`);
    } else {
      addBrandStyle({
        name,
        colors: colorsArr,
        typography,
        productStyle,
        backgroundStyle,
        cameraStyle,
        lightingStyle,
        mood,
        visualGuidelines
      });
      addToast('success', 'Brand Created', `Successfully initialized style template for ${name}`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Brand Style Manager</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Store and organize visual parameters to guarantee styling rules inside AI models.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create Brand Style
        </button>
      </div>

      {/* Brand Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {brandStyles.map((b) => (
          <motion.div
            layout
            key={b.id}
            className="glass-card rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between"
          >
            <div>
              {/* Header card info */}
              <div className="flex items-start justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white shadow">
                    {b.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{b.name}</h3>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Typography: {b.typography}</p>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-1">
                  <button
                    onClick={() => openEditModal(b)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      deleteBrandStyle(b.id);
                      addToast('success', 'Guidelines Deleted', `Removed style guide for ${b.name}`);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Swatches Row */}
              <div className="mb-5 flex gap-2 items-center">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mr-2">Palette</span>
                {b.colors.map((color, idx) => (
                  <div 
                    key={idx} 
                    className="w-5.5 h-5.5 rounded-full border border-white dark:border-slate-900 shadow-sm relative group cursor-pointer"
                    style={{ backgroundColor: color }}
                    title={color}
                  >
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded font-mono shadow whitespace-nowrap">
                      {color}
                    </div>
                  </div>
                ))}
              </div>

              {/* Parameter grids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3 mb-4">
                <div className="flex items-start gap-2.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">Product Style</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal line-clamp-1">{b.productStyle || 'Not set'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Palette className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">Background Environment</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal line-clamp-1">{b.backgroundStyle || 'Not set'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Camera className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">Camera Rules</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal line-clamp-1">{b.cameraStyle || 'Not set'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">Lighting Setup</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal line-clamp-1">{b.lightingStyle || 'Not set'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom guidelines */}
            {b.visualGuidelines && (
              <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/20 p-3 rounded-2xl">
                <span className="text-[10px] font-bold text-indigo-500 dark:text-indigo-400 flex items-center gap-1 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Core Guideline Rules
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic line-clamp-2">
                  &ldquo;{b.visualGuidelines}&rdquo;
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Creator Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default"
            />
            
            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-panel w-full max-w-lg rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4 mb-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {editingBrand ? 'Edit Brand Guidelines' : 'Create Brand Guidelines'}
                </h3>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Brand Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. Aura Premium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Primary Typography</label>
                    <input
                      type="text"
                      value={typography}
                      onChange={(e) => setTypography(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. Playfair Display"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Hex Colors (comma-separated)</label>
                  <input
                    type="text"
                    required
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition font-mono"
                    placeholder="#4f46e5, #db2777, #10b981"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Product Style</label>
                    <input
                      type="text"
                      value={productStyle}
                      onChange={(e) => setProductStyle(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. Models wearing silk gowns"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Environment / Background</label>
                    <input
                      type="text"
                      value={backgroundStyle}
                      onChange={(e) => setBackgroundStyle(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. Sunkissed coastal streets"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Camera Specs</label>
                    <input
                      type="text"
                      value={cameraStyle}
                      onChange={(e) => setCameraStyle(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. 50mm portrait lens, shallow depth"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Lighting Setup</label>
                    <input
                      type="text"
                      value={lightingStyle}
                      onChange={(e) => setLightingStyle(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. Side-lit golden hour sun"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Mood & Tone</label>
                  <input
                    type="text"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    placeholder="e.g. Luxury, opulence, mystery"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Visual Guideline Rules</label>
                  <textarea
                    value={visualGuidelines}
                    onChange={(e) => setVisualGuidelines(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition resize-none"
                    placeholder="e.g. Always keep backgrounds decluttered. Never use synthetic over-saturated neon lights."
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="border border-slate-200 dark:border-slate-800 hover:bg-slate-100/40 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-xl px-4 py-2.5 text-xs font-semibold transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold transition"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
