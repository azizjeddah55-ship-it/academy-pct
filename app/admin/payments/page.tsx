"use client";
export const dynamic = 'force-dynamic';

import { useCallback, useEffect, useState } from "react";

type Payment = {
  id: string;
  course: string;
  traineeName: string;
  receiptName: string;
  amount: string;
  country: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
  activationCode: string;
};

export default function AdminPaymentsPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const load = useCallback(async (pw: string) => {
    try {
      const res = await fetch("/api/payments", { headers: { "x-admin-password": pw } });
      if (res.status === 401) {
        setAuthed(false);
        sessionStorage.removeItem("admin-pw");
        setError("كلمة السر غير صحيحة.");
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error();
      setPayments(data);
      setAuthed(true);
      setError("");
      sessionStorage.setItem("admin-pw", pw);
    } catch {
      setError("تعذّرت قراءة الدفعات.");
    }
  }, []);

  // دخول تلقائي إن كانت كلمة السر محفوظة في هذه الجلسة
  useEffect(() => {
    const saved = sessionStorage.getItem("admin-pw");
    if (saved) {
      setPassword(saved);
      load(saved);
    }
  }, [load]);

  // تحديث كل 30 ثانية ليظهر التنبيه بالدفعات الجديدة
  useEffect(() => {
    if (!authed) return;
    const t = setInterval(() => load(password), 30000);
    return () => clearInterval(t);
  }, [authed, password, load]);

  async function decide(id: string, action: "approve" | "reject") {
    if (action === "reject" && !confirm("رفض هذه الدفعة؟")) return;
    setBusy(id);
    setError("");
    const p = payments.find((x) => x.id === id);
    try {
      const res = await fetch("/api/payments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify({ id, action, code: codes[id] ?? p?.activationCode ?? "" }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.message || "تعذّر الحفظ.");
      else {
        setCodes((c) => {
          const n = { ...c };
          delete n[id];
          return n;
        });
        await load(password);
      }
    } catch {
      setError("تعذّر الاتصال بالخادم.");
    }
    setBusy("");
  }

  const pending = payments.filter((p) => p.status === "pending").length;
  const sorted = [...payments].sort((a, b) => {
    if ((a.status === "pending") !== (b.status === "pending")) return a.status === "pending" ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });

  if (!authed) {
    return (
      <main dir="rtl" className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto mt-20 max-w-sm rounded-3xl border bg-white p-8 shadow">
          <h1 className="text-2xl font-black">دفعات المتدربين</h1>
          <label htmlFor="pw" className="mt-6 block text-sm font-bold">كلمة السر</label>
          <input
            id="pw"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load(password)}
            dir="ltr"
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          {error && <p role="alert" className="mt-3 text-sm font-bold text-red-600">{error}</p>}
          <button
            type="button"
            onClick={() => load(password)}
            className="mt-5 w-full rounded-full bg-blue-700 px-6 py-3 font-black text-white transition hover:bg-blue-800"
          >
            دخول
          </button>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 p-6">
      <style>{`@page { size: A4 landscape; margin: 10mm; }`}</style>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-500/20 print:bg-none print:p-0 print:text-slate-950 print:shadow-none">
          <div>
            <h1 className="text-3xl font-black">دفعات المتدربين</h1>
            <p className="mt-2 font-bold text-blue-100 print:text-slate-600">عدد الدفعات: {payments.length}</p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-white px-8 py-3 font-black text-blue-700 transition hover:bg-blue-50 print:hidden"
          >
            طباعة PDF
          </button>
        </div>

        {pending > 0 && (
          <div role="status" className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 font-black text-amber-800 print:hidden">
            يوجد {pending} {pending === 1 ? "دفعة تنتظر" : "دفعات تنتظر"} رقم التفعيل
          </div>
        )}

        {error && <p role="alert" className="mt-4 font-bold text-red-600">{error}</p>}

        <div className="mt-6 overflow-auto rounded-3xl border bg-white p-6 shadow print:overflow-visible print:border-0 print:p-0 print:shadow-none">
          {payments.length === 0 ? (
            <div className="p-10 text-center font-bold text-slate-500">لا توجد دفعات بعد</div>
          ) : (
            <table className="w-full text-right">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th className="p-4 font-black">الاسم في الإيصال</th>
                  <th className="p-4 font-black">اسم المتدرب</th>
                  <th className="p-4 font-black">المبلغ</th>
                  <th className="p-4 font-black">الدولة</th>
                  <th className="p-4 font-black">رقم التفعيل</th>
                  <th className="p-4 print:hidden" />
                </tr>
              </thead>
              <tbody>
                {sorted.map((p) => (
                  <tr key={p.id} className="border-b align-top hover:bg-blue-50/50">
                    <td className="p-4 font-bold">{p.receiptName}</td>
                    <td className="p-4 font-bold">
                      {p.traineeName}
                      <div className="mt-1 text-xs font-bold text-slate-400">{p.course}</div>
                    </td>
                    <td className="p-4 font-bold">{p.amount}</td>
                    <td className="p-4 font-bold">{p.country}</td>
                    <td className="p-4">
                      <input
                        value={codes[p.id] ?? p.activationCode}
                        onChange={(e) => setCodes((c) => ({ ...c, [p.id]: e.target.value }))}
                        dir="ltr"
                        aria-label={`رقم التفعيل لـ ${p.traineeName}`}
                        className="w-44 rounded-xl border border-slate-300 px-3 py-2 font-mono outline-none focus:border-blue-600 print:border-0 print:px-0"
                      />
                    </td>
                    <td className="whitespace-nowrap p-4 print:hidden">
                      <button
                        type="button"
                        onClick={() => decide(p.id, "approve")}
                        disabled={busy === p.id}
                        className="rounded-full bg-blue-700 px-5 py-2 text-sm font-black text-white transition hover:bg-blue-800 disabled:opacity-50"
                      >
                        حفظ
                      </button>
                      {p.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => decide(p.id, "reject")}
                          disabled={busy === p.id}
                          className="mr-2 rounded-full border border-red-300 px-5 py-2 text-sm font-black text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          رفض
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  );
}
