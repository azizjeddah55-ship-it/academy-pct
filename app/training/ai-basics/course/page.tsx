export const dynamic = 'force-dynamic';
import Link from "next/link";

const videos = [
  {
    number: 1,
    title: "مقدمة إلى الذكاء الاصطناعي",
  },
  {
    number: 2,
    title: "فهم أدوات الذكاء الاصطناعي",
  },
  {
    number: 3,
    title: "استخدام الذكاء الاصطناعي في الحياة والعمل",
  },
  {
    number: 4,
    title: "تطبيقات عملية في الذكاء الاصطناعي",
  },
];

const files = [
  {
    number: 1,
    title: "الحقيبة التدريبية",
  },
  {
    number: 2,
    title: "العرض التقديمي",
  },
];

export default function AIBasicsCourse() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white"
    >
      <header className="border-b border-yellow-500/20 bg-slate-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div>
            <div className="text-2xl font-bold text-white">
              أكاديمية إبداع قلم للتدريب
            </div>

            <div className="mt-1 text-sm tracking-widest text-yellow-400">
              ACADEMY-PCT
            </div>
          </div>

          <Link
            href="/training"
            className="rounded-lg border border-yellow-500/40 px-4 py-2 text-sm text-yellow-300 transition hover:bg-yellow-500/10"
          >
            البرامج التدريبية
          </Link>
        </div>
      </header>

      <section className="border-b border-yellow-500/10 bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="mb-4 inline-block rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-300">
            دورة مجانية
          </div>

          <h1 className="text-3xl font-bold text-white md:text-5xl">
            أساسيات الذكاء الاصطناعي
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            محتوى تدريبي إلكتروني يساعدك على فهم أساسيات الذكاء الاصطناعي
            والتعرف على أهم استخداماته وتطبيقاته العملية.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <section>
              <h2 className="mb-6 text-2xl font-bold text-yellow-300">
                فيديوهات الدورة
              </h2>

              <div className="space-y-5">
                {videos.map((video) => (
                  <div
                    key={video.number}
                    className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-500/10 text-lg font-bold text-yellow-300">
                        {video.number}
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white">
                          {video.title}
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                          سيتم إضافة الفيديو التدريبي في المرحلة الأخيرة.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex h-24 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 text-sm text-slate-500">
                      مكان الفيديو
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-14">
              <h2 className="mb-6 text-2xl font-bold text-yellow-300">
                الملفات التعليمية PDF
              </h2>

              <div className="space-y-4">
                {files.map((file) => (
                  <div
                    key={file.number}
                    className="flex items-center justify-between rounded-2xl border border-yellow-500/20 bg-slate-900 p-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-500/10 text-sm font-bold text-red-300">
                        PDF
                      </div>

                      <div>
                        <h3 className="font-semibold text-white">
                          {file.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          سيتم رفع الملف في المرحلة الأخيرة.
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-500">
                      قريبًا
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside>
            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-bold text-white">
                معلومات الدورة
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="text-sm text-slate-500">
                    نوع الدورة
                  </div>

                  <div className="mt-1 text-white">
                    مجانية
                  </div>
                </div>

                <div>
                  <div className="text-sm text-slate-500">
                    المستوى
                  </div>

                  <div className="mt-1 text-white">
                    مبتدئ
                  </div>
                </div>

                <div>
                  <div className="text-sm text-slate-500">
                    المجال
                  </div>

                  <div className="mt-1 text-white">
                    الذكاء الاصطناعي
                  </div>
                </div>

                <div>
                  <div className="text-sm text-slate-500">
                    الاختبار
                  </div>

                  <div className="mt-1 text-white">
                    لا يوجد
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
                <h3 className="font-semibold text-yellow-300">
                  الشهادة
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-400">
                  بعد استكمال متطلبات الدورة سيتم تجهيز إصدار شهادة إتمام
                  الدورة.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-yellow-500/10 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-500">
          أكاديمية إبداع قلم للتدريب — Academy-PCT
        </div>
      </footer>
    </main>
  );
}
