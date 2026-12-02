import Link from "next/link";

export default function TOT201Page() {
  return (
    <main
      className="min-h-screen bg-slate-950 text-white"
      dir="rtl"
    >
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-bold text-white">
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
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-amber-400/5" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mb-6 inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-2 text-sm font-semibold text-amber-300">
            برنامج تدريبي متقدم
          </div>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            دورة تدريب المدربين
            <br />
            <span className="text-blue-400">
              201 المتقدمة TOT
            </span>
          </h1>

          <p className="mt-5 text-xl font-semibold text-amber-300 md:text-2xl">
            التطوير الشخصي للمدرب
          </p>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-300 md:text-xl">
            برنامج تدريبي متقدم يركز على تطوير شخصية المدرب ومهاراته المهنية،
            وتعزيز قدرته على التعامل الاحترافي مع المتدربين، وتوظيف استراتيجيات
            ونظريات ومنهجيات التدريب بصورة أكثر فاعلية.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-8 py-5">
              <div className="text-sm text-slate-500">
                رسوم الدورة
              </div>

              <div className="mt-1 text-3xl font-extrabold text-amber-300">
                $100
              </div>
            </div>

            <Link
              href="/training/register?course=tot"
              className="rounded-2xl bg-blue-600 px-10 py-5 font-bold text-white transition hover:bg-blue-500"
            >
              سجل الآن
            </Link>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            تتوفر تخفيضات خاصة ضمن بعض العروض
          </p>
        </div>
      </section>

      {/* Course Info */}
      <section className="bg-slate-900 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
          <InfoCard
            title="نوع الدورة"
            text="برنامج تدريبي متقدم"
          />

          <InfoCard
            title="طريقة التدريب"
            text="حضوري / إلكتروني عن بُعد"
          />

          <InfoCard
            title="الرسوم"
            text="$100"
          />
        </div>
      </section>

      {/* Duration */}
      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 text-center">
            <h2 className="text-2xl font-extrabold text-blue-300">
              مدة البرنامج وعدد الساعات
            </h2>

            <p className="mx-auto mt-4 max-w-3xl leading-9 text-slate-300">
              تحدد مدة البرنامج وعدد الساعات التدريبية وفق نوع البرنامج
              واعتبارات التدريب وطبيعة التنفيذ.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle title="عن البرنامج" />

          <p className="mt-8 text-lg leading-10 text-slate-300">
            يأتي هذا البرنامج كمرحلة متقدمة في مسار تدريب المدربين، ويركز
            على التطوير الشخصي للمدرب وتعزيز قدراته في مجال التدريب.
            ويتناول البرنامج مجموعة من الاستراتيجيات والنظريات والمنهجيات
            المرتبطة بعلم التدريب، إلى جانب التقييم والتسويق والتطوير
            والحقوق والتحفيز ومهارات العرض التقديمي.
          </p>
        </div>
      </section>

      {/* Target Audience */}
      <section className="bg-slate-900 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle title="الفئة المستهدفة في البرنامج" />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              "الراغبون في العمل بمجال التدريب.",
              "العاملون في مجال التدريب والتعليم.",
              "الشركات الراغبة في تنمية قدرات موظفيها.",
              "المدراء ورؤساء أقسام الشركات والقطاع الحكومي.",
              "الراغبون في زيادة مهاراتهم.",
              "كل من لديه اهتمام بمجال التدريب والتطوير البشري.",
            ].map((item, index) => (
              <AudienceCard key={index} text={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle title="متطلبات الالتحاق بالبرنامج" />

          <div className="mt-10 space-y-4">
            {[
              "الحصول على دورة التأسيس الأولى 101.",
              "الحماس والتفاعل للتطبيق العملي.",
              "الاستماع الجيد للمدرب.",
              "التهيئة النفسية والبدنية.",
              "إحضار الأدوات اللازمة للدورة.",
            ].map((item, index) => (
              <RequirementCard
                key={index}
                number={index + 1}
                text={item}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Axes */}
      <section className="bg-slate-900 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle title="المحاور الرئيسية" />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <AxisCard
              number="01"
              title="علم التدريب"
              text="استراتيجيات ونظريات ومنهجيات علم التدريب، وبناء فهم أعمق للممارسة التدريبية."
            />

            <AxisCard
              number="02"
              title="المدرب المحترف"
              text="التقييم والتسويق والتطوير للمدرب المحترف، وتعزيز الحضور والقدرة على التطور المستمر."
            />

            <AxisCard
              number="03"
              title="الحقوق والتحفيز والعرض"
              text="الحقوق والتحفيز ومهارات التعامل مع العرض التقديمي بطريقة أكثر احترافية."
            />
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle title="في نهاية البرنامج سيتمكن المتدرب من" />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              "استكمال معرفة علم التدريب.",
              "تعلم استراتيجيات علم التدريب.",
              "معرفة النظريات الشائعة في علم التدريب.",
              "التعامل الاحترافي مع المتدربين.",
              "التعرف على أساليب التسويق الشخصي.",
              "معرفة كيفية تطوير الذات.",
              "معرفة كيفية المحافظة على الحقوق.",
              "الاطلاع على برامج التحفيز.",
              "التعامل مع العرض التقديمي بطريقة احترافية.",
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 text-slate-300"
              >
                <span className="ml-3 font-bold text-blue-400">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Method */}
      <section className="bg-slate-900 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <SectionTitle title="طريقة التدريب" />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-blue-500/20 bg-slate-950 p-8">
              <div className="text-2xl font-extrabold text-blue-300">
                تدريب حضوري
              </div>

              <p className="mt-4 leading-8 text-slate-400">
                إمكانية تنفيذ البرنامج بصورة حضورية وفق تنظيم البرنامج.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-500/20 bg-slate-950 p-8">
              <div className="text-2xl font-extrabold text-blue-300">
                تدريب إلكتروني عن بُعد
              </div>

              <p className="mt-4 leading-8 text-slate-400">
                إمكانية الاستفادة من البرنامج إلكترونيًا عن بُعد.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="register"
        className="py-24"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-amber-400/5 p-10 md:p-16">
            <div className="text-sm font-semibold text-amber-300">
              201 — المستوى المتقدم
            </div>

            <h2 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
              طوّر نفسك كمدرب محترف
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
              انتقل بمهاراتك التدريبية إلى مستوى أكثر احترافية، وواصل تطوير
              شخصيتك وقدراتك كمدرب.
            </p>

            <div className="mt-8 text-3xl font-extrabold text-amber-300">
              $100
            </div>

                        <Link
              href="/training/register?course=tot"
              className="mt-8 inline-block rounded-2xl bg-blue-600 px-12 py-4 font-bold text-white transition hover:bg-blue-500"
            >
              سجل الآن
            </Link>

            <p className="mt-4 text-sm text-slate-500">
              مع إمكانية التخفيض ضمن بعض العروض
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950 py-10 text-center">
        <div className="text-lg font-bold text-white">
          أكاديمية إبداع قلم للتدريب
        </div>

        <div className="mt-2 text-sm tracking-[0.2em] text-blue-400">
          ACADEMY-PCT
        </div>

        <p className="mt-4 text-sm text-slate-500">
          من المعرفة إلى المهارة... ومن المهارة إلى الإنجاز
        </p>
      </footer>
    </main>
  );
}

/* Section Title */
function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">
      {title}
    </h2>
  );
}

/* Info Card */
function InfoCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center">
      <div className="text-sm text-slate-500">
        {title}
      </div>

      <div className="mt-3 text-xl font-bold text-white">
        {text}
      </div>
    </div>
  );
}

/* Audience Card */
function AudienceCard({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 text-lg text-slate-300">
      <span className="ml-3 font-bold text-blue-400">
        ◆
      </span>

      {text}
    </div>
  );
}

/* Requirement Card */
function RequirementCard({
  number,
  text,
}: {
  number: number;
  text: string;
}) {
  return (
    <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
        {number}
      </div>

      <div className="text-lg text-slate-300">
        {text}
      </div>
    </div>
  );
}

/* Axis Card */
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
    <div className="rounded-3xl border border-white/10 bg-slate-950 p-8 transition hover:-translate-y-1 hover:border-blue-400/30">
      <div className="text-4xl font-black text-blue-400/40">
        {number}
      </div>

      <h3 className="mt-5 text-xl font-extrabold text-white">
        {title}
      </h3>

      <p className="mt-4 leading-8 text-slate-400">
        {text}
      </p>
    </div>
  );
}