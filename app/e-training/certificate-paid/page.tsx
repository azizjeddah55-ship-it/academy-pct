"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const TEMPLATE = "/certificates/paid.png";
const META_TOP = "97%";

function todayText() {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function CertificateInner() {
  const sp = useSearchParams();
  const registrationId = sp.get("registrationId") || "";
  const course = sp.get("course") || "";
  const [date, setDate] = useState("");
  const [certNumber, setCertNumber] = useState("...");

  useEffect(() => {
    let issued = todayText();

    if (registrationId) {
      try {
        const key = `cert-date:${registrationId}`;
        const saved = localStorage.getItem(key);
        if (saved) {
          issued = saved;
        } else {
          localStorage.setItem(key, issued);
        }
      } catch {}
    }

    setDate(issued);

    if (!registrationId) {
      setCertNumber("—");
      return;
    }

    let cancelled = false;

    // رقم الشهادة المتسلسل من النظام (مرة واحدة لكل متدرب)
    fetch("/api/trainee-registrations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: registrationId, course }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        setCertNumber(d?.success && d.certificateNumber ? d.certificateNumber : "—"); const tName = (typeof window !== "undefined" ? localStorage.getItem("last_trainee_name") : "") || ""; if (tName && course) { fetch("/api/certificates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ courseName: course, traineeName: tName }) }).catch(() => {}); }
      })
      .catch(() => {
        if (!cancelled) setCertNumber("—");
      });

    return () => {
      cancelled = true;
    };
  }, [registrationId, course]);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-200 p-4 md:p-8">
      <style>{`
        @page { size: A4 landscape; margin: 0; }
        @media print {
          .no-print { display: none !important; }
          main { padding: 0 !important; background: white !important; }
        }
      `}</style>

      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded border border-slate-700 px-6 py-2"
        >
          رجوع
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-slate-950"
        >
          طباعة الشهادة
        </button>
      </div>

      <div className="relative mx-auto max-w-4xl overflow-hidden bg-white shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={TEMPLATE} alt="شهادة" className="block w-full" />

        <div
          className="absolute inset-x-0 flex justify-start gap-8 px-[30%] text-[0.7vw] text-slate-700 md:text-[7px]"
          style={{ top: META_TOP }}
        >
          <span>
            رقم الشهادة: <bdi dir="ltr">{certNumber}</bdi>
          </span>
          <span>
            تاريخ الإصدار: <bdi dir="ltr">{date}</bdi>
          </span>
        </div>
      </div>
    </main>
  );
}

export default function CertificatePaidPage() {
  return (
    <Suspense
      fallback={
        <main dir="rtl" className="min-h-screen p-8">
          جارٍ تحميل الشهادة...
        </main>
      }
    >
      <CertificateInner />
    </Suspense>
  );
}
