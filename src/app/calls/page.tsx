'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { calls } from '@/data/calls';
import { formatTime, formatDate, formatDuration } from '@/lib/utils';
import Link from 'next/link';

function StatusBadge({ variant, label }: { variant: string; label: string }) {
  const styles: Record<string, string> = {
    urgent: 'bg-status-urgent/10 text-status-urgent border-status-urgent/20',
    pending: 'bg-status-pending/10 text-status-pending border-status-pending/20',
    completed: 'bg-status-complete/10 text-status-complete border-status-complete/20',
    normal: 'bg-white/5 text-muted border-white/10',
    new: 'bg-cyan/10 text-cyan border-cyan/20',
    existing: 'bg-white/5 text-muted border-white/10',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${styles[variant] || styles.normal}`}>
      {label}
    </span>
  );
}

export default function CallsPage() {
  const [dateFilter, setDateFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [callbackFilter, setCallbackFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCalls = calls.filter((call) => {
    if (priorityFilter !== 'all' && call.priority !== priorityFilter) return false;
    if (clientFilter !== 'all' && call.clientStatus !== clientFilter) return false;
    if (callbackFilter === 'pending' && call.callback.status !== 'pending') return false;
    if (callbackFilter === 'completed' && call.callback.status !== 'completed') return false;
    if (callbackFilter === 'none' && call.callback.requested) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        call.callerName.toLowerCase().includes(q) ||
        call.callerPhone.includes(q) ||
        call.matter.issue.toLowerCase().includes(q) ||
        call.matter.type.toLowerCase().includes(q)
      );
    }
    return true;
  }).sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="page-title">Inbound Calls</h1>
        <p className="page-subtitle">Comprehensive log of all interactions handled by Sara AI.</p>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted/60" />
            <input
              type="text"
              placeholder="Search caller, phone, issue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-4 bg-surface-low rounded-lg border border-border-custom text-sm placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/40 transition-all"
            />
          </div>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30 cursor-pointer"
          >
            <option value="all">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <select
            value={clientFilter}
            onChange={(e) => setClientFilter(e.target.value)}
            className="h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30 cursor-pointer"
          >
            <option value="all">All Clients</option>
            <option value="new">New Clients</option>
            <option value="existing">Existing Clients</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30 cursor-pointer"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="normal">Normal</option>
          </select>
          <select
            value={callbackFilter}
            onChange={(e) => setCallbackFilter(e.target.value)}
            className="h-9 px-3 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-cyan/30 cursor-pointer"
          >
            <option value="all">All Callbacks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="none">No Callback</option>
          </select>
        </div>
      </div>

      {/* Calls Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-custom bg-surface-low/50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Time</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Caller Info</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Client Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Case / Issue</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Callback</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom">
              {filteredCalls.map((call) => (
                <tr key={call.id} className="hover:bg-white/[0.03] transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-charcoal">{formatTime(call.dateTime)}</div>
                    <div className="text-xs text-muted">{formatDate(call.dateTime)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <Link href={`/calls/${call.id}`} className="text-sm font-semibold text-cyan hover:text-cyan/80 transition-colors">
                      {call.callerName}
                    </Link>
                    <div className="text-xs text-muted">{call.callerPhone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge variant={call.clientStatus} label={call.clientStatus === 'new' ? 'New Client' : 'Existing'} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-charcoal">{call.matter.type}</div>
                    <div className="text-xs text-muted max-w-[200px] truncate">{call.matter.issue}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge variant={call.priority} label={call.priority === 'urgent' ? 'Urgent' : 'Normal'} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${call.callback.status === 'pending' ? 'bg-status-pending' : call.callback.status === 'completed' ? 'bg-status-complete' : 'bg-white/20'}`}></span>
                      <span className="text-sm text-muted capitalize">{call.callback.status === 'none' ? '—' : call.callback.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-muted">
                      {formatDuration(call.duration)}<br />{call.language}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-border-custom flex items-center justify-between text-sm text-muted">
          <span>Showing 1 to {filteredCalls.length} of {filteredCalls.length} results</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-border-custom hover:bg-white/5 transition-colors" disabled>Previous</button>
            <button className="px-3 py-1 rounded border border-border-custom hover:bg-white/5 transition-colors" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
