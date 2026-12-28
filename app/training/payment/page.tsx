"use client";
export const dynamic = 'force-dynamic';

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getCourse } from "../../../lib/courses";
const WHATSAPP_NUMBER = "212680662916";
const COURSE_PRICE = "$100";

type Method = {
  id: string;
  title: string;
  lines: { label: string; value: string }[];
  note?: string;
};

const PAYMENT_METHODS: Method[] = [
  {
    id: "bank",
    title: "تحويل بنكي دولي (SWIFT)",
    lines: [
      { label: "اسم المستفيد", value: "<اسم المستفيد>" },
      { label: "اسم البنك", value: "<اسم البنك>" },
      { label: "رقم الآيبان IBAN", value: "<رقم الآيبان>" },
      { label: "رمز SWIFT", value: "<رمز SWIFT>" },
    ],
  },
  {
    id: "deposit",
    title: "إيداع بنكي",
    lines: [
      { label: "اسم المستفيد", value: "<اسم صاحب الحساب>" },
      { label: "اسم البنك", value: "<اسم البنك>" },
      { label: "رقم الحساب", value: "<رقم الحساب>" },
      { label: "رقم الآيبان IBAN", value: "<رقم الآيبان>" },
    ],
    note: "بعد الإيداع، صوّر إيصال الإيداع وأرسله عبر واتساب مع رقم المتدرب.",
  },
  {
    id: "paypal",
    title: "PayPal",
    lines: [{ label: "البريد الإلكتروني", value: "<بريد PayPal>" }],
  },
  {
    id: "wise",
    title: "Wise",
    lines: [
      { label: "الاسم", value: "<اسم الحساب>" },
      { label: "البريد / الرابط", value: "<بريد أو رابط Wise>" },
    ],
  },
  {
    id: "wu",
    title: "Western Union",
    lines: [
      { label: "اسم المستلم", value: "<الاسم الثلاثي كما في الهوية>" },
      { label: "الدولة", value: "<الدولة>" },
    ],
    note: "أرسل رقم المرجع MTCN مع الإيصال.",
  },
  {
    id: "mg",
    title: "MoneyGram",
    lines: [
      { label: "اسم المستلم", value: "<الاسم الثلاثي كما في الهوية>" },
      { label: "الدولة", value: "<الدولة>" },
    ],
    note: "أرسل رقم المرجع مع الإيصال.",
  },
    {
    id: "card",
    title: "الدفع بالبطاقة (فيزا / ماستركارد)",
    lines: [
      { label: "الطريقة", value: "رابط دفع آمن يصلك عبر واتساب" },
    ],
    note: "تواصل معنا عبر واتساب ليصلك رابط الدفع بالبطاقة، وبعد الدفع أرسل إشعار العملية مع رقم المتدرب.",
  },
  {
    id: "wallet",
    title: "STC Pay / المحافظ المحلية",
    lines: [
      { label: "الاسم", value: "<اسم صاحب المحفظة>" },
      { label: "رقم المحفظة", value: "<رقم المحفظة>" },
    ],
  },
  {
    id: "usdt",
    title: "USDT (عملة رقمية)",
    lines: [
      { label: "الشبكة", value: "<مثال: TRC20>" },
      { label: "عنوان المحفظة", value: "<عنوان المحفظة>" },
    ],
    note: "تأكد من اختيار نفس الشبكة تمامًا قبل التحويل.",
  },
];
// ضع true عند اكتمال الربط مع البنك
const CARD_GATEWAY_READY = false;

