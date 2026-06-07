-- OLYMPIAD X — PostgreSQL schema
-- Run: psql "$DATABASE_URL" -f src/db/schema.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto";  -- gen_random_uuid()

-- ─────────────────────────────────────────────────────────────
-- Roles & Users
-- ─────────────────────────────────────────────────────────────
CREATE TYPE user_role AS ENUM (
  'guest','participant','team_captain','school_coordinator',
  'volunteer','judge','sponsor','admin','super_admin'
);

CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           CITEXT UNIQUE NOT NULL,
  password_hash   TEXT NOT NULL,
  full_name       TEXT NOT NULL,
  role            user_role NOT NULL DEFAULT 'guest',
  phone           TEXT,
  email_verified  BOOLEAN NOT NULL DEFAULT FALSE,
  verify_token    TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- Schools
-- ─────────────────────────────────────────────────────────────
CREATE TABLE schools (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  city          TEXT,
  logo_url      TEXT,
  coordinator_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- Events / Competitions
-- ─────────────────────────────────────────────────────────────
CREATE TYPE event_category AS ENUM (
  'sport','academic','tech','arts','business','entertainment'
);

CREATE TABLE events (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,          -- Cricket, Robotics, Debate...
  category      event_category NOT NULL,
  description   TEXT,
  is_team_event BOOLEAN NOT NULL DEFAULT FALSE,
  team_size     INT,
  venue         TEXT,
  starts_at     TIMESTAMPTZ,
  ends_at       TIMESTAMPTZ,
  prize_pool    NUMERIC(12,2) DEFAULT 0,
  capacity      INT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- Participants & Registrations
-- ─────────────────────────────────────────────────────────────
CREATE TABLE participants (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  school_id       UUID REFERENCES schools(id) ON DELETE SET NULL,
  grade           TEXT,
  emergency_contact TEXT,
  medical_info    TEXT,
  profile_pic_url TEXT,
  qr_code         TEXT UNIQUE,          -- payload encoded into QR
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TYPE reg_status AS ENUM ('pending','confirmed','waitlisted','cancelled');

CREATE TABLE registrations (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  event_id       UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  team_id        UUID,                  -- nullable; FK added after teams
  status         reg_status NOT NULL DEFAULT 'pending',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (participant_id, event_id)
);

-- ─────────────────────────────────────────────────────────────
-- Teams (for team sports / group competitions)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE teams (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  event_id    UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  school_id   UUID REFERENCES schools(id) ON DELETE SET NULL,
  captain_id  UUID REFERENCES participants(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE registrations
  ADD CONSTRAINT fk_reg_team FOREIGN KEY (team_id)
  REFERENCES teams(id) ON DELETE SET NULL;

-- ─────────────────────────────────────────────────────────────
-- Tickets
-- ─────────────────────────────────────────────────────────────
CREATE TYPE ticket_type AS ENUM (
  'general','vip','premium','school_rep','faculty'
);
CREATE TYPE ticket_status AS ENUM ('valid','used','transferred','refunded');

CREATE TABLE tickets (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type        ticket_type NOT NULL DEFAULT 'general',
  price       NUMERIC(10,2) NOT NULL DEFAULT 0,
  status      ticket_status NOT NULL DEFAULT 'valid',
  qr_payload  TEXT UNIQUE NOT NULL,
  issued_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  used_at     TIMESTAMPTZ
);

-- ─────────────────────────────────────────────────────────────
-- Sports: fixtures, scores, brackets, MVP
-- ─────────────────────────────────────────────────────────────
CREATE TYPE match_stage AS ENUM ('group','round_of_16','quarter','semi','final');
CREATE TYPE match_status AS ENUM ('scheduled','live','completed');

CREATE TABLE matches (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id    UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  stage       match_stage NOT NULL DEFAULT 'group',
  home_team   UUID REFERENCES teams(id) ON DELETE SET NULL,
  away_team   UUID REFERENCES teams(id) ON DELETE SET NULL,
  home_score  INT DEFAULT 0,
  away_score  INT DEFAULT 0,
  status      match_status NOT NULL DEFAULT 'scheduled',
  scheduled_at TIMESTAMPTZ,
  venue       TEXT
);

CREATE TABLE standings (
  event_id    UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  team_id     UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  played      INT DEFAULT 0,
  won         INT DEFAULT 0,
  drawn       INT DEFAULT 0,
  lost        INT DEFAULT 0,
  points      INT DEFAULT 0,
  PRIMARY KEY (event_id, team_id)
);

-- ─────────────────────────────────────────────────────────────
-- Sponsors
-- ─────────────────────────────────────────────────────────────
CREATE TYPE sponsor_tier AS ENUM ('title','platinum','gold','silver','partner');

CREATE TABLE sponsors (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name      TEXT NOT NULL,
  tier      sponsor_tier NOT NULL DEFAULT 'partner',
  logo_url  TEXT,
  website   TEXT,
  user_id   UUID REFERENCES users(id) ON DELETE SET NULL
);

-- ─────────────────────────────────────────────────────────────
-- Volunteers & Attendance
-- ─────────────────────────────────────────────────────────────
CREATE TABLE volunteers (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_desc TEXT,
  shift     TEXT
);

CREATE TABLE attendance (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  event_id    UUID REFERENCES events(id) ON DELETE SET NULL,
  scanned_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  scanned_by  UUID REFERENCES users(id) ON DELETE SET NULL
);

-- Helpful indexes
CREATE INDEX idx_reg_event ON registrations(event_id);
CREATE INDEX idx_match_event ON matches(event_id);
CREATE INDEX idx_tickets_owner ON tickets(owner_id);
CREATE INDEX idx_participants_school ON participants(school_id);
