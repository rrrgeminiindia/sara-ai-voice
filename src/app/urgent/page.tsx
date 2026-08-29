'use client';

import { AlertTriangle, Clock, Phone, ExternalLink, Info } from 'lucide-react';
import { urgentMatters } from '@/data/urgent-matters';
import Link from 'next/link';

function SeverityBadge({ severity }: { severity: string }) {
  const styles: Record<string, { bg: string; text: string; label: string }> = {
    critical: { bg: 'bg-status-urgent/15', text: 'text-status-urgent', label: '! CRITICAL' },
    high: { bg: 'bg-status-pending/15', text: 'text-status-pending', label: '△ HIGH' },
    standard: { bg: 'bg-white/10', text: 'text-muted', label: '◎ STANDARD' },
  };
  const s = styles[severity] || styles.standard;
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold ${s.bg} ${s.text}`}>
      {s.label}
    </span>
  );
}

export default function UrgentMattersPage() {
  const sortedMatters = [...urgentMatters].sort((a, b) => {
    const order = { critical: 0, high: 1, standard: 2 };
    return (order[a.severity] ?? 2) - (order[b.severity] ?? 2);
  });

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Active Critical Matters</h1>
          <p className="page-subtitle">Prioritized queue requiring immediate attorney review.</p>
        </div>
        <button className="px-4 py-2 border border-border-custom rounded-lg text-sm font-medium text-charcoal hover:bg-white/5 hover:border-cyan/20 transition-all duration-200">
          Filter
        </button>
      </div>

      {/* Matter Cards */}
      <div className="space-y-4">
        {sortedMatters.map((matter) => {
          const borderColor = matter.severity === 'critical'
            ? 'border-l-status-urgent'
            : matter.severity === 'high'
            ? 'border-l-status-pending'
            : 'border-l-white/20';

          return (
            <div key={matter.id} className={`card p-0 overflow-hidden border-l-4 ${borderColor}`}>
              <div className="flex flex-col lg:flex-row">
                {/* Left: Content */}
                <div className="flex-1 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <SeverityBadge severity={matter.severity} />
                    <span className="text-sm text-muted">{matter.category}</span>
                  </div>
                  <h2 className="text-xl font-bold text-charcoal mb-2">{matter.property}</h2>
                  <p className="text-sm text-charcoal mb-1">
                    <strong>{matter.issue}:</strong> {matter.description}
                  </p>
                </div>

                {/* Right: Metadata + Action */}
                <div className="lg:w-[260px] bg-surface-low/50 p-6 flex flex-col gap-3 border-l border-border-custom">
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Clock size={14} />
                    <span>Time</span>
                    <span className={`ml-auto font-medium ${matter.severity === 'critical' ? 'text-status-urgent' : 'text-charcoal'}`}>
                      {matter.timeSinceCall}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Phone size={14} />
                    <span>Caller</span>
                    <span className="ml-auto font-medium text-charcoal">{matter.callerPhone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <ExternalLink size={14} />
                    <span>Status</span>
                    <span className="ml-auto font-medium text-charcoal">{matter.callbackStatus}</span>
                  </div>
                  <Link
                    href={`/calls/${matter.callId}`}
                    className={`mt-2 w-full py-2.5 rounded-lg text-sm font-medium text-center transition-colors flex items-center justify-center gap-2 ${
                      matter.severity === 'critical'
                        ? 'bg-cyan text-page hover:bg-cyan/80 shadow-glow-cyan'
                        : 'border border-border-custom text-charcoal hover:bg-white/10'
                    }`}
                  >
                    View Intake →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="mt-8 flex items-start gap-2 text-xs text-muted bg-white/5 rounded-lg p-4 border border-border-custom">
        <Info size={16} className="flex-shrink-0 mt-0.5" />
        <p>Sara marks matters urgent based on caller-provided information; this does not guarantee attorney availability.</p>
      </div>
    </div>
  );
}
