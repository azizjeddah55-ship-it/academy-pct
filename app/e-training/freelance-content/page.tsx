"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function ContentInner() {
  const searchParams = useSearchParams();
  const registrationId = searchParams.get("registrationId") || "";

  const courseName = "تدريب أسرة المعاق";
  const slug = "family-disability";
  const base = "https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/uploads/family-disability"; // غيره حسب مجلدك

  const lessons = [
    "مفهوم الإعاقة وأنواعها",
    "الاحتياجات النفسية والاجتماعية لأسرة المعاق",
    "آليات الدعم والتدريب الأسري والدمج المجتمعي",
  ];

  const [completed, setCompleted] = useState(false);

  function openFinalPdf() {
    window.open(`${base}/material.pdf`, "_blank", "noopener,noreferrer");
    setCompleted(true);
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 p-6 text-white md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="border-b border-yellow-500/20 pb-6 text-center">
          <h1 className="text-2xl font-black text-yellow-400 md:text-3xl">
            أكاديمية إبداع قلم للتدريب
          </h1>
          <p className="mt-2 text-sm font-bold tracking-[0.3em] text-slate-300">ACADEMY-PCT</p>
        </header>

        <section className="mt-8 rounded-2xl border border-yellow-500/20 bg-slate-900 p-6">
          <h2 className="text-3xl font-black text-yellow-400">دورة {courseName}</h2>
          <p className="mt-4 max-w-4xl leading-8 text-slate-300">
            تهدف هذه الدورة إلى تدريب أسر الأشخاص ذوي الإعاقة على أساليب الدعم والرعاية
            والتعامل النفسي والتربوي بما يساهم في تحسين جودة الحياة والدمج المجتمعي.
          </p>
          {registrationId && (
            <p className="mt-4 text-sm text-slate-400">رقم التسجيل: {registrationId}</p>
          )}
        </section>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-4">
          <section className="space-y-6 lg:col-span-3">
            {lessons.map((lesson, index) => (
              <article key={lesson} className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                <h3 className="mb-4 font-bold text-white">
                  الدرس {["الأول", "الثاني", "الثالث"][index]}: {lesson}
                </h3>
                <div className="aspect-video w-3/4 overflow-hidden rounded-xl bg-black">
                  <video controls preload="metadata" className="h-full w-full">
                    <source src={`${base}/video${index + 1}.mp4`} type="video/mp4" />
                  </video>
                </div>
              </article>
            ))}

            <section className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-5">
              <a
                href={`${base}/material.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-4 rounded-xl border border-yellow-500/30 bg-slate-950 p-4 transition hover:bg-slate-800"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-red-600 text-sm font-black text-white">PDF</span>
                <span className="font-bold text-yellow-300">المادة العلمية لدورة {courseName}</span>
                <span className="mr-auto text-sm text-slate-400">اضغط لفتح الملف</span>
              </a>
              <button type="button" onClick={openFinalPdf} className="mt-4 rounded-xl bg-yellow-500 px-8 py-3 text-sm font-black text-slate-950 transition hover:bg-yellow-400">
                فتح ملف PDF
              </button>
            </section>
          </section>

          <aside className="self-start rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-6 text-center lg:sticky lg:top-6 lg:col-span-1">
            <h3 className="text-xl font-black text-yellow-300">شهادة إتمام الدورة</h3>
            <div className="mt-6 flex min-h-40 items-center justify-center rounded-xl border border-white/10 bg-slate-950 p-5">
              {completed ? (
                <div className="text-center">
                  <p className="text-3xl font-black text-green-400">✓</p>
                  <p className="mt-3 font-bold leading-7 text-green-400">تم إكمال المادة العلمية</p>
                </div>
              ) : (
                <p className="text-sm leading-7 text-slate-400">بعد فتح الملف العلمي، ستظهر هنا حالة إكمال المادة العلمية وإمكانية إصدار الشهادة.</p>
              )}
            </div>
            {completed && (
              <Link
                href={`/e-training/certificate?registrationId=${encodeURIComponent(registrationId)}&course=${encodeURIComponent(courseName)}&slug=${slug}`}
                className="mt-5 block rounded-xl bg-yellow-500 px-4 py-4 font-black text-slate-950 transition hover:bg-yellow-400"
              >
                إصدار الشهادة
              </Link>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<main dir="rtl" className="min-h-screen bg-slate-950 p-8 text-white">جارٍ تحميل...</main>}>
      <ContentInner />
    </Suspense>
  );
}
