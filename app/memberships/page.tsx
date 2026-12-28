export const dynamic = 'force-dynamic';
import Link from "next/link";

const memberships = [
  {
    name: "العضوية الشرفية",
    code: "HONORARY",
    price: "مجانية",
    description: "عضوية تقديرية تتيح للعضو الانضمام إلى مجتمع أكاديمية إبداع قلم والاستفادة من المزايا المخصصة للأعضاء الشرفيين.",
    features: ["مدة العضوية سنة واحدة","بطاقة عضوية إلكترونية","شهادة عضوية إلكترونية","ملف عضو داخل المنصة","استقبال أخبار وإعلانات الأكاديمية","الأولوية في بعض الأنشطة والفعاليات","إمكانية التجديد سنويًا"],
    badge: "مجانية",
  },
  {
    name: "العضوية الفضية",
    code: "SILVER",
    price: "$100",
    description: "عضوية متقدمة تمنح العضو مجموعة من المزايا التدريبية والخدمات الإضافية إلى جانب مزايا العضوية الأساسية.",
    features: ["جميع مزايا العضوية الشرفية","مدة العضوية سنة واحدة","بطاقة عضوية فضية إلكترونية","شهادة عضوية فضية","خصومات على بعض الدورات المدفوعة","أولوية التسجيل في بعض البرامج","مواد تدريبية إضافية","دعوات لبعض اللقاءات والفعاليات","إمكانية التجديد سنويًا"],
    badge: "الأكثر طلبًا",
  },
  {
    name: "العضوية الذهبية",
    code: "GOLD",
    price: "$200",
    description: "المستوى الأعلى من عضويات الأكاديمية، ويمنح العضو مجموعة موسعة من المزايا والامتيازات الخاصة.",
    features: ["جميع مزايا العضوية الفضية","مدة العضوية سنة واحدة","بطاقة عضوية ذهبية إلكترونية","شهادة عضوية ذهبية","خصومات أكبر على البرامج المدفوعة","أولوية خاصة في التسجيل","الوصول إلى مواد تدريبية حصرية","دعوات خاصة لبعض اللقاءات والفعاليات","أولوية في بعض الخدمات التدريبية","عروض ومزايا خاصة بالأعضاء الذهبيين","إمكانية التجديد سنويًا"],
    badge: "المستوى الأعلى",
  },
];

export default function MembershipsPage() {
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;700;800;900&display=swap');.kufi{font-family:'Noto Kufi Arabic',sans-serif}`}</style>
      <main dir="rtl" className="kufi min-h-screen bg-slate-950 text-white">
        <header className="border-b border-blue-500/20 bg-slate-950">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link href="/"><div className="text-xl font-bold text-white">أكاديمية إبداع قلم للتدريب</div><div className="mt-1 text-sm font-medium tracking-[0.3em] text-blue-400">ACADEMY-PCT</div></Link>
            <Link href="/" className="rounded-xl border border-blue-400/30 px-5 py-2.5 text-sm font-semibold text-blue-300 hover:bg-blue-500/10">الرئيسية</Link>
          </div>
        </header>

        <section className="relative overflow-hidden">
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-yellow-500/5 blur-3xl" />
          <div className="relative mx-auto max-w-5xl px-6 pb-14 pt-20 text-center">
            <div className="mb-5 inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-300">عضويات أكاديمية إبداع قلم</div>
            <h1 className="text-4xl font-black leading-tight md:text-6xl">العضويات والاشتراكات<span className="block text-blue-400">اختر مستوى عضويتك</span></h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">ثلاث درجات من العضوية صممت لتناسب مستويات مختلفة من المشاركة والاستفادة من خدمات ومزايا أكاديمية إبداع قلم.</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-7 lg:grid-cols-3">
            {memberships.map((m) => (
              <article key={m.code} className={`flex flex-col rounded-3xl border bg-slate-900 p-7 shadow-2xl ${m.code==="GOLD"?"border-yellow-500/70":m.code==="SILVER"?"border-slate-400/70":"border-slate-600/60"}`}>
                <div className="mb-7 flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold text-slate-300">{m.badge}</span>
                  <span className="text-xs font-bold tracking-[0.2em] text-slate-500">{m.code}</span>
                </div>
                <h2 className="text-2xl font-black text-white">{m.name}</h2>
                <p className="mt-4 min-h-24 text-sm leading-7 text-slate-400">{m.description}</p>
                <div className="my-7 rounded-2xl border border-white/10 bg-slate-950 p-5">
                  <div className="text-sm text-slate-400">قيمة العضوية السنوية</div>
                  <div className="mt-2"><span className="text-4xl font-black text-white">{m.price}</span></div>
                </div>
                <div className="flex-1">
                  <h3 className="mb-4 text-sm font-bold text-blue-300">المزايا</h3>
                  <ul className="space-y-3">
                    {m.features.map((f,i) => (
                      <li key={`${m.code}-${i}`} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs text-blue-300">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={`/memberships/subscribe?type=${m.code}`} className="mt-8 block w-full rounded-xl bg-blue-600 px-5 py-3.5 text-center text-sm font-bold text-white hover:bg-blue-500">اختر هذه العضوية</Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
