// ============================================
// Settings API Route
// ============================================
// GET  /api/settings — Returns masked keys + status
// POST /api/settings — Saves raw keys to settings.json
// ============================================

import { NextResponse } from 'next/server';
import {
  readSettings,
  writeSettings,
  getMaskedSettings,
  getProviderStatus,
  type ProviderSettings,
} from '@/lib/settings';

// Force dynamic — this route reads/writes files at runtime
export const dynamic = 'force-dynamic';

// GET — Return masked keys for display
export async function GET() {
  try {
    const settings = readSettings();
    const masked = getMaskedSettings(settings);
    const status = getProviderStatus(settings);

    return NextResponse.json({ settings: masked, status });
  } catch (error) {
    console.error('Failed to read settings:', error);
    return NextResponse.json(
      { error: 'Failed to read settings' },
      { status: 500 }
    );
  }
}

// POST — Save new keys
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const incoming = body.settings as Partial<ProviderSettings>;

    // Read current settings so we don't lose keys user didn't update
    const current = readSettings();

    // Merge: only overwrite keys that the user actually changed
    // (ignore masked placeholder values like "sk_t••••3040")
    const merged: ProviderSettings = {
      dograh: {
        apiUrl: isRealValue(incoming.dograh?.apiUrl) ? incoming.dograh!.apiUrl : current.dograh.apiUrl,
        apiKey: isRealValue(incoming.dograh?.apiKey) ? incoming.dograh!.apiKey : current.dograh.apiKey,
        agentId: isRealValue(incoming.dograh?.agentId) ? incoming.dograh!.agentId : current.dograh.agentId,
        sipUri: isRealValue(incoming.dograh?.sipUri) ? incoming.dograh!.sipUri : current.dograh.sipUri,
      },
      deepgram: {
        apiKey: isRealValue(incoming.deepgram?.apiKey) ? incoming.deepgram!.apiKey : current.deepgram.apiKey,
      },
      groq: {
        apiKey: isRealValue(incoming.groq?.apiKey) ? incoming.groq!.apiKey : current.groq.apiKey,
      },
      rime: {
        apiKey: isRealValue(incoming.rime?.apiKey) ? incoming.rime!.apiKey : current.rime.apiKey,
      },
      vonage: {
        apiKey: isRealValue(incoming.vonage?.apiKey) ? incoming.vonage!.apiKey : current.vonage.apiKey,
        apiSecret: isRealValue(incoming.vonage?.apiSecret) ? incoming.vonage!.apiSecret : current.vonage.apiSecret,
        applicationId: isRealValue(incoming.vonage?.applicationId) ? incoming.vonage!.applicationId : current.vonage.applicationId,
        privateKeyPath: isRealValue(incoming.vonage?.privateKeyPath) ? incoming.vonage!.privateKeyPath : current.vonage.privateKeyPath,
        phoneNumber: isRealValue(incoming.vonage?.phoneNumber) ? incoming.vonage!.phoneNumber : current.vonage.phoneNumber,
      },
      supabase: {
        url: isRealValue(incoming.supabase?.url) ? incoming.supabase!.url : current.supabase.url,
        anonKey: isRealValue(incoming.supabase?.anonKey) ? incoming.supabase!.anonKey : current.supabase.anonKey,
        serviceRoleKey: isRealValue(incoming.supabase?.serviceRoleKey) ? incoming.supabase!.serviceRoleKey : current.supabase.serviceRoleKey,
      },
    };

    writeSettings(merged);

    const masked = getMaskedSettings(merged);
    const status = getProviderStatus(merged);

    return NextResponse.json({
      message: 'Settings saved successfully',
      settings: masked,
      status,
    });
  } catch (error) {
    console.error('Failed to save settings:', error);
    return NextResponse.json(
      { error: 'Failed to save settings' },
      { status: 500 }
    );
  }
}

// Check if a value is real (not empty, not a masked placeholder)
function isRealValue(val: string | undefined): boolean {
  if (!val) return false;
  if (val.includes('••••')) return false; // masked placeholder
  return val.trim().length > 0;
}
