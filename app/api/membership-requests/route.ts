import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const filePath = path.join(
      process.cwd(),
      "data",
      "trainee-registrations.json"
    );

    const dataDirectory = path.dirname(filePath);

    if (!fs.existsSync(dataDirectory)) {
      fs.mkdirSync(dataDirectory, { recursive: true });
    }

    let registrations = [];

    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf8");

      if (fileContent.trim()) {
        registrations = JSON.parse(fileContent);
      }
    }

    registrations.push({
      ...data,
      paymentStatus: "غير مدفوع",
      registrationStatus: "جديد",
      createdAt: new Date().toISOString(),
    });

    fs.writeFileSync(
      filePath,
      JSON.stringify(registrations, null, 2),
      "utf8"
    );

    return NextResponse.json({
      success: true,
      message: "تم حفظ بيانات التسجيل بنجاح",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "حدث خطأ أثناء حفظ بيانات التسجيل",
      },
      { status: 500 }
    );
  }
}