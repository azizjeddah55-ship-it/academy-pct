import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { createHash, timingSafeEqual } from "crypto";
import { readPayments, writePayments, type Payment } from "../../../lib/payments";

export const runtime = "nodejs";

const traineesFile = path.join(
  process.cwd(),
  "data",
  "trainee-registrations.json"
);

type Registration = {
  id?: string | number;
  fullName?: string;
  country?: string;
  course?: string;
};

function findRegistration(id: string): Registration | undefined {
  try {
    if (!id || !fs.existsSync(traineesFile)) return undefined;
    const list = JSON.parse(fs.readFileSync(traineesFile, "utf8"));
    if (!Array.isArray(list)) return undefined;
    return list.find((r: Registration) => String(r.id) === id);
  } catch {
    return undefined;
  }
}

function isAdmin(req: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const given = req.headers.get("x-admin-password") || "";
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

const deny = () =>
  NextResponse.json({ success: false, message: "كلمة السر غير صحيحة." }, { status: 401 });

const clip = (v: unknown) => String(v ?? "").trim().slice(0, 200);

// المتدرب: إرسال بيانات الدفع (الاسم يُؤخذ آلياً من سجل التسجيل)
export async function POST(req: Request) {
  try {
    const d = await req.json().catch(() => null);

    const registrationId = clip(d?.registrationId);
    const reg = findRegistration(registrationId);
    const regName = reg?.fullName ? clip(reg.fullName) : "";

    const fields = {
      course: clip(d?.course) || (reg?.course ? clip(reg.course) : ""),
      traineeName: regName || clip(d?.traineeName),
      receiptName: clip(d?.receiptName) || regName,
      amount: clip(d?.amount),
      country: clip(d?.country) || (reg?.country ? clip(reg.country) : ""),
    };
    if (Object.values(fields).some((v) => !v)) {
      return NextResponse.json(
        { success: false, message: "أكمل جميع الحقول." },
        { status: 400 }
      );
    }

    const list = readPayments();
    const payment: Payment & { registrationId: string } = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ...fields,
      createdAt: new Date().toISOString(),
      status: "pending",
      activationCode: "",
      registrationId: reg ? registrationId : "",
    };
    list.push(payment);
    writePayments(list);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (e) {
    console.error("Payments POST error:", e);
    return NextResponse.json(
      { success: false, message: "حدث خطأ أثناء حفظ بيانات الدفع." },
      { status: 500 }
    );
  }
}

// الأدمن: قراءة كل الدفعات
export async function GET(req: Request) {
  if (!isAdmin(req)) return deny();
  try {
    return NextResponse.json(readPayments());
  } catch (e) {
    console.error("Payments GET error:", e);
    return NextResponse.json({ success: false, message: "تعذّرت قراءة الدفعات." }, { status: 500 });
  }
}

// الأدمن: حفظ رقم التفعيل أو الرفض
export async function PATCH(req: Request) {
  if (!isAdmin(req)) return deny();
  try {
    const d = await req.json().catch(() => null);
    const id = String(d?.id ?? "");
    const action = String(d?.action ?? "");
    const code = String(d?.code ?? "").trim();

    const list = readPayments();
    const p = list.find((x) => x.id === id);
    if (!p) {
      return NextResponse.json({ success: false, message: "الدفعة غير موجودة." }, { status: 404 });
    }

    if (action === "approve") {
      if (!code) {
        return NextResponse.json({ success: false, message: "اكتب رقم التفعيل أولاً." }, { status: 400 });
      }
      p.status = "approved";
      p.activationCode = code;
    } else if (action === "reject") {
      p.status = "rejected";
      p.activationCode = "";
    } else {
      return NextResponse.json({ success: false, message: "إجراء غير معروف." }, { status: 400 });
    }

    writePayments(list);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Payments PATCH error:", e);
    return NextResponse.json({ success: false, message: "حدث خطأ أثناء الحفظ." }, { status: 500 });
  }
}