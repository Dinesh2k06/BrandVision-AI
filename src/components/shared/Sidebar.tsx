'use client';

import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  FolderKanban, 
  UploadCloud, 
  Settings2, 
  Sparkles, 
  Bookmark, 
  Palette, 
  Image, 
  History, 
  Users, 
  User, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { useStore } from '@/store';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const addToast = useStore((state) => state.addToast);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', path: '/dashboard/projects', icon: FolderKanban },
    { name: 'Upload Products', path: '/dashboard/upload', icon: UploadCloud },
    { name: 'Prompt Builder', path: '/dashboard/prompt-builder', icon: Settings2 },
    { name: 'AI Studio', path: '/dashboard/ai-studio', icon: Sparkles },
    { name: 'Prompt Library', path: '/dashboard/prompt-library', icon: Bookmark },
    { name: 'Brand Styles', path: '/dashboard/brand-styles', icon: Palette },
    { name: 'Asset Library', path: '/dashboard/asset-library', icon: Image },
    { name: 'History', path: '/dashboard/history', icon: History },
    { name: 'Team', path: '/dashboard/team', icon: Users },
    { name: 'Profile', path: '/dashboard/profile', icon: User },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const handleLogout = () => {
    addToast('info', 'Logged Out', 'Successfully logged out of your session.');
    router.push('/');
  };

  return (
    <aside 
      className={`glass-panel border-r border-slate-200/80 dark:border-slate-800/80 h-full flex flex-col justify-between transition-all duration-300 relative ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Logo Header */}
      <div>
        <div className={`p-6 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 ${
          collapsed ? 'justify-center' : ''
        }`}>
          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => router.push('/')}
            >
              <img src="/logo.png" alt="BrandVision AI" className="h-8 w-auto object-contain dark:drop-shadow-none drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.65)]" />
            </motion.div>
          )}
          {collapsed && (
            <div 
              className="w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-md cursor-pointer"
              onClick={() => router.push('/')}
            >
              BV
            </div>
          )}
          
          {/* Collapse toggle (only floating on desktop) */}
          <button 
            onClick={onToggle}
            className="absolute -right-3 top-7 w-6 h-6 rounded-full border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 flex items-center justify-center cursor-pointer shadow-sm z-10 hover:scale-105 active:scale-95 transition"
          >
            {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
          </button>
        </div>

        {/* Navigation List */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => router.push(item.path)}
                className={`w-full group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                  isActive 
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 dark:from-indigo-600 dark:to-purple-600 text-white font-semibold shadow-md shadow-indigo-500/20' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active-pill"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-indigo-500 dark:from-indigo-600 dark:to-purple-600 rounded-xl z-0 shadow-lg shadow-indigo-500/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                
                <Icon className={`w-5 h-5 shrink-0 z-10 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400'
                }`} />

                {!collapsed && (
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="z-10 truncate"
                  >
                    {item.name}
                  </motion.span>
                )}

                {/* Collapsed Tooltip */}
                {collapsed && (
                  <div className="absolute left-16 scale-0 group-hover:scale-100 transition-all origin-left bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold px-2 py-1 rounded shadow-md pointer-events-none whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Logout */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Log Out
            </motion.span>
          )}
          {collapsed && (
            <div className="absolute left-16 scale-0 group-hover:scale-100 transition-all origin-left bg-slate-900 text-white text-xs font-semibold px-2 py-1 rounded shadow-md pointer-events-none whitespace-nowrap z-50">
              Log Out
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
