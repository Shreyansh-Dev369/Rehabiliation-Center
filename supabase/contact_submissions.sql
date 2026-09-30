create extension if not exists pgcrypto;

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  relationship text,
  substance text,
  urgency text,
  message text,
  source text,
  ip_address text,
  page_path text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  gbraid text,
  wbraid text,
  email_status text not null default 'pending'
    check (email_status in ('pending', 'sent', 'failed', 'not_configured')),
  email_error text,
  resend_message_id text
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

create index if not exists contact_submissions_phone_idx
  on public.contact_submissions (phone);

alter table public.contact_submissions enable row level security;

-- No public select/insert policy is needed.
-- Server-side logging should use SUPABASE_SERVICE_ROLE_KEY, which bypasses RLS.
