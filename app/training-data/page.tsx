export const dynamic = 'force-dynamic';
import fs from "fs";
import path from "path";
import PrintButton from "./PrintButton";
type TrainingRegistration = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  courseName: string;
  courseDate: string;
  createdAt: string;
};

function getTrainingRegistrations(): TrainingRegistration[] {
  const filePath = path.join(
    process.cwd(),
    "data",
    "training-registrations.json"
  );

  if (!fs.existsSync(filePath)) {
    return [];
  }

  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileContent);
  } catch {
    return [];
  }
}

function formatDate(date: string) {
  try {
    return new Date(date).toLocaleString("ar-SA", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return date;
  }
}

export default function TrainingDataPage() {
  const registrations = getTrainingRegistrations();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 text-slate-800"
    >
      <style>{`
        @media print {
          .print-hidden {
            display: none !important;
          }

          body {
            background: white !important;
          }

          main {
            background: white !important;
          }

          table {
            font-size: 12px;
          }
        }
      `}</style>

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="text-center">
            <div className="text-3xl font-black text-slate-950">
              أكاديمية إبداع قلم للتدريب
            </div>

            <div className="mt-2 text-sm font-bold tracking-[0.3em] text-blue-700">
              Academy-PCT
            </div>
          </div>
        </div>
      </header>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-black text-slate-950">
              بيانات دورات التدريب
            </h1>

            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-600" />
          </div>

          <div className="mb-6 flex justify-end print-hidden">
            <PrintButton />
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-bold text-slate-500">
                إجمالي التسجيلات
              </div>

              <div className="mt-2 text-3xl font-black text-slate-950">
                {registrations.length}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-right">
                <thead className="bg-slate-950 text-white">
                  <tr>
                    <th className="px-5 py-4 text-sm font-bold">
                      الاسم الكامل
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      البريد الإلكتروني
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      رقم الجوال
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      الدولة
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      اسم الدورة
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      موعد الدورة
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      تاريخ التسجيل
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {registrations.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-slate-500"
                      >
                        لا توجد تسجيلات دورات حتى الآن
                      </td>
                    </tr>
                  ) : (
                    registrations.map((registration) => (
                      <tr
                        key={registration.id}
                        className="border-t border-slate-200"
                      >
                        <td className="px-5 py-4 font-bold text-slate-900">
                          {registration.fullName}
                        </td>

                        <td className="px-5 py-4">
                          {registration.email}
                        </td>

                        <td className="px-5 py-4">
                          {registration.phone}
                        </td>

                        <td className="px-5 py-4">
                          {registration.country}
                        </td>

                        <td className="px-5 py-4 font-bold text-blue-700">
                          {registration.courseName}
                        </td>

                        <td className="px-5 py-4">
                          {registration.courseDate}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-500">
                          {formatDate(registration.createdAt)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white print-hidden">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-slate-500">
          لوحة بيانات دورات التدريب — Academy-PCT
        </div>
      </footer>
    </main>
  );
}
