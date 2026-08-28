-- ============================================
-- Sara AI Receptionist — Supabase Schema
-- ============================================
-- Run this in your Supabase SQL Editor to create
-- all tables for the Sara AI dashboard.
-- ============================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- CALLS
-- ============================================
CREATE TABLE IF NOT EXISTS calls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caller_id UUID REFERENCES clients(id),
  caller_name TEXT NOT NULL,
  caller_phone TEXT NOT NULL,
  client_status TEXT NOT NULL CHECK (client_status IN ('new', 'existing')),
  date_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  duration INTEGER NOT NULL DEFAULT 0,
  language TEXT NOT NULL DEFAULT 'English',
  priority TEXT NOT NULL CHECK (priority IN ('normal', 'urgent')) DEFAULT 'normal',
  matter_type TEXT NOT NULL,
  matter_property TEXT,
  matter_issue TEXT NOT NULL,
  matter_other_party TEXT,
  callback_requested BOOLEAN NOT NULL DEFAULT FALSE,
  callback_preferred_time TEXT,
  callback_status TEXT NOT NULL CHECK (callback_status IN ('pending', 'completed', 'none')) DEFAULT 'none',
  ai_summary TEXT,
  dograh_call_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_calls_date ON calls(date_time DESC);
CREATE INDEX idx_calls_priority ON calls(priority);
CREATE INDEX idx_calls_caller_phone ON calls(caller_phone);

-- ============================================
-- CLIENTS
-- ============================================
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  email TEXT,
  client_type TEXT NOT NULL DEFAULT 'Private Client',
  status TEXT NOT NULL CHECK (status IN ('active', 'inactive')) DEFAULT 'active',
  latest_matter TEXT,
  latest_matter_detail TEXT,
  latest_contact TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_clients_phone ON clients(phone);
CREATE INDEX idx_clients_status ON clients(status);

-- ============================================
-- CALLBACKS
-- ============================================
CREATE TABLE IF NOT EXISTS callbacks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  call_id UUID NOT NULL REFERENCES calls(id),
  client_id UUID REFERENCES clients(id),
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  matter_category TEXT NOT NULL,
  priority TEXT NOT NULL CHECK (priority IN ('urgent', 'normal')) DEFAULT 'normal',
  status TEXT NOT NULL CHECK (status IN ('pending', 'completed')) DEFAULT 'pending',
  requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  preferred_time TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_callbacks_status ON callbacks(status);
CREATE INDEX idx_callbacks_priority ON callbacks(priority);

-- ============================================
-- URGENT MATTERS
-- ============================================
CREATE TABLE IF NOT EXISTS urgent_matters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  call_id UUID NOT NULL REFERENCES calls(id),
  severity TEXT NOT NULL CHECK (severity IN ('critical', 'high', 'standard')) DEFAULT 'standard',
  category TEXT NOT NULL,
  property TEXT NOT NULL,
  issue TEXT NOT NULL,
  description TEXT NOT NULL,
  caller_phone TEXT NOT NULL,
  callback_status TEXT NOT NULL DEFAULT 'Pending',
  time_since_call TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_urgent_severity ON urgent_matters(severity);

-- ============================================
-- KNOWLEDGE BASE
-- ============================================
CREATE TABLE IF NOT EXISTS knowledge_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('permanent', 'temporary')) DEFAULT 'permanent',
  category TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'expired', 'deactivated')) DEFAULT 'active',
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  expiry_date DATE,
  added_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_kb_status ON knowledge_entries(status);

-- ============================================
-- TRANSCRIPTS
-- ============================================
CREATE TABLE IF NOT EXISTS transcripts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  call_id UUID NOT NULL REFERENCES calls(id),
  speaker TEXT NOT NULL CHECK (speaker IN ('sara', 'caller')),
  timestamp TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_transcripts_call ON transcripts(call_id);

-- ============================================
-- ROW LEVEL SECURITY (optional — enable when auth is added)
-- ============================================
-- ALTER TABLE calls ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE callbacks ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE urgent_matters ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE knowledge_entries ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE transcripts ENABLE ROW LEVEL SECURITY;
