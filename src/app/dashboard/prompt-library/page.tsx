'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { PromptTemplate } from '@/types';
import { 
  Bookmark, 
  Search, 
  Star, 
  Copy, 
  Trash2, 
  Plus, 
  Tag, 
  ExternalLink,
  SlidersHorizontal,
  BookmarkCheck,
  Edit2,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function PromptLibraryPage() {
  const router = useRouter();
  const { promptTemplates, toggleFavoritePrompt, deletePrompt, addPrompt, updateGeneratorSettings, addToast } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Modal Creator states
  const [modalOpen, setModalOpen] = useState(false);
  const [formText, setFormText] = useState('');
  const [formCategory, setFormCategory] = useState<PromptTemplate['category']>('Fashion');
  const [formProduct, setFormProduct] = useState('');

  const handleCreatePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formText.trim()) return;

    addPrompt({
      text: formText,
      productType: formProduct || 'General Product',
      style: 'Custom',
      cameraAngle: 'Eye Level',
      lighting: 'Studio light',
      background: 'Solid color',
      resolution: '4K',
      colorTheme: 'Multicolor',
      mood: 'Neutral',
      platformTarget: 'Instagram grid',
      category: formCategory
    });

    addToast('success', 'Prompt Saved', 'Successfully added custom prompt template to your library.');
    setModalOpen(false);
    setFormText('');
    setFormProduct('');
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    addToast('success', 'Copied to Clipboard', 'AI generation prompt copied successfully.');
  };

  const handleLoadInBuilder = (prompt: PromptTemplate) => {
    // Set active values in generator store
    updateGeneratorSettings({
      productType: prompt.productType,
      style: prompt.style,
      cameraAngle: prompt.cameraAngle,
      lighting: prompt.lighting,
      background: prompt.background,
      resolution: prompt.resolution,
      colorTheme: prompt.colorTheme,
      mood: prompt.mood,
      platformTarget: prompt.platformTarget
    });
    addToast('success', 'Loaded in Studio', 'Redirecting to Prompt Builder with this template.');
    router.push('/dashboard/prompt-builder');
  };

  // Filter templates
  const filteredPrompts = promptTemplates.filter(p => {
    const matchesSearch = p.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.productType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesFavorite = !showFavoritesOnly || p.isFavorite;
    return matchesSearch && matchesCategory && matchesFavorite;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Prompt Template Library</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Access, filter, and clone verified prompt configurations for image/video generators.
          </p>
        </div>

        <button
          onClick={() => {
            setFormText('');
            setFormProduct('');
            setFormCategory('Fashion');
            setModalOpen(true);
          }}
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Prompt Template
        </button>
      </div>

      {/* Filters and Searches bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
        
        {/* Categories toggles */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 md:pb-0 shrink min-w-0">
          {['All', 'Fashion', 'Jewelry', 'Cosmetics', 'Furniture', 'Food', 'Electronics'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition ${
                selectedCategory === cat
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right filter options: search, stars */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Favorites Star Filter */}
          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer ${
              showFavoritesOnly 
                ? 'border-amber-500/25 bg-amber-500/5 text-amber-500' 
                : 'border-slate-200/80 dark:border-slate-800 text-slate-400 hover:text-slate-655'
            }`}
            title="Show favorites only"
          >
            <Star className={`w-4 h-4 ${showFavoritesOnly ? 'fill-amber-500' : ''}`} />
          </button>

          {/* Search bar */}
          <div className="relative w-64 max-w-xs">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100/50 dark:bg-slate-900/40 text-xs text-slate-800 dark:text-slate-200 rounded-xl pl-9 pr-4 py-2 border border-slate-200/85 dark:border-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Renders grids */}
      {filteredPrompts.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/40 dark:border-slate-900 flex flex-col items-center justify-center">
          <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 mb-4">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">No prompt templates found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
            Create a custom template or build prompts in our AI Prompt Builder to save presets here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrompts.map((prompt) => (
            <motion.div
              layout
              key={prompt.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between h-[210px]"
            >
              <div>
                {/* Header card details */}
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-purple-650 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 rounded border border-purple-200/20">
                    {prompt.category}
                  </span>
                  
                  <div className="flex gap-1">
                    <button
                      onClick={() => toggleFavoritePrompt(prompt.id)}
                      className="p-1 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Star className={`w-3.5 h-3.5 ${prompt.isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                    <button
                      onClick={() => deletePrompt(prompt.id)}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Prompt block text */}
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-3 font-mono leading-relaxed line-clamp-4 bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-200/30 dark:border-slate-800">
                  {prompt.text}
                </p>
              </div>

              {/* Action row bottom */}
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-200/50 dark:border-slate-800/50">
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  Product: {prompt.productType}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(prompt.text)}
                    className="p-1.5 rounded-lg border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-indigo-500 flex items-center gap-1 text-[9px] font-bold transition cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    Copy
                  </button>
                  <button
                    onClick={() => handleLoadInBuilder(prompt)}
                    className="p-1.5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 flex items-center gap-1 text-[9px] font-bold transition cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Load Builder
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Creator Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-panel w-full max-w-lg rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4 mb-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Save Custom Prompt Template</h3>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="text-slate-400 hover:text-slate-655 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePrompt} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-550 mb-1.5">Prompt Text *</label>
                  <textarea
                    required
                    rows={4}
                    value={formText}
                    onChange={(e) => setFormText(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl p-3 focus:outline-none focus:border-indigo-500 transition leading-relaxed resize-none font-mono"
                    placeholder="Input detailed image syntax tags here..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-550 mb-1.5">Preset Category</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as PromptTemplate['category'])}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    >
                      {['Fashion', 'Jewelry', 'Cosmetics', 'Furniture', 'Food', 'Electronics', 'General'].map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-550 mb-1.5">Product Reference</label>
                    <input
                      type="text"
                      value={formProduct}
                      onChange={(e) => setFormProduct(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="e.g. Linen Sun Shirt"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="border border-slate-200 dark:border-slate-800 hover:bg-slate-100/40 dark:hover:bg-slate-900 text-slate-655 rounded-xl px-4 py-2.5 text-xs font-semibold transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold transition"
                  >
                    Save Template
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
