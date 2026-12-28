"use client";
export const dynamic = 'force-dynamic';
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { Browser } from '@capacitor/browser';

function ContentInner() {
  const p = useSearchParams();
  const slug = p.get("slug") || "freelancing";
  const courseName = p.get("course") || "الدورة";
  const registrationId = p.get("registrationId") || "";
  const [pdfOpened, setPdfOpened] = useState(false);
  const base = `https://supabase.co{slug}`;

  const handleOpenPdf = async () => {
    await Browser.open({ url: `${base}/material.pdf` });
    setPdfOpened(true);
  };

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-2xl font-black">{courseName}</h1>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          <div className="lg:col-span-3 space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-900 border border-white/10 rounded-2xl p-4">
                <p className="text-xs font-bold mb-2">الدرس {i}</p>
                <div className="w-full md:w-3/4 aspect-video bg-black rounded-xl overflow-hidden">
                  <video controls className="w-full h-full">
                    <source src={`${base}/video${i}.mp4`} type="video/mp4" />
                  </video>
                </div>
              </div>
            ))}

            <div className="bg-slate-900 border border-yellow-500/20 rounded-2xl p-5">
              <h3 className="text-sm font-bold">الملف العلمي PDF</h3>
              <p className="text-xs text-slate-400 mt-2">
                اضغط على الزر أدناه لفتح وتصفح الملف العلمي الخاص بالدورة.
              </p>
              <button
                onClick={handleOpenPdf}
                className="mt-4 bg-yellow-500 text-slate-950 px-8 py-3 rounded-xl text-sm font-black hover:bg-yellow-400 transition"
              >
                📄 فتح ملف PDF
              </button>
            </div>
          </div>

          <div className="lg:col-span-1 sticky top-6 border border-yellow-500/20 bg-yellow-500/5 rounded-2xl p-6 text-center">
            <p className="font-black text-yellow-300 text-sm">🎓 الشهادة</p>
            <p className="text-sm mt-3 leading-6 text-slate-300">
              سيتم منحك الشهادة عند الانتهاء من المحتوى العلمي
            </p>

            <div className="mt-6 bg-slate-950 rounded-xl p-5 border border-white/10 min-h-[80px] flex items-center justify-center">
              {pdfOpened ? (
                <div className="text-green-400">
                  <p className="text-2xl">✓</p>
                  <p className="font-bold text-sm mt-1">تم اكتمال المشاهدة</p>
                </div>
              ) : (
                <p className="text-slate-500 text-xs">لم تكتمل بعد - افتح PDF</p>
              )}
            </div>

            {pdfOpened && (
              <div className="mt-4">
                <Link
                  href={`/e-training/certificate?registrationId=${registrationId}&course=${encodeURIComponent(courseName)}&slug=${slug}`}
                  className="block w-full rounded-xl bg-yellow-500 py-4 text-center text-sm font-black text-slate-950 hover:bg-yellow-400 transition shadow-lg"
                >
                  احصل على الشهادة
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="bg-slate-950 min-h-screen"></div>}>
      <ContentInner />
    </Suspense>
  );
}
