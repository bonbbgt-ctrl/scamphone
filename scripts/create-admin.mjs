// Tạo (hoặc nâng quyền) tài khoản super_admin.
// Dùng: npm run create-admin -- --email ban@example.com --password "MatKhauManh!"
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const email = arg("email", "admin@checkso.local");
const password = arg("password", "ChangeMe!2026");

const env = {};
if (fs.existsSync(".env.local")) {
  for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m) env[m[1]] = m[2];
  }
}
const url = env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("✗ Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong .env.local");
  process.exit(1);
}

const sb = createClient(url, key, { auth: { persistSession: false } });

let id;
const created = await sb.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
  user_metadata: { name: "Quản trị viên" },
});
if (created.error) {
  const list = await sb.auth.admin.listUsers({ page: 1, perPage: 200 });
  const found = list.data?.users?.find((u) => u.email === email);
  if (!found) {
    console.error("✗ Không tạo được tài khoản:", created.error.message);
    process.exit(1);
  }
  id = found.id;
  await sb.auth.admin.updateUserById(id, { password });
} else {
  id = created.data.user.id;
}

const upd = await sb.from("profiles").update({ role: "super_admin", display_name: "Quản trị viên" }).eq("id", id);
if (upd.error) {
  console.error("✗ Không nâng quyền được:", upd.error.message);
  process.exit(1);
}
console.log(`\n✓ Super admin sẵn sàng\n  Email:    ${email}\n  Mật khẩu: ${password}\n  (đổi mật khẩu này trước khi đưa lên môi trường thật)`);
