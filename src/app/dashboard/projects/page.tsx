'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { 
  FolderPlus, 
  Search, 
  Trash2, 
  Archive, 
  Tag, 
  Edit3, 
  X, 
  ChevronRight,
  Briefcase,
  Play
} from 'lucide-react';
import { Project } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsPage() {
  const { 
    projects, 
    brandStyles, 
    addProject, 
    editProject, 
    deleteProject, 
    archiveProject, 
    setActiveProject,
    addToast 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('');
  const [formCategory, setFormCategory] = useState('Fashion');
  const [formDesc, setFormDesc] = useState('');
  const [formTags, setFormTags] = useState('');

  const openCreateModal = () => {
    setEditingProject(null);
    setFormName('');
    setFormBrand(brandStyles[0]?.name || '');
    setFormCategory('Fashion');
    setFormDesc('');
    setFormTags('');
    setModalOpen(true);
  };

  const openEditModal = (proj: Project) => {
    setEditingProject(proj);
    setFormName(proj.name);
    setFormBrand(proj.brandName);
    setFormCategory(proj.category);
    setFormDesc(proj.description);
    setFormTags(proj.tags.join(', '));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      addToast('error', 'Validation Error', 'Project name is required.');
      return;
    }

    const tagsArr = formTags
      .split(',')
      .map(t => t.trim())
      .filter(t => t !== '');

    if (editingProject) {
      editProject(editingProject.id, {
        name: formName,
        brandName: formBrand,
        category: formCategory,
        description: formDesc,
        tags: tagsArr
      });
      addToast('success', 'Project Updated', `Successfully saved changes to ${formName}`);
    } else {
      addProject({
        name: formName,
        brandName: formBrand,
        category: formCategory,
        description: formDesc,
        tags: tagsArr,
        status: 'active'
      });
      addToast('success', 'Project Created', `Successfully initialized ${formName}`);
    }
    setModalOpen(false);
  };

  // Filter projects
  const filteredProjects = projects.filter(p => {
    const matchesTab = p.status === activeTab;
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Workspace Projects</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage project groups, assets, and branding scopes.</p>
        </div>

        <button
          onClick={openCreateModal}
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition self-start sm:self-auto"
        >
          <FolderPlus className="w-4 h-4" />
          Create Project
        </button>
      </div>

      {/* Tabs and Search Filters */}
      <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
        {/* Active vs Archived */}
        <div className="flex gap-2">
          {(['active', 'archived'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition ${
                activeTab === tab
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/30 dark:hover:bg-slate-900/30'
              }`}
            >
              {tab} Projects
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search projects, brands, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100/50 dark:bg-slate-900/40 text-xs text-slate-800 dark:text-slate-200 rounded-xl pl-9 pr-4 py-2.5 border border-slate-200/80 dark:border-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Project Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/40 dark:border-slate-900 flex flex-col items-center justify-center">
          <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 mb-4">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">No projects found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
            We couldn&apos;t find any {activeTab} projects matching your search. Create one to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <motion.div
              layout
              key={proj.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between h-[230px]"
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-200/20">
                    {proj.brandName}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => openEditModal(proj)}
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-700 dark:hover:text-slate-200 transition"
                      title="Edit project"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    {proj.status === 'active' && (
                      <button
                        onClick={() => {
                          archiveProject(proj.id);
                          addToast('success', 'Project Archived', `${proj.name} moved to archives.`);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-700 dark:hover:text-slate-200 transition"
                        title="Archive project"
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteProject(proj.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition"
                      title="Delete project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mt-3 line-clamp-1">
                  {proj.name}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-550 mt-1.5 line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              {/* Bottom footer: Progress bar, tags */}
              <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                {/* Progress bar */}
                <div className="mb-3">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                    <span>Task Progress</span>
                    <span className="font-semibold">{proj.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 transition-all duration-500"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </div>

                {/* Tags and Activate link */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 overflow-hidden shrink min-w-0">
                    {proj.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[9px] font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0">
                        <Tag className="w-2 h-2 text-slate-400" />
                        {t}
                      </span>
                    ))}
                    {proj.tags.length > 2 && (
                      <span className="text-[9px] text-slate-400 self-center shrink-0">+{proj.tags.length - 2}</span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setActiveProject(proj);
                      addToast('success', 'Active Scope Set', `${proj.name} is now the primary project.`);
                    }}
                    className="flex items-center gap-1 text-[10px] font-bold text-indigo-500 dark:text-indigo-400 hover:text-indigo-400 transition hover:underline shrink-0"
                  >
                    Select Scope
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal Dialog */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-panel w-full max-w-lg rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4 mb-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {editingProject ? 'Edit Project Settings' : 'Create New Project'}
                </h3>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Project Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    placeholder="e.g. Summer Denim Launch"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Brand Guide</label>
                    <select
                      value={formBrand}
                      onChange={(e) => setFormBrand(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    >
                      {brandStyles.map(b => (
                        <option key={b.id} value={b.name}>{b.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Category</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    >
                      {['Fashion', 'Jewelry', 'Cosmetics', 'Furniture', 'Food', 'Electronics'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Description</label>
                  <textarea
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition resize-none"
                    placeholder="Brief description of project requirements, styles..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formTags}
                    onChange={(e) => setFormTags(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    placeholder="e.g. Linen, Outdoor, Minimalist"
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
