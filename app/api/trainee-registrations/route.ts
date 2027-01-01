import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

const dataDirectory = process.env.VERCEL ? "/tmp" : path.join(process.cwd(), "data");
const filePath = path.join(
  dataDirectory,
  "trainee-registrations.json"
);

const EXPORT_COLUMNS: [string, string][] = [
  ["id", "رقم التسجيل"],
  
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

function csvCell(value: unknown) {
  const text = String(value ?? "").replace(/"/g, '""');
  return `"${text}"`;
}

function ensureDataFile() {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
  }

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf8");
  }
}

// قراءة التسجيلات (أو تصديرها كملف Excel عند وجود ?export=1)
export async function GET(request: Request) {
  try {
    ensureDataFile();

    const content = fs.readFileSync(filePath, "utf8");
    const registrations = content.trim()
      ? JSON.parse(content)
      : [];

    if (!Array.isArray(registrations)) {
      throw new Error("ملف التسجيلات ليس قائمة صحيحة");
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("export") === "1") {
      const header = EXPORT_COLUMNS.map(([, label]) => csvCell(label)).join(",");
      const rows = registrations.map((r: Record<string, unknown>) =>
        EXPORT_COLUMNS.map(([key]) => csvCell(r[key])).join(",")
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
    }

    return NextResponse.json(registrations);
  } catch (error) {
    console.error("Trainee registrations GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "حدث خطأ أثناء قراءة بيانات المتدربين",
      },
      { status: 500 }
    );
  }
}

// حفظ تسجيل جديد
export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return NextResponse.json(
        {
          success: false,
          message: "بيانات التسجيل غير صحيحة",
        },
        { status: 400 }
      );
    }

    const requiredFields = [
      
      ["fullName", "الاسم الكامل"],
      ["gender", "الجنس"],
      ["age", "العمر"],
      ["email", "البريد الإلكتروني"],
      ["phone", "رقم الهاتف"],
      ["country", "الدولة"],
      ["city", "المدينة"],
      ["education", "المؤهل العلمي"],
    ];

    for (const [field, label] of requiredFields) {
      if (
        data[field] === undefined ||
        data[field] === null ||
        String(data[field]).trim() === ""
      ) {
        return NextResponse.json(
          {
            success: false,
            message: `حقل ${label} مطلوب`,
          },
          { status: 400 }
        );
      }
    }

    ensureDataFile();

    const content = fs.readFileSync(filePath, "utf8");

    const registrations = content.trim()
      ? JSON.parse(content)
      : [];

    if (!Array.isArray(registrations)) {
      throw new Error("ملف التسجيلات ليس قائمة صحيحة");
    }

    const newRegistration = {
      id: `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

      course: String(data.course || data.courseTitle || "دورة تدريبية").trim(),
      fullName: String(data.fullName).trim(),
      gender: String(data.gender).trim(),
      age: String(data.age).trim(),
      email: String(data.email).trim(),
      phone: String(data.phone).trim(),
      country: String(data.country).trim(),
      city: String(data.city).trim(),
      education: String(data.education).trim(),

      job: String(data.job || "").trim(),
      workplace: String(data.workplace || "").trim(),
      experience: String(data.experience || "").trim(),
      desiredCourses: String(data.desiredCourses || "").trim(),

      paymentStatus: "غير مدفوع",
      registrationStatus: "جديد",
      createdAt: new Date().toISOString(),
    };

    registrations.push(newRegistration);

    fs.writeFileSync(
      filePath,
      JSON.stringify(registrations, null, 2),
      "utf8"
    );

    return NextResponse.json(
      {
        success: true,
        message: "تم حفظ بيانات التسجيل بنجاح",
        registration: newRegistration,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Trainee registration POST error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "خطأ: " + (error instanceof Error ? error.message : String(error)),
      },
      { status: 500 }
    );
  }
}

// إصدار رقم شهادة متسلسل ثابت (مرة واحدة لكل متدرب)
export async function PATCH(request: Request) {
  try {
    const { id, course } = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, message: "رقم التسجيل مطلوب" },
        { status: 400 }      );
    }

    ensureDataFile();

    const content = fs.readFileSync(filePath, "utf8");
    const registrations = content.trim() ? JSON.parse(content) : [];

    if (!Array.isArray(registrations)) {
      throw new Error("ملف التسجيلات ليس قائمة صحيحة");
    }

    const reg = registrations.find(
      (r: { id: string | number }) => String(r.id) === String(id)
    );

    if (!reg) {
      return NextResponse.json(
        { success: false, message: "التسجيل غير موجود" },
        { status: 404 }
      );
    }

    if (reg.certificateNumber) {
      return NextResponse.json({
        success: true,
        certificateNumber: reg.certificateNumber,
      });
    }

    const year = new Date().getFullYear();

    let maxSeq = 0;
    for (const r of registrations) {
      const m = String(r.certificateNumber || "").match(/^(\d+)-(\d{4})$/);
      if (m && Number(m[2]) === year) {
        maxSeq = Math.max(maxSeq, Number(m[1]));
      }
    }

    const certificateNumber = `${String(maxSeq + 1).padStart(5, "0")}-${year}`;
    reg.certificateNumber = certificateNumber;
    reg.certificateIssuedAt = new Date().toISOString();
    reg.certificateCourse = String(course || reg.course || "").trim();
    reg.certificateTraineeName = String(reg.fullName || "").trim();

    fs.writeFileSync(
      filePath,
      JSON.stringify(registrations, null, 2),
      "utf8"
    );

    return NextResponse.json({ success: true, certificateNumber });
  } catch (error) {
    console.error("Certificate number PATCH error:", error);

    return NextResponse.json(
      { success: false, message: "حدث خطأ أثناء إصدار رقم الشهادة" },
      { status: 500 }
    );
  }
}