import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import crypto from "crypto";
import { ACCESS_COOKIE, verifyAccessToken } from "./lib/activation";
import { isPaidCourse } from "./lib/courses";

function isAdmin(token: string | undefined) {
  const secret = process.env.ADMIN_SECRET;
  if (!token || !secret) return false;

  const [expires, signature] = token.split(".");
  if (!expires || !signature) return false;
  if (Number(expires) < Date.now()) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(expires)
    .digest("hex");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);

  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// الدورة المدفوعة التي يحميها هذا المسار (أو "" إن لم يكن محمياً)
// تُقرأ الدورات المدفوعة من الملف lib/courses.ts
function paidCourseOf(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);

  // /training/<دورة>/learn
  if (
    parts.length === 3 &&
    parts[0] === "training" &&
    parts[2] === "learn" &&
    isPaidCourse(parts[1])
  ) {
    return parts[1];
  }

  // /uploads/<دورة>/...  (الفيديوهات وملف PDF)
  if (parts.length >= 3 && parts[0] === "uploads" && isPaidCourse(parts[1])) {
    return parts[1];
  }

  return "";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // login page is open to everyone
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const adminOk = isAdmin(request.cookies.get("admin_session")?.value);

  // محتوى الدورات المدفوعة: للمفعَّلين فقط (والإدارة)
  const paidCourse = paidCourseOf(pathname);
  if (paidCourse) {
    const ok =
      adminOk ||
      verifyAccessToken(request.cookies.get(ACCESS_COOKIE)?.value, paidCourse);

    if (ok) return NextResponse.next();

    if (pathname.startsWith("/uploads/")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    return NextResponse.redirect(new URL("/training/activate", request.url));
  }

  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");

  // reading and exporting trainee data: admin only
  // (POST for new registrations and PATCH for certificate numbers stay open)
  const isProtectedData =
    pathname.startsWith("/api/trainee-registrations") &&
    request.method === "GET";

  if (!isAdminPage && !isProtectedData) {
    return NextResponse.next();
  }

  if (adminOk) {
    return NextResponse.next();
  }

  if (isProtectedData) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/api/trainee-registrations",
    "/api/trainee-registrations/:path*",
    "/training/:slug/learn",
    "/uploads/:slug/:path*",
  ],
};