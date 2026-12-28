"use client";
export const dynamic = 'force-dynamic';
import { useState } from "react";
import { useRouter } from "next/navigation";

const lessons = [
  { id: 1, title: "مقدمة في الذكاء الاصطناعي", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 2, title: "ما هو التعلم الآلي؟", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 3, title: "تطبيقات الذكاء الاصطناعي", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 4, title: "الاختبار النهائي والشهادة", video: "" },
];

export default function FreeCoursePage() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const nextLesson = () => {
    if (current < lessons.length - 1) {
      setCurrent(current + 1);
    } else {
      // انتهت الدورة - اذهب للشهادة
      router.push("/certificates");
    }
  };

  const handlePrint = () => {
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<html><body style="margin:0;text-align:center"><img src="/certificates/cert.png" style="width:100%;max-width:800px"/><script>window.onload=()=>window.print();window.onafterprint=()=>window.close();</script></body></html>`);
    w.document.close();
    const t = setInterval(() => {
      if (w.closed) { clearInterval(t); router.push("/"); }
    }, 500);
  };

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-center text-yellow-400">أساسيات الذكاء الاصطناعي - دورة مجانية</h1>
        
        {/* شريط التقدم */}
        <div className="mt-6 flex gap-2">
          {lessons.map((_, i) => (
            <div key={i} className={`h-2 flex-1 rounded ${i <= current ? "bg-yellow-400" : "bg-slate-700"}`} />
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-slate-900 p-6">
          <h2 className="text-xl font-bold">{lessons[current].title}</h2>
          <p className="mt-2 text-slate-400">الدرس {current + 1} من {lessons.length}</p>

          {lessons[current].video ? (
            <iframe className="mt-6 aspect-video w-full rounded-xl" src={lessons[current].video} allowFullScreen />
          ) : (
            <div className="mt-6 text-center">
              <p className="text-lg">🎉 مبروك! أنهيت الدورة</p>
              <img src="/certificates/cert.png" onClick={handlePrint} className="mx-auto mt-6 w-full max-w-lg cursor-pointer rounded-xl hover:opacity-90" alt="شهادة" />
              <p className="mt-3 text-xs text-yellow-300">اضغط على الشهادة للطباعة والعودة للرئيسية</p>
            </div>
          )}

          {lessons[current].video && (
            <button onClick={nextLesson} className="mt-6 w-full rounded-xl bg-yellow-500 py-3 font-bold text-black hover:bg-yellow-400">
              التالي
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
