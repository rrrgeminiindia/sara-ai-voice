'use client';

import { useState, useEffect } from 'react';
import {
  Settings,
  Eye,
  EyeOff,
  Save,
  CheckCircle,
  AlertTriangle,
  Search,
  Phone,
  Database,
  Bot,
  BookOpen,
  Clock,
} from 'lucide-react';

// Provider configuration
const PROVIDERS = [
  {
    id: 'dograh',
    name: 'Dograh',
    description: 'Open-source voice AI platform — orchestrates the entire call pipeline',
    icon: Bot,
    color: 'text-violet',
    bgColor: 'bg-violet/10',
    fields: [
      { key: 'apiUrl', label: 'API URL', placeholder: 'https://app.dograh.com/api', type: 'url' },
      { key: 'apiKey', label: 'API Key', placeholder: 'dgr_...', type: 'secret' },
      { key: 'agentId', label: 'Agent ID', placeholder: 'agent_abc123', type: 'text' },
      { key: 'sipUri', label: 'SIP URI', placeholder: 'sip:sara@sip.dograh.com', type: 'text' },
    ],
  },
  {
    id: 'deepgram',
    name: 'Deepgram',
    description: 'Nova-3 Multilingual — converts caller speech to text in real-time',
    icon: Search,
    color: 'text-status-complete',
    bgColor: 'bg-status-complete/10',
    fields: [
      { key: 'apiKey', label: 'API Key', placeholder: 'Your Deepgram API key', type: 'secret' },
    ],
  },
  {
    id: 'groq',
    name: 'Groq',
    description: "Llama 3.3 70B Versatile — Sara's brain that decides what to say",
    icon: BookOpen,
    color: 'text-status-pending',
    bgColor: 'bg-status-pending/10',
    fields: [
      { key: 'apiKey', label: 'API Key', placeholder: 'gsk_...', type: 'secret' },
    ],
  },
  {
    id: 'rime',
    name: 'Rime',
    description: "Silk (Eva voice) — synthesizes Sara's warm, professional voice",
    icon: Clock,
    color: 'text-status-urgent',
    bgColor: 'bg-status-urgent/10',
    fields: [
      { key: 'apiKey', label: 'API Key', placeholder: 'rk_live_...', type: 'secret' },
    ],
  },
  {
    id: 'vonage',
    name: 'Vonage',
    description: 'Telephony provider — connects real phone numbers to Sara',
    icon: Phone,
    color: 'text-cyan',
    bgColor: 'bg-cyan/10',
    fields: [
      { key: 'apiKey', label: 'API Key', placeholder: 'Your Vonage API key', type: 'secret' },
      { key: 'apiSecret', label: 'API Secret', placeholder: 'Your Vonage API secret', type: 'secret' },
      { key: 'applicationId', label: 'Application ID', placeholder: 'app-uuid-here', type: 'text' },
      { key: 'privateKeyPath', label: 'Private Key Path', placeholder: './private.key', type: 'text' },
      { key: 'phoneNumber', label: 'Phone Number', placeholder: '+13125550100', type: 'text' },
    ],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    description: 'PostgreSQL database — stores calls, clients, transcripts & knowledge base',
    icon: Database,
    color: 'text-status-complete',
    bgColor: 'bg-status-complete/10',
    fields: [
      { key: 'url', label: 'Project URL', placeholder: 'https://your-project.supabase.co', type: 'url' },
      { key: 'anonKey', label: 'Anon (Public) Key', placeholder: 'eyJhbGciOi...', type: 'secret' },
      { key: 'serviceRoleKey', label: 'Service Role Key', placeholder: 'eyJhbGciOi...', type: 'secret' },
    ],
  },
];

const STORAGE_KEY = 'sara_api_settings';

