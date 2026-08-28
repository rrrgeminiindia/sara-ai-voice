// ============================================
// Dograh Webhook Handler
// ============================================
// Receives real-time call events from Dograh
// and persists them to Supabase.
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { insertCall, upsertClient, insertCallback, insertUrgentMatter, insertTranscriptEntries } from '@/lib/supabase';
import type { DograhCallEvent } from '@/lib/dograh';

export async function POST(request: NextRequest) {
  try {
    const event: DograhCallEvent = await request.json();

    switch (event.type) {
      case 'call.started': {
        // A new call has begun
        console.log(`[Dograh] Call started: ${event.callId}`);
        break;
      }

      case 'call.ended': {
        // Call has ended — save the full call record
        const d = event.data as Record<string, string>;
        const isUrgent = d.priority === 'urgent';
        const callbackRequested = d.callbackRequested === 'true';

        // Upsert client
        const client = await upsertClient({
          id: d.clientId || crypto.randomUUID(),
          name: d.callerName || 'Unknown Caller',
          phone: d.callerPhone || '',
          client_type: d.clientStatus === 'new' ? 'New Client' : 'Private Client',
          status: 'active',
          latest_matter: d.matterType || null,
          latest_matter_detail: d.matterIssue || null,
          latest_contact: event.timestamp,
        });

        // Insert call
        const call = await insertCall({
          id: event.callId,
          caller_id: client.id,
          caller_name: d.callerName || 'Unknown',
          caller_phone: d.callerPhone || '',
          client_status: (d.clientStatus as 'new' | 'existing') || 'new',
          date_time: event.timestamp,
          duration: parseInt(d.duration || '0', 10),
          language: d.language || 'English',
          priority: isUrgent ? 'urgent' : 'normal',
          matter_type: d.matterType || 'General',
          matter_property: d.matterProperty || null,
          matter_issue: d.matterIssue || '',
          matter_other_party: d.matterOtherParty || null,
          callback_requested: callbackRequested,
          callback_preferred_time: d.callbackPreferredTime || null,
          callback_status: callbackRequested ? 'pending' : 'none',
          ai_summary: d.aiSummary || null,
          dograh_call_id: event.callId,
        });

        // Insert callback if requested
        if (callbackRequested) {
          await insertCallback({
            id: crypto.randomUUID(),
            call_id: call.id,
            client_id: client.id,
            client_name: d.callerName || 'Unknown',
            client_phone: d.callerPhone || '',
            matter_category: d.matterType || 'General',
            priority: isUrgent ? 'urgent' : 'normal',
            status: 'pending',
            requested_at: event.timestamp,
            preferred_time: d.callbackPreferredTime || null,
            completed_at: null,
          });
        }

        console.log(`[Dograh] Call ended and saved: ${event.callId}`);
        break;
      }

      case 'call.transcript': {
        // Save transcript entries
        const entries = (event.data.entries as Array<{
          speaker: 'sara' | 'caller';
          timestamp: string;
          text: string;
        }>) || [];

        if (entries.length > 0) {
          await insertTranscriptEntries(
            entries.map((e) => ({
              id: crypto.randomUUID(),
              call_id: event.callId,
              speaker: e.speaker,
              timestamp: e.timestamp,
              text: e.text,
            }))
          );
        }

        console.log(`[Dograh] Transcript saved: ${event.callId} (${entries.length} entries)`);
        break;
      }

      case 'call.urgent_flagged': {
        // Save urgent matter
        const d = event.data as Record<string, string>;
        await insertUrgentMatter({
          id: crypto.randomUUID(),
          call_id: event.callId,
          severity: (d.severity as 'critical' | 'high' | 'standard') || 'standard',
          category: d.category || 'General',
          property: d.property || 'N/A',
          issue: d.issue || '',
          description: d.description || '',
          caller_phone: d.callerPhone || '',
          callback_status: 'Pending',
          time_since_call: 'Just now',
        });

        console.log(`[Dograh] Urgent matter flagged: ${event.callId} — ${d.severity}`);
        break;
      }

      case 'call.summary': {
        // AI summary is included in call.ended; this is for real-time updates
        console.log(`[Dograh] Summary received: ${event.callId}`);
        break;
      }

      default:
        console.log(`[Dograh] Unknown event type: ${event.type}`);
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('[Dograh Webhook] Error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
