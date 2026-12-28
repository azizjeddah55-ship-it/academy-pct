"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState } from "react";

type Trainee = {
  id: string;
  course: string;
  fullName: string;
  gender: string;
  age: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  education: string;
  job: string;
  workplace: string;
  experience: string;
  createdAt?: string;
};

export default function Page() {
  const [rows, setRows] = useState<Trainee[]>([]);

  useEffect(() => {
    fetch("/api/trainee-registrations")
      .then((r) => r.json())
      .then((data) => setRows(Array.isArray(data) ? data : []))
      .catch(() => setRows([]));
  }, []);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center">
          <div className="text-3xl font-black text-slate-950">
            أكاديمية إبداع قلم للتدريب
          </div>

          <div className="mt-2 text-sm font-bold tracking-[0.3em] text-blue-700">
            Academy-PCT
          </div>
        </div>
      </header>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-black text-slate-950">
              كشف المتدربين
            </h1>

            <div className="flex items-center gap-3 print:hidden">
              <a
                href="/api/trainee-registrations?export=1"
                className="rounded-xl bg-green-700 px-8 py-3 font-black text-white transition hover:bg-green-800"
              >
                تصدير Excel
              </a>

              <button
                onClick={() => window.print()}
                className="rounded-xl bg-blue-700 px-8 py-3 font-black text-white transition hover:bg-blue-800"
              >
                طباعة PDF
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl">
            <table className="w-full min-w-[1500px] text-right">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="px-4 py-4 font-black">م</th>
                  <th className="px-4 py-4 font-black">الاسم الكامل</th>
                  <th className="px-4 py-4 font-black">الجنس</th>
                  <th className="px-4 py-4 font-black">العمر</th>
                  <th className="px-4 py-4 font-black">البريد الإلكتروني</th>
                  <th className="px-4 py-4 font-black">الجوال</th>
                  <th className="px-4 py-4 font-black">الدولة</th>
                  <th className="px-4 py-4 font-black">المدينة</th>
                  <th className="px-4 py-4 font-black">المؤهل</th>
                  <th className="px-4 py-4 font-black">الوظيفة</th>
                  <th className="px-4 py-4 font-black">جهة العمل</th>
                  <th className="px-4 py-4 font-black">الخبرة</th>
                  <th className="px-4 py-4 font-black">الدورة</th>
                  <th className="px-4 py-4 font-black">تاريخ التسجيل</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={r.id}
                    className={`border-t border-slate-100 ${
                      i % 2 === 1 ? "bg-slate-50" : "bg-white"
                    }`}
                  >
                    <td className="px-4 py-4 font-black text-slate-950">
                      {i + 1}
                    </td>

                    <td className="px-4 py-4 font-bold text-slate-800">
                      {r.fullName}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.gender || "-"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.age || "-"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.email}
                    </td>

                    <td className="px-4 py-4 font-bold text-slate-600">
                      {r.phone}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.country}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.city}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.education}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.job || "-"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.workplace || "-"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.experience || "-"}
                    </td>

                    <td className="px-4 py-4 font-bold text-slate-800">
                      {r.course}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {r.createdAt
                        ? new Date(r.createdAt).toLocaleString("en-GB")
                        : "-"}
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={14}
                      className="px-5 py-16 text-center font-bold text-slate-400"
                    >
                      لا يوجد تسجيلات حتى الآن
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-slate-500">
          أكاديمية إبداع قلم للتدريب — Academy-PCT
        </div>
      </footer>

      <style>{`
        @media print {
          header,
          footer,
          button {
            display: none !important;
          }

          main {
            background: white !important;
          }

          section {
            padding: 0 !important;
          }

          table {
            font-size: 10px;
          }
        }
      `}</style>
    </main>
  );
}
