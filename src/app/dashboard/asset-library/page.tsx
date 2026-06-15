'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { GeneratedAsset } from '@/types';
import { 
  Grid, 
  List, 
  Search, 
  Download, 
  Share2, 
  Trash2, 
  Eye, 
  X, 
  Copy, 
  ImageIcon, 
  Video, 
  Tag, 
  ArrowUpDown,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AssetLibraryPage() {
  const { assets, deleteAsset, addToast } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'image' | 'video'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'size'>('newest');
  
  // Expanded Lightbox Preview modal
  const [previewAsset, setPreviewAsset] = useState<GeneratedAsset | null>(null);

  const handleDownload = (asset: GeneratedAsset) => {
    addToast('success', 'Download Started', `Downloading high fidelity ${asset.type}: ${asset.name}`);
  };

  const handleShare = (asset: GeneratedAsset) => {
    navigator.clipboard.writeText(asset.url);
    addToast('info', 'Link Copied', `Sharable reference URL copied for ${asset.name}`);
  };

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    addToast('success', 'Copied to Clipboard', 'Prompt string copied successfully.');
  };

  // Filter and Sort Assets
  const filteredAssets = assets
    .filter(a => {
      const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            a.promptText.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || a.type === selectedType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return b.createdAt.localeCompare(a.createdAt);
      } else {
        // Parse size string to float for rough sorting
        const sizeA = parseFloat(a.size.replace(' MB', '').replace(' KB', ''));
        const sizeB = parseFloat(b.size.replace(' MB', '').replace(' KB', ''));
        return sizeB - sizeA;
      }
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Workspace Assets</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Organize, preview, and download generated image and video assets.
          </p>
        </div>

        {/* View Mode controls */}
        <div className="flex border border-slate-200 dark:border-slate-800 p-1 rounded-xl bg-white dark:bg-slate-900">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              viewMode === 'grid' 
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' 
                : 'text-slate-400 hover:text-slate-655'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              viewMode === 'list' 
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' 
                : 'text-slate-400 hover:text-slate-655'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter and search parameters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
        
        {/* Type selector */}
        <div className="flex gap-2">
          {(['all', 'image', 'video'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                selectedType === t
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/30'
              }`}
            >
              {t} Assets
            </button>
          ))}
        </div>

        {/* Search, Sort selectors */}
        <div className="flex gap-3 items-center w-full md:w-auto">
          {/* Sort selection */}
          <div className="relative shrink-0 select-none">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'size')}
              className="bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 text-xs font-medium text-slate-655 dark:text-slate-300 rounded-xl pl-3 pr-8 py-2.5 focus:outline-none appearance-none cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="size">Sort: File Size</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
          </div>

          {/* Search asset input */}
          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100/50 dark:bg-slate-900/40 text-xs text-slate-800 dark:text-slate-200 rounded-xl pl-9 pr-4 py-2.5 border border-slate-200/80 dark:border-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Grid vs List rendering */}
      {filteredAssets.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/40 dark:border-slate-900 flex flex-col items-center justify-center">
          <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 mb-4">
            <ImageIcon className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">No assets found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
            You haven&apos;t generated any assets matching your filters. Head to AI Studio to start creating.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid Layout */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAssets.map((asset) => (
            <motion.div
              layout
              key={asset.id}
              className="glass-card rounded-2xl overflow-hidden group border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between"
            >
              {/* Media Preview Box */}
              <div className="aspect-square bg-slate-950/20 flex items-center justify-center relative overflow-hidden group">
                {asset.type === 'image' ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full relative">
                    <video
                      src="https://assets.mixkit.co/videos/preview/mixkit-spinning-gold-ring-on-black-surface-42289-large.mp4"
                      muted
                      loop
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-slate-900/60 text-white flex items-center justify-center backdrop-blur-sm shadow group-hover:scale-105 transition">
                        <Video className="w-4 h-4 fill-white" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Hover options overlay */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center gap-2">
                  <button
                    onClick={() => setPreviewAsset(asset)}
                    className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-105 active:scale-95 transition"
                    title="Preview asset"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDownload(asset)}
                    className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-105 active:scale-95 transition"
                    title="Download high-res"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare(asset)}
                    className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-105 active:scale-95 transition"
                    title="Share asset link"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      deleteAsset(asset.id);
                      addToast('success', 'Asset Deleted', `${asset.name} removed from workspace library.`);
                    }}
                    className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition"
                    title="Delete asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Asset Description Footer */}
              <div className="p-4 border-t border-slate-205/50 dark:border-slate-800/50">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-white truncate" title={asset.name}>
                    {asset.name}
                  </h4>
                  <span className="text-[8px] font-bold text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-1.5 py-0.5 rounded border border-indigo-200/20 uppercase">
                    {asset.category}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[9px] text-slate-400 mt-2 font-mono">
                  <span>{asset.resolution}</span>
                  <span>{asset.size}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* List Layout Table */
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100/50 dark:bg-slate-900/30 text-slate-400 font-semibold border-b border-slate-200/50 dark:border-slate-800">
                  <th className="p-4">Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Dimensions</th>
                  <th className="p-4">Size</th>
                  <th className="p-4">Guide Category</th>
                  <th className="p-4">Created Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800/50 font-medium text-slate-700 dark:text-slate-300">
                {filteredAssets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-slate-100/20 dark:hover:bg-slate-900/10 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {/* thumbnail */}
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-800">
                          {asset.type === 'image' ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={asset.url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <video src="https://assets.mixkit.co/videos/preview/mixkit-spinning-gold-ring-on-black-surface-42289-large.mp4" muted className="w-full h-full object-cover" />
                          )}
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[150px]">{asset.name}</span>
                      </div>
                    </td>
                    <td className="p-4 uppercase text-[9px] font-bold">
                      {asset.type}
                    </td>
                    <td className="p-4 font-mono text-[10px]">
                      {asset.resolution}
                    </td>
                    <td className="p-4 font-mono text-[10px]">
                      {asset.size}
                    </td>
                    <td className="p-4">
                      <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-200/10">
                        {asset.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 font-mono text-[10px]">
                      {asset.createdAt}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setPreviewAsset(asset)}
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDownload(asset)}
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            deleteAsset(asset.id);
                            addToast('success', 'Asset Deleted', `${asset.name} removed.`);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {previewAsset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewAsset(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md cursor-default"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-4xl rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 z-10 shadow-2xl flex flex-col md:flex-row gap-6 max-h-[90vh] overflow-y-auto"
            >
              {/* Left Column: Image render */}
              <div className="flex-1 flex items-center justify-center bg-slate-900/40 rounded-2xl p-4 min-h-[300px]">
                {previewAsset.type === 'image' ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewAsset.url}
                    alt={previewAsset.name}
                    className="max-h-[400px] object-contain rounded-xl shadow-lg border border-slate-200 dark:border-slate-800"
                  />
                ) : (
                  <video
                    src="https://assets.mixkit.co/videos/preview/mixkit-spinning-gold-ring-on-black-surface-42289-large.mp4"
                    controls
                    autoPlay
                    loop
                    className="max-h-[400px] object-contain rounded-xl shadow-lg border border-slate-200 dark:border-slate-800"
                  />
                )}
              </div>

              {/* Right Column: Metadata definitions */}
              <div className="w-full md:w-80 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-3 mb-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{previewAsset.name}</h3>
                      <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-200/20 uppercase inline-block mt-1">
                        {previewAsset.category}
                      </span>
                    </div>
                    <button
                      onClick={() => setPreviewAsset(null)}
                      className="text-slate-400 hover:text-slate-655 transition"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Tech specs */}
                  <div className="space-y-3.5 mb-6 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                      <span>File Dimensions</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{previewAsset.resolution}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                      <span>Size</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{previewAsset.size}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                      <span>File Format</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold uppercase">{previewAsset.url.split('.').pop() || 'png'}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                      <span>Asset Type</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold uppercase">{previewAsset.type}</span>
                    </div>
                  </div>

                  {/* Prompt Text Box */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">Generation Prompt</span>
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-200/50 dark:border-slate-800 leading-relaxed font-mono">
                      {previewAsset.promptText}
                    </p>
                    <button
                      onClick={() => handleCopyPrompt(previewAsset.promptText)}
                      className="mt-2.5 flex items-center gap-1 text-[10px] font-bold text-indigo-500 dark:text-indigo-400 hover:text-indigo-400 transition hover:underline"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy Prompt String
                    </button>
                  </div>
                </div>

                {/* Primary download trigger */}
                <div className="flex gap-3 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 mt-6">
                  <button
                    onClick={() => handleShare(previewAsset)}
                    className="flex-1 border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-xl py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </button>
                  <button
                    onClick={() => handleDownload(previewAsset)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
