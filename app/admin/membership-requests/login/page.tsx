export const dynamic = 'force-dynamic';
import fs from "fs";
import path from "path";
import ExportMembershipRequestsButton from "../ExportMembershipRequestsButton";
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

function getMembershipStyle(type: string) {
  if (type === "GOLD") {
    return "border-yellow-500/40 bg-yellow-500/10 text-yellow-300";
  }

  if (type === "SILVER") {
    return "border-slate-400/40 bg-slate-400/10 text-slate-200";
  }

  return "border-blue-500/30 bg-blue-500/10 text-blue-300";
}

function formatDate(date: string) {
  try {
    return new Intl.DateTimeFormat("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

export default function MembershipRequestsAdminPage() {
  const requests = getMembershipRequests();

  const totalRequests = requests.length;

  const newRequests = requests.filter(
    (request) => request.status === "جديد"
  ).length;

  const silverRequests = requests.filter(
    (request) => request.membershipType === "SILVER"
  ).length;

  const goldRequests = requests.filter(
    (request) => request.membershipType === "GOLD"
  ).length;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white"
    >
      {/* Header */}
      <header className="border-b border-blue-500/20 bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div>
            <div className="text-2xl font-black text-white">
              أكاديمية إبداع قلم للتدريب
            </div>

            <div className="mt-1 text-sm font-medium tracking-[0.3em] text-blue-400">
              ACADEMY-PCT
            </div>
          </div>

          <a
            href="/memberships"
            className="rounded-xl border border-blue-400/30 px-5 py-2.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10"
          >
            العودة إلى العضويات
          </a>
        </div>
      </header>

      {/* Page title */}
      <section className="relative overflow-hidden">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-yellow-500/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-14">
          <div className="mb-4 inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-300">
            لوحة الإدارة
          </div>

          <h1 className="text-4xl font-black md:text-5xl">
            طلبات العضويات
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            متابعة طلبات الاشتراك المقدمة من أعضاء أكاديمية إبداع قلم
            ومراجعة بياناتهم وحالة كل طلب.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <div className="grid gap-5 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl">
            <div className="text-sm text-slate-400">
              إجمالي الطلبات
            </div>

            <div className="mt-3 text-4xl font-black text-white">
              {totalRequests}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-slate-900 p-6 shadow-xl">
            <div className="text-sm text-slate-400">
              الطلبات الجديدة
            </div>

            <div className="mt-3 text-4xl font-black text-blue-400">
              {newRequests}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-400/20 bg-slate-900 p-6 shadow-xl">
            <div className="text-sm text-slate-400">
              العضويات الفضية
            </div>

            <div className="mt-3 text-4xl font-black text-slate-200">
              {silverRequests}
            </div>
          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-6 shadow-xl">
            <div className="text-sm text-slate-400">
              العضويات الذهبية
            </div>

            <div className="mt-3 text-4xl font-black text-yellow-400">
              {goldRequests}
            </div>
          </div>
        </div>
      </section>

      {/* Requests */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
          
          {/* Title + Export Button */}
          <div className="flex flex-col gap-5 border-b border-white/10 px-6 py-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-black">
                قائمة طلبات الاشتراك
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                أحدث الطلبات المحفوظة في النظام
              </p>
            </div>

            <ExportMembershipRequestsButton />
          </div>

          {requests.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <div className="text-lg font-bold text-slate-300">
                لا توجد طلبات حاليًا
              </div>

              <p className="mt-2 text-sm text-slate-500">
                ستظهر طلبات الاشتراك هنا عند إرسالها من صفحة العضويات.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-right">
                <thead className="border-b border-white/10 bg-slate-950/70">
                  <tr>
                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      الاسم
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      العضوية
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      السعر
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      الجوال
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      البريد
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      الدولة
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      الحالة
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-slate-500">
                      تاريخ الطلب
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {requests
                    .slice()
                    .reverse()
                    .map((request) => (
                      <tr
                        key={request.id}
                        className="border-b border-white/5 transition hover:bg-white/[0.03]"
                      >
                        <td className="px-5 py-5">
                          <div className="font-bold text-white">
                            {request.name}
                          </div>

                          {request.notes && (
                            <div className="mt-1 max-w-[180px] truncate text-xs text-slate-500">
                              ملاحظة: {request.notes}
                            </div>
                          )}
                        </td>

                        <td className="px-5 py-5">
                          <span
                            className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-bold ${getMembershipStyle(
                              request.membershipType
                            )}`}
                          >
                            {request.membershipName}
                          </span>
                        </td>

                        <td className="px-5 py-5 font-bold text-white">
                          {request.membershipPrice}
                        </td>

                        <td className="px-5 py-5 text-sm text-slate-300">
                          {request.phone}
                        </td>

                        <td className="px-5 py-5 text-sm text-slate-300">
                          {request.email}
                        </td>

                        <td className="px-5 py-5 text-sm text-slate-400">
                          {request.country}
                        </td>

                        <td className="px-5 py-5">
                          <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-300">
                            {request.status}
                          </span>
                        </td>

                        <td className="px-5 py-5 text-xs text-slate-500">
                          {formatDate(request.createdAt)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center">
          <div className="font-bold text-white">
            أكاديمية إبداع قلم للتدريب
          </div>

          <div className="mt-2 text-sm tracking-[0.25em] text-blue-400">
            ACADEMY-PCT
          </div>

          <p className="mt-4 text-sm text-slate-500">
            لوحة إدارة طلبات العضويات
          </p>
        </div>
      </footer>
    </main>
  );
}
