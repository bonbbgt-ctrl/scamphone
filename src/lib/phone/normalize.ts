/** Chuẩn hóa về E.164. Chấp nhận 09xx…, 84…, +84…, 0084…, và số quốc tế. Trả null nếu không hợp lệ. */
export function normalizePhone(input: string): string | null {
  let s = input.replace(/[\s.\-()]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("0") && !s.startsWith("00")) s = "+84" + s.slice(1);
  else if (/^84\d+$/.test(s)) s = "+" + s;
  return /^\+\d{8,15}$/.test(s) ? s : null;
}

export function formatPhone(e164: string): string {
  if (e164.startsWith("+84")) {
    const n = "0" + e164.slice(3);
    return n.replace(/^(\d{4})(\d{3})(\d+)$/, "$1 $2 $3");
  }
  return e164;
}
