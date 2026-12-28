"use client";
import { Suspense } from 'react';
export const dynamic = 'force-dynamic';
import { useSearchParams } from "next/navigation";

function InnerPage() {
  const searchParams = useSearchParams();
  const registrationId = searchParams.get("registrationId");

  return (
    <main className="min-h-screen bg-white" dir="rtl">
      <header className="border-b border-yellow-500/20 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center">
          <h1 className="text-2xl font-bold text-yellow-400">أكاديمية إبداع قلم للتدريب</h1>
          <p className="mt-1 text-sm tracking-widest text-slate-300">ACADEMY-PCT</p>
        </div>
      </header>

      <section className="bg-slate-950 text-white py-12 text-center">
        <h2 className="text-4xl font-bold text-yellow-400">العمل الحر</h2>
        <p className="mx-auto mt-4 max-w-3xl text-slate-300 leading-8">
          دورة تدريبية تقدم مفهومًا مبسطًا عن العمل الحر، وتتعرف من خلالها على أساسياته ومجالاته وإجراءاته، إضافة إلى إجراءات الحماية والانتشار في مجال العمل الحر.
        </p>
        {registrationId && (
          <p className="mt-4 text-sm text-slate-500">رقم التسجيل: {registrationId}</p>
        )}
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h3 className="text-2xl font-bold mb-6">البيانات العلمية - محتوى الدورة</h3>
        <div className="rounded-2xl border bg-slate-50 p-8">
          <ul className="space-y-4 text-lg leading-8">
            <li>✅ الدرس الأول: مفهوم العمل الحر وأساسياته</li>
            <li>✅ الدرس الثاني: مجالات العمل الحر</li>
            <li>✅ الدرس الثالث: إجراءات العمل الحر وآلية البدء</li>
            <li>✅ الدرس الرابع: إجراءات الحماية في العمل الحر</li>
            <li>✅ الدرس الخامس: الانتشار وبناء الهوية</li>
          </ul>
        </div>

        <div className="mt-8 rounded-2xl bg-yellow-50 border border-yellow-200 p-6 text-center">
          <p className="font-bold">تم تسجيلك بنجاح في دورة العمل الحر - يمكنك الآن بدء الدراسة</p>
        </div>
      </section>
    </main>
  );
}

export default function Page(props: any) { return <Suspense fallback={<div>Loading...</div>}><InnerPage {...props} /></Suspense>; }
