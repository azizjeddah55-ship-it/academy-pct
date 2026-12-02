import { createHmac, timingSafeEqual } from "crypto";

function secret() {
  const s = process.env.ACTIVATION_SECRET;
  if (!s) throw new Error("ACTIVATION_SECRET غير مضبوط في .env.local");
  return s;
}

function hmac(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest();
}

/* ---------- كوكي الوصول بعد التفعيل ---------- */

export const ACCESS_COOKIE = "academy_access";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // سنة

export function createAccessToken(course: string, nameKey: string) {
  const exp = Date.now() + COOKIE_MAX_AGE * 1000;
  const sig = hmac(JSON.stringify(["access", course, nameKey, exp])).toString("hex");
  return Buffer.from(JSON.stringify([course, nameKey, exp, sig])).toString("base64url");
}

export function verifyAccessToken(token: string | undefined, course: string) {
  if (!token) return false;
  try {
    const [c, n, exp, sig] = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    const a = Buffer.from(String(sig), "hex");
    const b = hmac(JSON.stringify(["access", c, n, exp]));
    return a.length === b.length && timingSafeEqual(a, b) && c === course && Number(exp) > Date.now();
  } catch {
    return false;
  }
}

/* ---------- حماية من تخمين الأرقام: 5 محاولات خاطئة لكل اسم ثم انتظار 15 دقيقة ---------- */

const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; first: number }>();

export function isLocked(key: string) {
  const a = attempts.get(key);
  return !!a && Date.now() - a.first < WINDOW_MS && a.count >= MAX_FAILS;
}

export function recordFailure(key: string) {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || now - a.first >= WINDOW_MS) attempts.set(key, { count: 1, first: now });
  else a.count++;
}

export function clearFailures(key: string) {
  attempts.delete(key);
}