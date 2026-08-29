'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, FileText, Phone as PhoneIcon, User, Briefcase, PhoneForwarded, Sparkles } from 'lucide-react';
import { calls } from '@/data/calls';
import { formatDateTime, formatDuration } from '@/lib/utils';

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
    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold border ${styles[variant] || styles.normal}`}>
      {label}
    </span>
  );
}

export default function CallDetailPage() {
  const params = useParams();
  const call = calls.find((c) => c.id === params.id);

  if (!call) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-charcoal">Call not found</h2>
        <Link href="/calls" className="text-cyan mt-4 inline-block hover:underline">← Back to Calls</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Back + Header */}
      <div className="mb-6">
        <Link href="/calls" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-charcoal transition-colors mb-4">
          <ArrowLeft size={16} /> Back to Calls
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge variant={call.priority} label={call.priority === 'urgent' ? '! URGENT' : 'Normal'} />
              <span className="text-sm text-muted flex items-center gap-1">
                <Clock size={14} />
                {formatDateTime(call.dateTime)} · {formatDuration(call.duration)}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-charcoal">Caller: {call.callerName}</h1>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-border-custom rounded-lg text-sm font-medium text-charcoal hover:bg-white/5 hover:border-cyan/20 transition-all duration-200 flex items-center gap-2">
              <FileText size={16} /> Export PDF
            </button>
            <button className="px-4 py-2 bg-cyan text-page rounded-lg text-sm font-medium hover:bg-cyan/80 transition-colors flex items-center gap-2 shadow-glow-cyan">
              <PhoneIcon size={16} /> Transfer to Attorney
            </button>
          </div>
        </div>
      </div>

      {/* Info Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Caller Info */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-charcoal flex items-center gap-2 mb-4">
            <User size={16} className="text-cyan" /> Caller Info
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-muted uppercase tracking-wider">Name</p>
              <p className="text-sm font-medium text-charcoal">{call.callerName}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted uppercase tracking-wider">Phone</p>
              <p className="text-sm font-medium text-charcoal">{call.callerPhone}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted uppercase tracking-wider">Client Status</p>
              <StatusBadge variant={call.clientStatus} label={call.clientStatus === 'new' ? 'New Client' : 'Active Client'} />
            </div>
          </div>
        </div>

        {/* Matter */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-charcoal flex items-center gap-2 mb-4">
            <Briefcase size={16} className="text-cyan" /> Matter
          </h3>
          <div className="space-y-3">
            {call.matter.property && (
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wider">Property</p>
                <p className="text-sm font-medium text-charcoal">{call.matter.property}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-muted uppercase tracking-wider">Issue</p>
              <p className={`text-sm font-medium ${call.priority === 'urgent' ? 'text-status-urgent' : 'text-charcoal'}`}>
                {call.matter.issue}
              </p>
            </div>
            {call.matter.otherParty && (
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wider">Other Party</p>
                <p className="text-sm font-medium text-charcoal">{call.matter.otherParty}</p>
              </div>
            )}
          </div>
        </div>

        {/* Callback */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-charcoal flex items-center gap-2 mb-4">
            <PhoneForwarded size={16} className="text-cyan" /> Callback
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-muted uppercase tracking-wider">Requested</p>
              <p className="text-sm font-medium text-charcoal">{call.callback.requested ? 'Yes' : 'No'}</p>
            </div>
            {call.callback.preferredTime && (
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wider">Preferred Time</p>
                <p className="text-sm font-medium text-charcoal">{call.callback.preferredTime}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-muted uppercase tracking-wider">Status</p>
              <StatusBadge
                variant={call.callback.status === 'pending' ? 'pending' : call.callback.status === 'completed' ? 'completed' : 'normal'}
                label={call.callback.status === 'none' ? 'Not Requested' : call.callback.status.charAt(0).toUpperCase() + call.callback.status.slice(1)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Transcript + AI Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transcript */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-charcoal mb-6">Transcript</h2>
            <div className="space-y-5">
              {call.transcript.map((entry, i) => (
                <div key={i} className={`flex gap-3 ${entry.speaker === 'caller' ? 'flex-row-reverse' : ''}`}>
                  {/* Avatar */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    entry.speaker === 'sara' ? 'bg-gradient-to-br from-cyan to-violet shadow-glow-cyan' : 'bg-white/15'
                  }`}>
                    <span className="text-xs font-bold text-white">
                      {entry.speaker === 'sara' ? 'S' : call.callerName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className={`max-w-[75%] ${entry.speaker === 'caller' ? 'text-right' : ''}`}>
                    <div className={`flex items-center gap-2 mb-1 ${entry.speaker === 'caller' ? 'justify-end' : ''}`}>
                      <span className="text-sm font-semibold text-charcoal">
                        {entry.speaker === 'sara' ? 'Sara AI' : call.callerName}
                      </span>
                      <span className="text-xs text-muted">{entry.timestamp}</span>
                    </div>
                    <div className={`p-3.5 rounded-xl text-sm leading-relaxed ${
                      entry.speaker === 'sara'
                        ? 'bg-white/5 text-charcoal rounded-tl-sm'
                        : 'bg-cyan/15 text-charcoal rounded-tr-sm border border-cyan/10'
                    }`}>
                      {entry.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Summary */}
        <div>
          <div className="card p-5 border-l-4 border-l-cyan">
            <h3 className="text-base font-semibold text-charcoal flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-cyan" /> AI Summary
            </h3>
            <p className="text-xs text-muted mb-4">Generated from call transcript</p>
            <div className="text-sm text-charcoal leading-relaxed whitespace-pre-line">
              {call.aiSummary}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
