'use client';

import { clients } from '@/data/clients';
import { calls } from '@/data/calls';
import { callbacks } from '@/data/callbacks';
import { getInitials, formatDate } from '@/lib/utils';
import Link from 'next/link';

function StatusBadge({ variant, label }: { variant: string; label: string }) {
  const styles: Record<string, string> = {
    'Urgent Callback': 'bg-status-urgent/10 text-status-urgent border-status-urgent/20',
    'Pending Review': 'bg-cyan/10 text-cyan border-cyan/20',
    'Resolved': 'bg-white/5 text-muted border-white/10',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold border ${styles[label] || 'bg-white/5 text-muted border-white/10'}`}>
      {label}
    </span>
  );
}

export default function ClientsPage() {
  const clientsWithCounts = clients.map((client) => {
    const clientCalls = calls.filter((c) => c.callerId === client.id);
    const pendingCb = callbacks.find((cb) => cb.clientId === client.id && cb.status === 'pending');
    const hasUrgent = clientCalls.some((c) => c.priority === 'urgent');

    let status = 'Resolved';
    if (pendingCb && hasUrgent) status = 'Urgent Callback';
    else if (pendingCb) status = 'Pending Review';

    return { ...client, callCount: clientCalls.length, status, pendingCb };
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-semibold text-cyan/60 uppercase tracking-wider font-mono">Directory</p>
          <h1 className="page-title">Client Roster</h1>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border-custom rounded-lg text-sm font-medium text-charcoal hover:bg-white/5 hover:border-cyan/20 transition-all duration-200">
            Filter
          </button>
          <button className="px-4 py-2 border border-border-custom rounded-lg text-sm font-medium text-charcoal hover:bg-white/5 hover:border-cyan/20 transition-all duration-200">
            Export
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-custom bg-surface-low/50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Phone</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Latest Matter</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Previous Calls</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan/70 uppercase tracking-wider font-mono">Latest Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom">
              {clientsWithCounts.map((client) => (
                <tr key={client.id} className="hover:bg-white/[0.03] transition-colors duration-200">
                  <td className="px-6 py-4">
                    <Link href={`/clients/${client.id}`} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan/20 to-violet/20 border border-cyan/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-semibold text-cyan">{getInitials(client.name)}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{client.name}</p>
                        <p className="text-xs text-muted">{client.clientType}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted">{client.phone}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-charcoal">{client.latestMatter}</p>
                    {client.latestMatterDetail && (
                      <p className="text-xs text-muted">{client.latestMatterDetail}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-sm font-semibold text-charcoal">
                      {client.callCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge variant={client.status} label={client.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-muted">{formatDate(client.latestContact)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-border-custom text-sm text-muted">
          Showing 1-{clientsWithCounts.length} of {clientsWithCounts.length} clients
        </div>
      </div>
    </div>
  );
}
