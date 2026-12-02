create table public.payment_events (
  id uuid primary key default gen_random_uuid(),
  stripe_event_id text not null unique,
  event_type text not null,
  environment text not null check (environment in ('sandbox','live')),
  programme text,
  plan text,
  customer_email text,
  stripe_customer_id text,
  stripe_subscription_id text,
  amount_minor bigint,
  currency text,
  status text,
  created_at timestamptz not null default now()
);
create index payment_events_sub_idx on public.payment_events(stripe_subscription_id);
alter table public.payment_events enable row level security;
revoke all on public.payment_events from anon, authenticated;
grant all on public.payment_events to service_role;