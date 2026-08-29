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
    <div className="card card-hover p-5 flex flex-col gap-2 group">
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${accent || 'text-muted'}`}>{title}</span>
        <Icon size={18} className={`${accent || 'text-muted/60'} group-hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.3)] transition-all duration-300`} />
      </div>
      <span className={`text-3xl font-bold font-headline ${accent || 'text-charcoal'}`}>{value}</span>
    </div>
  );
}

// Status Badge Component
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
        <KPICard title="Callbacks" value={pendingCallbacks} icon={PhoneForwarded} accent="text-cyan" />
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
              <h2 className="text-lg font-semibold text-charcoal font-headline">Recent Calls</h2>
              <Link href="/calls" className="text-sm font-medium text-cyan hover:text-cyan-dark hover:underline transition-colors">
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border-custom bg-surface-low/50">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Caller</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Matter</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Callback</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom">
                  {recentCalls.map((call) => (
                    <tr
                      key={call.id}
                      className="hover:bg-white/[0.03] cursor-pointer transition-colors duration-200"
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
          <div className="card overflow-hidden border-status-urgent/20">
            <div className="px-5 py-4 border-b border-border-custom bg-status-urgent/5">
              <h2 className="text-lg font-semibold text-status-urgent flex items-center gap-2 font-headline">
                <AlertTriangle size={18} className="drop-shadow-[0_0_6px_rgba(244,63,94,0.4)]" />
                Urgent Matters
              </h2>
            </div>
            <div className="divide-y divide-border-custom">
              {urgentMatters.slice(0, 3).map((matter) => (
                <div key={matter.id} className="px-5 py-4 hover:bg-white/[0.02] transition-colors duration-200">
                  <h3 className="font-semibold text-charcoal text-sm">{matter.property}</h3>
                  <p className="text-sm text-charcoal/80 mt-0.5">{matter.issue}</p>
                  <p className="text-xs text-muted mt-1 line-clamp-2">{matter.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs font-medium text-status-urgent">Due: {matter.timeSinceCall}</span>
                    <Link
                      href={`/calls/${matter.callId}`}
                      className="text-xs font-medium text-cyan hover:text-cyan/80 hover:underline transition-colors"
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
              <h2 className="text-lg font-semibold text-charcoal font-headline">Pending Callbacks</h2>
            </div>
            <div className="divide-y divide-border-custom">
              {pendingCbs.map((cb) => (
                <div key={cb.id} className="px-5 py-3 flex items-center justify-between hover:bg-white/[0.02] transition-colors duration-200">
                  <div>
                    <p className="text-sm font-medium text-charcoal">{cb.clientName}</p>
                    <p className="text-xs text-muted">{cb.matterCategory}</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-cyan/10 border border-cyan/20 flex items-center justify-center hover:bg-cyan/20 hover:shadow-glow-cyan transition-all duration-300">
                    <Phone size={14} className="text-cyan" />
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
