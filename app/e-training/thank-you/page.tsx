"use client";
import { Suspense } from 'react';
export const dynamic = 'force-dynamic';
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function InnerPage() {
  const searchParams = useSearchParams();
  const course = searchParams.get("course") || "";
  const slug = searchParams.get("slug") || "";

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded- border border-yellow-500/20 bg-slate-900 p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500 text-3xl text-slate-950 font-black">✓</div>
        <h1 className="mt-6 text-3xl font-black">تم التسجيل بنجاح!</h1>
        <p className="mt-4 text-slate-300">الدورة: <span className="font-bold text-yellow-400">{course}</span></p>
        <p className="mt-2 text-xs text-slate-500">أصبح المحتوى العلمي متاحاً لك الآن</p>

        <Link
          href={`/e-training/content?course=${encodeURIComponent(course)}&slug=${encodeURIComponent(slug)}`}
          className="mt-8 flex w-full items-center justify-center rounded-xl bg-yellow-500 py-4 text- font-black text-slate-950 hover:bg-yellow-400 transition"
        >
          محتوى الدورة →
        </Link>
      </div>
    </main>
  );
}

export default function Page(props: any) { return <Suspense fallback={<div>Loading...</div>}><InnerPage {...props} /></Suspense>; }
