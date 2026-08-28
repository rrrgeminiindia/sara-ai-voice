// ============================================
// Vonage Answer Webhook
// ============================================
// When Vonage receives an inbound call to the
// firm's number, it hits this endpoint to get
// the NCCO (call control instructions).
//
// Flow: Caller → Vonage → This endpoint → NCCO → Dograh SIP
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { buildInboundNcco } from '@/lib/vonage';

export async function GET(request: NextRequest) {
  const dograhSipUri = process.env.DOGRAH_SIP_URI || 'sip:sara@sip.dograh.com';

  // Build NCCO that routes the call to Dograh
  const ncco = buildInboundNcco(dograhSipUri);

  return NextResponse.json(ncco);
}

export async function POST(request: NextRequest) {
  // Vonage may POST for certain webhook configurations
  const dograhSipUri = process.env.DOGRAH_SIP_URI || 'sip:sara@sip.dograh.com';
  const ncco = buildInboundNcco(dograhSipUri);

  return NextResponse.json(ncco);
}
