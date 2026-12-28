"use client";
export const dynamic = 'force-dynamic';

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCourse } from "../../../lib/courses";

const inputClass =
  "w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400";
const labelClass = "mb-2 block text-sm font-bold text-slate-300";

function RegisterInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const course = searchParams.get("course") || "";
  const courseName = getCourse(course)?.name || "";

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const data = {
      course,
      fullName: formData.get("fullName") || "",
      gender: formData.get("gender") || "",
      email: formData.get("email") || "",
      phone: formData.get("phone") || "",
      country: formData.get("country") || "",
      city: formData.get("city") || "",
      age: formData.get("age") || "",
      education: formData.get("education") || "",
      job: formData.get("job") || "",
      workplace: formData.get("workplace") || "",
      experience: formData.get("experience") || "",
      desiredCourses: formData.get("desiredCourses") || "",
    };

    try {
      const response = await fetch("/api/trainee-registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result?.registration?.id) {
        setError(result?.message || "حدث خطأ أثناء حفظ بيانات التسجيل");
        setLoading(false);
        return;
      }

      router.push(
        `/training/payment?course=${encodeURIComponent(course)}&registrationId=${encodeURIComponent(
          result.registration.id
        )}`
      );
    } catch {
      setError("تعذّر الاتصال بالخادم. حاول مرة أخرى.");
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-yellow-500/20 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center">
          <div className="text-3xl font-black">أكاديمية إبداع قلم للتدريب</div>
          <div className="mt-2 text-sm font-bold tracking-[0.3em] text-yellow-400">
            ACADEMY-PCT
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-black text-white md:text-4xl">
            بيانات التسجيل
          </h1>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-yellow-400" />
          {courseName && (
            <p className="mt-6 text-xl font-bold text-yellow-300">{courseName}</p>
          )}
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            يرجى تعبئة البيانات التالية لإتمام التسجيل في الدورة.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-yellow-500/20 bg-slate-900 p-8 shadow-2xl"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>الاسم الكامل</label>
              <input type="text" name="fullName" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>الجنس</label>
              <select name="gender" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  اختر
                </option>
                <option value="ذكر">ذكر</option>
                <option value="أنثى">أنثى</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>البريد الإلكتروني</label>
              <input type="email" name="email" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>رقم الجوال</label>
              <input type="tel" name="phone" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>الدولة</label>
              <input type="text" name="country" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>المدينة</label>
              <input type="text" name="city" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>العمر</label>
              <input type="number" name="age" min="1" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>المؤهل العلمي</label>
              <input type="text" name="education" required className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>المهنة (اختياري)</label>
              <input type="text" name="job" className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>جهة العمل</label>
              <input type="text" name="workplace" className={inputClass} />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>الخبرة</label>
              <textarea name="experience" rows={4} className={inputClass} />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>دورات ترغب الحصول عليها (اختياري)</label>
              <textarea
                name="desiredCourses"
                rows={3}
                placeholder="اكتب أسماء الدورات التي ترغب في الالتحاق بها مستقبلًا"
                className={inputClass}
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-7 text-red-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full rounded-xl bg-yellow-500 px-6 py-4 text-lg font-black text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "جارٍ الحفظ..." : "إرسال ومتابعة إلى الدفع"}
          </button>
        </form>
      </section>

      <footer className="border-t border-yellow-500/10 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-500">
          أكاديمية إبداع قلم للتدريب — Academy-PCT
        </div>
      </footer>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <main dir="rtl" className="min-h-screen bg-slate-950 p-8 text-white">
          جارٍ التحميل...
        </main>
      }
    >
      <RegisterInner />
    </Suspense>
  );
}
