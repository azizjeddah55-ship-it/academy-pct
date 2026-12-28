"use client";
export const dynamic = 'force-dynamic';
import Link from "next/link";

export default function TrainingPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-6 py-6 sm:flex-row"><img src="/logo.jpg" alt="أكاديمية إبداع قلم للتدريب" className="h-16 w-16 rounded-2xl border border-slate-200 bg-white object-contain p-1 shadow-sm" /><div className="text-center sm:text-right"><div className="text-3xl font-black text-slate-950">أكاديمية إبداع قلم للتدريب</div><div className="mt-1 text-sm font-bold tracking-[0.3em] text-blue-700">Academy-PCT</div></div></div>
      </header>

      <section className="px-6 py-10 md:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h1 className="text-2xl font-black text-slate-950 md:text-3xl">
              دورات حضورية
            </h1>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-600" />
          </div>

          {/* مساحة الصورة */}
          <div className="mb-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"><div className="relative aspect-[16/10] w-full bg-slate-200"><img src="/training-hero.jpg" alt="دورات حضورية - أكاديمية إبداع قلم" className="h-full w-full object-cover" /></div></div>

          <div className="mb-10 text-center">
            <Link
              href="/training/register?course=البرامج التدريبية"
              className="inline-block rounded-xl bg-blue-700 px-10 py-4 text-lg font-black text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800"
            >
              سجل الآن
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-500">
          أكاديمية إبداع قلم للتدريب — Academy-PCT
        </div>
      </footer>
    </main>
  );
}
