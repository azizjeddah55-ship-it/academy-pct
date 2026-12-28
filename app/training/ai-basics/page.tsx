export const dynamic = 'force-dynamic';
import Link from "next/link";

export default function AIBasics() {
  return (
    <main
      className="min-h-screen bg-slate-950 text-white"
      dir="rtl"
    >
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-xl font-bold text-white">
              أكاديمية إبداع قلم للتدريب
            </div>

            <div className="mt-1 text-sm tracking-[0.25em] text-blue-400">
              ACADEMY-PCT
            </div>
          </div>

          <Link className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-7 py-3 text-lg font-black text-slate-950 shadow-md transition hover:border-blue-600 hover:bg-slate-50"
            href="/"
            className="rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:bg-white/10"
          >
            الصفحة الرئيسية
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-4xl">
          <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2 text-sm text-emerald-300">
            دورة مجانية
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-6xl">
            أساسيات الذكاء الاصطناعي
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            مدخل عملي ومبسط إلى عالم الذكاء الاصطناعي، يساعدك على فهم
            المفاهيم الأساسية والتعرف على أهم الاستخدامات والأدوات الحديثة.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/e-training/register?course=ai-basics"
              className="rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-500"
            >
              سجل الآن
            </Link>

            <Link
              href="/training"
              className="rounded-full border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              استعرض البرامج
            </Link>
          </div>
        </div>
      </section>

      {/* Course Info */}
      <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-16 md:grid-cols-3">
        <InfoCard title="نوع الدورة" value="مجانية" />
        <InfoCard title="المستوى" value="مبتدئ" />
        <InfoCard title="المجال" value="الذكاء الاصطناعي" />
      </section>

      {/* About */}
      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionTitle title="عن الدورة" />

          <p className="max-w-4xl text-lg leading-9 text-slate-300">
            صُممت هذه الدورة لتكون نقطة البداية لكل من يرغب في فهم الذكاء
            الاصطناعي والتعرف على إمكاناته وتطبيقاته في الحياة والعمل. تقدم
            المفاهيم بصورة واضحة وعملية بعيدًا عن التعقيد التقني.
          </p>
        </div>
      </section>

      {/* What You Learn */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle title="ماذا ستتعلم؟" />

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard
            title="فهم الذكاء الاصطناعي"
            value="التعرف على مفهوم الذكاء الاصطناعي وكيف تطور."
          />

          <InfoCard
            title="أهم التطبيقات"
            value="التعرف على أبرز استخدامات الذكاء الاصطناعي في الحياة والعمل."
          />

          <InfoCard
            title="الأدوات الحديثة"
            value="التعرف على مجموعة من الأدوات التي تعتمد على الذكاء الاصطناعي."
          />

          <InfoCard
            title="الاستخدام العملي"
            value="بناء تصور عملي لكيفية الاستفادة من الذكاء الاصطناعي."
          />
        </div>
      </section>

      {/* CTA */}
      <section
        id="register"
        className="border-t border-white/10 bg-blue-600/10"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            ابدأ رحلتك مع الذكاء الاصطناعي
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            فرصة مجانية لتكوين أساس معرفي يساعدك على فهم هذا العالم المتسارع
            والاستعداد للاستفادة من أدواته.
          </p>

          <Link
            href="/e-training/register?course=ai-basics"
            className="mt-8 inline-block rounded-full bg-blue-600 px-10 py-4 font-bold text-white transition hover:bg-blue-500"
          >
            سجل الآن
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-400">
          أكاديمية إبداع قلم للتدريب — Academy-PCT
        </div>
      </footer>
    </main>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mb-8 text-3xl font-extrabold text-white">
      {title}
    </h2>
  );
}

function InfoCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <h3 className="text-lg font-bold text-blue-300">{title}</h3>

      <p className="mt-3 leading-8 text-slate-300">
        {value}
      </p>
    </div>
  );
}
