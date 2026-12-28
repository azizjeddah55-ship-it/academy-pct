"use client";
export const dynamic = 'force-dynamic';

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getCourse } from "../../../../lib/courses";

const WHATSAPP_NUMBER = "212680662916";
const ACADEMY_EMAIL = "azizjeddah55@gmail.com";
const OFFICE_INFO = "تسليم الإيصال في مقر الأكاديمية خلال أوقات الدوام الرسمية.";

function ConfirmInner() {
  const searchParams = useSearchParams();
  const course = searchParams.get("course") || "";
  const registrationId = searchParams.get("registrationId") || "";
  const courseName = getCourse(course)?.name || course;

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    const f = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          course,
          registrationId,
          receiptName: String(f.get("receiptName") || "").trim(),
          amount: String(f.get("amount") || "").trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "تعذّر إرسال البيانات. حاول مرة أخرى.");
      } else {
        setSent(true);
      }
    } catch {
      setError("تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.");
    }
    setLoading(false);
  }

  const messageText = `السلام عليكم، قمت بدفع رسوم دورة (${courseName}).\nرقم التسجيل: ${registrationId}\nمرفق إيصال الدفع.`;
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
  const mailLink = `mailto:${ACADEMY_EMAIL}?subject=${encodeURIComponent(
    `إيصال دفع — ${registrationId}`
  )}&body=${encodeURIComponent(messageText)}`;

  const activateLink = `/training/activate?registrationId=${encodeURIComponent(
    registrationId
  )}&course=${encodeURIComponent(course)}`;

  const input =
    "mt-2 w-full rounded-2xl border border-white/15 bg-slate-950/70 px-5 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/40";
  const label = "block text-sm font-bold text-slate-200";

  return (
    <main className="min-h-screen bg-slate-950 text-white" dir="rtl">
      <header className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-xl font-bold">أكاديمية إبداع قلم للتدريب</div>
            <div className="mt-1 text-sm tracking-[0.25em] text-blue-400">ACADEMY-PCT</div>
          </div>
          <Link className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-7 py-3 text-lg font-black text-slate-950 shadow-md transition hover:border-blue-600 hover:bg-slate-50" href="/" className="rounded-full border border-white/20 px-5 py-2 text-sm transition hover:bg-white/10">
            الصفحة الرئيسية
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-2xl px-6 py-14">
        {!course || !registrationId ? (
          <div className="rounded-3xl border border-amber-400/30 bg-amber-400/10 p-8 text-center">
            <p className="leading-8 text-amber-200">
              لا توجد دورة أو رقم تسجيل في هذا الرابط. ارجع إلى صفحة الدفع وافتح هذه الصفحة منها.
            </p>
          </div>
        ) : sent ? (
          <div className="rounded-3xl border border-blue-400/20 bg-blue-950/30 p-8 shadow-2xl md:p-10">
            <div className="text-center">
              <div className="text-5xl text-green-400">✓</div>
              <h1 className="mt-4 text-3xl font-extrabold">تم استلام بيانات الدفع</h1>
              <p className="mt-4 leading-8 text-slate-300">
                الرجاء إرسال إيصال الدفع بإحدى الطرق التالية، واكتب فيه رقم تسجيلك: <span className="font-bold text-yellow-300" dir="ltr">{registrationId}</span>
              </p>
            </div>

            <ol className="mt-8 space-y-4">
              <li className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                <div className="font-bold">1- يدوياً</div>
                <p className="mt-2 text-sm leading-7 text-slate-300">{OFFICE_INFO}</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                <div className="font-bold">2- واتساب</div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-full bg-green-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-green-400">
                  إرسال الإيصال عبر واتساب
                </a>
              </li>
              <li className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                <div className="font-bold">3- الإيميل</div>
                <a href={mailLink} className="mt-3 inline-block rounded-full border border-white/20 px-6 py-3 text-sm font-bold transition hover:bg-white/10">
                  إرسال الإيصال بالإيميل
                </a>
              </li>
            </ol>

            <p className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-center leading-8 text-slate-200">
              بعد التأكد من وصول المبلغ سيصلك رقم التفعيل. الحوالات الدولية قد تستغرق من يوم إلى 72 ساعة عمل، دون احتساب الإجازات الرسمية.
            </p>

            <div className="mt-8 text-center">
              <Link href={activateLink} className="inline-block w-full rounded-full bg-blue-600 px-10 py-4 text-lg font-bold transition hover:bg-blue-500 md:w-auto md:min-w-[280px]">
                لديّ رقم تفعيل
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-3xl border border-blue-400/20 bg-blue-950/30 p-8 shadow-2xl md:p-10">
            <h1 className="text-center text-3xl font-extrabold">بيانات الدفع</h1>
            <p className="mt-3 text-center leading-8 text-slate-300">
              بعد إتمام الدفع في دورة <span className="font-bold text-blue-300">{courseName}</span>، أدخل المبلغ الذي دفعته.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <label htmlFor="amount" className={label}>المبلغ المدفوع</label>
                <input id="amount" name="amount" required placeholder="مثال: 100$" className={input} />
              </div>
              <div>
                <label htmlFor="receiptName" className={label}>
                  الاسم الظاهر في إيصال الدفع إن اختلف عن اسمك <span className="mr-2 text-xs text-slate-500">(اختياري)</span>
                </label>
                <input id="receiptName" name="receiptName" className={input} />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-7 text-red-200">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="mt-8 w-full rounded-full bg-blue-600 px-10 py-4 text-lg font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50">
              {loading ? "جارٍ الإرسال..." : "إرسال بيانات الدفع"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

export default function PaymentConfirmPage() {
  return (
    <Suspense fallback={<main dir="rtl" className="min-h-screen bg-slate-950 p-8 text-white">جارٍ التحميل...</main>}>
      <ConfirmInner />
    </Suspense>
  );
}
