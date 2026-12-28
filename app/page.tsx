"use client";
export const dynamic = 'force-dynamic';
import { useState } from "react";
import Link from "next/link";
import Navbar from "./Navbar";

const introVideos = [
  { title: "فيديو تعريفي بالأكاديمية", src: "https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/videos/video1.mp4" },
  { title: "برامجنا التدريبية", src: "https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/videos/video2.mp4" },
  { title: "رسالتنا ورؤيتنا", src: "https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/videos/video3.mp4" },
  { title: "مجتمع الأكاديمية", src: "https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/videos/video4.mp4" },
];

const courses = [
  { number: "01", title: "البرامج التدريبية", description: "برامج تدريبية متنوعة لتنمية المهارات وبناء القدرات.", href: "/training" },
  { number: "02", title: "التدريب الإلكتروني", description: "تعلم مرن يتيح لك الوصول إلى المعرفة من أي مكان.", href: "/e-training" },
  { number: "03", title: "التطوير المهني", description: "مسارات تساعدك على تطوير إمكاناتك وتحقيق أهدافك.", href: "/training" },
];

const announcements = [
  { tag: "الأكاديمية", title: "مرحبًا بكم في أكاديمية إبداع قلم للتدريب", description: "مساحة للتعلم والتطوير وصناعة المعرفة والمهارات." },
  { tag: "التدريب", title: "اكتشف برامجنا التدريبية", description: "تابع البرامج والدورات المتاحة عبر صفحات الأكاديمية." },
  { tag: "التطوير", title: "ابدأ رحلتك نحو التميز", description: "المعرفة بداية الطريق، والتطبيق هو طريق الإنجاز." },
];

export default function Home() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const stripVideos = [...introVideos, ...introVideos, ...introVideos, ...introVideos];
  const closeExpanded = () => setExpanded(null);

  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-slate-50 text-slate-800">
      <style>{`@keyframes slideVideos { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } } .video-strip-track { animation: slideVideos 28s linear infinite; } .video-strip-track:hover { animation-play-state: paused; }`}</style>

      {/* Hero - الفيديو الكبير فوق الكل */}
      <section style={{ height: "85vh", minHeight: "540px", maxHeight: "920px" }} className="relative w-full overflow-hidden bg-slate-950">
