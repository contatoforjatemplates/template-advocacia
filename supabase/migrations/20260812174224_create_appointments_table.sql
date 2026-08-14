/*
# Create appointments table (single-tenant, no auth)

1. New Tables
- `appointments`
  - `id` (uuid, primary key)
  - `name` (text, not null) — full name of the requester
  - `email` (text, not null) — contact email
  - `phone` (text, not null) — phone or WhatsApp
  - `area` (text, not null) — area of legal interest (Civil, Trabalhista, etc.)
  - preferred_date (date, not null) — desired appointment date
  - preferred_time (time, not null) — desired appointment time
  - `message` (text, nullable) — brief description of the case
  - `status` (text, default 'pending') — processing status
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `appointments`.
- Allow anon + authenticated INSERT only (public can submit appointment requests).
- No SELECT/UPDATE/DELETE for anon (data is private to the office owner via dashboard).
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  area text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time time NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_appointments" ON appointments;
CREATE POLICY "anon_insert_appointments"
  ON appointments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
