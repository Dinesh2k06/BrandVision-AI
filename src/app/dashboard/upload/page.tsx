'use client';

import { useState, useRef } from 'react';
import { useStore } from '@/store';
import { apiService } from '@/services/api';
import { 
  UploadCloud, 
  File, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Tag,
  Briefcase,
  Play,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductUploadPage() {
  const { uploadedProducts, addProduct, updateProductProgress, deleteProduct, addToast } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Drag state
  const [dragActive, setDragActive] = useState(false);
  
  // Metadata state
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [tags, setTags] = useState('');

  // Handle Drag Over
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle Drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Handle File Input Click Select
  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  // Trigger Files Queue
  const handleFiles = (files: FileList) => {
    if (!productName.trim()) {
      addToast('warning', 'Details Required', 'Please fill in the product details on the left before dropping files.');
      return;
    }

    const tagsArr = tags.split(',').map(t => t.trim()).filter(t => t !== '');

    Array.from(files).forEach((file) => {
      // Create local URL for preview
      const previewUrl = URL.createObjectURL(file);
      
      // Store in Zustand state as uploading
      const productId = addProduct({
        name: productName,
        description: description,
        category: category,
        tags: tagsArr,
        image: previewUrl
      });

      // Clear forms
      setProductName('');
      setDescription('');
      setTags('');

      // Simulate async upload with progress callbacks
      apiService.uploadProductFile(file.name, (progress) => {
        updateProductProgress(productId, progress);
      }).then(() => {
        addToast('success', 'Upload Complete', `${file.name} successfully imported as brand asset.`);
      }).catch(() => {
        updateProductProgress(productId, 0, 'failed');
        addToast('error', 'Upload Error', `Failed to upload ${file.name}`);
      });
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Product Asset Upload</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Upload transparent product assets or raw items to train style constraints.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Product Settings Form */}
        <div className="glass-card p-6 rounded-2xl h-fit">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Asset Metadata</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Product Name *</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Silk Linen Camisole v1"
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Asset Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
              >
                {['Fashion', 'Jewelry', 'Cosmetics', 'Furniture', 'Food', 'Electronics'].map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Product material, transparency information, dimensions..."
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Tags (comma-separated)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. Silk, Transparent, Front angle"
                className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Center/Right Columns: Drag and Drop & Asset Queue */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drag & Drop Box */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-3xl p-12 text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-200 ${
              dragActive 
                ? 'border-indigo-500 bg-indigo-500/5' 
                : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/50 bg-slate-100/10 dark:bg-slate-900/10'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleSelect}
              multiple
              className="hidden"
            />
            <div className="p-4 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-2xl mb-4 shadow-sm">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Drag and drop product images here
            </h4>
            <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-normal">
              Support PNG, JPG, or WEBP transparent product files up to 25MB (automatic background removal ready).
            </p>
          </div>

          {/* Upload Queue list */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Upload Queue ({uploadedProducts.length})</h3>
            
            {uploadedProducts.length === 0 ? (
              <div className="glass-panel p-8 text-center rounded-2xl border border-slate-200/40 dark:border-slate-900 text-slate-400 text-xs">
                Your file queue is currently empty. Enter metadata on the left and select files to upload.
              </div>
            ) : (
              <div className="space-y-3">
                <AnimatePresence>
                  {uploadedProducts.map((prod) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={prod.id}
                      className="glass-card p-4 rounded-xl flex items-center justify-between gap-4"
                    >
                      {/* Left: Thumbnail & Name details */}
                      <div className="flex items-center gap-3 shrink min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          className="w-12 h-12 object-cover rounded-lg border border-slate-200 dark:border-slate-800 shrink-0" 
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-slate-800 dark:text-white truncate">
                            {prod.name}
                          </h4>
                          <div className="flex gap-1.5 items-center mt-1 text-[9px] text-slate-400">
                            <span className="bg-slate-100 dark:bg-slate-900 px-1 rounded">{prod.category}</span>
                            {prod.tags.slice(0, 2).map((t, i) => (
                              <span key={i} className="flex items-center gap-0.5 text-slate-500">
                                <Tag className="w-2 h-2" />
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Progress bar or status indicators */}
                      <div className="flex items-center gap-4 shrink-0">
                        {prod.status === 'uploading' && (
                          <div className="flex items-center gap-3 w-32">
                            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-indigo-500 transition-all duration-300"
                                style={{ width: `${prod.uploadProgress}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-semibold text-slate-400">{prod.uploadProgress}%</span>
                          </div>
                        )}

                        {prod.status === 'completed' && (
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Ready
                          </span>
                        )}

                        {prod.status === 'failed' && (
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/10">
                            <AlertCircle className="w-3.5 h-3.5" />
                            Error
                          </span>
                        )}

                        <button
                          onClick={() => deleteProduct(prod.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
