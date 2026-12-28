export const dynamic = 'force-dynamic';
import Link from "next/link";

const videos = [
  "مدخل إلى الذكاء الاصطناعي وسوق العمل",
  "أدوات الذكاء الاصطناعي العملية",
  "الذكاء الاصطناعي كمهنة",
  "الذكاء الاصطناعي ومصادر الدخل",
];

const files = ["الحقيبة التدريبية", "العرض التقديمي"];

export default function AICareerMoney() {
  return (
    <main className="min-h-screen bg-slate-950 text-white" dir="rtl">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-xl font-bold">
              أكاديمية إبداع قلم للتدريب
            </div>
            <div className="mt-1 text-sm tracking-[0.25em] text-blue-400">
              ACADEMY-PCT
            </div>
          </div>

          <Link className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-7 py-3 text-lg font-black text-slate-950 shadow-md transition hover:border-blue-600 hover:bg-slate-50"
            href="/"
            className="rounded-full border border-white/20 px-5 py-2 text-sm transition hover:bg-white/10"
          >
            الصفحة الرئيسية
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-4xl">
            <span className="inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm text-blue-300">
              دورة تدريبية
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-6xl">
              الذكاء الاصطناعي
              <br />
              <span className="text-blue-400">مهنة ومال</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-300">
              برنامج تدريبي عملي يساعدك على فهم الذكاء الاصطناعي،
              واكتشاف الفرص المهنية والعملية المرتبطة به، والتعرف على
              طرق الاستفادة منه في بناء مصادر دخل جديدة.
            </p>

            <div className="mt-8 text-4xl font-extrabold text-amber-300">
              $100
            </div>

            {/* Registration Button */}
            <div className="mt-10">
              <Link
                href="/training/register?course=ai-career-money"
                className="inline-block rounded-full bg-blue-600 px-10 py-4 text-lg font-bold transition hover:bg-blue-500"
              >
                سجل الآن
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Course Info */}
      <section className="border-y border-blue-300/10 bg-blue-950/30">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 py-16 md:grid-cols-3">
          <InfoCard title="نوع الدورة" value="مدفوعة" />
          <InfoCard title="المستوى" value="متوسط" />
          <InfoCard title="المجال" value="الذكاء الاصطناعي والأعمال" />
        </div>
      </section>

      {/* About */}
      <section className="bg-slate-100 text-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionTitle title="عن الدورة" light />

          <p className="max-w-4xl text-lg leading-9 text-slate-700">
            الذكاء الاصطناعي لم يعد مجرد تقنية مستقبلية، بل أصبح أداة
            عملية تدخل في مختلف المجالات المهنية والتجارية. يركز هذا
            البرنامج على الانتقال من مجرد معرفة الذكاء الاصطناعي إلى
            فهم كيفية استخدامه كمجال مهني ووسيلة لصناعة فرص ومصادر دخل.
          </p>
        </div>
      </section>

      {/* Axes */}
      <section className="bg-blue-950/30">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionTitle title="محاور الدورة" />

          <div className="grid gap-6 md:grid-cols-3">
            <AxisCard
              number="01"
              title="الذكاء الاصطناعي وفهم المستقبل"
              text="فهم التحولات التي أحدثها الذكاء الاصطناعي وتأثيره في سوق العمل والمجالات المختلفة."
            />

            <AxisCard
              number="02"
              title="الذكاء الاصطناعي كمهنة"
              text="التعرف على المجالات المهنية والمهارات التي يمكن تطويرها للاستفادة من فرص الذكاء الاصطناعي."
            />

            <AxisCard
              number="03"
              title="الذكاء الاصطناعي ومصادر الدخل"
              text="استكشاف طرق عملية لاستخدام أدوات الذكاء الاصطناعي في تقديم الخدمات وبناء مصادر دخل."
            />
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-slate-100 text-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionTitle title="ماذا ستحصل عليه؟" light />

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              title="فهم أعمق"
              value="فهم عملي لدور الذكاء الاصطناعي في المستقبل المهني والاقتصادي."
              light
            />

            <InfoCard
              title="فرص مهنية"
              value="التعرف على مجالات يمكن تطوير المهارات فيها والاستفادة من نمو الذكاء الاصطناعي."
              light
            />

            <InfoCard
              title="أفكار لمصادر دخل"
              value="التعرف على نماذج وأفكار للاستفادة من الذكاء الاصطناعي في تقديم الخدمات."
              light
            />

            <InfoCard
              title="تطبيق عملي"
              value="الانتقال من المعرفة النظرية إلى استخدام الأدوات والتفكير بطريقة عملية."
              light
            />
          </div>
        </div>
      </section>

      {/* Target */}
      <section className="bg-blue-950/30">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionTitle title="لمن تناسب الدورة؟" />

          <div className="rounded-3xl border border-blue-300/10 bg-blue-900/20 p-8">
            <ul className="space-y-5 text-lg leading-8 text-slate-300">
              <li>• الباحثون عن فرص مهنية جديدة.</li>
              <li>• أصحاب المشاريع والأعمال الحرة.</li>
              <li>• الموظفون الراغبون في تطوير مهاراتهم.</li>
              <li>• المهتمون بتوظيف الذكاء الاصطناعي في أعمالهم.</li>
              <li>• كل من يرغب في فهم العلاقة بين الذكاء الاصطناعي والدخل.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="border-y border-blue-300/10 bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionTitle title="محتوى الدورة" />

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Videos */}
            <div>
              <h3 className="mb-5 text-2xl font-bold text-blue-300">
                فيديوهات الدورة
              </h3>

              <div className="space-y-4">
                {videos.map((video, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/10 bg-slate-950 p-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600/20 font-bold text-blue-300">
                        {index + 1}
                      </div>

                      <div>
                        <h4 className="font-bold text-white">{video}</h4>
                        <p className="mt-1 text-sm text-slate-500">
                          سيتم إضافة الفيديو في المرحلة الأخيرة.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex h-20 items-center justify-center rounded-xl border border-dashed border-white/10 text-sm text-slate-600">
                      مكان الفيديو
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Files + Test */}
            <div>
              <h3 className="mb-5 text-2xl font-bold text-blue-300">
                الملفات التعليمية PDF
              </h3>

              <div className="space-y-4">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/10 bg-slate-950 p-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-sm font-bold text-red-300">
                        PDF
                      </div>

                      <div>
                        <h4 className="font-bold text-white">{file}</h4>
                        <p className="mt-1 text-sm text-slate-500">
                          سيتم رفع الملف في المرحلة الأخيرة.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Test */}
              <div className="mt-8">
                <h3 className="mb-5 text-2xl font-bold text-blue-300">
                  الاختبار
                </h3>

                <div className="rounded-2xl border border-slate-200 bg-slate-100 p-6 text-slate-900">
                  <h4 className="font-bold">
                    اختبار إتمام الدورة
                  </h4>

                  <p className="mt-3 leading-8 text-slate-700">
                    سيتم تجهيز الاختبار الإلكتروني في المرحلة الأخيرة،
                    بعد إضافة المحتوى التدريبي للدورة.
                  </p>

                  <div className="mt-4 flex h-20 items-center justify-center rounded-xl border border-dashed border-slate-300 text-sm text-slate-500">
                    مكان الاختبار
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-blue-300/10 bg-blue-900/40">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            حوّل الذكاء الاصطناعي إلى فرصة
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            ابدأ بتطوير فهمك ومهاراتك، واكتشف كيف يمكن للذكاء الاصطناعي
            أن يصبح أداة مهنية واقتصادية في حياتك.
          </p>

          <Link
            href="/training/register?course=ai-career-money"
            className="mt-8 inline-block rounded-full bg-blue-600 px-10 py-4 text-lg font-bold transition hover:bg-blue-500"
          >
            سجل الآن
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-400">
          أكاديمية إبداع قلم للتدريب — Academy-PCT
        </div>
      </footer>
    </main>
  );
}

function SectionTitle({
  title,
  light = false,
}: {
  title: string;
  light?: boolean;
}) {
  return (
    <h2
      className={`mb-8 text-3xl font-extrabold ${
        light ? "text-slate-900" : "text-white"
      }`}
    >
      {title}
    </h2>
  );
}

function InfoCard({
  title,
  value,
  light = false,
}: {
  title: string;
  value: string;
  light?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-6 ${
        light
          ? "border-slate-200 bg-white shadow-sm"
          : "border-white/10 bg-blue-900/20"
      }`}
    >
      <h3
        className={`text-lg font-bold ${
          light ? "text-blue-700" : "text-blue-300"
        }`}
      >
        {title}
      </h3>

      <p
        className={`mt-3 leading-8 ${
          light ? "text-slate-700" : "text-slate-300"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function AxisCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-blue-300/10 bg-blue-900/20 p-7">
      <div className="text-sm font-bold tracking-widest text-blue-400">
        {number}
      </div>

      <h3 className="mt-5 text-xl font-extrabold">{title}</h3>

      <p className="mt-4 leading-8 text-slate-300">{text}</p>
    </div>
  );
}
