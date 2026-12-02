import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function createSessionToken() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured");
  }

  const payload = {
    role: "admin",
    exp: Date.now() + 8 * 60 * 60 * 1000,
  };

  const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString(
    "base64url"
  );

  const signature = crypto
    .createHmac("sha256", secret)
    .update(payloadBase64)
    .digest("base64url");

  return `${payloadBase64}.${signature}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const password = body?.password;

    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword) {
      return NextResponse.json(
        {
          message: "لم يتم إعداد كلمة مرور الإدارة بعد.",
        },
        { status: 500 }
      );
    }

    if (
      typeof password !== "string" ||
      password.length !== adminPassword.length ||
      !crypto.timingSafeEqual(
        Buffer.from(password),
        Buffer.from(adminPassword)
      )
    ) {
      return NextResponse.json(
        {
          message: "الرقم السري غير صحيح.",
        },
        { status: 401 }
      );
    }

    const sessionToken = createSessionToken();

    const response = NextResponse.json({
      success: true,
      message: "تم تسجيل الدخول بنجاح.",
    });

    response.cookies.set("admin_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 8 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      {
        message: "حدث خطأ في خادم تسجيل الدخول.",
      },
      { status: 500 }
    );
  }
}