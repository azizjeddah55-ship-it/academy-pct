
import Link from "next/link";
import { notFound } from "next/navigation";
import RegisterForm from "./RegisterForm";

const courses: Record<string, any> = {
  "ai-basics": {
    title: "أساسيات الذكاء الاصطناعي",
    badge: "مجانية",
    type: "دورة إلكترونية",
    definition: "دورة تعريفية عملية مصممة للمبتدئين تساعدك على فهم عالم الذكاء الاصطناعي واكتشاف كيفية الاستفادة منه في حياتك المهنية والشخصية.\n\nستتعلم:\n✅ مفهوم الذكاء الاصطناعي وأنواعه المختلفة.\n✅ أشهر أدوات الذكاء الاصطناعي المستخدمة عالميا.\n✅ كيفية استخدام ChatGPT وأدوات الذكاء الاصطناعي بفعالية.\n✅ تطبيقات الذكاء الاصطناعي في التعليم والتدريب والتسويق والأعمال.\n✅ كتابة الأوامر (Prompts) بطريقة احترافية للحصول على أفضل النتائج.\n✅ فرص العمل والربح المستقبلية المرتبطة بالذكاء الاصطناعي.\n\nمميزات الدورة:\n- تدريب عملي مبسط.\n- محتوى حديث ومواكب للتطورات.\n- أمثلة وتطبيقات واقعية.\n- فرصة لطرح الأسئلة والتفاعل المباشر.\n- شهادة حضور إلكترونية.",
    axes: [
      { t: "المحور الأول", d: "مفهوم الذكاء الاصطناعي" },
      { t: "المحور الثاني", d: "أهم الأدوات" },
      { t: "المحور الثالث", d: "الاستخدام العملي" },
    ],
    benefit: "تمكنك من فهم لغة العصر.",
  },
  "freelancing": {
    title: "العمل الحر",
    badge: "مجانية",
    type: "دورة إلكترونية",
    definition: "بوابتك لدخول عالم الاستقلالية المهنية.",
    axes: [
      { t: "المحور الأول", d: "مفهوم العمل الحر" },
      { t: "المحور الثاني", d: "مجالات العمل الحر" },
      { t: "المحور الثالث", d: "الحماية والانتشار" },
    ],
    benefit: "بعد الدورة ستكون قادراً على بدء مسارك.",
  },
  "ai-career-money": {
    title: "الذكاء الاصطناعي — مهنة ومال",
    badge: "مدفوعة",
    type: "دورة إلكترونية",
    definition: "برنامج يركز على توظيف الذكاء الاصطناعي في العمل.",
    axes: [
      { t: "المحور الأول", d: "المسار المهني" },
      { t: "المحور الثاني", d: "مصادر الدخل" },
      { t: "المحور الثالث", d: "النمو" },
    ],
    benefit: "تحول المهارة إلى دخل.",
  },
  "tot-201": {
    title: "دورة تدريب المدربين 201",
    badge: "مدفوعة",
    type: "دورة إلكترونية",
    definition: "برنامج متقدم لتطوير مهارات المدرب.",
    axes: [
      { t: "المحور الأول", d: "أساسيات متقدمة" },
      { t: "المحور الثاني", d: "مهارات الإلقاء" },
      { t: "المحور الثالث", d: "إدارة التدريب" },
    ],
    benefit: "تأهيلك مدرب محترف.",
  },
  "disabled-family-training": {
    title: "تدريب أسرة المعاق",
    pageTitle: "تعامل الأسرة مع المعاق في المنزل",
    badge: "مجانية",
    type: "دورة إلكترونية",
    definition:
      "برنامج يهدف إلى تقديم المعرفة والمهارات لأسرة الشخص ذي الإعاقة.",
    targetAudience: [
      "أولياء الأمور والعاملين بأسر المعاقين",
      "العاملين في القطاع العام والخاص في مجال الإعاقة",
      "المعاقين حركيًا والقادرين على الحضور",
      "العاملين في مهن لها علاقة بالمعاق",
      "كل من يرغب في زيادة مهارة التعامل مع المعاق",
    ],
    mainAxes: [
      "تهيئة الأسرة لاستقبال الطفل المعاق",
      "تعامل الأسرة مع أخوة الطفل المعاق",
      "كيف تتعامل الأسرة مع غضب الطفل المعاق ذهنيًا",
      "الغذاء والإطعام الذاتي",
      "قصص نجاح للمعاقين",
    ],
    axes: [
      { t: "المحور الأول", d: "فهم الإعاقة" },
      { t: "المحور الثاني", d: "مهارات الدعم" },
      { t: "المحور الثالث", d: "تدريب عملي" },
    ],
    benefit: "تمكين الأسرة.",
  },
};

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses[slug];

  if (!course) return notFound();

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;800;900&display=swap');.kufi{font-family:'Noto Kufi Arabic',sans-serif}`}</style>

      <main dir="rtl" className="kufi min-h-screen bg-slate-950 text-white">
        <header className="border-b border-yellow-500/20 bg-slate-950">
          <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-5">
            <Link href="/" className="text-xl font-bold">
              أكاديمية إبداع قلم
            </Link>

            <Link
              href="/e-training"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm"
            >
              العودة للدورات
            </Link>
          </div>
        </header>

        <section className="mx-auto max-w-2xl px-6 py-16">
          <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-1.5 text-xs font-bold text-blue-900">
            {course.badge}
          </span>

          <h1 className="mt-6 text-4xl font-black leading-relaxed">
            {course.pageTitle || course.title}
          </h1>

          <div className="mt-10 rounded-3xl border border-slate-300 bg-gradient-to-br from-white via-slate-200 to-slate-300 text-slate-950 shadow-xl p-8">
            <h2 className="text-xl font-bold text-yellow-400">
              تعريف الدورة
            </h2>

            <p className="mt-4 leading-8 text-slate-800 whitespace-pre-line leading-8">
              {course.definition}
            </p>
          </div>

          {course.targetAudience && (
            <section className="mt-8 rounded-3xl border border-slate-300 bg-gradient-to-br from-white via-slate-200 to-slate-300 text-slate-950 shadow-xl p-8">
              <h2 className="mb-5 text-xl font-bold text-yellow-400">
                الفئة المستهدفة في البرنامج
              </h2>

              <ul className="space-y-4">
                {course.targetAudience.map(
                  (item: string, index: number) => (
                    <li
                      key={index}
                      className="flex gap-3 leading-8 text-slate-800"
                    >
                      <span className="mt-1 text-yellow-400">•</span>
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </section>
          )}

          {course.mainAxes ? (
            <section className="mt-8 rounded-3xl border border-slate-300 bg-gradient-to-br from-white via-slate-200 to-slate-300 text-slate-950 shadow-xl p-8">
              <h2 className="mb-5 text-xl font-bold text-yellow-400">
                المحاور الرئيسية
              </h2>

              <div className="space-y-4">
                {course.mainAxes.map(
                  (item: string, index: number) => (
                    <article
                      key={index}
                      className="flex gap-4 rounded-2xl border border-slate-300 bg-slate-950 p-5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-500/15 font-bold text-blue-900">
                        {index + 1}
                      </span>

                      <p className="leading-8 text-slate-800">
                        {item}
                      </p>
                    </article>
                  )
                )}
              </div>
            </section>
          ) : (
            <div className="mt-8">
              <h2 className="mb-5 text-xl font-bold text-yellow-400">
                محاور الدورة
              </h2>

              <div className="grid gap-4">
                {course.axes.map((ax: any, i: number) => (
                  <div
                    key={i}
                    className="flex gap-4 rounded-2xl border border-slate-300 bg-gradient-to-br from-white via-slate-200 to-slate-300 text-slate-950 shadow-xl p-6"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-500/15 text-sm font-bold text-blue-900">
                      {i + 1}
                    </div>

                    <div>
                      <h3 className="font-bold">{ax.t}</h3>
                      <p className="mt-2 text-sm text-slate-700">
                        {ax.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          <div
            id="registration"
            className="mt-10 rounded-3xl border border-slate-300 bg-gradient-to-br from-white via-slate-200 to-slate-300 text-slate-950 shadow-xl p-8 md:p-10"
          >
            <h2 className="text-center text-2xl font-black">
              معلومات التسجيل
            </h2>

            <p className="mt-3 text-center text-sm text-slate-700">
              الدورة:{" "}
              <span className="font-bold text-yellow-400">
                {course.title}
              </span>
            </p>

            <div className="mt-8">
              <RegisterForm
                courseTitle={course.title}
                badge={course.badge}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