<video style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block", backgroundColor: "black" }} src="https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/hero.mp4?v=2" controls autoPlay muted  playsInline preload="auto" />        <div style={{ pointerEvents: "none" }} className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/15 to-slate-950/80" />
      </section>

      <Navbar />

      {/* القسم الترحيبي - لوقو الأكاديمية في المنتصف مع خلفية زرقاء */}
      <section className="bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl border-2 border-amber-300/80 bg-white p-3 shadow-2xl md:h-40 md:w-40">
            <img src="/logo.jpg" alt="أكاديمية إبداع قلم للتدريب" className="h-full w-full object-contain" />
          </div>
          <p className="mt-6 text-sm font-bold tracking-widest text-amber-300">ACADEMY-PCT</p>
          <h1 className="mt-3 text-3xl font-black leading-relaxed text-white md:text-5xl">أكاديمية إبداع قلم للتدريب</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-blue-100 md:text-xl">نصنع المعرفة ونمكن المهارة لبناء جيل مبدع ومؤهل لسوق العمل والمستقبل.</p>
        </div>
      </section>

            {/* قسم الفيديوهات الأربعة بحجم كبير وواضح */}
      <section className="w-full bg-slate-900 px-2 py-14">
        <div className="w-full">
          <style>{`
            @keyframes continuousStrip {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .always-moving-strip:hover, .always-moving-strip:active { animation-play-state: paused !important; } .always-moving-strip {
              display: flex;
              width: max-content;
              animation: continuousStrip 28s linear infinite !important;
            }
          `}</style>
          <div dir="ltr" className="w-full overflow-hidden">
            <div className="always-moving-strip">
              {[...introVideos, ...introVideos].map((video, index) => (
                <div key={index} className="mx-1.5 w-[24.2vw] min-w-[300px] shrink-0 overflow-hidden rounded-2xl border border-amber-400/40 bg-black shadow-xl">
                  <video
                    src={typeof video === "string" ? video : video.src}
                    controls
                    autoPlay
                    muted
                    
                    playsInline
                    onMouseEnter={(e) => { const track = e.currentTarget.closest(".always-moving-strip") as HTMLElement; if (track) track.style.animationPlayState = "paused"; e.currentTarget.currentTime = 0; e.currentTarget.muted = false; e.currentTarget.play(); }} onMouseLeave={(e) => { e.currentTarget.muted = true; const track = e.currentTarget.closest(".always-moving-strip") as HTMLElement; if (track) track.style.animationPlayState = "running"; }} onEnded={(e) => { e.currentTarget.muted = true; if (document.fullscreenElement) document.exitFullscreen(); const track = e.currentTarget.closest(".always-moving-strip") as HTMLElement; if (track) track.style.animationPlayState = "running"; }} onClick={(e) => { if (e.currentTarget.requestFullscreen) e.currentTarget.requestFullscreen(); }} className="aspect-video w-full cursor-pointer object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {expanded !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={closeExpanded}>
          <div style={{ width: "100%", maxWidth: "1280px" }} onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-black text-white md:text-lg">{introVideos[expanded].title}</h3>
              <button onClick={closeExpanded} className="rounded-full bg-white px-4 py-2 text-sm font-black text-black">✕ إغلاق</button>
            </div>
            <video key={introVideos[expanded].src} width={1280} height={720} src={introVideos[expanded].src} controls autoPlay playsInline style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "contain", backgroundColor: "black" }} className="rounded-xl shadow-2xl" onEnded={closeExpanded} />
            <p className="mt-3 text-center text-sm text-slate-300">اضغط خارج الفيديو أو زر إغلاق للعودة للشريط</p>
          </div>
        </div>
      )}

      <section className="relative bg-cover bg-center bg-no-repeat px-6 py-20" style={{ backgroundImage: "url('/about-bg.jpg')" }}><div className="relative z-10 mx-auto max-w-7xl">
          <SectionHeading eyebrow="تعرف علينا" title="من نحن" description="نؤمن بأن التدريب الفعال هو نقطة الانطلاق نحو التغيير والتطوير وصناعة الأثر." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <AboutCard number="vision" title="رؤيتنا" description="أن نكون وجهة رائدة في التدريب والتطوير، تسهم في بناء الإنسان وتمكينه بالمعرفة والمهارات." />
            <AboutCard number="mission" title="رسالتنا" description="تقديم تجربة تدريبية هادفة تجمع بين المعرفة والتطبيق، وتدعم التطور المستمر للأفراد والمجتمع." />
            <AboutCard number="goals" title="أهدافنا" description="تنمية القدرات، وتعزيز المهارات، ونشر ثقافة التعلم المستمر والابتكار والإبداع." />
          </div>
          <div className="mt-8 rounded-3xl border border-amber-300 bg-white p-7 shadow-sm md:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div><p className="text-sm font-bold text-amber-700">قيمنا</p><h3 className="mt-2 text-2xl font-black text-slate-900">مبادئ نعتز بها</h3></div>
              <div className="flex flex-wrap gap-3">{["الجودة", "الإبداع", "المصداقية", "التميز", "التطوير المستمر", "المسؤولية"].map((value) => (<span key={value} className="rounded-full border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-bold text-slate-800">{value}</span>))}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-amber-50/80 via-slate-100 to-amber-50/70 px-6 py-20"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="عالم الأكاديمية" title="مساحات للإبداع والتطوير" description="تعرف على الجوانب المختلفة لتجربة أكاديمية إبداع قلم للتدريب." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <ImageCard number="identity" title="هوية الأكاديمية" description="رؤية واضحة وهوية تجمع المعرفة والإبداع." tone="from-slate-900 via-slate-800 to-slate-950" />
            <ImageCard number="programs" title="برامجنا وخدماتنا" description="مجموعة من المسارات التدريبية والتطويرية." tone="from-slate-700 via-slate-600 to-slate-900" />
            <ImageCard number="community" title="مجتمع المدربين" description="مجتمع يلتقي فيه الشغف بالخبرة والمعرفة." tone="from-amber-900 via-amber-800 to-slate-950" />
          </div>
        </div>
      </section>

      <section className="bg-amber-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className="overflow-hidden rounded-3xl border border-amber-300 bg-white shadow-sm"><div className="border-b border-amber-200 bg-slate-900 px-6 py-4 text-center"><h3 className="text-xl font-black text-amber-300">أخبار الأكاديمية</h3></div><div className="h-[380px] w-full overflow-hidden"><img src="/news-new.jpg" alt="أخبار الأكاديمية" className="h-full w-full object-cover object-center" /></div></div>
            <div className="overflow-hidden rounded-3xl border border-amber-300 bg-white shadow-sm"><div className="border-b border-amber-200 bg-slate-900 px-6 py-4 text-center"><h3 className="text-xl font-black text-amber-300">إعلانات المتميزين</h3></div><div className="h-[380px] w-full overflow-hidden bg-black"><video src="https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/ad-video.mp4" controls muted playsInline preload="metadata" onMouseEnter={(e) => { e.currentTarget.currentTime = 0; e.currentTarget.play(); }} onMouseLeave={(e) => { e.currentTarget.pause(); }} className="h-full w-full object-contain" /></div></div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-slate-900 py-20 text-white"><style>{`@keyframes marqueePhotos { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } } .photo-marquee-track { display: flex; width: max-content; animation: marqueePhotos 26s linear infinite; } .photo-marquee-track:hover, .photo-marquee-track:active { animation-play-state: paused; }`}</style><div dir="ltr" className="w-full overflow-hidden py-4"><div className="photo-marquee-track">{["/phil1.jpg", "/phil2.jpg", "/phil3.jpg", "/phil4.jpg", "/phil1.jpg", "/phil2.jpg", "/phil3.jpg", "/phil4.jpg", "/phil1.jpg", "/phil2.jpg", "/phil3.jpg", "/phil4.jpg", "/phil1.jpg", "/phil2.jpg", "/phil3.jpg", "/phil4.jpg"].map((src, i) => (<div key={i} className="mx-3 relative h-[340px] w-[340px] shrink-0 overflow-hidden rounded-3xl border-2 border-amber-400/90 bg-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.25)] transition duration-300 hover:scale-105 hover:border-amber-300 hover:shadow-[0_0_35px_rgba(251,191,36,0.5)] sm:h-[400px] sm:w-[400px]"><img src={src} alt={`صورة ${i + 1}`} className="h-full w-full object-cover" /></div>))}</div></div></section>

      <section className="w-full bg-slate-900 px-6 py-14 text-center text-white shadow-2xl md:py-20"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-black tracking-wide text-amber-300 md:text-5xl">شعارنا</h2><p className="mt-6 text-xl font-bold leading-relaxed text-white md:text-3xl">نصنع المعرفة... ونزيد المهارة... ونطور الأداء</p><p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">نؤمن أن الاستثمار الحقيقي يبدأ بالفرد... وأن التعلم المستمر هو الطريق نحو مستقبل أكثر تطورا وإبداعا.</p></div></section>

      <section className="w-full bg-amber-50/70 px-3 py-20"><div className="mx-auto w-full max-w-[1800px]"><h2 className="text-center text-5xl font-black text-slate-900 md:text-6xl">نشاط الأكاديمية</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">{courses.map((course) => (<CourseCard key={course.number} number={course.number} title={course.title} description={course.description} href={course.href} />))}</div>
        </div>
      </section>

      <section className="bg-amber-50 px-6 py-20"><div className="mx-auto max-w-7xl"><div className="relative overflow-hidden rounded-3xl bg-slate-900 px-7 py-16 text-white shadow-2xl md:px-14 md:py-20"><div className="relative grid gap-12 lg:grid-cols-2 lg:items-center"><div><h2 className="text-4xl font-black text-amber-300 md:text-6xl">العضويات</h2><p className="mt-6 max-w-xl text-xl leading-relaxed text-slate-100 md:text-2xl">انضم إلى مجتمع أكاديمية إبداع قلم للتدريب وما تقدمه من مزايا.</p><Link href="/memberships" className="mt-10 inline-flex rounded-full bg-amber-300 px-10 py-4 text-lg font-black text-slate-900 shadow-lg transition hover:bg-amber-200">اكتشف العضويات</Link></div><div className="grid grid-cols-2 gap-5"><StatCard number="01" title="العضوية الفخرية" description="تقدير وانتماء" /><StatCard number="02" title="العضوية الفضية" description="مزايا العضوية" /><StatCard number="03" title="العضوية الذهبية" description="مزايا متقدمة" /><StatCard number="04" title="عضوية منشآت" description="تواصل وتطوير" /></div></div></div></div></section>

      

            <footer className="border-t-2 border-amber-400/50 bg-slate-950 text-white">
        {/* شريط الانضمام السريع */}

        {/* الأعمدة الرئيسية للفوتر */}
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-amber-400">ACADEMY-PCT</p>
            <h3 className="mt-2 text-2xl font-black text-white">أكاديمية إبداع قلم</h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">منصة رائدة في التدريب والتطوير وبناء القدرات نصنع المعرفة ونمكن المهارة لفتح آفاق الإنجاز.</p>
          </div>

          <div>
            <h4 className="text-base font-black text-amber-300">روابط سريعة</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/" className="transition hover:text-amber-300">الرئيسية</Link></li>
              <li><Link href="/training" className="transition hover:text-amber-300">البرامج التدريبية</Link></li>
              <li><Link href="/e-training" className="transition hover:text-amber-300">التدريب الإلكتروني</Link></li>
              <li><Link href="/memberships" className="transition hover:text-amber-300">العضويات</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-black text-amber-300">خدمات المتدربين</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/certificates" className="transition hover:text-amber-300">الاستعلام عن الشهادات</Link></li>
              <li><Link href="/memberships" className="transition hover:text-amber-300">انضم كمدرب</Link></li>
              <li><Link href="/contact" className="transition hover:text-amber-300">الدعم الفني والاستفسارات</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-black text-amber-300">تواصل معنا</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>المملكة العربية السعودية</li>
              <li dir="ltr" className="text-right">drazizchannel2021@gmail.com</li>
              <li dir="ltr" className="text-right">00966-595681675</li>
              <li className="flex items-center gap-2"><svg className="h-4 w-4 fill-white inline-block" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg><a href="https://wa.me" target="_blank" rel="noopener noreferrer" dir="ltr" className="text-white hover:text-amber-300">+212680662916</a></li>
              
            </ul>
          </div>
        </div>

        {/* شريط حقوق النشر */}
        <div className="border-t border-white/10 bg-black/40 px-6 py-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} أكاديمية إبداع قلم للتدريب. جميع الحقوق محفوظة. <span className="mx-2 text-slate-600">|</span> <Link href="/admin" className="text-slate-400 transition hover:text-amber-300">الإدارة</Link> <span className="mx-2 text-slate-600">|</span> <Link href="/admin" className="text-slate-400 transition hover:text-amber-300">الإدارة</Link>
        </div>
      </footer>
    </main>
  );
}