function CardForm() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [msg, setMsg] = useState("");

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-400";

  function onNumber(v: string) {
    const d = v.replace(/\D/g, "").slice(0, 16);
    setNumber(d.replace(/(.{4})/g, "$1 ").trim());
  }

  function onExpiry(v: string) {
    const d = v.replace(/\D/g, "").slice(0, 4);
    setExpiry(d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d);
  }

  function submit(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!CARD_GATEWAY_READY) {
      setMsg("الدفع بالبطاقة قيد الربط مع البنك وسيعمل قريباً.");
      return;
    }
    // هنا يوضع الربط مع بوابة البنك لاحقاً
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm text-slate-400">
          الاسم على البطاقة
        </label>
        <input
          className={inputClass}
          dir="ltr"
          autoComplete="cc-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="NAME SURNAME"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-400">
          رقم البطاقة
        </label>
        <input
          className={inputClass}
          dir="ltr"
          inputMode="numeric"
          autoComplete="cc-number"
          value={number}
          onChange={(e) => onNumber(e.target.value)}
          placeholder="0000 0000 0000 0000"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm text-slate-400">
            تاريخ الانتهاء
          </label>
          <input
            className={inputClass}
            dir="ltr"
            inputMode="numeric"
            autoComplete="cc-exp"
            value={expiry}
            onChange={(e) => onExpiry(e.target.value)}
            placeholder="MM/YY"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-slate-400">
            رمز الأمان CVV
          </label>
          <input
            className={inputClass}
            dir="ltr"
            inputMode="numeric"
            autoComplete="cc-csc"
            type="password"
            value={cvv}
            onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="•••"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-blue-600 px-8 py-4 font-bold transition hover:bg-blue-500"
      >
               ادفع الآن
      </button>

      {msg && <p className="text-center text-sm text-amber-300">{msg}</p>}
    </form>
  );
}
function PaymentInner() {
  const searchParams = useSearchParams();
  const course = searchParams.get("course") || "";
  const registrationId = searchParams.get("registrationId") || "";
  const [openId, setOpenId] = useState<string>("");

    const courseName = getCourse(course)?.name || course;

  const whatsappText = encodeURIComponent(
    `السلام عليكم، قمت بدفع رسوم دورة (${courseName}) بمبلغ ${COURSE_PRICE}.\nرقم المتدرب: ${registrationId}\nمرفق إيصال الدفع.`
  );
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

  return (
    <main className="min-h-screen bg-slate-950 text-white" dir="rtl">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-xl font-bold">أكاديمية إبداع قلم للتدريب</div>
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

      {/* Page Title */}
      <section className="mx-auto max-w-4xl px-6 pb-8 pt-16 text-center">
        <span className="inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm text-blue-300">
          استكمال التسجيل
        </span>

        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">الدفع</h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
          تم حفظ تسجيلك بنجاح، بقيت خطوة الدفع للانتقال إلى الدورة التدريبية.
        </p>
      </section>

      {/* Payment Card */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="rounded-3xl border border-blue-400/20 bg-blue-950/30 p-8 shadow-2xl md:p-10">
          {/* Course */}
          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
            <div className="text-sm text-slate-400">الدورة المختارة</div>
            <h2 className="mt-2 text-2xl font-extrabold text-blue-300">
              {courseName}
            </h2>
          </div>

          {/* Price + Trainee number */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6 text-center">
              <div className="text-sm text-slate-400">قيمة الدورة</div>
              <div className="mt-2 text-5xl font-extrabold text-amber-300">
                {COURSE_PRICE}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6 text-center">
              <div className="text-sm text-slate-400">
                رقم المتدرب (احتفظ به)
              </div>
              <div
                className="mt-3 break-all font-mono text-lg font-bold text-yellow-300"
                dir="ltr"
              >
                {registrationId || "-----"}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-xl font-bold text-white">اختر طريقة الدفع</h3>

            <div className="mt-5 space-y-3">
              {PAYMENT_METHODS.map((m) => {
                const open = openId === m.id;
                return (
                  <div
                    key={m.id}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? "" : m.id)}
                      className="flex w-full items-center justify-between px-5 py-4 text-right font-bold transition hover:bg-white/5"
                    >
                      <span>{m.title}</span>
                      <span className="text-blue-300">{open ? "−" : "+"}</span>
                    </button>
                                                            {open && (
                      <div className="border-t border-white/10 px-5 py-4">
                        {m.id === "card" ? (
                          <CardForm />
                        ) : (
                          <>
                            <dl className="space-y-2">
                              {m.lines.map((l) => (
                                <div
                                  key={l.label}
                                  className="flex flex-wrap items-center justify-between gap-2"
                                >
                                  <dt className="text-sm text-slate-400">
                                    {l.label}
                                  </dt>
                                  <dd
                                    className="break-all font-bold text-white"
                                    dir="ltr"
                                  >
                                    {l.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>

                            {m.note && (
                              <p className="mt-3 text-sm text-amber-300">
                                {m.note}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* After payment */}
          <div className="mt-8 rounded-2xl border border-blue-400/20 bg-blue-400/5 p-6 text-center">
            <p className="leading-8 text-slate-200">
              بعد إتمام الدفع، اضغط الزر التالي لإدخال بيانات الدفع، ثم أرسل
              الإيصال.
            </p>

            <Link
              href={`/training/payment/confirm?registrationId=${encodeURIComponent(
                registrationId
              )}&course=${encodeURIComponent(course)}`}
              className="mt-5 inline-block rounded-full bg-green-500 px-8 py-4 font-bold text-slate-950 transition hover:bg-green-400"
            >
              أتممت الدفع
            </Link>

            <div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full border border-green-400/40 px-8 py-3 font-bold text-green-300 transition hover:bg-green-500/10"
              >
                إرسال الإيصال عبر واتساب
              </a>
            </div>
          </div>

          {/* Activation */}
          <div className="mt-8 text-center">
            <Link
              href={`/training/activate?registrationId=${encodeURIComponent(
                registrationId
              )}&course=${encodeURIComponent(course)}`}
              className="inline-block w-full rounded-full bg-blue-600 px-10 py-4 text-lg font-bold transition hover:bg-blue-500 md:w-auto md:min-w-[280px]"
            >
              لديّ رقم تفعيل
            </Link>
          </div>

          {/* Back */}
          <div className="mt-5 text-center">
            <Link className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-7 py-3 text-lg font-black text-slate-950 shadow-md transition hover:border-blue-600 hover:bg-slate-50"
              href="/"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              الصفحة الرئيسية
            </Link>
          </div>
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

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <main dir="rtl" className="min-h-screen bg-slate-950 p-8 text-white">
          جارٍ التحميل...
        </main>
      }
    >
      <PaymentInner />
    </Suspense>
  );
}
