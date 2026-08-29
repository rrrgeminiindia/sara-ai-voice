'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Phone, Mail, Clock } from 'lucide-react';
import { clients } from '@/data/clients';
import { calls } from '@/data/calls';
import { callbacks } from '@/data/callbacks';
import { getInitials, formatDate, formatTime, formatDuration } from '@/lib/utils';

export default function ClientDetailPage() {
  const params = useParams();
  const client = clients.find((c) => c.id === params.id);
  const [activeTab, setActiveTab] = useState('overview');

  if (!client) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-charcoal">Client not found</h2>
        <Link href="/clients" className="text-cyan mt-4 inline-block hover:underline">← Back to Clients</Link>
      </div>
    );
  }

  const clientCalls = calls.filter((c) => c.callerId === client.id);
  const clientCallbacks = callbacks.filter((cb) => cb.clientId === client.id);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'matters', label: 'Matters' },
    { id: 'calls', label: 'Calls' },
    { id: 'callbacks', label: 'Callbacks' },
  ];

  return (
    <div>
      <Link href="/clients" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-charcoal transition-colors mb-4">
        <ArrowLeft size={16} /> Back to Clients
      </Link>

      {/* Client Header */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan/20 to-violet/20 border border-cyan/10 flex items-center justify-center">
            <span className="text-xl font-bold text-cyan">{getInitials(client.name)}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-charcoal">{client.name}</h1>
            <p className="text-sm text-muted">{client.clientType}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted">
              <span className="flex items-center gap-1"><Phone size={14} /> {client.phone}</span>
              {client.email && <span className="flex items-center gap-1"><Mail size={14} /> {client.email}</span>}
              <span className="flex items-center gap-1"><Clock size={14} /> Last contact: {formatDate(client.latestContact)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border-custom mb-6">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-cyan text-cyan'
                  : 'border-transparent text-muted hover:text-charcoal'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-5">
            <h3 className="font-semibold text-charcoal mb-3">Latest Matter</h3>
            <p className="text-sm text-charcoal font-medium">{client.latestMatter}</p>
            {client.latestMatterDetail && <p className="text-sm text-muted mt-1">{client.latestMatterDetail}</p>}
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-charcoal mb-3">Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted">Total Calls:</span> <span className="font-semibold text-charcoal">{clientCalls.length}</span></div>
              <div><span className="text-muted">Pending Callbacks:</span> <span className="font-semibold text-charcoal">{clientCallbacks.filter(cb => cb.status === 'pending').length}</span></div>
              <div><span className="text-muted">Status:</span> <span className="font-semibold text-status-complete">Active</span></div>
              <div><span className="text-muted">Type:</span> <span className="font-semibold text-charcoal">{client.clientType}</span></div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'matters' && (
        <div className="card p-5">
          <h3 className="font-semibold text-charcoal mb-4">Client Matters</h3>
          <div className="space-y-3">
            {clientCalls.map((call) => (
              <div key={call.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-border-custom">
                <div>
                  <p className="text-sm font-medium text-charcoal">{call.matter.type}</p>
                  <p className="text-xs text-muted">{call.matter.issue}</p>
                </div>
                <Link href={`/calls/${call.id}`} className="text-xs text-cyan font-medium hover:underline">View</Link>
              </div>
            ))}
            {clientCalls.length === 0 && <p className="text-sm text-muted">No matters found.</p>}
          </div>
        </div>
      )}

      {activeTab === 'calls' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-custom bg-surface-low/50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Matter</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom">
              {clientCalls.map((call) => (
                <tr key={call.id} className="hover:bg-white/[0.03] transition-colors duration-200">
                  <td className="px-6 py-3 text-sm text-muted">{formatDate(call.dateTime)}</td>
                  <td className="px-6 py-3 text-sm text-muted">{formatTime(call.dateTime)}</td>
                  <td className="px-6 py-3 text-sm font-medium text-charcoal">{call.matter.type}</td>
                  <td className="px-6 py-3 text-sm text-muted">{formatDuration(call.duration)}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${call.priority === 'urgent' ? 'bg-status-urgent/10 text-status-urgent border-status-urgent/20' : 'bg-white/5 text-muted border-white/10'}`}>
                      {call.priority === 'urgent' ? 'Urgent' : 'Normal'}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <Link href={`/calls/${call.id}`} className="text-xs text-cyan font-medium hover:underline">Details</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'callbacks' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-custom bg-surface-low/50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Requested</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Preferred Time</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom">
              {clientCallbacks.map((cb) => (
                <tr key={cb.id} className="hover:bg-white/[0.03] transition-colors duration-200">
                  <td className="px-6 py-3 text-sm text-muted">{formatDate(cb.requestedAt)}</td>
                  <td className="px-6 py-3 text-sm font-medium text-charcoal">{cb.matterCategory}</td>
                  <td className="px-6 py-3 text-sm text-muted">{cb.preferredTime || '—'}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${cb.status === 'pending' ? 'bg-status-pending/10 text-status-pending border-status-pending/20' : 'bg-status-complete/10 text-status-complete border-status-complete/20'}`}>
                      {cb.status.charAt(0).toUpperCase() + cb.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {clientCallbacks.length === 0 && (
                <tr><td colSpan={4} className="px-6 py-4 text-sm text-muted text-center">No callbacks found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
