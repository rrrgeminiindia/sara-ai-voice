'use client';

import { useState } from 'react';
import { Mic, Globe, PhoneIncoming, AudioLines, Bot, MessageSquare, Save, RotateCcw, Database, Phone, ExternalLink } from 'lucide-react';
import { saraConfig as initialConfig, providerStack } from '@/data/sara-config';
import type { SaraConfig } from '@/lib/types';

function Toggle({ label, description, checked, onChange }: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
      <div>
        <p className="text-sm font-semibold text-charcoal">{label}</p>
        <p className="text-xs text-muted mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-cyan shadow-glow-cyan' : 'bg-white/20'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-charcoal rounded-full shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

function PipelineStep({ icon: Icon, title, subtitle, provider, model, accent, isLast }: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  provider?: string;
  model?: string;
  accent?: boolean;
  isLast?: boolean;
}) {
  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
            accent ? 'bg-gradient-to-br from-cyan to-violet text-white shadow-glow-cyan' : 'bg-white/10 text-muted'
          }`}>
            <Icon size={20} />
          </div>
          {!isLast && <div className="w-px h-8 bg-border-custom mt-1"></div>}
        </div>
        <div className="pt-1 pb-2">
          <p className="text-sm font-bold text-charcoal">{title}</p>
          <p className="text-xs text-muted mt-0.5">{subtitle}</p>
          {provider && (
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-cyan/10 text-cyan border border-cyan/20">
                {provider}
              </span>
              {model && (
                <span className="text-xs font-medium text-charcoal">{model}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SaraAgentPage() {
  const [config, setConfig] = useState<SaraConfig>(initialConfig);

  const updateFeature = (key: keyof SaraConfig['features'], value: boolean) => {
    setConfig((prev) => ({
      ...prev,
      features: { ...prev.features, [key]: value },
    }));
  };

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="page-title">Sara Agent Configuration</h1>
          <p className="page-subtitle">Manage AI behavior, voice settings, and operational pipelines.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border-custom rounded-lg text-sm font-medium text-charcoal hover:bg-white/5 hover:border-cyan/20 transition-all duration-200 flex items-center gap-2">
            <RotateCcw size={14} /> Discard
          </button>
          <button className="px-4 py-2 bg-cyan text-page rounded-lg text-sm font-medium hover:bg-cyan/80 transition-colors flex items-center gap-2 shadow-glow-cyan">
            <Save size={14} /> Save Configuration
          </button>
        </div>
      </div>

      {/* Status Hero Card */}
      <div className="card p-6 mb-8">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan to-violet rounded-xl flex items-center justify-center relative shadow-glow-cyan">
              <Mic size={24} className="text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-status-complete rounded-full border-2 border-card status-dot-active"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-charcoal">Sara is Active</h2>
                <span className="px-2 py-0.5 bg-status-complete/15 text-status-complete text-[10px] font-bold rounded uppercase">Online</span>
              </div>
              <p className="text-sm text-muted">Handling inbound calls for Apex Law Firm via Dograh</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 ml-auto">
            <div className="text-center px-4 py-2 bg-white/5 rounded-lg min-w-[130px]">
              <p className="text-[10px] font-semibold text-muted uppercase tracking-wider">Voice</p>
              <p className="text-sm font-semibold text-charcoal flex items-center gap-1.5 mt-1 justify-center">
                <Mic size={14} /> {config.voicePersona}
              </p>
            </div>
            <div className="text-center px-4 py-2 bg-white/5 rounded-lg min-w-[130px]">
              <p className="text-[10px] font-semibold text-muted uppercase tracking-wider">Language</p>
              <p className="text-sm font-semibold text-charcoal flex items-center gap-1.5 mt-1 justify-center">
                <Globe size={14} /> {config.primaryLanguage}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Toggles */}
        <div className="lg:col-span-2">
          <h3 className="text-base font-semibold text-charcoal flex items-center gap-2 mb-4">
            <Bot size={18} /> Operational Parameters
          </h3>
          <div className="space-y-2">
            <Toggle
              label="Live Transfer"
              description="Route calls to human agents when requested."
              checked={config.features.liveTransfer}
              onChange={(v) => updateFeature('liveTransfer', v)}
            />
            <Toggle
              label="Call Recording"
              description="Record audio for compliance and training."
              checked={config.features.callRecording}
              onChange={(v) => updateFeature('callRecording', v)}
            />
            <Toggle
              label="Transcription"
              description="Generate text transcripts via Deepgram Nova-3."
              checked={config.features.transcription}
              onChange={(v) => updateFeature('transcription', v)}
            />
            <Toggle
              label="AI Summary"
              description="Summarize key points via Grok Llama 3.3 70B."
              checked={config.features.aiSummary}
              onChange={(v) => updateFeature('aiSummary', v)}
            />
            <Toggle
              label="Existing Client Lookup"
              description="Match caller ID with Supabase client database."
              checked={config.features.existingClientLookup}
              onChange={(v) => updateFeature('existingClientLookup', v)}
            />
          </div>
        </div>

        {/* Right: Pipeline */}
        <div className="lg:col-span-3">
          <h3 className="text-base font-semibold text-charcoal flex items-center gap-2 mb-2">
            <AudioLines size={18} /> Voice Processing Pipeline
          </h3>
          <p className="text-sm text-muted mb-4">
            End-to-end flow from caller&apos;s voice to Sara&apos;s response, powered by Dograh.
          </p>
          <div className="card p-6">
            <PipelineStep
              icon={Phone}
              title="📞 Inbound Call"
              subtitle="Caller dials firm number → Vonage routes to Dograh SIP"
              provider="Vonage"
              model="Phone Number"
            />
            <PipelineStep
              icon={Mic}
              title="🎤 Listen — Speech Recognition"
              subtitle={providerStack.listen.description}
              provider="Deepgram"
              model="Nova-3 Multilingual"
            />
            <PipelineStep
              icon={Bot}
              title="🧠 Think — AI Engine"
              subtitle={providerStack.think.description}
              provider="Groq"
              model="Llama 3.3 70B Versatile"
              accent
            />
            <PipelineStep
              icon={MessageSquare}
              title="🔊 Speak — Voice Response"
              subtitle={providerStack.speak.description}
              provider="Rime"
              model="Silk (Eva voice)"
            />
            <PipelineStep
              icon={Database}
              title="💾 Save — Data Persistence"
              subtitle={providerStack.data.description}
              provider="Supabase"
              model="PostgreSQL"
              isLast
            />

            {/* Platform Footer */}
            <div className="mt-6 pt-4 border-t border-border-custom">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted">
                    Powered by <strong className="text-charcoal">Dograh</strong> — {providerStack.platform.description}
                  </p>
                </div>
                <a
                  href={providerStack.platform.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-cyan hover:text-cyan/80 flex items-center gap-1 transition-colors"
                >
                  <ExternalLink size={12} /> GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Provider Summary */}
          <div className="mt-6 card p-5">
            <h4 className="text-sm font-semibold text-charcoal mb-3">Provider Stack</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-lg">
                <span className="text-muted">Listen (STT)</span>
                <span className="font-semibold text-charcoal">Deepgram Nova-3</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-lg">
                <span className="text-muted">Think (LLM)</span>
                <span className="font-semibold text-charcoal">Llama 3.3 70B</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-lg">
                <span className="text-muted">Speak (TTS)</span>
                <span className="font-semibold text-charcoal">Rime Silk</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-lg">
                <span className="text-muted">Phone</span>
                <span className="font-semibold text-charcoal">Vonage</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-lg">
                <span className="text-muted">Database</span>
                <span className="font-semibold text-charcoal">Supabase</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-lg">
                <span className="text-muted">Platform</span>
                <span className="font-semibold text-charcoal">Dograh</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
