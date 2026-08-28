// ============================================
// Vonage Events Webhook
// ============================================
// Receives call status events from Vonage
// (ringing, answered, completed, failed, etc.)
// ============================================

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const event = await request.json();
    
    console.log(`[Vonage Event] ${event.status || event.type}:`, {
      uuid: event.uuid,
      conversationUuid: event.conversation_uuid,
      to: event.to,
      from: event.from,
      direction: event.direction,
      timestamp: event.timestamp,
    });

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('[Vonage Events] Error:', error);
    return NextResponse.json({ error: 'Event processing failed' }, { status: 500 });
  }
}
