create table if not exists invoices (
  id text primary key,
  user_id text,
  client_name text not null,
  client_email text,
  invoice_number text not null,
  amount numeric not null,
  currency text not null default 'USD',
  due_date date not null,
  work_description text,
  payment_link text,
  tone text not null default 'firm',
  status text not null default 'sent',
  created_at timestamptz not null default now()
);

create table if not exists subscriptions (
  user_id text primary key,
  stripe_customer_id text,
  stripe_subscription_id text,
  status text not null default 'none',
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists purchase_intent_leads (
  id text primary key,
  email text not null unique,
  business_type text not null,
  invoice_volume text not null,
  collection_pain text not null default '',
  source text not null default 'app',
  created_at timestamptz not null default now()
);

create index if not exists invoices_user_id_idx on invoices(user_id);
create index if not exists invoices_due_date_idx on invoices(due_date);
create index if not exists invoices_status_idx on invoices(status);
create index if not exists subscriptions_stripe_customer_id_idx on subscriptions(stripe_customer_id);
create index if not exists subscriptions_stripe_subscription_id_idx on subscriptions(stripe_subscription_id);
create index if not exists purchase_intent_leads_created_at_idx on purchase_intent_leads(created_at);
