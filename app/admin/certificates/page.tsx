"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState } from "react";

type Certificate = {
  id: string;
  certificateNumber: string;
  year: number;
  serialNumber: string;
  courseCode: string;
  courseName: string;
  traineeName: string;
  courseType: string;
  issuedAt: string;
};

export default function AdminCertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    fetch("/api/certificates")
      .then((response) => response.json())
      .then((data) => {
        setCertificates(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setCertificates([]);
      });
  }, []);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 p-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-950">
              كشف الشهادات - لوحة الإدارة
            </h1>

            <p className="mt-2 text-sm font-bold text-slate-500">
              شهادات الدورات المجانية الصادرة تلقائيًا
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="rounded-full bg-slate-900 px-6 py-2 font-black text-white print:hidden"
          >
            طباعة PDF
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow">
          <table className="w-full min-w-[1000px] text-right">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-4 py-4">م</th>
                <th className="px-4 py-4">اسم صاحب الشهادة</th>
                <th className="px-4 py-4">رقم الشهادة</th>
                <th className="px-4 py-4">تاريخ الإصدار</th>
                <th className="px-4 py-4">اسم الدورة</th>
                <th className="px-4 py-4">نوع الدورة</th>
              </tr>
            </thead>

            <tbody>
              {certificates.map((certificate, index) => (
                <tr
                  key={certificate.id}
                  className="border-t border-slate-100"
                >
                  <td className="px-4 py-4 font-black">
                    {index + 1}
                  </td>

                  <td className="px-4 py-4 font-bold">
                    {certificate.traineeName}
                  </td>

                  <td className="px-4 py-4 font-bold text-blue-700">
                    {certificate.certificateNumber}
                  </td>

                  <td className="px-4 py-4">
                    {certificate.issuedAt
                      ? new Date(
                          certificate.issuedAt
                        ).toLocaleString("en-GB")
                      : "-"}
                  </td>

                  <td className="px-4 py-4">
                    {certificate.courseName}
                  </td>

                  <td className="px-4 py-4 font-bold">
                    {certificate.courseType}
                  </td>
                </tr>
              ))}

              {certificates.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-16 text-center font-bold text-slate-400"
                  >
                    لا توجد شهادات صادرة حتى الآن
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media print {
          main {
            background: white !important;
            padding: 0 !important;
          }

          button {
            display: none !important;
          }
        }
      `}</style>
    </main>
  );
}