type Props = { eyebrow?: string; title: string; description?: string; light?: boolean; number?: string; href?: string; tone?: string; };
function SectionHeading({ eyebrow, title, description, light }: Props) { return (<div className="text-center"><p className="text-sm font-bold text-amber-700">{eyebrow}</p><h2 className={`mt-3 text-3xl font-black md:text-4xl ${light ? "text-white" : "text-slate-900"}`}>{title}</h2>{description && <p className={`mx-auto mt-4 max-w-2xl text-sm leading-8 ${light ? "text-slate-200" : "text-slate-600"}`}>{description}</p>}</div>); }
function AboutCard({ number, title, description }: Props) {
  const icons: Record<string, React.ReactNode> = {
    vision: (<svg className="h-7 w-7 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>),
    mission: (<svg className="h-7 w-7 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3M3 12h3m12 0h3" /></svg>),
    goals: (<svg className="h-7 w-7 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>)
  };
  return (<div className="rounded-2xl border border-amber-300 bg-white/95 p-6 text-center shadow-sm"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/60 bg-gradient-to-br from-slate-900 to-slate-800 shadow-md">{icons[number || "vision"]}</div><h3 className="mt-4 text-xl font-black text-slate-900">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{description}</p></div>);
}
function ImageCard({ number, title, description, tone }: Props) {
  const icons: Record<string, React.ReactNode> = {
    identity: (<svg className="h-7 w-7 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.65)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>),
    programs: (<svg className="h-7 w-7 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.65)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" /></svg>),
    community: (<svg className="h-7 w-7 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.65)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>)
  };
  return (<div className={`flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${tone} px-7 py-16 text-center text-white shadow-lg`}><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/40 bg-white/10 backdrop-blur-sm">{icons[number || "identity"]}</div><h3 className="mt-5 text-3xl font-black md:text-4xl">{title}</h3><p className="mt-4 text-xl leading-relaxed text-slate-200 md:text-2xl">{description}</p></div>);
}
function FeatureCard({ number, title, description }: Props) { return (<div className="rounded-2xl border border-white/10 bg-white/5 p-6"><span className="text-sm font-black text-amber-300">{number}</span><h3 className="mt-3 text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-300">{description}</p></div>); }
function CourseCard({ title, description, href }: Props) { return (<Link href={href || "/training"} className="flex min-h-[280px] w-full flex-col items-center justify-center rounded-2xl border-2 border-amber-400 bg-slate-900 px-8 py-12 text-center shadow-xl transition duration-300 hover:-translate-y-1 hover:border-amber-300"><h3 className="text-4xl font-black text-amber-300 md:text-5xl">{title}</h3><p className="mt-6 text-2xl leading-relaxed text-white md:text-3xl">{description}</p></Link>); }
function StatCard({ number, title, description }: Props) { return (<div className="flex min-h-[160px] flex-col items-center justify-center rounded-2xl border-2 border-slate-300 bg-gradient-to-br from-white via-slate-100 to-slate-200 p-7 text-center shadow-lg transition hover:-translate-y-1 hover:from-white hover:to-slate-100"><span className="text-base font-black text-emerald-900">{number}</span><h3 className="mt-3 text-xl font-black text-emerald-950 md:text-2xl">{title}</h3><p className="mt-2 text-sm font-bold text-emerald-950/90 md:text-base">{description}</p></div>); }





