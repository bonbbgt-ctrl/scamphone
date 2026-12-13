-- Phân quyền ở tầng cơ sở dữ liệu (không chỉ ẩn nút trên giao diện)
create function current_role_name() returns app_role language sql stable security definer set search_path = public as $$
  select role from profiles where id = auth.uid()
$$;
create function is_staff() returns boolean language sql stable as $$
  select coalesce(current_role_name() in ('moderator', 'editor', 'super_admin'), false)
$$;
create function is_super() returns boolean language sql stable as $$
  select coalesce(current_role_name() = 'super_admin', false)
$$;

alter table profiles enable row level security;
alter table scam_categories enable row level security;
alter table phone_numbers enable row level security;
alter table reports enable row level security;
alter table comments enable row level security;
alter table unlist_requests enable row level security;
alter table site_settings enable row level security;
alter table audit_log enable row level security;

-- Đọc công khai
create policy cat_read on scam_categories for select using (true);
create policy phone_read on phone_numbers for select using (not removed or is_staff());
create policy comment_read on comments for select using (not hidden or is_staff());
create policy settings_read on site_settings for select using (true);

-- Người dùng
create policy profile_self on profiles for select using (id = auth.uid() or is_staff());
create policy profile_update_self on profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from profiles where id = auth.uid()));
create policy report_insert on reports for insert with check (status = 'pending');
create policy report_read_own on reports for select using (reporter_id = auth.uid() or is_staff());
create policy comment_insert on comments for insert with check (auth.uid() is not null and author_id = auth.uid());
create policy unlist_insert on unlist_requests for insert with check (auth.uid() is not null);
create policy unlist_read_own on unlist_requests for select using (requester_id = auth.uid() or is_staff());

-- Nhân sự quản trị
create policy phone_staff_write on phone_numbers for all using (is_staff()) with check (is_staff());
create policy report_staff_write on reports for update using (is_staff());
create policy report_super_delete on reports for delete using (is_super());
create policy comment_staff_write on comments for update using (is_staff());
create policy comment_super_delete on comments for delete using (is_super());
create policy unlist_staff_write on unlist_requests for update using (is_staff());

-- Quyền tối cao
create policy profile_super_all on profiles for all using (is_super()) with check (is_super());
create policy settings_super_write on site_settings for all using (is_super()) with check (is_super());
create policy audit_read on audit_log for select using (is_staff());
