'use client';

import { useState } from 'react';
import { useStore } from '@/store';
import { TeamMember } from '@/types';
import { 
  Users, 
  Plus, 
  Trash2, 
  X, 
  Mail, 
  Shield, 
  Loader2,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeamPage() {
  const { team, inviteMember, removeMember, updateMemberRole, addToast } = useStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<TeamMember['role']>('Editor');
  const [loading, setLoading] = useState(false);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) {
      addToast('error', 'Validation Error', 'All fields are required.');
      return;
    }

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      inviteMember(formName, formEmail, formRole);
      addToast('success', 'Invitation Sent', `Sent a workspace access email to ${formEmail}`);
      setLoading(false);
      setModalOpen(false);
      setFormName('');
      setFormEmail('');
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Workspace Team</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage roles, invite collaborators, and check active designers.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      {/* Team grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => (
          <motion.div
            layout
            key={member.id}
            className="glass-card rounded-3xl p-5 border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              {/* User Identity */}
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  className="w-12 h-12 rounded-full border border-indigo-500/20 object-cover shadow-sm"
                />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                  <span className="text-[10px] text-slate-400 truncate block max-w-[150px]">{member.email}</span>
                </div>
              </div>

              {/* Status flag */}
              {member.status === 'active' ? (
                <span className="text-[8px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Active
                </span>
              ) : (
                <span className="text-[8px] font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/10 flex items-center gap-1">
                  <Clock className="w-3 h-3 animate-pulse" />
                  Invited
                </span>
              )}
            </div>

            {/* Actions & Role management */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
              <div className="flex items-center gap-1.5 text-xs text-slate-655 dark:text-slate-400">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                
                {member.role === 'Owner' ? (
                  <span className="font-semibold text-slate-800 dark:text-white">Workspace Owner</span>
                ) : (
                  <select
                    value={member.role}
                    onChange={(e) => {
                      updateMemberRole(member.id, e.target.value as TeamMember['role']);
                      addToast('success', 'Role Updated', `Changed role for ${member.name} to ${e.target.value}`);
                    }}
                    className="bg-transparent border-none focus:ring-0 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer focus:outline-none"
                  >
                    {['Admin', 'Editor', 'Viewer'].map((role) => (
                      <option key={role} value={role} className="dark:bg-slate-900">{role}</option>
                    ))}
                  </select>
                )}
              </div>

              {member.role !== 'Owner' && (
                <button
                  onClick={() => {
                    removeMember(member.id);
                    addToast('success', 'Collaborator Removed', `Successfully deleted user from workspace.`);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition cursor-pointer"
                  title="Remove collaborator"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Invite Modal form */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-panel w-full max-w-md rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 z-10 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4 mb-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Users className="w-4.5 h-4.5 text-indigo-500" />
                  Invite Workspace Collaborator
                </h3>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="text-slate-400 hover:text-slate-655 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleInvite} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-550 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                    placeholder="Marcus Aurelius"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-550 mb-1.5">Email Address *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                      placeholder="marcus@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-550 mb-1.5">Role Permission</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value as TeamMember['role'])}
                    className="w-full bg-slate-100/50 dark:bg-slate-950/40 text-xs text-slate-800 dark:text-slate-200 border border-slate-200/85 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 transition"
                  >
                    {['Admin', 'Editor', 'Viewer'].map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="border border-slate-200 dark:border-slate-800 hover:bg-slate-100/40 dark:hover:bg-slate-900 text-slate-655 rounded-xl px-4 py-2.5 text-xs font-semibold transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2.5 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Inviting...
                      </>
                    ) : (
                      'Send Invite'
                    )}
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
