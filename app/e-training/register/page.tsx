"use client";

export const dynamic = 'force-dynamic';

import { FormEvent, useState } from "react";

export default function ETrainingRegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [registrationId, setRegistrationId] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const course =
      new URLSearchParams(window.location.search).get("course") || "";

    const data = {
      course: course === "freelance" ? "العمل الحر" : course === "family-disability" ? "تدريب أسرة المعاق" : course || "أساسيات الذكاء الاصطناعي", gender: "غير محدد",
      fullName: formData.get("fullName") || "",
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

    const response = await fetch("/api/trainee-registrations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      const result = await response.json();

      setRegistrationId(result.registration?.id || ""); if (typeof window !== "undefined") { localStorage.setItem("last_trainee_name", String(data.fullName || "")); localStorage.setItem("last_course_name", course === "freelance" ? "العمل الحر" : course === "family-disability" ? "تدريب أسرة المعاق" : "أساسيات الذكاء الاصطناعي"); }
      setSubmitted(true);
    } else {
      alert("حدث خطأ أثناء حفظ بيانات التسجيل");
    }
  }

  function goToCourse() {
    const course =
      new URLSearchParams(window.location.search).get("course") || "freelance";

    const slug =
      course === "freelance"
        ? "freelancing"
        : course === "family-disability"
          ? "family-disability"
          : "ai-basics";

    const courseTitle =
      course === "freelance"
        ? "العمل الحر"
        : course === "family-disability"
          ? "تدريب أسرة المعاق"
          : "أساسيات الذكاء الاصطناعي";

    window.location.href = `/e-training/content?slug=${slug}&course=${encodeURIComponent(courseTitle)}&registrationId=${encodeURIComponent(registrationId)}`;
  }

  if (submitted) {
    return (
      <main dir="rtl" className="min-h-screen bg-slate-950 text-white">
        <header className="border-b border-yellow-500/20 bg-slate-950">
          <div className="mx-auto max-w-6xl px-6 py-6 text-center">
            <div className="text-3xl font-black">
              أكاديمية إبداع قلم للتدريب
            </div>
            <div className="mt-2 text-sm font-bold tracking-[0.3em] text-yellow-400">
              ACADEMY-PCT
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <div className="rounded-3xl border border-yellow-500/20 bg-slate-900 p-10 shadow-2xl">
            <h1 className="text-3xl font-black text-white">
              تم إرسال بيانات التسجيل بنجاح
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              تم استلام بياناتك بنجاح، ويمكنك الآن الانتقال إلى الدورة والبدء
              في المحتوى التدريبي.
            </p>
            <button
              type="button"
              onClick={goToCourse}
              className="mt-8 rounded-xl bg-yellow-500 px-10 py-4 text-lg font-black text-slate-950 transition hover:bg-yellow-400"
            >
              الانتقال إلى الدورة
            </button>
          </div>
        </section>

        <footer className="border-t border-yellow-500/10 bg-slate-950">
          <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-500">
            أكاديمية إبداع قلم للتدريب — Academy-PCT
          </div>
        </footer>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-yellow-500/20 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center">
          <div className="text-3xl font-black">
            أكاديمية إبداع قلم للتدريب
          </div>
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
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            يرجى تعبئة البيانات التالية لإتمام التسجيل في الدورة الإلكترونية.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-yellow-500/20 bg-slate-900 p-8 shadow-2xl"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                الاسم الكامل
              </label>
              <input
                type="text"
                name="fullName"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                رقم الجوال
              </label>
              <input
                type="tel"
                name="phone"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                الدولة
              </label>
              <input
                type="text"
                name="country"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                المدينة
              </label>
              <input
                type="text"
                name="city"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                العمر
              </label>
              <input
                type="number"
                name="age"
                min="1"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                المؤهل العلمي
              </label>
              <input
                type="text"
                name="education"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-300">
                المهنة (اختياري)
              </label>
              <input
                type="text"
                name="job"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-bold text-slate-300">
                جهة العمل
              </label>
              <input
                type="text"
                name="workplace"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-bold text-slate-300">
                الخبرة
              </label>
              <textarea
                name="experience"
                rows={4}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-bold text-slate-300">
                دورات ترغب الحصول عليها (اختياري)
              </label>
              <textarea
                name="desiredCourses"
                rows={3}
                placeholder="اكتب أسماء الدورات التي ترغب في الالتحاق بها مستقبلًا"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-yellow-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-yellow-500 px-6 py-4 text-lg font-black text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-yellow-400"
          >
            إرسال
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

