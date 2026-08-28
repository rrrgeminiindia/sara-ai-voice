// ============================================
// Sara AI Receptionist — Type Definitions
// ============================================

export interface TranscriptEntry {
  speaker: 'sara' | 'caller';
  timestamp: string;
  text: string;
}

export interface Call {
  id: string;
  callerId: string;
  callerName: string;
  callerPhone: string;
  clientStatus: 'new' | 'existing';
  dateTime: string;
  duration: number; // seconds
  language: string;
  priority: 'normal' | 'urgent';
  matter: {
    type: string;
    property?: string;
    issue: string;
    otherParty?: string;
  };
  callback: {
    requested: boolean;
    preferredTime?: string;
    status: 'pending' | 'completed' | 'none';
  };
  transcript: TranscriptEntry[];
  aiSummary: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  clientType: string;
  status: 'active' | 'inactive';
  callIds: string[];
  latestMatter: string;
  latestMatterDetail?: string;
  latestContact: string;
}

export interface Callback {
  id: string;
  callId: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  matterCategory: string;
  priority: 'urgent' | 'normal';
  status: 'pending' | 'completed';
  requestedAt: string;
  preferredTime?: string;
  completedAt?: string;
}

export interface UrgentMatter {
  id: string;
  callId: string;
  severity: 'critical' | 'high' | 'standard';
  category: string;
  property: string;
  issue: string;
  description: string;
  callerPhone: string;
  callbackStatus: string;
  timeSinceCall: string;
}

export interface KnowledgeEntry {
  id: string;
  content: string;
  type: 'permanent' | 'temporary';
  category: string;
  status: 'active' | 'expired' | 'deactivated';
  effectiveDate: string;
  expiryDate?: string;
  addedDate: string;
}

export interface SaraConfig {
  status: 'active' | 'inactive';
  voicePersona: string;
  primaryLanguage: string;
  features: {
    liveTransfer: boolean;
    callRecording: boolean;
    transcription: boolean;
    aiSummary: boolean;
    existingClientLookup: boolean;
  };
}

// Dograh integration types
export interface DograhConfig {
  apiEndpoint: string;
  sttProvider: 'deepgram';
  ttsProvider: 'rime-silk';
  llmProvider: 'grok';
  agentId?: string;
}
