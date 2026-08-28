// ============================================
// Dograh Voice AI Platform — API Client
// https://github.com/rrrgeminiindia/dograh
//
// Open-source voice AI platform powering Sara.
//
// Provider Stack:
//   🎤 Listen (STT):  Deepgram Nova-3 Multilingual
//   🧠 Think  (LLM):  Grok (Llama 3.3 70B Versatile)
//   🔊 Speak  (TTS):  Rime Silk
//   📞 Phone:         Vonage
//   💾 Data:          Supabase
// ============================================

export interface DograhAgentConfig {
  name: string;
  description: string;
  listen: {
    provider: 'deepgram';
    model: 'nova-3';
    language: 'multi';
    keywords?: string[];
    endpointing?: number;
  };
  think: {
    provider: 'groq';
    model: 'llama-3.3-70b-versatile';
    systemPrompt: string;
    temperature?: number;
    maxTokens?: number;
  };
  speak: {
    provider: 'rime';
    model: 'silk';
    voice: string;
    speed?: number;
  };
  telephony: {
    provider: 'vonage';
    phoneNumber: string;
  };
}

export interface DograhCallEvent {
  callId: string;
  type:
    | 'call.started'
    | 'call.ended'
    | 'call.transcript'
    | 'call.summary'
    | 'call.callback_requested'
    | 'call.urgent_flagged';
  timestamp: string;
  data: Record<string, unknown>;
}

// ============================================
// Sara's Full Agent Configuration
// ============================================
export const SARA_AGENT_CONFIG: DograhAgentConfig = {
  name: 'Sara — Apex Law Firm Receptionist',
  description:
    'AI voice receptionist for Apex Law Firm (Chicago real estate law). Handles inbound calls, legal intake, flags urgent matters, logs callback requests, stores transcripts + AI summaries.',

  // 🎤 LISTEN — Deepgram Nova-3 Multilingual
  listen: {
    provider: 'deepgram',
    model: 'nova-3',
    language: 'multi',
    keywords: [
      'Apex Law Firm', 'attorney', 'closing', 'eviction',
      'restraining order', 'contract', 'estate planning',
      'callback', 'urgent', 'property', 'injunction',
    ],
    endpointing: 300,
  },

  // 🧠 THINK — Grok Llama 3.3 70B
  think: {
    provider: 'groq',
    model: 'llama-3.3-70b-versatile',
    systemPrompt: `You are Sara, the AI voice receptionist for Apex Law Firm, a Chicago-based real estate law firm.

Your responsibilities:
1. Greet callers professionally and warmly
2. Identify if they are a new or existing client
3. Gather key information: name, phone number, nature of their legal matter
4. For real estate matters: get property address, issue type, other parties involved
5. Assess urgency based on caller information
6. Offer to schedule a callback with the appropriate attorney
7. Never provide legal advice — only intake and routing
8. Flag matters as urgent when they involve: evictions, restraining orders, imminent deadlines, property damage threats, or personal injury

Important rules:
- Never ask for SSNs, bank info, passwords, or government IDs
- If caller mentions domestic violence or immediate danger, offer to transfer to 911
- Always confirm callback preferences (time, phone number)
- Be empathetic, professional, and efficient
- If unsure, default to scheduling a callback rather than guessing`,
    temperature: 0.7,
    maxTokens: 300,
  },

  // 🔊 SPEAK — Rime Silk
  speak: {
    provider: 'rime',
    model: 'silk',
    voice: 'eva', // Warm, professional female voice
    speed: 1.0,
  },

  // 📞 PHONE — Vonage
  telephony: {
    provider: 'vonage',
    phoneNumber: process.env.VONAGE_PHONE_NUMBER || '+13125550100',
  },
};

// ============================================
// Dograh API Client
// ============================================
class DograhClient {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_DOGRAH_API_URL || 'https://app.dograh.com/api';
    this.apiKey = process.env.DOGRAH_API_KEY || '';
  }

  private async request<T = unknown>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Dograh API ${response.status}: ${body}`);
    }

    return response.json() as Promise<T>;
  }

  // --- Agents ---
  async createAgent(config: DograhAgentConfig) {
    return this.request('/agents', {
      method: 'POST',
      body: JSON.stringify(config),
    });
  }

  async getAgent(agentId: string) {
    return this.request(`/agents/${agentId}`);
  }

  async updateAgent(agentId: string, updates: Partial<DograhAgentConfig>) {
    return this.request(`/agents/${agentId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async getAgentStatus(agentId: string) {
    return this.request(`/agents/${agentId}/status`);
  }

  // --- Calls ---
  async listCalls(params?: { limit?: number; offset?: number }) {
    const query = params
      ? '?' + new URLSearchParams(params as Record<string, string>).toString()
      : '';
    return this.request(`/calls${query}`);
  }

  async getCall(callId: string) {
    return this.request(`/calls/${callId}`);
  }

  async getTranscript(callId: string) {
    return this.request(`/calls/${callId}/transcript`);
  }

  async triggerOutboundCall(phoneNumber: string, agentId: string) {
    return this.request('/calls/trigger', {
      method: 'POST',
      body: JSON.stringify({ phoneNumber, agentId }),
    });
  }

  // --- Webhooks ---
  async registerWebhook(agentId: string, webhookUrl: string, events: string[]) {
    return this.request(`/agents/${agentId}/webhooks`, {
      method: 'POST',
      body: JSON.stringify({ url: webhookUrl, events }),
    });
  }
}

export const dograh = new DograhClient();
export default dograh;
