-- Logic nghiệp vụ nằm ở CSDL: mọi hàm quản trị tự kiểm tra vai trò và tự ghi nhật ký.

alter table phone_numbers add column score_override int check (score_override between 0 and 100);

create table daily_stats (day date primary key default current_date, lookups int not null default 0);
create table comment_likes (
  comment_id uuid references comments(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  primary key (comment_id, user_id)
);
create table rate_limits (key text, bucket timestamptz, hits int not null default 0, primary key (key, bucket));

alter table daily_stats enable row level security;
alter table comment_likes enable row level security;
alter table rate_limits enable row level security;
create policy stats_read on daily_stats for select using (true);
create policy likes_own on comment_likes for select using (user_id = auth.uid());

-- ===== Tiện ích phân quyền =====
create function role_rank(r app_role) returns int language sql immutable as $$
  select case r when 'user' then 0 when 'moderator' then 1 when 'editor' then 2 else 3 end
$$;
create function require_role(p_min app_role) returns void language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or role_rank(coalesce(current_role_name(), 'user')) < role_rank(p_min) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
end $$;
create function log_audit(a text, t text, d jsonb default null) returns void language sql security definer set search_path = public as $$
  insert into audit_log (actor_id, action, target, detail) values (auth.uid(), a, t, d)
$$;
revoke execute on function log_audit(text, text, jsonb) from public, anon, authenticated;

-- ===== View công khai (che tên tác giả) =====
create view public_comments with (security_invoker = false) as
  select c.id, c.phone, c.category, c.body, c.likes, c.created_at,
         case when p.display_name is null or char_length(p.display_name) < 2 then 'Ẩn danh'
              else left(p.display_name, 1) || '***' || right(p.display_name, 1) end as author_mask
  from comments c left join profiles p on p.id = c.author_id
  where not c.hidden;
create view phone_category_stats with (security_invoker = false) as
  select phone, category, count(*)::int as n from reports
  where status = 'approved' and category is not null group by phone, category;
grant select on public_comments, phone_category_stats to anon, authenticated;

-- ===== Tính lại điểm một số =====
create function recompute_phone(p text) returns void language plpgsql security definer set search_path = public as $$
declare n int; top text; sc int; ov int;
begin
  select count(*) into n from reports where phone = p and status = 'approved';
  select category into top from reports where phone = p and status = 'approved' and category is not null
    group by category order by count(*) desc limit 1;
  select score_override into ov from phone_numbers where phone = p;
  sc := least(100, case when n = 0 then 0 else 25 + n * 6 end);
  update phone_numbers set
    report_count = n,
    category = coalesce(top, category),
    risk_score = coalesce(ov, sc),
    first_reported_at = coalesce(first_reported_at, (select min(created_at) from reports where phone = p and status = 'approved')),
    last_reported_at = (select max(created_at) from reports where phone = p and status = 'approved'),
    updated_at = now()
  where phone = p;
end $$;
revoke execute on function recompute_phone(text) from public, anon, authenticated;

-- ===== Hàm cho người dùng =====
create function public_stats() returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'reported_numbers', (select count(*) from phone_numbers where report_count > 0 and not removed),
    'total_reports', (select coalesce(sum(report_count), 0) from phone_numbers where not removed),
    'lookups_today', coalesce((select lookups from daily_stats where day = current_date), 0))
$$;
create function track_lookup() returns void language sql security definer set search_path = public as $$
  insert into daily_stats (day, lookups) values (current_date, 1)
  on conflict (day) do update set lookups = daily_stats.lookups + 1
$$;
create function hit_rate_limit(p_key text, p_max int, p_window_seconds int) returns boolean
language plpgsql security definer set search_path = public as $$
declare b timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds); h int;
begin
  insert into rate_limits (key, bucket, hits) values (p_key, b, 1)
  on conflict (key, bucket) do update set hits = rate_limits.hits + 1 returning hits into h;
  delete from rate_limits where bucket < now() - interval '1 day' and random() < 0.01;
  return h <= p_max;
end $$;
create function submit_report(p_phone text, p_category text, p_description text, p_lost boolean, p_evidence text[] default '{}')
returns uuid language plpgsql security definer set search_path = public as $$
declare rid uuid;
begin
  if p_phone !~ '^\+[0-9]{8,15}$' then raise exception 'invalid_phone'; end if;
  insert into phone_numbers (phone) values (p_phone) on conflict do nothing;
  insert into reports (phone, reporter_id, category, description, lost_money, evidence_paths)
  values (p_phone, auth.uid(), p_category, p_description, coalesce(p_lost, false), coalesce(p_evidence, '{}'))
  returning id into rid;
  return rid;
