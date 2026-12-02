import { NextResponse } from "next/server";
import crypto from "crypto";

export const runtime = "nodejs";

const SESSION_HOURS = 8;

function sign(value: string, secret: string) {
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

export async function POST(request: Request) {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SECRET;

  if (!password || !secret) {
    return NextResponse.json(
      { success: false, message: "إعدادات الدخول غير مكتملة في الخادم" },
      { status: 500 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const given = Buffer.from(String(body?.password ?? ""));
  const real = Buffer.from(password);

  const ok = given.length === real.length && crypto.timingSafeEqual(given, real);

  if (!ok) {
    // تأخير بسيط يُبطئ محاولات التخمين
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json(
      { success: false, message: "الرقم السري غير صحيح" },
      { status: 401 }
    );
  }

  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const token = `${expires}.${sign(String(expires), secret)}`;

  const response = NextResponse.json({ success: true });
  response.cookies.set("admin_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  });

  return response;
}