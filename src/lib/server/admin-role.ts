import type { AccountRecord } from "@/lib/server/db";

/** Đọc lúc chạy hàm, không lấy giá trị đã gắn sẵn lúc build. */
function readEnv(name: string): string {
  const value = process.env[name];
  return typeof value === "string" ? value : "";
}

function fold(value: string): string {
  const plain = value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/gi, "d")
    .trim()
    .replace(/^['"`]+|['"`]+$/g, "")
    .trim()
    .toLowerCase();
  return plain.replace(/\s+/g, "");
}

export function adminUsernames(): string[] {
  return readEnv("ONTOAN_ADMIN_USERNAME")
    .split(/[,;\n]+/)
    .map(fold)
    .filter(Boolean);
}

export function isConfiguredAdmin(username: string): boolean {
  const names = adminUsernames();
  if (names.length === 0) return false;
  return names.includes(fold(username));
}

export function promotedRole(username: string, role: AccountRecord["role"]): AccountRecord["role"] {
  if (isConfiguredAdmin(username)) return "admin";
  return role;
}

/** Chỉ báo có/không. Không trả về nội dung biến môi trường. */
export function adminEnvStatus(username?: string | null): { adminEnvPresent: boolean; matchesCurrentUser: boolean } {
  return {
    adminEnvPresent: adminUsernames().length > 0,
    matchesCurrentUser: Boolean(username) && isConfiguredAdmin(username ?? ""),
  };
}
