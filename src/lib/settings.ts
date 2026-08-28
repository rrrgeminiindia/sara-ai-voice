// ============================================
// Settings Manager — Server-Side Only
// ============================================
// Reads/writes API keys from settings.json file.
// Falls back to .env.local values when a key
// isn't set in settings.json yet.
// ============================================

import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';

const SETTINGS_FILE = path.join(process.cwd(), 'settings.json');

// All provider keys we manage
export interface ProviderSettings {
  dograh: {
    apiUrl: string;
    apiKey: string;
    agentId: string;
    sipUri: string;
  };
  deepgram: {
    apiKey: string;
  };
  groq: {
    apiKey: string;
  };
  rime: {
    apiKey: string;
  };
  vonage: {
    apiKey: string;
    apiSecret: string;
    applicationId: string;
    privateKeyPath: string;
    phoneNumber: string;
  };
  supabase: {
    url: string;
    anonKey: string;
    serviceRoleKey: string;
  };
}

// Default values from .env.local
function getEnvDefaults(): ProviderSettings {
  return {
    dograh: {
      apiUrl: process.env.NEXT_PUBLIC_DOGRAH_API_URL || '',
      apiKey: process.env.DOGRAH_API_KEY || '',
      agentId: process.env.DOGRAH_AGENT_ID || '',
      sipUri: process.env.DOGRAH_SIP_URI || '',
    },
    deepgram: {
      apiKey: process.env.DEEPGRAM_API_KEY || '',
    },
    groq: {
      apiKey: process.env.GROQ_API_KEY || '',
    },
    rime: {
      apiKey: process.env.RIME_API_KEY || '',
    },
    vonage: {
      apiKey: process.env.VONAGE_API_KEY || '',
      apiSecret: process.env.VONAGE_API_SECRET || '',
      applicationId: process.env.VONAGE_APPLICATION_ID || '',
      privateKeyPath: process.env.VONAGE_PRIVATE_KEY_PATH || '',
      phoneNumber: process.env.VONAGE_PHONE_NUMBER || '',
    },
    supabase: {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    },
  };
}

// Read saved settings, merging with env defaults
export function readSettings(): ProviderSettings {
  const defaults = getEnvDefaults();

  if (!existsSync(SETTINGS_FILE)) {
    return defaults;
  }

  try {
    const raw = readFileSync(SETTINGS_FILE, 'utf-8');
    const saved = JSON.parse(raw) as Partial<ProviderSettings>;

    // Deep merge: saved values override defaults, but only if non-empty
    return {
      dograh: {
        apiUrl: saved.dograh?.apiUrl || defaults.dograh.apiUrl,
        apiKey: saved.dograh?.apiKey || defaults.dograh.apiKey,
        agentId: saved.dograh?.agentId || defaults.dograh.agentId,
        sipUri: saved.dograh?.sipUri || defaults.dograh.sipUri,
      },
      deepgram: {
        apiKey: saved.deepgram?.apiKey || defaults.deepgram.apiKey,
      },
      groq: {
        apiKey: saved.groq?.apiKey || defaults.groq.apiKey,
      },
      rime: {
        apiKey: saved.rime?.apiKey || defaults.rime.apiKey,
      },
      vonage: {
        apiKey: saved.vonage?.apiKey || defaults.vonage.apiKey,
        apiSecret: saved.vonage?.apiSecret || defaults.vonage.apiSecret,
        applicationId: saved.vonage?.applicationId || defaults.vonage.applicationId,
        privateKeyPath: saved.vonage?.privateKeyPath || defaults.vonage.privateKeyPath,
        phoneNumber: saved.vonage?.phoneNumber || defaults.vonage.phoneNumber,
      },
      supabase: {
        url: saved.supabase?.url || defaults.supabase.url,
        anonKey: saved.supabase?.anonKey || defaults.supabase.anonKey,
        serviceRoleKey: saved.supabase?.serviceRoleKey || defaults.supabase.serviceRoleKey,
      },
    };
  } catch (error) {
    return defaults;
  }
}

// Save settings to file
export function writeSettings(settings: ProviderSettings): void {
  writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf-8');
}

// Mask a key for safe display (show first 4 + last 4 chars)
export function maskKey(key: string): string {
  if (!key || key.length < 8) return key ? '••••••••' : '';
  return key.slice(0, 4) + '••••' + key.slice(-4);
}

// Create a masked copy of all settings for frontend display
export function getMaskedSettings(settings: ProviderSettings) {
  return {
    dograh: {
      apiUrl: settings.dograh.apiUrl, // URLs don't need masking
      apiKey: maskKey(settings.dograh.apiKey),
      agentId: settings.dograh.agentId, // IDs don't need masking
      sipUri: settings.dograh.sipUri, // URIs don't need masking
    },
    deepgram: {
      apiKey: maskKey(settings.deepgram.apiKey),
    },
    groq: {
      apiKey: maskKey(settings.groq.apiKey),
    },
    rime: {
      apiKey: maskKey(settings.rime.apiKey),
    },
    vonage: {
      apiKey: maskKey(settings.vonage.apiKey),
      apiSecret: maskKey(settings.vonage.apiSecret),
      applicationId: settings.vonage.applicationId,
      privateKeyPath: settings.vonage.privateKeyPath,
      phoneNumber: settings.vonage.phoneNumber,
    },
    supabase: {
      url: settings.supabase.url,
      anonKey: maskKey(settings.supabase.anonKey),
      serviceRoleKey: maskKey(settings.supabase.serviceRoleKey),
    },
  };
}

// Check if a provider has all required keys configured
export function getProviderStatus(settings: ProviderSettings) {
  return {
    dograh: !!(settings.dograh.apiKey && settings.dograh.apiUrl),
    deepgram: !!settings.deepgram.apiKey,
    groq: !!settings.groq.apiKey,
    rime: !!settings.rime.apiKey,
    vonage: !!(settings.vonage.apiKey && settings.vonage.apiSecret),
    supabase: !!(settings.supabase.url && settings.supabase.anonKey),
  };
}
