/*
# Create contact_enquiries table (single-tenant, no auth)

1. New Tables
- `contact_enquiries`
- `id` (uuid, primary key)
- `name` (text, not null) — sender's name
- `email` (text, not null) — sender's email address
- `enquiry_type` (text, not null) — category chosen in the contact form
- `project_details` (text, not null) — message from the sender
- `created_at` (timestamp, default now)
2. Security
- Enable RLS on `contact_enquiries`.
- Grant INSERT to `anon` + `authenticated` so the public contact form can submit.
- Allow anon + authenticated INSERT only — visitors may submit enquiries but cannot read, edit, or delete them.
*/

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  enquiry_type text NOT NULL,
  project_details text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_enquiries" ON contact_enquiries;
CREATE POLICY "anon_insert_contact_enquiries" ON contact_enquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);