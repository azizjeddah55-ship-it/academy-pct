export const dynamic = 'force-dynamic';
import Link from "next/link";

const courses = [
  { slug: "ai-basics", title: "أساسيات الذكاء الاصطناعي", description: "مقدمة تدريبية تساعدك على فهم أساسيات الذكاء الاصطناعي", type: "دورة إلكترونية", badge: "مجانية" },
  { slug: "ai-career-money", title: "الذكاء الاصطناعي — مهنة ومال", description: "برنامج يركز على توظيف الذكاء الاصطناعي في العمل وبناء فرص مهنية", type: "دورة إلكترونية", badge: "مدفوعة" },
  { slug: "tot-201", title: "دورة تدريب المدربين 201 المتقدمة TOT", description: "برنامج متقدم لتطوير مهارات المدرب والارتقاء بأساليب التدريب", type: "دورة إلكترونية", badge: "مدفوعة" },
  { slug: "disabled-family-training", title: "تدريب أسرة المعاق", description: "برنامج يهدف إلى تقديم المعرفة والمهارات التي تساعد أسرة الشخص ذي الإعاقة", type: "دورة إلكترونية", badge: "مجانية" },
  { slug: "freelancing", title: "العمل الحر", description: "برنامج للتعرف على مفهوم العمل الحر وبناء المهارات للاستفادة من الفرص الرقمية", type: "دورة إلكترونية", badge: "مجانية" },
];

export default function ETrainingPage() {
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;800;900&display=swap');.kufi{font-family:'Noto Kufi Arabic',sans-serif}`}</style>
      <main dir="rtl" className="kufi min-h-screen bg-slate-950 text-white">
        <header className="border-b border-yellow-500/20 bg-slate-950">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link href="/" className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-3 text-lg font-black text-slate-950 shadow-lg transition hover:bg-amber-300">الصفحة الرئيسية</Link>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <h1 className="text-4xl font-black">الدورات التدريبية <span className="block text-yellow-400">برامج ومسارات التطوير المعتمدة</span></h1>
          <p className="mt-4 text-slate-400">اختر البرنامج التدريبي المناسب لك واستعرض تفاصيله وخطوات التسجيل.</p>
          
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.slug}
                href={`/e-training/${course.slug}`}
                className="group rounded-3xl border-2 border-slate-300 bg-gradient-to-br from-white via-slate-200 to-slate-300 p-7 text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.08)] transition duration-300 hover:-translate-y-1.5 hover:border-amber-400 hover:from-white hover:via-slate-100 hover:to-slate-200"
              >
                <span className="rounded-full border border-slate-400/50 bg-slate-900 px-3.5 py-1 text-xs font-black text-amber-300">
                  {course.badge}
                </span>
                <span className="mr-2 text-xs font-bold text-slate-700">{course.type}</span>
                <h2 className="mt-4 text-xl font-black text-slate-950">{course.title}</h2>
                <p className="mt-3 text-sm font-medium leading-7 text-slate-800">{course.description}</p>
                <div className="mt-6 text-sm font-black text-blue-800 group-hover:text-blue-950">عرض الدورة ←</div>
              </Link>
            ))}

            {Array.from({ length: Math.max(0, 20 - courses.length) }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="flex min-h-[230px] flex-col justify-between rounded-3xl border-2 border-slate-300/80 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300/90 p-7 text-right text-slate-900 shadow-md transition hover:-translate-y-1 hover:border-amber-400"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-slate-800 px-3.5 py-1 font-black text-slate-200">قريبا</span>
                    <span className="font-mono font-bold text-slate-600">#{String(courses.length + i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-black text-slate-800">دورة تدريبية قادمة</h3>
                  <p className="mt-2 text-sm font-medium leading-7 text-slate-600">مساحة مخصصة لإضافة محتوى وتفاصيل البرنامج التدريبي.</p>
                </div>
                <div className="mt-6 text-xs font-black text-slate-700">متاح للإضافة لاحقا ←</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
