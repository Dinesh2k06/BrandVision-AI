'use client';

import { useEffect } from 'react';
import { useStore } from '@/store';
import Sidebar from '@/components/shared/Sidebar';
import Navbar from '@/components/shared/Navbar';
import Toaster from '@/components/shared/Toaster';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useStore((state) => state.theme);
  const setTheme = useStore((state) => state.setTheme);
  const sidebarCollapsed = useStore((state) => state.sidebarCollapsed);
  const setSidebarCollapsed = useStore((state) => state.setSidebarCollapsed);

  // Sync theme with document class on mount and theme changes
  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100">
      {/* Toast notifications container */}
      <Toaster />

      {/* Sidebar navigation */}
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />

      {/* Content wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Dynamic spot gradient in the top-right of panel layout */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/3 rounded-full blur-3xl pointer-events-none z-0" />
        
        {/* Header Navbar */}
        <Navbar />

        {/* Dynamic scrollable subpage body */}
        <main className="flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-8 z-10">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
