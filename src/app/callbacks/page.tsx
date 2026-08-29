'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Search } from 'lucide-react';
import { callbacks as initialCallbacks } from '@/data/callbacks';
import { formatTime, formatDate, getTimeSince } from '@/lib/utils';
import Link from 'next/link';
import type { Callback } from '@/lib/types';

export default function CallbacksPage() {
  const [callbackData, setCallbackData] = useState<Callback[]>(initialCallbacks);
  const [showModal, setShowModal] = useState(false);
  const [selectedCb, setSelectedCb] = useState<Callback | null>(null);

  const pending = callbackData.filter((cb) => cb.status === 'pending');
  const urgent = pending.filter((cb) => cb.priority === 'urgent');
  const completedToday = callbackData.filter((cb) => cb.status === 'completed');

  // Sort: urgent first, then by oldest
  const sortedPending = [...pending].sort((a, b) => {
    if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
    if (a.priority !== 'urgent' && b.priority === 'urgent') return 1;
    return new Date(a.requestedAt).getTime() - new Date(b.requestedAt).getTime();
  });

  const handleMarkComplete = (cb: Callback) => {
    setSelectedCb(cb);
    setShowModal(true);
  };

  const confirmComplete = () => {
    if (!selectedCb) return;
    setCallbackData((prev) =>
      prev.map((cb) =>
        cb.id === selectedCb.id
          ? { ...cb, status: 'completed' as const, completedAt: new Date().toISOString() }
          : cb
      )
    );
    setShowModal(false);
    setSelectedCb(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Callbacks Management</h1>
          <p className="page-subtitle">Review and action outstanding client inquiries.</p>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted/60" />
          <input
            type="text"
            placeholder="Search callbacks..."
            className="w-56 h-9 pl-9 pr-4 bg-surface-low rounded-lg border border-border-custom text-sm placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-cyan/30"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card p-5 border-l-4 border-l-status-pending">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-charcoal">Pending</span>
            <Clock size={18} className="text-status-pending" />
          </div>
          <span className="text-3xl font-bold text-charcoal">{pending.length}</span>
          <p className="text-xs text-muted mt-1">↑ 3 added in last hour</p>
        </div>
        <div className="card p-5 border-l-4 border-l-status-urgent">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-status-urgent">Urgent Matters</span>
            <AlertTriangle size={18} className="text-status-urgent" />
          </div>
          <span className="text-3xl font-bold text-status-urgent">{urgent.length}</span>
          <p className="text-xs text-status-urgent mt-1">Require immediate attention</p>
        </div>
        <div className="card p-5 border-l-4 border-l-status-complete">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-charcoal">Completed Today</span>
            <CheckCircle size={18} className="text-status-complete" />
          </div>
          <span className="text-3xl font-bold text-charcoal">{completedToday.length}</span>
          <p className="text-xs text-muted mt-1">↗ +15% vs yesterday</p>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-custom">
          <h2 className="text-lg font-semibold text-charcoal">Active Callbacks</h2>
          <button className="text-sm text-muted hover:text-charcoal transition-colors">Filter</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-custom bg-surface-low/50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Client Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Matter Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Wait Time</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom">
              {sortedPending.map((cb) => (
                <tr
                  key={cb.id}
                  className={`hover:bg-white/[0.03] transition-colors duration-200 ${cb.priority === 'urgent' ? 'border-l-4 border-l-status-urgent' : ''}`}
                >
                  <td className="px-6 py-4">
                    {cb.priority === 'urgent' ? (
                      <AlertTriangle size={18} className="text-status-urgent" />
                    ) : (
                      <Clock size={18} className="text-muted/60" />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-charcoal">{cb.clientName}</p>
                    <p className="text-xs text-muted">{cb.clientPhone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white/10 text-charcoal border border-border-custom">
                      {cb.matterCategory}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${cb.priority === 'urgent' ? 'text-status-urgent' : 'text-charcoal'}`}>
                      {getTimeSince(cb.requestedAt)}
                    </span>
                    <p className="text-xs text-muted">Today, {formatTime(cb.requestedAt)}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/calls/${cb.callId}`}
                        className="px-3 py-1.5 border border-border-custom rounded-md text-xs font-medium text-charcoal hover:bg-white/5 transition-colors"
                      >
                        View Intake
                      </Link>
                      <button
                        onClick={() => handleMarkComplete(cb)}
                        className="px-3 py-1.5 bg-cyan text-page rounded-md text-xs font-medium hover:bg-cyan/80 transition-colors flex items-center gap-1 shadow-glow-cyan"
                      >
                        <CheckCircle size={12} /> Mark Complete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-border-custom text-sm text-muted">
          Showing {sortedPending.length} of {pending.length} pending callbacks
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && selectedCb && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-xl shadow-xl max-w-md w-full p-6 border border-border-custom">
            <h3 className="text-lg font-semibold text-charcoal mb-2">Mark callback complete?</h3>
            <p className="text-sm text-muted mb-6">
              You are about to mark the callback for <strong>{selectedCb.clientName}</strong> ({selectedCb.matterCategory}) as completed. This action indicates the attorney has returned the call.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-border-custom rounded-lg text-sm font-medium text-charcoal hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmComplete}
                className="px-4 py-2 bg-status-complete text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Confirm Complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
