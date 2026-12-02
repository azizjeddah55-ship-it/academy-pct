import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type MembershipRequest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
  membershipType: string;
  membershipName: string;
  membershipPrice: string;
  status: string;
  createdAt: string;
};

function getMembershipRequests(): MembershipRequest[] {
  const filePath = path.join(
    process.cwd(),
    "data",
    "membership-requests.json"
  );

  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }

    const file = fs.readFileSync(filePath, "utf8");

    if (!file.trim()) {
      return [];
    }

    return JSON.parse(file);
  } catch {
    return [];
  }
}

function membershipTypeArabic(type: string) {
  if (type === "HONORARY") return "العضوية الشرفية";
  if (type === "SILVER") return "العضوية الفضية";
  if (type === "GOLD") return "العضوية الذهبية";

  return type || "غير محدد";
}

function statusArabic(status: string) {
  if (status === "جديد" || status === "NEW") return "جديد";
  if (status === "مقبول" || status === "APPROVED") return "مقبول";
  if (status === "مرفوض" || status === "REJECTED") return "مرفوض";

  return status || "غير محدد";
}

function formatDate(date: string) {
  try {
    return new Intl.DateTimeFormat("ar-SA", {
      calendar: "gregory",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

function escapeHtml(value: string) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function GET() {
  try {
    const requests = getMembershipRequests().slice().reverse();

    const rows = requests
      .map(
        (request, index) => `
          <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(request.name)}</td>
            <td>${escapeHtml(
              request.membershipName ||
                membershipTypeArabic(request.membershipType)
            )}</td>
            <td>${escapeHtml(request.membershipPrice || "مجاني")}</td>
            <td dir="ltr">${escapeHtml(request.phone)}</td>
            <td dir="ltr">${escapeHtml(request.email)}</td>
            <td>${escapeHtml(request.country)}</td>
            <td>${escapeHtml(statusArabic(request.status))}</td>
            <td>${escapeHtml(formatDate(request.createdAt))}</td>
          </tr>
        `
      )
      .join("");

    const html = `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <title>طلبات العضويات - أكاديمية إبداع قلم للتدريب</title>

        <style>
          @page {
            size: A4 landscape;
            margin: 12mm;
          }

          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            padding: 0;
            background: white;
            color: #111827;
            font-family:
              "Arial",
              "Tahoma",
              "Noto Sans Arabic",
              sans-serif;
            direction: rtl;
          }

          .header {
            text-align: center;
            margin-bottom: 18px;
          }

          .academy {
            font-size: 24px;
            font-weight: 800;
            color: #111827;
            margin-bottom: 5px;
          }

          .english {
            direction: ltr;
            font-size: 13px;
            color: #9a7b20;
            font-weight: 700;
            letter-spacing: 1px;
          }

          .title {
            font-size: 20px;
            font-weight: 800;
            margin-top: 12px;
            margin-bottom: 5px;
          }

          .summary {
            font-size: 12px;
            color: #4b5563;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            margin-top: 16px;
          }

          th {
            background: #172033;
            color: #f3d36a;
            font-size: 10px;
            font-weight: 800;
            padding: 8px 5px;
            border: 1px solid #d1d5db;
          }

          td {
            font-size: 9px;
            padding: 7px 5px;
            border: 1px solid #d1d5db;
            text-align: center;
            vertical-align: middle;
            word-wrap: break-word;
            overflow-wrap: anywhere;
          }

          tr:nth-child(even) td {
            background: #f8fafc;
          }

          .footer {
            margin-top: 14px;
            text-align: center;
            font-size: 9px;
            color: #6b7280;
          }

          @media print {
            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
        </style>
      </head>

      <body>

        <div class="header">
          <div class="academy">
            أكاديمية إبداع قلم للتدريب
          </div>

          <div class="english">
            ACADEMY-PCT
          </div>

          <div class="title">
            تقرير طلبات العضويات
          </div>

          <div class="summary">
            إجمالي الطلبات: ${requests.length}
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:4%">م</th>
              <th style="width:13%">الاسم</th>
              <th style="width:13%">نوع العضوية</th>
              <th style="width:7%">السعر</th>
              <th style="width:11%">رقم الهاتف</th>
              <th style="width:16%">البريد الإلكتروني</th>
              <th style="width:8%">الدولة</th>
              <th style="width:8%">الحالة</th>
              <th style="width:12%">تاريخ الطلب</th>
            </tr>
          </thead>

          <tbody>
            ${
              rows ||
              `
                <tr>
                  <td colspan="9">
                    لا توجد طلبات عضويات حاليًا
                  </td>
                </tr>
              `
            }
          </tbody>
        </table>

        <div class="footer">
          أكاديمية إبداع قلم للتدريب — ACADEMY-PCT
        </div>

      </body>
      </html>
    `;

    return new NextResponse(html, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition":
          'inline; filename="membership-requests-ACADEMY-PCT.html"',
      },
    });
  } catch (error) {
    console.error("Export error:", error);

    return NextResponse.json(
      {
        message: "تعذر إنشاء التقرير.",
      },
      {
        status: 500,
      }
    );
  }
}