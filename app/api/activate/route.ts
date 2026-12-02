import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { readPayments, normalizeName } from "../../../lib/payments";
import {
  ACCESS_COOKIE,
  COOKIE_MAX_AGE,
  clearFailures,
  createAccessToken,
  isLocked,
  recordFailure,
} from "../../../lib/activation";

export const runtime = "nodejs";

const traineesFile = path.join(
  process.cwd(),
  "data",
  "trainee-registrations.json"
);

type Registration = { id?: string | number; fullName?: string; course?: string };

function readRegistrations(): Registration[] {
  try {
    if (!fs.existsSync(traineesFile)) return [];
    const list = JSON.parse(fs.readFileSync(traineesFile, "utf8"));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// رقم تسجيل المتدرب من سجل التسجيلات، يُستخدم لإصدار رقم شهادته
function findRegistrationId(nameKey: string, course: string): string {
  const byName = readRegistrations().filter(
    (r) => normalizeName(String(r.fullName ?? "")) === nameKey
  );
  const byCourse = byName.filter((r) => String(r.course ?? "") === course);

  const pool = byCourse.length ? byCourse : byName;
  const last = pool[pool.length - 1];

  return last?.id ? String(last.id) : "";
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const code = String(body?.code ?? "").trim();
  const urlId = String(body?.registrationId ?? "").trim();

  // الاسم يؤخذ آلياً من سجل التسجيل إن وُجد رقم التسجيل، وإلا من الحقل
  const reg = urlId
    ? readRegistrations().find((r) => String(r.id) === urlId)
    : undefined;

  const name = reg?.fullName
    ? String(reg.fullName).trim()
    : String(body?.name ?? "").trim();

  if (urlId && !reg && !name) {
    return NextResponse.json(
      {
        ok: false,
        needName: true,
        message: "لم نجد تسجيلك تلقائياً. اكتب اسمك كما سجّلته ثم رقم التفعيل.",
      },
      { status: 404 }
    );
  }

  if (!name || !code) {
    return NextResponse.json(
      { ok: false, message: reg ? "اكتب رقم التفعيل." : "اكتب اسمك ورقم التفعيل." },
      { status: 400 }
    );
  }

  const nameKey = normalizeName(name);
  const lockKey = reg ? `id:${urlId}` : nameKey;

  if (isLocked(lockKey)) {
    return NextResponse.json(
      { ok: false, message: "محاولات خاطئة كثيرة. حاول بعد 15 دقيقة، أو تواصل معنا." },
      { status: 429 }
    );
  }

  const match = readPayments().find(
    (p) =>
      p.status === "approved" &&
      p.activationCode.toLowerCase() === code.toLowerCase() &&
      (normalizeName(p.traineeName) === nameKey ||
        (!!urlId &&
          String((p as { registrationId?: unknown }).registrationId ?? "") ===
            urlId))
  );

  if (!match) {
    recordFailure(lockKey);
    return NextResponse.json(
      {
        ok: false,
        message: reg
          ? "رقم التفعيل غير صحيح، أو لم يُعتمد دفعك بعد."
          : "الاسم أو رقم التفعيل غير صحيح. اكتب الاسم كما سجّلته عند الدفع.",
      },
      { status: 401 }
    );
  }

  clearFailures(lockKey);

  const paymentRegId = String(
    (match as { registrationId?: unknown }).registrationId ?? ""
  );
  const registrationId =
    (reg ? urlId : "") ||
    paymentRegId ||
    findRegistrationId(nameKey, String(match.course));

  const res = NextResponse.json({
    ok: true,
    course: match.course,
    registrationId,
  });
  res.cookies.set(ACCESS_COOKIE, createAccessToken(match.course, nameKey), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return res;
}