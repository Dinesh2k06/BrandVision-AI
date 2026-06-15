'use client';

import { motion } from 'framer-motion';
import { 
  FolderKanban, 
  Sparkles, 
  Video, 
  Bookmark, 
  Palette, 
  Plus, 
  ArrowUpRight, 
  CheckSquare, 
  UploadCloud, 
  Clock,
  ExternalLink
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store';
import AnalyticsCharts from '@/components/dashboard/AnalyticsCharts';
import { useState } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const { profile, projects, assets, promptTemplates, brandStyles, activityLogs, addToast } = useStore();

  const [todoItems, setTodoItems] = useState([
    { id: 1, text: 'Confirm Aura Fashion color rules', done: false },
    { id: 2, text: 'Upload high-res raw watch assets', done: true },
    { id: 3, text: 'Define photography lighting rules for GlowLab', done: false },
    { id: 4, text: 'Export Spring Linen asset renders to marketing', done: false }
  ]);

  const handleToggleTodo = (id: number) => {
    setTodoItems(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
    addToast('success', 'Task Updated', 'Workspace task status updated.');
  };

  const activeProjectsCount = projects.filter(p => p.status === 'active').length;

  const kpiData = [
    {
      title: 'Active Projects',
      value: activeProjectsCount,
      change: '+10%',
      icon: FolderKanban,
      color: 'text-indigo-500 bg-indigo-500/10'
    },
    {
      title: 'Images Generated',
      value: profile.apiUsage.imagesGenerated,
      change: '+18.4%',
      icon: Sparkles,
      color: 'text-emerald-500 bg-emerald-500/10'
    },
    {
      title: 'Videos Generated',
      value: profile.apiUsage.videosGenerated,
      change: '+8.3%',
      icon: Video,
      color: 'text-purple-500 bg-purple-500/10'
    },
    {
      title: 'Saved Prompts',
      value: promptTemplates.length,
      change: '+2',
      icon: Bookmark,
      color: 'text-amber-500 bg-amber-500/10'
    },
    {
      title: 'Active Brands',
      value: brandStyles.length,
      change: 'Stable',
      icon: Palette,
      color: 'text-cyan-500 bg-cyan-500/10'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Welcome back, {profile.name}
          </motion.h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Maintain visual consistency across AI generators for {profile.companyName}.
          </p>
        </div>
        
        {/* Quick studio entry CTA */}
        <button
          onClick={() => router.push('/dashboard/ai-studio')}
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          Enter AI Studio
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiData.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card p-5 rounded-2xl flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{kpi.title}</span>
                <div className={`p-2 rounded-lg shrink-0 ${kpi.color}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl font-bold text-slate-800 dark:text-white leading-none">
                  {kpi.value}
                </span>
                <div className="flex items-center gap-1 mt-1">
                  <span className={`text-[10px] font-semibold ${
                    kpi.change.startsWith('+') ? 'text-emerald-500' : 'text-slate-400'
                  }`}>
                    {kpi.change}
                  </span>
                  <span className="text-[9px] text-slate-400">vs last week</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recharts Analytics Charts */}
      <AnalyticsCharts />

      {/* Quick Actions, Checklist, and Activities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Quick Actions Card */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => router.push('/dashboard/projects')}
              className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800 hover:border-indigo-500/35 hover:bg-indigo-500/5 transition text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-500">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">Create Project</span>
                  <span className="text-[10px] text-slate-400">Set up new campaign details</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </button>

            <button
              onClick={() => router.push('/dashboard/upload')}
              className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800 hover:border-emerald-500/35 hover:bg-emerald-500/5 transition text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                  <UploadCloud className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">Upload Product</span>
                  <span className="text-[10px] text-slate-400">Save raw product transparent assets</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </button>

            <button
              onClick={() => router.push('/dashboard/brand-styles')}
              className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800 hover:border-purple-500/35 hover:bg-purple-500/5 transition text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-500">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">Brand Styles</span>
                  <span className="text-[10px] text-slate-400">Adjust aesthetic guidelines</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </button>
          </div>
        </div>

        {/* Workspace Checklist Card */}
        <div className="glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Workspace Tasks</h3>
            <CheckSquare className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div className="space-y-3.5">
            {todoItems.map((todo) => (
              <div 
                key={todo.id} 
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-100/30 dark:hover:bg-slate-900/30 transition cursor-pointer"
                onClick={() => handleToggleTodo(todo.id)}
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  readOnly
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 bg-transparent text-indigo-600 focus:ring-indigo-500"
                />
                <span className={`text-xs font-medium ${
                  todo.done 
                    ? 'line-through text-slate-400 dark:text-slate-500' 
                    : 'text-slate-700 dark:text-slate-300'
                }`}>
                  {todo.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Recent Activity</h3>
            <Clock className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {activityLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="flex gap-3 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">{log.user}</span>
                    {' '}{log.action}{' '}
                    <span className="font-medium text-slate-800 dark:text-slate-200 underline decoration-indigo-500/20">{log.target}</span>
                  </p>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
