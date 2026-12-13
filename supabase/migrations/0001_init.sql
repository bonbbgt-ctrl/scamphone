-- CheckSố: lược đồ ban đầu
create extension if not exists pgcrypto;

create type app_role as enum ('user', 'moderator', 'editor', 'super_admin');
create type report_status as enum ('pending', 'approved', 'rejected');
create type unlist_status as enum ('received', 'reviewing', 'resolved', 'denied');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  role app_role not null default 'user',
  created_at timestamptz not null default now()
);

create table scam_categories (
  key text primary key,
  label text not null,
  icon text not null default 'shield-alert',
  sort_order int not null default 0
);

-- Số điện thoại đã chuẩn hóa dạng E.164 (+84912345678)
create table phone_numbers (
  phone text primary key check (phone ~ '^\+[0-9]{8,15}$'),
  category text references scam_categories(key),
  risk_score int not null default 0 check (risk_score between 0 and 100),
  report_count int not null default 0,
  pinned boolean not null default false,
  whitelisted boolean not null default false,
  removed boolean not null default false,
  first_reported_at timestamptz,
  last_reported_at timestamptz,
  updated_at timestamptz not null default now()
);

create table reports (
  id uuid primary key default gen_random_uuid(),
  phone text not null references phone_numbers(phone) on delete cascade,
  reporter_id uuid references profiles(id) on delete set null,
  category text references scam_categories(key),
  description text not null check (char_length(description) between 10 and 1000),
  lost_money boolean not null default false,
  evidence_paths text[] not null default '{}',
  status report_status not null default 'pending',
  reject_reason text,
  reviewed_by uuid references profiles(id),
  created_at timestamptz not null default now()
);
create index on reports (status, created_at desc);
create index on reports (phone);

create table comments (
  id uuid primary key default gen_random_uuid(),
  phone text not null references phone_numbers(phone) on delete cascade,
  author_id uuid references profiles(id) on delete set null,
  category text references scam_categories(key),
  body text not null check (char_length(body) between 3 and 500),
  hidden boolean not null default false,
  flagged boolean not null default false,
  likes int not null default 0,
  created_at timestamptz not null default now()
);
create index on comments (phone, created_at desc);

create table unlist_requests (
  id uuid primary key default gen_random_uuid(),
  phone text not null references phone_numbers(phone) on delete cascade,
  requester_id uuid references profiles(id) on delete set null,
  reason text not null,
  status unlist_status not null default 'received',
  response text,
  due_at timestamptz not null default now() + interval '72 hours',
  created_at timestamptz not null default now()
);

create table site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references profiles(id),
  action text not null,
  target text,
  detail jsonb,
  created_at timestamptz not null default now()
);

-- Tự tạo hồ sơ khi có người đăng ký
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, display_name) values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();
