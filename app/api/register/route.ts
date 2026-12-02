import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // الدولة إلزامية
    if (!data.country || String(data.country).trim() === "") {
      return NextResponse.json(
        {
          success: false,
          message: "الدولة مطلوبة",
        },
        { status: 400 }
      );
    }

    // المهنة اختيارية
    // دورات ترغب الحصول عليها اختيارية
    // الهاتف يُقبل كما كتبه المسجل دون أي تقييد

    console.log("✅ تسجيل جديد:", data);

    return NextResponse.json({
      success: true,
      message: "تم التسجيل بنجاح",
    });
  } catch (e) {
    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}