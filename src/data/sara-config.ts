import { SaraConfig } from '@/lib/types';

export const saraConfig: SaraConfig = {
  status: 'active',
  voicePersona: 'Eva (Rime Silk)',
  primaryLanguage: 'Multilingual (auto-detect)',
  features: {
    liveTransfer: true,
    callRecording: false,
    transcription: true,
    aiSummary: true,
    existingClientLookup: false,
  },
};

// Full provider stack
export const providerStack = {
  listen: {
    provider: 'Deepgram',
    model: 'Nova-3 Multilingual',
    description: 'Real-time speech-to-text with auto language detection',
  },
  think: {
    provider: 'Groq',
    model: 'Llama 3.3 70B Versatile',
    description: 'Ultra-fast LLM for intent mapping, intake logic & response generation',
  },
  speak: {
    provider: 'Rime',
    model: 'Silk',
    voice: 'Eva',
    description: 'Natural-sounding TTS with warm, professional tone',
  },
  telephony: {
    provider: 'Vonage',
    description: 'Inbound phone number & SIP routing to Dograh',
  },
  data: {
    provider: 'Supabase',
    description: 'PostgreSQL database for calls, clients, callbacks, transcripts & knowledge base',
  },
  platform: {
    name: 'Dograh',
    description: 'Open-source voice AI platform (self-hostable alternative to Vapi & Retell)',
    repo: 'https://github.com/rrrgeminiindia/dograh',
  },
};