function loadFromStorage(): Record<string, Record<string, string>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveToStorage(data: Record<string, Record<string, string>>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function maskValue(val: string): string {
  if (!val || val.length < 8) return val ? '••••••••' : '';
  return val.slice(0, 4) + '••••' + val.slice(-4);
}

function isConfigured(vals: Record<string, string> | undefined): boolean {
  if (!vals) return false;
  return Object.values(vals).some((v) => v && v.length > 0);
}

export default function SettingsPage() {
  const [values, setValues] = useState<Record<string, Record<string, string>>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ deepgram: true, groq: true });
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [saveMsg, setSaveMsg] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setValues(loadFromStorage());
    setMounted(true);
  }, []);

  const toggleExpand = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }));
  const toggleVisible = (fid: string) => setVisible((p) => ({ ...p, [fid]: !p[fid] }));

  const updateField = (providerId: string, fieldKey: string, value: string) => {
    setValues((p) => ({
      ...p,
      [providerId]: { ...(p[providerId] || {}), [fieldKey]: value },
    }));
  };

  const handleSave = () => {
    saveToStorage(values);
    setSaveMsg('All API keys saved successfully!');
    setTimeout(() => setSaveMsg(''), 3000);
  };

  const connectedCount = PROVIDERS.filter((p) => isConfigured(values[p.id])).length;

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted text-sm">Loading settings...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="page-title flex items-center gap-3">
              <Settings size={24} className="text-cyan" />
              Settings
            </h1>
            <p className="page-subtitle">
              Manage API keys for Sara&apos;s voice pipeline. {connectedCount}/{PROVIDERS.length} providers configured.
            </p>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 bg-cyan text-page text-sm font-medium rounded-lg hover:bg-cyan/80 transition-colors shadow-glow-cyan"
          >
            <Save size={16} />
            Save All Keys
          </button>
        </div>

        {saveMsg && (
          <div className="mt-4 flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border bg-status-complete/10 text-status-complete border-status-complete/20">
            <CheckCircle size={16} />
            {saveMsg}
          </div>
        )}
      </div>

      {/* Security Notice */}
      <div className="card p-4 mb-6 flex items-start gap-3 bg-status-pending/10 border-status-pending/20">
        <AlertTriangle size={18} className="text-status-pending mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-status-pending">API keys are stored in your browser</p>
          <p className="text-xs text-status-pending/70 mt-0.5">
            Keys are saved to localStorage. For production, connect these to your .env.local server file.
          </p>
        </div>
      </div>

      {/* Status Bar */}
      <div className="card p-4 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          {PROVIDERS.map((p) => {
            const connected = isConfigured(values[p.id]);
            const Icon = p.icon;
            return (
              <div key={p.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${connected ? 'bg-status-complete/10 text-status-complete border-status-complete/20' : 'bg-white/5 text-muted border-white/10'}`}>
                <Icon size={14} />
                {p.name}
                {connected ? <CheckCircle size={12} className="text-status-complete" /> : <span className="w-2.5 h-2.5 rounded-full bg-white/20" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Provider Cards */}
      <div className="space-y-4">
        {PROVIDERS.map((provider) => {
          const isOpen = expanded[provider.id];
          const connected = isConfigured(values[provider.id]);
          const Icon = provider.icon;
          const vals = values[provider.id] || {};

          return (
            <div key={provider.id} className={`card overflow-hidden ${connected ? 'border-status-complete/20' : ''}`}>
              <button onClick={() => toggleExpand(provider.id)} className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/[0.03] transition-colors text-left">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg ${provider.bgColor} flex items-center justify-center`}>
                    <Icon size={20} className={provider.color} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-charcoal">{provider.name}</h3>
                      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${connected ? 'text-status-complete bg-status-complete/10 border-status-complete/20' : 'text-muted bg-white/5 border-white/10'}`}>
                        {connected ? 'Connected' : 'Not configured'}
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-0.5">{provider.description}</p>
                  </div>
                </div>
                <span className="text-muted">{isOpen ? '▼' : '▶'}</span>
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-1 border-t border-border-custom bg-surface-low/50">
                  <div className="space-y-4 mt-4">
                    {provider.fields.map((field) => {
                      const fid = provider.id + '.' + field.key;
                      const isSecret = field.type === 'secret';
                      const shown = visible[fid];
                      const val = vals[field.key] || '';

                      return (
                        <div key={field.key}>
                          <label htmlFor={fid} className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                            {field.label}
                          </label>
                          <div className="relative">
                            <input
                              id={fid}
                              type={isSecret && !shown ? 'password' : 'text'}
                              value={val}
                              onChange={(e) => updateField(provider.id, field.key, e.target.value)}
                              placeholder={field.placeholder}
                              className="w-full px-4 py-2.5 bg-surface-low border border-border-custom rounded-lg text-sm text-charcoal placeholder-muted/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/40 transition-all font-mono"
                            />
                            {isSecret && (
                              <button type="button" onClick={() => toggleVisible(fid)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-cyan">
                                {shown ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Save */}
      <div className="mt-8 flex justify-end">
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-cyan text-page text-sm font-medium rounded-lg hover:bg-cyan/80 transition-colors shadow-glow-cyan">
          <Save size={16} />
          Save All Keys
        </button>
      </div>
    </div>
  );
}
