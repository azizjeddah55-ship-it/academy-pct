"use client";
export const dynamic = 'force-dynamic';

import Link from "next/link";

export default function FreelancingPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white"
    >
      <header className="border-b border-yellow-500/20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-bold">
            <div className="text-lg">أكاديمية إبداع قلم للتدريب</div>
            <div className="mt-1 text-xs tracking-widest text-yellow-400">
              ACADEMY-PCT
            </div>
          </Link>

          <Link
            href="/e-training"
            className="rounded-xl border border-white/20 px-4 py-2 text-sm"
          >
            الدورات التدريبية
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-3xl border border-yellow-500/20 bg-slate-900 p-8 md:p-12">
          <span className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-300">
            دورة إلكترونية مجانية
          </span>

          <h1 className="mt-8 text-3xl font-black leading-relaxed text-yellow-400 md:text-5xl">
            دورة العمل الحر
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-9 text-slate-300">
            تعرّف على أساسيات العمل الحر ومجالاته، وخطوات البدء،
            وإجراءات الحماية، وبناء الهوية المهنية، وطرق الانتشار
            وتطوير فرصك في سوق العمل.
          </p>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h2 className="text-xl font-bold text-white">
              محاور الدورة
            </h2>

            <ul className="mt-5 space-y-4 leading-8 text-slate-300">
              <li>١. التعريف بالعمل الحر وأساسياته.</li>
              <li>٢. مجالات العمل الحر وآلية البدء.</li>
              <li>٣. إجراءات الحماية والانتشار وبناء الهوية المهنية.</li>
            </ul>
          </div>

          <div className="mt-10">
            <Link
              href="/e-training/register?course=freelance"
              className="inline-flex rounded-xl bg-yellow-500 px-10 py-4 font-black text-slate-950 transition hover:bg-yellow-400"
            >
              سجل الآن
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
