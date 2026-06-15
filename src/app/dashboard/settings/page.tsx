'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { 
  Settings, 
  Bell, 
  Moon, 
  Globe, 
  Lock, 
  ShieldAlert, 
  Key, 
  Check, 
  HelpCircle 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const { theme, toggleTheme, addToast } = useStore();
  const [activeSubTab, setActiveSubTab] = useState<'general' | 'notifications' | 'theme' | 'security'>('general');

  const [workspaceName, setWorkspaceName] = useState('Aura Premium Studios');
  const [emailAlerts, setEmailAlerts] = useState({
    generations: true,
    invites: true,
    billing: false
  });

  const handleSaveSettings = () => {
    addToast('success', 'Settings Saved', 'Workspace configuration parameters updated.');
  };

  const tabs = [
    { id: 'general', label: 'General Info', icon: Settings },
    { id: 'notifications', label: 'Email Alerts', icon: Bell },
    { id: 'theme', label: 'Design Theme', icon: Moon },
    { id: 'security', label: 'API & Security', icon: Lock }
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Workspace Configuration</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Adjust visual styles, security API access keys, and email notifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
        
        {/* Left: Settings tabs (Span 1) */}
        <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible shrink-0 h-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 transition text-left cursor-pointer ${
                  activeSubTab === tab.id
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/30'
                }`}
              >
                <Icon className="w-4 h-4 text-slate-400" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right: Active Tab Config panel (Span 3) */}
        <div className="md:col-span-3 glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[350px]">
          <div>
            {/* GENERAL TAB */}
            {activeSubTab === 'general' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-top-1 duration-150">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">General Workspace Info</h3>
                
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Workspace Alias Name</label>
                    <input
                      type="text"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Shared Workspace URL</label>
                    <div className="flex">
                      <span className="bg-slate-100 dark:bg-slate-900 border border-r-0 border-slate-200 dark:border-slate-800 text-slate-400 rounded-l-xl px-3 py-2.5 text-xs font-mono select-none flex items-center">
                        brandvision.ai/teams/
                      </span>
                      <input
                        type="text"
                        defaultValue="aura-premium"
                        className="flex-1 min-w-0 bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-r-xl px-3 py-2.5 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeSubTab === 'notifications' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-top-1 duration-150">
                <h3 className="text-sm font-semibold text-slate-855 dark:text-slate-200">Alert Notifications</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <input
                      id="n1"
                      type="checkbox"
                      checked={emailAlerts.generations}
                      onChange={(e) => setEmailAlerts({...emailAlerts, generations: e.target.checked})}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <label htmlFor="n1" className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
                      <span className="font-semibold text-slate-900 dark:text-white block">AI Generation Updates</span>
                      Send email summaries when large video animation renders complete.
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="n2"
                      type="checkbox"
                      checked={emailAlerts.invites}
                      onChange={(e) => setEmailAlerts({...emailAlerts, invites: e.target.checked})}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <label htmlFor="n2" className="text-xs text-slate-707 dark:text-slate-355 leading-normal">
                      <span className="font-semibold text-slate-900 dark:text-white block">Workspace Invites</span>
                      Alert me when new team collaborators accept email invites.
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="n3"
                      type="checkbox"
                      checked={emailAlerts.billing}
                      onChange={(e) => setEmailAlerts({...emailAlerts, billing: e.target.checked})}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <label htmlFor="n3" className="text-xs text-slate-707 dark:text-slate-355 leading-normal">
                      <span className="font-semibold text-slate-900 dark:text-white block">Billing & Usage Reports</span>
                      Receive monthly usage reports and quota billing summaries.
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* DESIGN THEME TAB */}
            {activeSubTab === 'theme' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-top-1 duration-150">
                <h3 className="text-sm font-semibold text-slate-855 dark:text-slate-200">Aesthetic Design Theme</h3>
                
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <button
                    onClick={() => {
                      if (theme !== 'light') toggleTheme();
                    }}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition ${
                      theme === 'light'
                        ? 'border-indigo-500 bg-indigo-500/5 text-indigo-600'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100/50'
                    }`}
                  >
                    <span className="block font-bold text-xs">Light Theme</span>
                    <span className="text-[10px] text-slate-400 mt-1 block">Classic bright workspace</span>
                  </button>
                  <button
                    onClick={() => {
                      if (theme !== 'dark') toggleTheme();
                    }}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition ${
                      theme === 'dark'
                        ? 'border-indigo-500 bg-indigo-500/5 text-indigo-400'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-800/20'
                    }`}
                  >
                    <span className="block font-bold text-xs">Dark Theme</span>
                    <span className="text-[10px] text-slate-400 mt-1 block">Luxury neon dark UI</span>
                  </button>
                </div>
              </div>
            )}

            {/* SECURITY TAB */}
            {activeSubTab === 'security' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-top-1 duration-150">
                <h3 className="text-sm font-semibold text-slate-855 dark:text-slate-200">API Access & Keys</h3>
                
                <div className="space-y-4">
                  <div className="p-4 bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800 rounded-2xl">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <Key className="w-4 h-4 text-indigo-500" />
                        <span className="text-xs font-semibold text-slate-900 dark:text-white">Workspace Token</span>
                      </div>
                      <span className="text-[8px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10 uppercase">
                        Active
                      </span>
                    </div>
                    <code className="text-[10px] font-mono text-slate-655 dark:text-slate-300 block break-all bg-slate-200/30 dark:bg-slate-900/60 p-2 rounded border border-slate-200/10 mt-2">
                      bv_live_45a7b8e9f0c12d3e4f5a6b7c8d9e0f
                    </code>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToast('info', 'Token Generation', 'Regenerating API tokens is disabled in mock demo mode.')}
                    className="border border-slate-200 dark:border-slate-805 hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer"
                  >
                    Roll Secret Key
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleSaveSettings}
            className="w-fit bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2 px-5 text-xs font-semibold cursor-pointer shadow-md shadow-indigo-500/10 hover:scale-[1.01] active:scale-[0.99] transition mt-8 self-end"
          >
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}
