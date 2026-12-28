"use client";
export const dynamic = 'force-dynamic';

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ActivatePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [urlId, setUrlId] = useState("");
  const [needName, setNeedName] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  // رقم التسجيل يصل في رابط الصفحة، ومنه يؤخذ الاسم آلياً
  useEffect(() => {
    setUrlId(new URLSearchParams(window.location.search).get("registrationId") || "");
  }, []);

  // خانة الاسم تظهر فقط إن لم يصل رقم التسجيل، أو لم نجد تسجيلاً
  const showName = !urlId || needName;

  async function handleSubmit() {
    if (loading || !code.trim() || (showName && !name.trim())) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: showName ? name : "",
          code,
          registrationId: urlId,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.needName) setNeedName(true);
        setError(data.message || "تعذّر التفعيل. حاول مرة أخرى.");
        setLoading(false);
        return;
      }

      setDone(true);

      const registrationId = data.registrationId || urlId;
      const query = registrationId
        ? `?registrationId=${encodeURIComponent(registrationId)}`
        : "";

      setTimeout(
        () =>
          router.push(
            data.course === "ai-basics"
              ? "/training/ai-basics/course"
              : `/training/${data.course}/learn${query}`
          ),
        1500
      );
    } catch {
      setError("تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.");
      setLoading(false);
    }
  }

  const input =
    "mt-2 w-full rounded-2xl border border-white/15 bg-slate-950/70 px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/40";

  return (
    <main className="min-h-screen bg-slate-950 text-white" dir="rtl">
      <header className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-xl font-bold">أكاديمية إبداع قلم للتدريب</div>
            <div className="mt-1 text-sm tracking-[0.25em] text-blue-400">ACADEMY-PCT</div>
          </div>
          <Link href="/" className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-3 text-lg font-black text-slate-950 shadow-lg transition hover:bg-amber-300">الصفحة الرئيسية</Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pb-8 pt-16 text-center">
        <span className="inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm text-blue-300">
          تفعيل الدورة
        </span>
        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">أدخل رقم التفعيل</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
          {showName
            ? "اكتب اسمك كما سجّلته عند التسجيل، ثم رقم التفعيل الذي وصلك من الأكاديمية."
            : "اكتب رقم التفعيل الذي وصلك من الأكاديمية."}
        </p>
      </section>

      <section className="mx-auto max-w-xl px-6 pb-20">
        <div className="rounded-3xl border border-blue-400/20 bg-blue-950/30 p-8 shadow-2xl md:p-10">
          {done ? (
            <div role="status" className="text-center">
              <div className="text-5xl text-green-400">✓</div>
              <h2 className="mt-4 text-2xl font-extrabold">تم تفعيل الدورة</h2>
              <p className="mt-3 text-slate-300">جارٍ نقلك إلى الدروس...</p>
            </div>
          ) : (
            <>
              {showName && (
                <>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-200">الاسم</label>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="الاسم الكامل"
                    className={input}
                  />
                </>
              )}

              <label htmlFor="code" className={`${showName ? "mt-5 " : ""}block text-sm font-bold text-slate-200`}>رقم التفعيل</label>
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                dir="ltr"
                autoComplete="off"
                className={`${input} text-center font-mono text-lg tracking-widest`}
              />

              {error && (
                <p role="alert" className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-7 text-red-200">
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || !code.trim() || (showName && !name.trim())}
                className="mt-6 w-full rounded-full bg-blue-600 px-10 py-4 text-lg font-bold transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "جارٍ التحقق..." : "تفعيل الدورة"}
              </button>

              <p className="mt-5 text-center text-sm leading-7 text-slate-400">
                لم يصلك الرقم بعد؟ يصلك بعد التأكد من وصول المبلغ، وقد يستغرق ذلك من يوم إلى 72 ساعة عمل.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
