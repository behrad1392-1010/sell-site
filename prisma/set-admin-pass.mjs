// یک‌بار مصرف: تنظیم رمز تصادفی مدیر در .env (فقط Local)
import fs from "node:fs";
import crypto from "node:crypto";

const envPath = new URL("../.env", import.meta.url);
let s = fs.readFileSync(envPath, "utf8");
const current = s.match(/ADMIN_PASSWORD="([^"]*)"/);
if (current && current[1]) {
  console.log("ADMIN_PASSWORD از قبل تنظیم شده:", current[1]);
} else {
  const pw = crypto.randomBytes(9).toString("base64url");
  s = s.replace(/ADMIN_PASSWORD="[^"]*"/, `ADMIN_PASSWORD="${pw}"`);
  fs.writeFileSync(envPath, s, "utf8");
  console.log("ADMIN_PASSWORD جدید:", pw);
}
