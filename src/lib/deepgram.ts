// ============================================
// Deepgram Nova-3 Multilingual — STT Config
// ============================================
// Provider: Deepgram
// Model:    Nova-3 (latest, most accurate)
// Mode:     Multilingual (auto-detects language)
//
// Used by Dograh platform for real-time
// speech-to-text during inbound calls.
// ============================================

export interface DeepgramConfig {
  provider: 'deepgram';
  model: 'nova-3';
  language: 'multi';
  encoding: 'linear16';
  sampleRate: 16000;
  channels: 1;
  smartFormat: boolean;
  punctuate: boolean;
  profanityFilter: boolean;
  redact: string[];
  diarize: boolean;
  endpointing: number;
  interimResults: boolean;
  utteranceEndMs: number;
  keywords: string[];
}

// Sara's Deepgram configuration for legal intake
export const DEEPGRAM_STT_CONFIG: DeepgramConfig = {
  provider: 'deepgram',
  model: 'nova-3',
  language: 'multi', // Multilingual — auto-detects English, Spanish, etc.
  encoding: 'linear16',
  sampleRate: 16000,
  channels: 1,
  smartFormat: true,
  punctuate: true,
  profanityFilter: false,  // Legal context — don't filter
  redact: ['ssn', 'credit_card'], // Redact sensitive data
  diarize: true,    // Separate speakers
  endpointing: 300, // 300ms silence to detect end of utterance
  interimResults: true,
  utteranceEndMs: 1000,
  keywords: [
    'Apex Law Firm:5',
    'attorney:3',
    'closing:3',
    'eviction:4',
    'restraining order:5',
    'property:2',
    'callback:3',
    'urgent:4',
    'emergency:5',
    'contract:2',
    'estate planning:3',
    'title commitment:3',
    'survey certification:3',
    'injunction:4',
  ],
};

// Build Deepgram API URL with query params (for direct API usage)
export function buildDeepgramStreamUrl(config: DeepgramConfig = DEEPGRAM_STT_CONFIG): string {
  const params = new URLSearchParams({
    model: config.model,
    language: config.language,
    encoding: config.encoding,
    sample_rate: config.sampleRate.toString(),
    channels: config.channels.toString(),
    smart_format: config.smartFormat.toString(),
    punctuate: config.punctuate.toString(),
    profanity_filter: config.profanityFilter.toString(),
    diarize: config.diarize.toString(),
    endpointing: config.endpointing.toString(),
    interim_results: config.interimResults.toString(),
    utterance_end_ms: config.utteranceEndMs.toString(),
  });

  // Add keyword boosting
  config.keywords.forEach((kw) => params.append('keywords', kw));

  // Add redaction
  config.redact.forEach((r) => params.append('redact', r));

  return `wss://api.deepgram.com/v1/listen?${params.toString()}`;
}

// Deepgram REST API for pre-recorded audio
export async function transcribeAudio(audioUrl: string): Promise<unknown> {
  const apiKey = process.env.DEEPGRAM_API_KEY;
  if (!apiKey) throw new Error('DEEPGRAM_API_KEY is not set');

  const response = await fetch('https://api.deepgram.com/v1/listen?model=nova-3&language=multi&smart_format=true&diarize=true', {
    method: 'POST',
    headers: {
      'Authorization': `Token ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url: audioUrl }),
  });

  if (!response.ok) {
    throw new Error(`Deepgram API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
