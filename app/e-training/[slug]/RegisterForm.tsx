"use client";

import { useState } from "react";
import Link from "next/link";

type RegisterFormProps = {
  courseTitle: string;
  badge: string;
};

export default function RegisterForm({
  courseTitle,
  badge,
}: RegisterFormProps) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      course: courseTitle,
      fullName: String(formData.get("fullName") || "").trim(),
      gender: String(formData.get("gender") || ""),
      age: String(formData.get("age") || ""),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      country: String(formData.get("country") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      education: String(formData.get("education") || ""),
      job: String(formData.get("job") || "").trim(),
      workplace: String(formData.get("workplace") || "").trim(),
      experience: String(formData.get("experience") || ""),
      desiredCourses: String(formData.get("desiredCourses") || "").trim(),
    };

    try {
      const response = await fetch("/api/trainee-registrations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "تعذر حفظ بيانات التسجيل.");
      }

      const contentPaths: Record<string, string> = { "أساسيات الذكاء الاصطناعي": "/e-training/content?slug=ai-basics&course=" + encodeURIComponent(courseTitle), "العمل الحر": "/e-training/content?slug=freelancing&course=" + encodeURIComponent(courseTitle), "تدريب أسرة المعاق": "/e-training/content?slug=family-disability&course=" + encodeURIComponent(courseTitle), "دورة تدريب المدربين 201": "/training/payment?course=tot", "دورة تدريب المدربين 201 المتقدمة TOT": "/training/payment?course=tot", "الذكاء الاصطناعي — مهنة ومال": "/training/payment?course=ai-career-money" };

      const contentPath = contentPaths[courseTitle];

      if (!contentPath) {
        throw new Error(
          "تم حفظ التسجيل، لكن لم يتم تحديد الصفحة التالية لهذه الدورة."
        );
      }

      if (courseTitle === "تدريب أسرة المعاق") {
        const traineeName = String(
          result.registration?.fullName || data.fullName || ""
        ).trim();

        if (!traineeName) {
          throw new Error("تم حفظ التسجيل، لكن تعذر تحديد اسم المتدرب.");
        }

        sessionStorage.setItem("family-disability-trainee-name", traineeName);

        window.location.assign(contentPath);
      } else {
        const registrationId = result.registration?.id; if (typeof window !== "undefined") { localStorage.setItem("last_trainee_id", String(registrationId || "")); localStorage.setItem("last_trainee_name", data.fullName); localStorage.setItem("last_course_name", courseTitle); }

        if (!registrationId) {
          throw new Error(
            "تم حفظ التسجيل، لكن رقم التسجيل لم يصل من الخادم."
          );
        }

        const separator = contentPath.includes("?") ? "&" : "?";

        window.location.assign(
          `${contentPath}${separator}registrationId=${encodeURIComponent(
            String(registrationId)
          )}`
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء إرسال التسجيل. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3.5 text-right text-white outline-none focus:border-yellow-500/50";

  const labelClass = "mb-2 block text-sm font-bold text-slate-300";

  if (done) {
    return (
      <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-8 text-center">
        <div className="mb-4 text-4xl text-green-400">✓</div>

        <h3 className="text-2xl font-black text-green-400">
          تم إرسال بيانات التسجيل بنجاح
        </h3>

        <p className="mt-3 leading-8 text-slate-300">
          تم استلام بياناتك وحفظ التسجيل في النظام.
        </p>

        <p className="mt-2 text-slate-300">
          الدورة:{" "}
          <span className="font-bold text-yellow-400">{courseTitle}</span>
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/e-training"
            className="rounded-xl border border-white/10 px-6 py-3 text-sm hover:bg-white/10"
          >
            العودة للدورات
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-yellow-500 px-6 py-3 text-sm font-black text-slate-950 hover:bg-yellow-400"
          >
            الرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div>
        <label htmlFor="fullName" className={labelClass}>
          الاسم الكامل *
        </label>
        <input
          id="fullName"
          name="fullName"
          required
          autoComplete="name"
          placeholder="أدخل الاسم الكامل"
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gender" className={labelClass}>
            الجنس *
          </label>
          <select
            id="gender"
            name="gender"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>
              اختر الجنس
            </option>
            <option value="ذكر">ذكر</option>
            <option value="أنثى">أنثى</option>
          </select>
        </div>

        <div>
          <label htmlFor="age" className={labelClass}>
            العمر *
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            max="120"
            required
            placeholder="أدخل العمر"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          البريد الإلكتروني *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="example@gmail.com"
          className={inputClass}
          dir="ltr"
        />
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          رقم الهاتف *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="أدخل رقم الهاتف"
          className={inputClass}
          dir="auto"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className={labelClass}>
            الدولة *
          </label>
          <input
            id="country"
            name="country"
            required
            autoComplete="country-name"
            placeholder="أدخل الدولة"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="city" className={labelClass}>
            المدينة *
          </label>
          <input
            id="city"
            name="city"
            required
            autoComplete="address-level2"
            placeholder="أدخل المدينة"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="education" className={labelClass}>
          المؤهل العلمي *
        </label>
        <select
          id="education"
          name="education"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            اختر المؤهل العلمي
          </option>
          <option value="دون الثانوية">دون الثانوية</option>
          <option value="الثانوية العامة">الثانوية العامة</option>
          <option value="دبلوم">دبلوم</option>
          <option value="بكالوريوس">بكالوريوس</option>
          <option value="ماجستير">ماجستير</option>
          <option value="دكتوراه">دكتوراه</option>
          <option value="أخرى">أخرى</option>
        </select>
      </div>

      <div>
        <label htmlFor="job" className={labelClass}>
          المهنة (اختياري)
        </label>
        <input
          id="job"
          name="job"
          placeholder="المهنة الحالية"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="workplace" className={labelClass}>
          جهة العمل (اختياري)
        </label>
        <input
          id="workplace"
          name="workplace"
          placeholder="اسم جهة العمل"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="experience" className={labelClass}>
          الخبرة العملية (اختياري)
        </label>
        <select
          id="experience"
          name="experience"
          defaultValue=""
          className={inputClass}
        >
          <option value="">اختر مدة الخبرة إن وجدت</option>
          <option value="بدون خبرة">بدون خبرة</option>
          <option value="أقل من سنة">أقل من سنة</option>
          <option value="1-3 سنوات">من سنة إلى 3 سنوات</option>
          <option value="4-7 سنوات">من 4 إلى 7 سنوات</option>
          <option value="أكثر من 7 سنوات">أكثر من 7 سنوات</option>
        </select>
      </div>

      <div>
        <label htmlFor="desiredCourses" className={labelClass}>
          دورات ترغب في الحصول عليها (اختياري)
        </label>
        <textarea
          id="desiredCourses"
          name="desiredCourses"
          rows={3}
          placeholder="اكتب أسماء الدورات التي تهمك"
          className={inputClass}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 leading-7 text-red-300"
        >
          {error}
        </p>
      )}

      <button
        disabled={loading}
        type="submit"
        className="mt-2 rounded-xl bg-yellow-500 py-4 font-black text-slate-950 transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "جارٍ حفظ البيانات..." : "سجل الآن"}
      </button>

      <p className="text-center text-sm text-slate-500">
        بالضغط على سجل الآن، أنت توافق على شروط الأكاديمية.
      </p>
    </form>
  );
}