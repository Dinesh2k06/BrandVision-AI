'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { 
  History, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Sparkles, 
  Video, 
  UploadCloud, 
  FolderIcon, 
  Clock 
} from 'lucide-react';

export default function HistoryPage() {
  const { activityLogs, assets, addToast } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'generate':
        return <Sparkles className="w-4 h-4 text-indigo-500" />;
      case 'upload':
        return <UploadCloud className="w-4 h-4 text-emerald-500" />;
      case 'project':
        return <FolderIcon className="w-4 h-4 text-purple-500" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const handleClearHistory = () => {
    addToast('info', 'History Settings', 'Workspace logs clearing is blocked on Pro templates.');
  };

  // Filter activities
  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = 
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.target.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || log.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Workspace History</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Chronological audit trail of image generations, uploads, and guide modifications.
          </p>
        </div>

        <button
          onClick={handleClearHistory}
          className="border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer transition self-start sm:self-auto"
        >
          Clear Logs
        </button>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
        
        {/* Type filters */}
        <div className="flex gap-2">
          {['all', 'generate', 'upload', 'project', 'settings'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                selectedType === type
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/30'
              }`}
            >
              {type === 'all' ? 'All Activity' : type}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search activity logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100/50 dark:bg-slate-900/40 text-xs text-slate-800 dark:text-slate-200 rounded-xl pl-9 pr-4 py-2.5 border border-slate-200/80 dark:border-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Render list of logs */}
      <div className="glass-panel rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
        {filteredLogs.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No logged activities found matching your filters.
          </div>
        ) : (
          <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
            {filteredLogs.map((log, index) => (
              <div 
                key={log.id} 
                className={`flex items-start gap-4 text-xs ${index > 0 ? 'pt-4' : ''}`}
              >
                {/* Left: colored icon */}
                <div className="p-2.5 bg-slate-100 dark:bg-slate-900/60 rounded-xl shrink-0">
                  {getLogIcon(log.type)}
                </div>

                {/* Center: detailed text */}
                <div className="flex-1 min-w-0">
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-white">{log.user}</span>
                    {' '}{log.action}{' '}
                    <span className="font-semibold text-indigo-500 dark:text-indigo-400 underline decoration-indigo-500/10 cursor-pointer">
                      {log.target}
                    </span>
                  </p>
                  <span className="text-[10px] text-slate-400 mt-1 block font-mono">{log.time} • Event ID: {log.id}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
