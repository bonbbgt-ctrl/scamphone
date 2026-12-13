// Cài đặt một lệnh: Supabase local → .env.local → migrations + seed → tài khoản super admin.
import { execSync } from "node:child_process";
import fs from "node:fs";

const run = (cmd) => {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
};

try {
  execSync("docker info", { stdio: "ignore" });
} catch {
  console.error("\n✗ Docker chưa chạy. Hãy mở Docker Desktop rồi chạy lại: npm run setup\n");
  process.exit(1);
}

run("npx supabase start");

const raw = execSync("npx supabase status -o env", { encoding: "utf8" });
const env = {};
for (const line of raw.split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)="?(.*?)"?$/);
  if (m) env[m[1]] = m[2];
}
if (!env.API_URL || !env.ANON_KEY || !env.SERVICE_ROLE_KEY) {
  console.error("✗ Không đọc được khoá từ `supabase status`. Chạy thử: npx supabase status -o env");
  process.exit(1);
}

if (!fs.existsSync(".env.local")) {
  fs.writeFileSync(
    ".env.local",
    [
      `NEXT_PUBLIC_SUPABASE_URL=${env.API_URL}`,
      `NEXT_PUBLIC_SUPABASE_ANON_KEY=${env.ANON_KEY}`,
      `SUPABASE_SERVICE_ROLE_KEY=${env.SERVICE_ROLE_KEY}`,
      "NEXT_PUBLIC_SITE_URL=http://localhost:3000",
      "",
    ].join("\n"),
  );
  console.log("\n✓ Đã tạo .env.local");
} else {
  console.log("\n• .env.local đã có, giữ nguyên");
}

run("npx supabase db reset");
run("node scripts/create-admin.mjs");

console.log(`
✓ Xong! Chạy:  npm run dev   rồi mở http://localhost:3000
  Admin:       http://localhost:3000/admin  (thông tin đăng nhập ở trên)
  Supabase UI: http://127.0.0.1:54323
`);
