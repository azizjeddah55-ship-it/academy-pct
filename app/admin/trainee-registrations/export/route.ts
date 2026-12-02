import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const filePath = path.join(process.cwd(), "data", "trainee-registrations.json");

const COLUMNS: [string, string][] = [
  ["id", "رقم التسجيل"],
  ["course", "الدورة"],
  ["fullName", "الاسم الكامل"],
  ["gender", "الجنس"],
  ["age", "العمر"],
  ["email", "البريد الإلكتروني"],
  ["phone", "رقم الهاتف"],
  ["country", "الدولة"],
  ["city", "المدينة"],
  ["education", "المؤهل العلمي"],
  ["job", "الوظيفة"],
  ["workplace", "جهة العمل"],
  ["experience", "الخبرة"],
  ["desiredCourses", "الدورات المطلوبة"],
  ["paymentStatus", "حالة الدفع"],
  ["registrationStatus", "حالة التسجيل"],
  ["certificateNumber", "رقم الشهادة"],
  ["createdAt", "تاريخ التسجيل"],
];

function cell(value: unknown) {
  const text = String(value ?? "").replace(/"/g, '""');
  return `"${text}"`;
}

export async function GET() {
  try {
    const content = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, "utf8")
      : "[]";

    const registrations = content.trim() ? JSON.parse(content) : [];

    if (!Array.isArray(registrations)) {
      throw new Error("ملف التسجيلات ليس قائمة صحيحة");
    }

    const header = COLUMNS.map(([, label]) => cell(label)).join(",");
    const rows = registrations.map((r: Record<string, unknown>) =>
      COLUMNS.map(([key]) => cell(r[key])).join(",")
    );

    // BOM ليظهر العربي صحيحاً عند الفتح في Excel
    const csv = "\uFEFF" + [header, ...rows].join("\r\n");
    const day = new Date().toISOString().slice(0, 10);

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="trainee-registrations-${day}.csv"`,
      },
    });
  } catch (error) {
    console.error("Trainee registrations export error:", error);

    return NextResponse.json(
      { success: false, message: "حدث خطأ أثناء تصدير التسجيلات" },
      { status: 500 }
    );
  }
}