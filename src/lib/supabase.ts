// ============================================
// Supabase Client — Data Persistence Layer
// ============================================
// Stores all call records, clients, callbacks,
// urgent matters, and knowledge base entries.
// Replaces the mock JSON data layer.
// ============================================

import { createClient } from '@supabase/supabase-js';
import type { Database } from './supabase-types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// ============================================
// Data Access Functions
// ============================================

// --- Calls ---
export async function getCalls(limit = 50, offset = 0) {
  const { data, error } = await supabase
    .from('calls')
    .select('*')
    .order('date_time', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return data;
}

export async function getCallById(id: string) {
  const { data, error } = await supabase
    .from('calls')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function insertCall(call: Database['public']['Tables']['calls']['Insert']) {
  const { data, error } = await supabase
    .from('calls')
    .insert(call)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// --- Clients ---
export async function getClients(limit = 50, offset = 0) {
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .order('latest_contact', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return data;
}

export async function getClientById(id: string) {
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function upsertClient(client: Database['public']['Tables']['clients']['Insert']) {
  const { data, error } = await supabase
    .from('clients')
    .upsert(client, { onConflict: 'phone' })
    .select()
    .single();
  if (error) throw error;
  return data;
}

// --- Callbacks ---
export async function getCallbacks(status?: 'pending' | 'completed') {
  let query = supabase
    .from('callbacks')
    .select('*')
    .order('requested_at', { ascending: true });
  if (status) query = query.eq('status', status);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function markCallbackComplete(id: string) {
  const { data, error } = await supabase
    .from('callbacks')
    .update({ status: 'completed', completed_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function insertCallback(callback: Database['public']['Tables']['callbacks']['Insert']) {
  const { data, error } = await supabase
    .from('callbacks')
    .insert(callback)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// --- Urgent Matters ---
export async function getUrgentMatters() {
  const { data, error } = await supabase
    .from('urgent_matters')
    .select('*')
    .order('severity', { ascending: true });
  if (error) throw error;
  return data;
}

export async function insertUrgentMatter(matter: Database['public']['Tables']['urgent_matters']['Insert']) {
  const { data, error } = await supabase
    .from('urgent_matters')
    .insert(matter)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// --- Knowledge Base ---
export async function getKnowledgeEntries(status?: 'active' | 'expired' | 'deactivated') {
  let query = supabase
    .from('knowledge_entries')
    .select('*')
    .order('added_date', { ascending: false });
  if (status) query = query.eq('status', status);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function insertKnowledgeEntry(entry: Database['public']['Tables']['knowledge_entries']['Insert']) {
  const { data, error } = await supabase
    .from('knowledge_entries')
    .insert(entry)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deactivateKnowledgeEntry(id: string) {
  const { data, error } = await supabase
    .from('knowledge_entries')
    .update({ status: 'deactivated' })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// --- Transcripts ---
export async function getTranscript(callId: string) {
  const { data, error } = await supabase
    .from('transcripts')
    .select('*')
    .eq('call_id', callId)
    .order('timestamp', { ascending: true });
  if (error) throw error;
  return data;
}

export async function insertTranscriptEntries(
  entries: Database['public']['Tables']['transcripts']['Insert'][]
) {
  const { data, error } = await supabase
    .from('transcripts')
    .insert(entries)
    .select();
  if (error) throw error;
  return data;
}
