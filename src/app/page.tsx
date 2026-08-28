'use client';

import { Phone, AlertTriangle, PhoneForwarded, UserPlus, Users, Clock } from 'lucide-react';
import { calls } from '@/data/calls';
import { callbacks } from '@/data/callbacks';
import { urgentMatters } from '@/data/urgent-matters';
import { clients } from '@/data/clients';
import { formatDuration, formatTime } from '@/lib/utils';
import Link from 'next/link';

// KPI Card Component
function KPICard({ title, value, icon: Icon, accent }: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  accent?: string;
}) {
  return (
    <div className="card p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${accent || 'text-muted'}`}>{title}</span>
        <Icon size={18} className={accent || 'text-gray-400'} />
      </div>
      <span className={`text-3xl font-bold ${accent || 'text-charcoal'}`}>{value}</span>
    </div>
  );
}

// Status Badge Component
function StatusBadge({ variant, label }: { variant: string; label: string }) {
  const styles: Record<string, string> = {
    urgent: 'bg-red-50 text-status-urgent border-red-200',
    pending: 'bg-amber-50 text-status-pending border-amber-200',
    completed: 'bg-green-50 text-status-complete border-green-200',
    normal: 'bg-gray-50 text-gray-600 border-gray-200',
    new: 'bg-blue-50 text-blue-700 border-blue-200',
    existing: 'bg-gray-50 text-gray-600 border-gray-200',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${styles[variant] || styles.normal}`}>
      {label}
    </span>
  );
}

export default function OverviewPage() {
  const totalCalls = calls.length;
  const urgentCount = urgentMatters.length;
  const pendingCallbacks = callbacks.filter(cb => cb.status === 'pending').length;
  const newClients = calls.filter(c => c.clientStatus === 'new').length;
  const existingClients = clients.length;
  const avgDuration = Math.round(calls.reduce((sum, c) => sum + c.duration, 0) / calls.length);
  const recentCalls = [...calls].sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()).slice(0, 6);
  const pendingCbs = callbacks.filter(cb => cb.status === 'pending').slice(0, 4);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="page-title">Overview</h1>
        <p className="page-subtitle">Good morning, here is a summary of firm activity.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <KPICard title="Total Calls" value={totalCalls} icon={Phone} />
        <KPICard title="Urgent Matters" value={urgentCount} icon={AlertTriangle} accent="text-status-urgent" />
        <KPICard title="Callbacks" value={pendingCallbacks} icon={PhoneForwarded} accent="text-navy" />
        <KPICard title="New Clients" value={newClients} icon={UserPlus} />
        <KPICard title="Existing Clients" value={existingClients} icon={Users} />
        <KPICard title="Avg Duration" value={formatDuration(avgDuration)} icon={Clock} />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Recent Calls */}
        <div className="lg:col-span-2">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-custom">
              <h2 className="text-lg font-semibold text-charcoal">Recent Calls</h2>
              <Link href="/calls" className="text-sm font-medium text-navy hover:text-navy-dark transition-colors">
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border-custom">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Caller</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Matter</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Callback</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom">
                  {recentCalls.map((call) => (
                    <tr
                      key={call.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => window.location.href = `/calls/${call.id}`}
                    >
                      <td className="px-6 py-4 text-sm text-muted whitespace-nowrap">{formatTime(call.dateTime)}</td>
                      <td className="px-6 py-4 text-sm font-medium text-charcoal">{call.callerName}</td>
                      <td className="px-6 py-4 text-sm text-muted">{call.matter.type}</td>
                      <td className="px-6 py-4">
                        <StatusBadge variant={call.priority} label={call.priority === 'urgent' ? 'Urgent' : 'Normal'} />
                      </td>
                      <td className="px-6 py-4 text-sm text-muted">{call.callback.requested ? 'Yes' : 'No'}</td>
                      <td className="px-6 py-4 text-sm text-muted">{formatDuration(call.duration)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Urgent + Callbacks */}
        <div className="space-y-6">
          {/* Urgent Matters */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-border-custom">
              <h2 className="text-lg font-semibold text-status-urgent flex items-center gap-2">
                <AlertTriangle size={18} />
                Urgent Matters
              </h2>
            </div>
            <div className="divide-y divide-border-custom">
              {urgentMatters.slice(0, 3).map((matter) => (
                <div key={matter.id} className="px-5 py-4">
                  <h3 className="font-semibold text-charcoal text-sm">{matter.property}</h3>
                  <p className="text-sm text-charcoal mt-0.5">{matter.issue}</p>
                  <p className="text-xs text-muted mt-1 line-clamp-2">{matter.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs font-medium text-status-urgent">Due: {matter.timeSinceCall}</span>
                    <Link
                      href={`/calls/${matter.callId}`}
                      className="text-xs font-medium text-navy hover:text-navy-dark transition-colors"
                    >
                      Review Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Callbacks */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-border-custom">
              <h2 className="text-lg font-semibold text-charcoal">Pending Callbacks</h2>
            </div>
            <div className="divide-y divide-border-custom">
              {pendingCbs.map((cb) => (
                <div key={cb.id} className="px-5 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-charcoal">{cb.clientName}</p>
                    <p className="text-xs text-muted">{cb.matterCategory}</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-navy-light flex items-center justify-center hover:bg-navy/10 transition-colors">
                    <Phone size={14} className="text-navy" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
