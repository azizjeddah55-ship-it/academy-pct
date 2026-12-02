
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataDirectory = path.join(process.cwd(), "data");
const filePath = path.join(dataDirectory, "certificates.json");

type Certificate = {
  courseName: string;
  traineeName: string;
  issuedAt: string;
  certificateNumber: string;
};

function ensureFile() {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
  }

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf8");
  }
}

function readCertificates(): Certificate[] {
  ensureFile();

  const content = fs.readFileSync(filePath, "utf8");
  if (!content.trim()) return [];

  const parsed = JSON.parse(content);
  if (!Array.isArray(parsed)) return [];

  return parsed
    .filter(
      (item) =>
        item.courseName &&
        item.traineeName &&
        item.issuedAt &&
        item.certificateNumber
    )
    .map((item) => ({
      courseName: String(item.courseName),
      traineeName: String(item.traineeName),
      issuedAt: String(item.issuedAt),
      certificateNumber: String(item.certificateNumber),
    }));
}

function saveCertificates(certificates: Certificate[]) {
  fs.writeFileSync(
    filePath,
    JSON.stringify(certificates, null, 2),
    "utf8"
  );
}

export async function GET() {
  try {
    return NextResponse.json(readCertificates());
  } catch (error) {
    console.error("Certificates GET error:", error);

    return NextResponse.json(
      { message: "حدث خطأ أثناء قراءة بيانات الشهادات" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const courseName = String(data.courseName || "").trim();
    const traineeName = String(data.traineeName || "").trim();

    if (!courseName || !traineeName) {
      return NextResponse.json(
        { message: "عنوان الدورة واسم المتدرب مطلوبان" },
        { status: 400 }
      );
    }

    const certificates = readCertificates();

    const existing = certificates.find(
      (item) =>
        item.courseName === courseName &&
        item.traineeName === traineeName
    );

    if (existing) {
      return NextResponse.json({
        success: true,
        alreadyIssued: true,
        certificate: existing,
      });
    }

    const year = new Date().getFullYear();
    let sequence = certificates.length + 1;
    let certificateNumber = "";

        do {
      certificateNumber =
        `${String(sequence).padStart(5, "0")}-${year}`;
      sequence++;
    } while (
      certificates.some(
        (item) => item.certificateNumber === certificateNumber
      )
    );

    const certificate: Certificate = {
      courseName,
      traineeName,
      issuedAt: new Date().toISOString(),
      certificateNumber,
    };

    certificates.push(certificate);
    saveCertificates(certificates);

    return NextResponse.json({
      success: true,
      alreadyIssued: false,
      certificate,
    });
  } catch (error) {
    console.error("Certificates POST error:", error);

    return NextResponse.json(
      { message: "حدث خطأ أثناء إصدار الشهادة" },
      { status: 500 }
    );
  }
}
