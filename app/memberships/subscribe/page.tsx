"use client";
import { Suspense } from 'react';
export const dynamic = 'force-dynamic';

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const membershipData = {
  HONORARY: {
    name: "العضوية الشرفية",
    price: "مجانية",
    description:
      "عضوية شرفية تمنح تقديرًا وامتيازات خاصة وفق أنظمة أكاديمية إبداع قلم للتدريب.",
  },
  SILVER: {
    name: "العضوية الفضية",
    price: "$100",
    description:
      "عضوية سنوية بمزايا تدريبية ومهنية إضافية، مع الاستفادة من خدمات ومزايا الأكاديمية.",
  },
  GOLD: {
    name: "العضوية الذهبية",
    price: "$200",
    description:
      "عضوية سنوية بمزايا موسعة ومكانة مميزة ضمن مجتمع أكاديمية إبداع قلم للتدريب.",
  },
};

function InnerPage() {
  const searchParams = useSearchParams();

  const type = searchParams.get("type") as keyof typeof membershipData;

  const membership = membershipData[type];

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [notes, setNotes] = useState("");
  const [agreement, setAgreement] = useState(false);

  if (!membership) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-slate-950 px-6 py-20 text-white"
      >
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-slate-900 p-10 text-center">
          <h1 className="text-3xl font-black">
            نوع العضوية غير صحيح
          </h1>

          <p className="mt-4 text-slate-400">
            يرجى العودة إلى صفحة العضويات واختيار العضوية المطلوبة.
          </p>

          <Link
            href="/memberships"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 font-bold text-white hover:bg-blue-500"
          >
            العودة إلى العضويات
          </Link>
        </div>
      </main>
    );
  }

  const sendRequest = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !country.trim()
    ) {
      alert("يرجى تعبئة جميع البيانات المطلوبة.");
      return;
    }

    if (!agreement) {
      alert("يرجى الموافقة على الشروط والأحكام.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/membership-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          country,
          notes,
          membershipType: type,
          membershipName: membership.name,
          membershipPrice: membership.price,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(
          result.message ||
            "حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى."
        );
        setSending(false);
        return;
      }

      setSubmitted(true);
    } catch (error) {
      console.error(error);

      alert(
        "تعذر إرسال الطلب. تأكد من تشغيل الموقع ثم حاول مرة أخرى."
      );
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-slate-950 px-6 py-20 text-white"
      >
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl border border-emerald-400/20 bg-slate-900 p-10 text-center shadow-2xl">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-4xl text-emerald-400">
              ✓
            </div>

            <h1 className="mt-7 text-3xl font-black">
              تم إرسال طلبك بنجاح
            </h1>

            <p className="mt-4 text-xl font-bold text-blue-400">
              {membership.name}
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              نشكرك على تقديم طلب الاشتراك في أكاديمية إبداع قلم للتدريب.
              تم استلام بيانات الطلب بنجاح.
            </p>

            {type === "HONORARY" ? (
              <div className="mt-6 rounded-2xl bg-emerald-500/10 p-5 leading-7 text-emerald-300">
                العضوية الشرفية مجانية ولا تتطلب أي عملية دفع.
              </div>
            ) : (
              <div className="mt-6 rounded-2xl bg-yellow-500/10 p-5 leading-7 text-yellow-300">
                تم استلام طلبك، وسيتم الانتقال لاحقًا إلى مرحلة استكمال
                إجراءات الدفع.
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

              <Link
                href="/memberships"
                className="rounded-xl bg-blue-600 px-7 py-3 font-bold text-white hover:bg-blue-500"
              >
                العودة إلى العضويات
              </Link>

              <Link
                href="/"
                className="rounded-xl border border-white/10 bg-white/5 px-7 py-3 font-bold text-slate-200 hover:bg-white/10"
              >
                الصفحة الرئيسية
              </Link>

            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 px-6 py-12 text-white"
    >
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-10 text-center">

          <div className="text-2xl font-black">
            أكاديمية إبداع قلم للتدريب
          </div>

          <div className="mt-1 text-sm font-bold tracking-[0.3em] text-blue-400">
            ACADEMY-PCT
          </div>

        </div>

        {/* Title */}
        <div className="mb-8 text-center">

          <h1 className="text-3xl font-black md:text-4xl">
            طلب الاشتراك في العضوية
          </h1>

          <p className="mt-3 text-slate-400">
            يرجى تعبئة البيانات التالية لإرسال طلب الاشتراك.
          </p>

        </div>

        {/* Membership */}
        <div className="mb-8 rounded-3xl border border-blue-400/20 bg-slate-900 p-7 shadow-2xl">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-sm text-slate-400">
                العضوية المختارة
              </p>

              <h2 className="mt-2 text-2xl font-black">
                {membership.name}
              </h2>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                قيمة العضوية
              </p>

              <p className="mt-2 text-2xl font-black text-yellow-400">
                {membership.price}
              </p>
            </div>

          </div>

          <p className="mt-6 border-t border-white/10 pt-5 leading-7 text-slate-300">
            {membership.description}
          </p>

        </div>

        {/* Form */}
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-7 shadow-2xl md:p-9">

          <div className="grid gap-6 md:grid-cols-2">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-bold">
                الاسم الكامل
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اكتب الاسم الكامل"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-white outline-none focus:border-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-bold">
                البريد الإلكتروني
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-white outline-none focus:border-blue-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-bold">
                رقم الجوال
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="رقم الجوال"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-white outline-none focus:border-blue-500"
              />
            </div>

            {/* Country */}
            <div>
              <label className="mb-2 block text-sm font-bold">
                الدولة
              </label>

              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="الدولة"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-white outline-none focus:border-blue-500"
              />
            </div>

          </div>

          {/* Notes */}
          <div className="mt-6">

            <label className="mb-2 block text-sm font-bold">
              ملاحظات إضافية
            </label>

            <textarea
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="اكتب أي ملاحظات أو استفسارات إضافية..."
              className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-white outline-none focus:border-blue-500"
            />

          </div>

          {/* Agreement */}
          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-slate-950 p-4">

            <input
              type="checkbox"
              checked={agreement}
              onChange={(e) => setAgreement(e.target.checked)}
              className="mt-1 h-4 w-4"
            />

            <span className="text-sm leading-7 text-slate-300">
              أقر بأن البيانات التي أدخلتها صحيحة، وأوافق على الشروط
              والأحكام الخاصة بالعضوية.
            </span>

          </label>

          {/* Submit */}
          <button
            type="button"
            onClick={sendRequest}
            disabled={sending}
            className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-4 text-base font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? "جارٍ إرسال الطلب..." : "إرسال طلب الاشتراك"}
          </button>

          {/* Back */}
          <div className="mt-5 text-center">

            <Link
              href="/memberships"
              className="text-sm font-semibold text-slate-400 hover:text-white"
            >
              العودة إلى صفحة العضويات
            </Link>

          </div>

        </div>
      </div>
    </main>
  );
}

export default function Page(props: any) { return <Suspense fallback={<div>Loading...</div>}><InnerPage {...props} /></Suspense>; }
