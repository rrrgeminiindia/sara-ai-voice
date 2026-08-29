'use client';

import { useState } from 'react';
import { Search, Edit3, Ban, Plus } from 'lucide-react';
import { knowledgeEntries as initialEntries } from '@/data/knowledge-base';
import type { KnowledgeEntry } from '@/lib/types';

export default function KnowledgeBasePage() {
  const [entries, setEntries] = useState<KnowledgeEntry[]>(initialEntries);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // New entry form state
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState<'permanent' | 'temporary'>('permanent');
  const [newCategory, setNewCategory] = useState('Pricing');
  const [newEffective, setNewEffective] = useState('');
  const [newExpiry, setNewExpiry] = useState('');

  const filteredEntries = entries.filter((e) => {
    if (activeFilter === 'active' && e.status !== 'active') return false;
    if (activeFilter === 'permanent' && e.type !== 'permanent') return false;
    if (activeFilter === 'temporary' && e.type !== 'temporary') return false;
    if (activeFilter === 'expired' && e.status !== 'expired') return false;
    if (searchQuery) return e.content.toLowerCase().includes(searchQuery.toLowerCase());
    return true;
  });

  const handleAddEntry = () => {
    if (!newContent.trim()) return;
    const entry: KnowledgeEntry = {
      id: `kb-${Date.now()}`,
      content: newContent,
      type: newType,
      category: newCategory,
      status: 'active',
      effectiveDate: newEffective || new Date().toISOString().split('T')[0],
      expiryDate: newExpiry || undefined,
      addedDate: new Date().toISOString().split('T')[0],
    };
    setEntries((prev) => [entry, ...prev]);
    setNewContent('');
    setNewEffective('');
    setNewExpiry('');
  };

  const handleDeactivate = (id: string) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: 'deactivated' as const } : e))
    );
  };

  const filters = [
    { id: 'all', label: 'All Entries' },
    { id: 'active', label: 'Active' },
    { id: 'temporary', label: 'Temporary' },
  ];

  const categoryColors: Record<string, string> = {
    Pricing: 'bg-status-complete/10 text-status-complete border-status-complete/20',
    Procedure: 'bg-cyan/10 text-cyan border-cyan/20',
    Policy: 'bg-violet/10 text-violet border-violet/20',
    Staffing: 'bg-status-pending/10 text-status-pending border-status-pending/20',
    General: 'bg-white/5 text-muted border-white/10',
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal mb-1">Tell Sara what she should know.</h1>
        <p className="text-sm text-muted">Train your agent with plain-language rules, procedures, and firm knowledge.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: New Entry Form */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-charcoal mb-4">New Entry</h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wider block mb-1.5">
                  Knowledge Content
                </label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="e.g., 'If a client asks about family law consultation fees, inform them the initial consultation is $250.'"
                  className="w-full h-32 px-3 py-2 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wider block mb-1.5">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as 'permanent' | 'temporary')}
                    className="w-full h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30 cursor-pointer"
                  >
                    <option value="permanent">Permanent</option>
                    <option value="temporary">Temporary</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wider block mb-1.5">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30 cursor-pointer"
                  >
                    <option value="Pricing">Pricing</option>
                    <option value="Procedure">Procedure</option>
                    <option value="Policy">Policy</option>
                    <option value="Staffing">Staffing</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wider block mb-1.5">Effective</label>
                  <input
                    type="date"
                    value={newEffective}
                    onChange={(e) => setNewEffective(e.target.value)}
                    className="w-full h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wider block mb-1.5">Expiry (Opt)</label>
                  <input
                    type="date"
                    value={newExpiry}
                    onChange={(e) => setNewExpiry(e.target.value)}
                    className="w-full h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30"
                  />
                </div>
              </div>

              <button
                onClick={handleAddEntry}
                disabled={!newContent.trim()}
                className="w-full py-2.5 bg-cyan text-page rounded-lg text-sm font-medium hover:bg-cyan/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-glow-cyan"
              >
                <Plus size={16} /> Add to Knowledge Base
              </button>
            </div>
          </div>
        </div>

        {/* Right: Entries List */}
        <div className="lg:col-span-3">
          {/* Filter tabs + Search */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex gap-1 bg-white/5 rounded-lg p-1 border border-border-custom">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    activeFilter === f.id
                      ? 'bg-cyan/15 text-cyan shadow-sm'
                      : 'text-muted hover:text-charcoal'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted/60" />
              <input
                type="text"
                placeholder="Search knowledge..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 h-8 pl-8 pr-3 bg-surface-low rounded-lg border border-border-custom text-xs placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-cyan/30"
              />
            </div>
          </div>

          {/* Entries */}
          <div className="space-y-4">
            {filteredEntries.map((entry) => {
              const isExpiredOrDeactivated = entry.status === 'expired' || entry.status === 'deactivated';
              return (
                <div
                  key={entry.id}
                  className={`card p-5 ${isExpiredOrDeactivated ? 'opacity-60' : ''}`}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${categoryColors[entry.category] || categoryColors.General}`}>
                      {entry.category}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                      entry.type === 'permanent' ? 'bg-white/10 text-muted border-white/10' : 'bg-status-pending/10 text-status-pending border-status-pending/20'
                    }`}>
                      {entry.type}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                      entry.status === 'active' ? 'bg-status-complete/10 text-status-complete border-status-complete/20'
                      : entry.status === 'expired' ? 'bg-status-urgent/10 text-status-urgent border-status-urgent/20'
                      : 'bg-white/5 text-muted border-white/10'
                    }`}>
                      {entry.status}
                    </span>

                    {/* Actions */}
                    <div className="ml-auto flex items-center gap-2">
                      <button className="text-xs text-muted hover:text-charcoal flex items-center gap-1 transition-colors">
                        <Edit3 size={12} /> Edit
                      </button>
                      {entry.status === 'active' && (
                        <button
                          onClick={() => handleDeactivate(entry.id)}
                          className="text-xs text-muted hover:text-status-urgent flex items-center gap-1 transition-colors"
                        >
                          <Ban size={12} /> Deactivate
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-charcoal leading-relaxed mb-3">&ldquo;{entry.content}&rdquo;</p>

                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span>Added: {entry.addedDate}</span>
                    <span>Effective: {entry.effectiveDate === entry.addedDate ? 'Immediately' : entry.effectiveDate}</span>
                    {entry.expiryDate && <span>Expired: {entry.expiryDate}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
