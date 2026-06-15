'use client';

import { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const activityData = [
  { month: 'Jan', images: 45, videos: 3 },
  { month: 'Feb', images: 80, videos: 5 },
  { month: 'Mar', images: 120, videos: 8 },
  { month: 'Apr', images: 190, videos: 11 },
  { month: 'May', images: 220, videos: 13 },
  { month: 'Jun', images: 248, videos: 14 }
];

const categoryData = [
  { name: 'Fashion', value: 95, color: '#6366f1' },
  { name: 'Jewelry', value: 64, color: '#ec4899' },
  { name: 'Cosmetics', value: 72, color: '#10b981' },
  { name: 'Furniture', value: 25, color: '#f59e0b' },
  { name: 'Electronics', value: 12, color: '#06b6d4' }
];

export default function AnalyticsCharts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
        <div className="lg:col-span-2 h-80 rounded-2xl bg-slate-100 dark:bg-slate-900/60" />
        <div className="h-80 rounded-2xl bg-slate-100 dark:bg-slate-900/60" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Activity Chart */}
      <div className="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Generation Activity</h3>
          <p className="text-xs text-slate-400 mt-1">Monthly comparison of generated images and videos</p>
        </div>
        <div className="h-64 w-full mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorImages" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorVideos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.08)" />
              <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" />
              <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(15, 23, 42, 0.95)', 
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '11px'
                }} 
              />
              <Area type="monotone" dataKey="images" name="Images" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorImages)" />
              <Area type="monotone" dataKey="videos" name="Videos" stroke="#a855f7" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVideos)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Categories Chart */}
      <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Category Insights</h3>
          <p className="text-xs text-slate-400 mt-1">Distribution of assets across product types</p>
        </div>
        <div className="h-64 w-full mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(148, 163, 184, 0.08)" />
              <XAxis type="number" fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(15, 23, 42, 0.95)', 
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '11px'
                }} 
              />
              <Bar dataKey="value" name="Assets" radius={[0, 4, 4, 0]} barSize={14}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
