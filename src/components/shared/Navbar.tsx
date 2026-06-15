'use client';

import { Sun, Moon, Search, Bell, Sparkles, LogOut, Settings, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store';
import { useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const theme = useStore((state) => state.theme);
  const toggleTheme = useStore((state) => state.toggleTheme);
  const profile = useStore((state) => state.profile);
  const activeProject = useStore((state) => state.activeProject);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const addToast = useStore((state) => state.addToast);

  const handleLogout = () => {
    addToast('info', 'Logged Out', 'Successfully logged out.');
    router.push('/');
  };

  return (
    <header className="glass-panel border-b border-slate-200/50 dark:border-slate-800/50 h-16 shrink-0 flex items-center justify-between px-6 z-30">
      {/* Left section: Breadcrumb/Active Project */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-full border border-indigo-200/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{profile.plan} Plan</span>
        </div>
        {activeProject && (
          <div className="flex items-center gap-2">
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              Active: {activeProject.name}
            </span>
          </div>
        )}
      </div>

      {/* Right section: Search, Theme, User Profile */}
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="relative w-48 md:w-64 max-w-xs hidden md:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search assets, prompts..."
            className="w-full bg-slate-100/50 dark:bg-slate-900/40 text-xs text-slate-800 dark:text-slate-200 rounded-xl pl-9 pr-4 py-2 border border-slate-200/80 dark:border-slate-800 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500/20 transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Theme Toggler */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => addToast('info', 'No new notifications', 'You are all caught up!')}
          className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition relative"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-slate-200 dark:bg-slate-800" />

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 outline-none cursor-pointer focus:ring-2 focus:ring-indigo-500/20 rounded-full transition"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-8 h-8 rounded-full border border-indigo-500 object-cover shadow-sm"
            />
          </button>

          {dropdownOpen && (
            <>
              {/* Overlay for closing */}
              <div 
                className="fixed inset-0 z-40 cursor-default" 
                onClick={() => setDropdownOpen(false)}
              />
              
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-250">
                <div className="px-4 py-2 border-b border-slate-200/50 dark:border-slate-800/50">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                    {profile.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    {profile.email}
                  </p>
                </div>
                
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push('/dashboard/profile');
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 flex items-center gap-2 transition"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  View Profile
                </button>
                
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push('/dashboard/settings');
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 flex items-center gap-2 transition"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  Workspace Settings
                </button>
                
                <div className="h-px bg-slate-200/50 dark:bg-slate-800/50 my-1" />
                
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    handleLogout();
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
