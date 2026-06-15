'use client';

import { useStore } from '@/store';
import { 
  User, 
  Mail, 
  Briefcase, 
  Sparkles, 
  HardDrive, 
  Image as ImageIcon, 
  Video, 
  Award,
  CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  const { profile, addToast } = useStore();

  const handleUpdate = () => {
    addToast('success', 'Profile Saved', 'Successfully updated your profile details.');
  };

  const usageStats = [
    {
      title: 'Images Generated',
      value: profile.apiUsage.imagesGenerated,
      limit: profile.apiUsage.imagesLimit,
      icon: ImageIcon,
      color: 'from-indigo-500 to-indigo-500'
    },
    {
      title: 'Videos Generated',
      value: profile.apiUsage.videosGenerated,
      limit: profile.apiUsage.videosLimit,
      icon: Video,
      color: 'from-purple-500 to-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Profile & Usage Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Review personal info, plan features, and API generation usage metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: profile card info (Span 1) */}
        <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-between text-center min-h-[350px]">
          <div className="w-full space-y-4">
            {/* avatar */}
            <div className="relative inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={profile.avatar} 
                alt={profile.name} 
                className="w-24 h-24 rounded-full border-2 border-indigo-500/30 object-cover shadow-lg mx-auto"
              />
              <span className="absolute bottom-1 right-1 bg-emerald-500 border-2 border-white dark:border-slate-900 w-4 h-4 rounded-full" />
            </div>
            
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{profile.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{profile.email}</p>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full border border-indigo-200/20">
              <Award className="w-3.5 h-3.5" />
              <span>{profile.plan} Member</span>
            </div>
          </div>

          <div className="w-full pt-4 border-t border-slate-205/50 dark:border-slate-800/50 text-left text-xs text-slate-500 dark:text-slate-400 space-y-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Workspace: {profile.companyName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Contact: {profile.email}</span>
            </div>
          </div>
        </div>

        {/* Right column: Form & Usage bars (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Form Card */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Account Metadata</h3>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    defaultValue={profile.name}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Workspace Name</label>
                  <input
                    type="text"
                    defaultValue={profile.companyName}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email Address</label>
                <input
                  type="email"
                  defaultValue={profile.email}
                  disabled
                  className="w-full bg-slate-100/30 dark:bg-slate-950/20 text-slate-400 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3 py-2.5 cursor-not-allowed"
                />
              </div>

              <button
                type="button"
                onClick={handleUpdate}
                className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer"
              >
                Save Details
              </button>
            </form>
          </div>

          {/* Usage Metrics */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Workspace Resource Allocations</h3>
            
            <div className="space-y-6">
              {usageStats.map((stat) => {
                const percent = Math.min(100, Math.floor((stat.value / stat.limit) * 100));
                const Icon = stat.icon;

                return (
                  <div key={stat.title} className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300">
                        <Icon className="w-4.5 h-4.5 text-slate-400" />
                        <span>{stat.title}</span>
                      </div>
                      <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {stat.value} / {stat.limit} ({percent}%)
                      </span>
                    </div>

                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${stat.color} transition-all duration-500`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {/* Storage bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300">
                    <HardDrive className="w-4.5 h-4.5 text-slate-400" />
                    <span>Cloud Storage Used</span>
                  </div>
                  <span className="font-mono font-semibold text-slate-855 dark:text-slate-200">
                    {profile.apiUsage.storageUsed} / {profile.apiUsage.storageLimit}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-450 transition-all duration-500"
                    style={{ width: '9.6%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