end $$;
create function add_comment(p_phone text, p_body text, p_category text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_phone !~ '^\+[0-9]{8,15}$' then raise exception 'invalid_phone'; end if;
  insert into phone_numbers (phone) values (p_phone) on conflict do nothing;
  insert into comments (phone, author_id, category, body) values (p_phone, auth.uid(), p_category, p_body) returning id into cid;
  return cid;
end $$;
create function toggle_like(p_comment uuid) returns int language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if exists (select 1 from comment_likes where comment_id = p_comment and user_id = auth.uid()) then
    delete from comment_likes where comment_id = p_comment and user_id = auth.uid();
    update comments set likes = greatest(likes - 1, 0) where id = p_comment;
  else
    insert into comment_likes values (p_comment, auth.uid());
    update comments set likes = likes + 1 where id = p_comment;
  end if;
  return (select likes from comments where id = p_comment);
end $$;
create function flag_comment(p_comment uuid) returns void language sql security definer set search_path = public as $$
  update comments set flagged = true where id = p_comment
$$;
create function submit_unlist(p_phone text, p_reason text) returns uuid language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if auth.uid() is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_phone !~ '^\+[0-9]{8,15}$' then raise exception 'invalid_phone'; end if;
  insert into phone_numbers (phone) values (p_phone) on conflict do nothing;
  insert into unlist_requests (phone, requester_id, reason) values (p_phone, auth.uid(), p_reason) returning id into uid;
  return uid;
end $$;

-- ===== Hàm quản trị =====
create function review_report(p_id uuid, p_approve boolean, p_reason text default null) returns void
language plpgsql security definer set search_path = public as $$
declare ph text;
begin
  perform require_role('moderator');
  update reports set status = case when p_approve then 'approved'::report_status else 'rejected'::report_status end,
    reject_reason = case when p_approve then null else p_reason end, reviewed_by = auth.uid()
  where id = p_id returning phone into ph;
  if ph is null then raise exception 'not_found'; end if;
  perform recompute_phone(ph);
  perform log_audit(case when p_approve then 'report.approve' else 'report.reject' end, p_id::text, jsonb_build_object('phone', ph, 'reason', p_reason));
end $$;
create function admin_set_number(p_phone text, p_score int, p_pinned boolean, p_whitelisted boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform require_role('editor');
  update phone_numbers set score_override = p_score, pinned = p_pinned, whitelisted = p_whitelisted, updated_at = now() where phone = p_phone;
  perform recompute_phone(p_phone);
  perform log_audit('number.update', p_phone, jsonb_build_object('score', p_score, 'pinned', p_pinned, 'whitelisted', p_whitelisted));
end $$;
create function admin_delete_number(p_phone text) returns void language plpgsql security definer set search_path = public as $$
begin
  perform require_role('super_admin');
  delete from phone_numbers where phone = p_phone;
  perform log_audit('number.delete', p_phone);
end $$;
create function admin_hide_comment(p_id uuid, p_hidden boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  perform require_role('moderator');
  update comments set hidden = p_hidden, flagged = false where id = p_id;
  perform log_audit(case when p_hidden then 'comment.hide' else 'comment.unhide' end, p_id::text);
end $$;
create function admin_delete_comment(p_id uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  perform require_role('super_admin');
  delete from comments where id = p_id;
  perform log_audit('comment.delete', p_id::text);
end $$;
create function admin_delete_report(p_id uuid) returns void language plpgsql security definer set search_path = public as $$
declare ph text;
begin
  perform require_role('super_admin');
  delete from reports where id = p_id returning phone into ph;
  if ph is not null then perform recompute_phone(ph); end if;
  perform log_audit('report.delete', p_id::text, jsonb_build_object('phone', ph));
end $$;
create function admin_resolve_unlist(p_id uuid, p_status unlist_status, p_response text) returns void
language plpgsql security definer set search_path = public as $$
declare ph text;
begin
  perform require_role('moderator');
  update unlist_requests set status = p_status, response = p_response where id = p_id returning phone into ph;
  if p_status = 'resolved' and ph is not null then update phone_numbers set whitelisted = true, updated_at = now() where phone = ph; end if;
  perform log_audit('unlist.' || p_status::text, p_id::text, jsonb_build_object('phone', ph));
end $$;
create function admin_set_role(p_user uuid, p_role app_role) returns void language plpgsql security definer set search_path = public as $$
begin
  perform require_role('super_admin');
  if p_user = auth.uid() then raise exception 'cannot_change_self'; end if;
  update profiles set role = p_role where id = p_user;
  perform log_audit('user.role', p_user::text, jsonb_build_object('role', p_role));
end $$;
create function admin_save_setting(p_key text, p_value jsonb) returns void language plpgsql security definer set search_path = public as $$
begin
  perform require_role('super_admin');
  insert into site_settings (key, value) values (p_key, p_value)
  on conflict (key) do update set value = excluded.value, updated_at = now();
  perform log_audit('setting.save', p_key, p_value);
end $$;
create function admin_dashboard() returns jsonb language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  perform require_role('moderator');
  select jsonb_build_object(
    'pending_reports', (select count(*) from reports where status = 'pending'),
    'pending_unlist', (select count(*) from unlist_requests where status in ('received', 'reviewing')),
    'total_numbers', (select count(*) from phone_numbers where not removed),
    'flagged_comments', (select count(*) from comments where flagged and not hidden),
    'lookups_today', coalesce((select lookups from daily_stats where day = current_date), 0),
    'series', (select coalesce(jsonb_agg(jsonb_build_object('day', d::date, 'n', coalesce(s.lookups, 0)) order by d), '[]'::jsonb)
               from generate_series(current_date - 13, current_date, interval '1 day') d left join daily_stats s on s.day = d::date)
  ) into r;
  return r;
end $$;

-- ===== Thời gian thực + lưu minh chứng =====
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table reports, comments, unlist_requests;
  end if;
end $$;

insert into storage.buckets (id, name, public) values ('evidence', 'evidence', false) on conflict do nothing;
create policy evidence_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'evidence' and (storage.foldername(name))[1] = auth.uid()::text);
create policy evidence_read on storage.objects for select to authenticated
  using (bucket_id = 'evidence' and ((storage.foldername(name))[1] = auth.uid()::text or is_staff()));
