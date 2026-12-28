"use client";
export const dynamic = 'force-dynamic';

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [newTraineesCount, setNewTraineesCount] = useState(0);

  useEffect(() => {
    fetch("/api/trainee-registrations")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const count = data.filter((r) => r.registrationStatus === "جديد").length;
          setNewTraineesCount(count);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-black mb-2">لوحة تحكم الإدارة</h1>
        <p className="text-slate-500 mb-8">أكاديمية إبداع قلم للتدريب</p>

        {/* شريط إنذار بوجود تسجيل جديد في البرامج التدريبية */}
        {newTraineesCount > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-red-400 bg-red-50 px-6 py-4 text-red-900 shadow-md">
            <div className="flex items-center gap-3">
              <span className="inline-block h-3.5 w-3.5 animate-ping rounded-full bg-red-600" />
              <span className="text-base font-black">
                تنبيه: يوجد ({newTraineesCount}) تسجيل جديد في جدول البرامج التدريبية بانتظار المراجعة!
              </span>
            </div>
            <Link
              href="/admin/trainee-registrations"
              className="rounded-xl bg-red-600 px-5 py-2 text-sm font-black text-white transition hover:bg-red-700"
            >
              عرض الجدول الآن
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* مربع 1 - العضويات */}
          <Link
            href="/admin/memberships"
            className="rounded-2xl bg-white p-10 border border-slate-200 shadow-sm hover:shadow-xl transition"
          >
            <div className="text-2xl font-black text-slate-950">كشف العضويات</div>
            <div className="mt-3 text-slate-500 font-bold">عرض كل طلبات العضوية + طباعة PDF</div>
            <div className="mt-6 inline-block rounded-full bg-blue-700 px-6 py-2 text-white font-black">فتح</div>
          </Link>

          {/* مربع 2 - البرامج التدريبية */}
          <Link
            href="/admin/trainee-registrations"
            className="relative rounded-2xl bg-white p-10 border border-slate-200 shadow-sm hover:shadow-xl transition"
          >
            {newTraineesCount > 0 && (
              <span className="absolute left-6 top-6 rounded-full bg-red-600 px-3.5 py-1 text-xs font-black text-white shadow">
                {newTraineesCount} تسجيل جديد
              </span>
            )}
            <div className="text-2xl font-black text-slate-950">البرامج التدريبية</div>
            <div className="mt-3 text-slate-500 font-bold">كشف المتدربين المسجلين في البرامج التدريبية</div>
            <div className="mt-6 inline-block rounded-full bg-slate-900 px-6 py-2 text-white font-black">فتح</div>
          </Link>

          {/* مربع 3 - سجل المدفوعات */}
          <Link
            href="/admin/payments"
            className="rounded-2xl bg-white p-10 border border-slate-200 shadow-sm hover:shadow-xl transition"
          >
            <div className="text-2xl font-black text-slate-950">سجل المدفوعات</div>
            <div className="mt-3 text-slate-500 font-bold">عرض بيانات الدفع التي سجلها المتدربون</div>
            <div className="mt-6 inline-block rounded-full bg-green-700 px-6 py-2 text-white font-black">فتح</div>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                localStorage.removeItem("admin_auth");
                window.location.href = "/admin/login";
              }
            }}
            className="text-sm font-bold text-slate-400 underline"
          >
            تسجيل خروج
          </button>
        </div>
      </div>
    </main>
  );
}
