"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type Registration = {
  id: string | number;
  fullName?: string;
  traineeName?: string;
  name?: string;
};

type CertificateRecord = {
  courseName: string;
  traineeName: string;
  issuedAt: string;
  certificateNumber: string;
};

type CertResponse = {
  success?: boolean;
  certificate?: CertificateRecord;
};

function Inner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const registrationId = searchParams.get("registrationId") || (typeof window !== "undefined" ? sessionStorage.getItem("last_trainee_id") || "" : "");
  const courseName = searchParams.get("course") || (typeof window !== "undefined" ? sessionStorage.getItem("last_course_name") || "أساسيات الذكاء الاصطناعي" : "أساسيات الذكاء الاصطناعي");

  const [traineeName, setTraineeName] = useState<string>("اسم المتدرب / المتدربة");
  const [certNumber, setCertNumber] = useState<string>("");
  const [issuedAt, setIssuedAt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const certImage = "/certificates/cert.png";

  useEffect(() => {
    let cancelled = false;

    const fetchTraineeData = async () => {
      try {
        const name = (typeof window !== "undefined" ? localStorage.getItem("last_trainee_name") : "") || "";
        if (!name) return;

        setTraineeName(name);

        // إصدار الشهادة وحفظها في نظام الشهادات (يمنع التكرار تلقائيًا)
        const certRes = await fetch("/api/certificates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseName, traineeName: name }),
        });
        if (certRes.ok) {
          const certData: CertResponse = await certRes.json();
          if (certData.certificate && !cancelled) {
            setCertNumber(certData.certificate.certificateNumber);
            setIssuedAt(certData.certificate.issuedAt);
          }
        }
      } catch (error) {
        console.error("تعذر جلب بيانات المتدرب:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchTraineeData();

    return () => {
      cancelled = true;
    };
  }, [registrationId, courseName]);

  // الانتقال إلى الصفحة الرئيسية بعد الطباعة (مرة واحدة فقط)
  useEffect(() => {
    let done = false;
    const goHome = () => {
      if (done) return;
      done = true;
      router.push("/");
    };
    window.addEventListener("afterprint", goHome);
    return () => window.removeEventListener("afterprint", goHome);
  }, [router]);

  if (loading) {
    return (
      <main dir="rtl" className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-bold">
        جارٍ تجهيز الشهادة...
      </main>
    );
  }

  const displayDate = issuedAt ? new Date(issuedAt) : new Date();

  return (
    <main dir="rtl" className="min-h-screen bg-gray-200 p-4 flex flex-col items-center select-none">
      <style>{`
        @page {
          size: A4 landscape;
          margin: 0;
        }
        @media print {
          html, body {
            width: 297mm;
            height: 210mm;
            background: #fff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .cert-container {
            position: relative !important;
            width: 297mm !important;
            height: 210mm !important;
            box-shadow: none !important;
            margin: 0 !important;
            overflow: hidden !important;
          }
        }
      `}</style>

      <div className="cert-container relative w-[1123px] h-[794px] bg-white shadow-2xl overflow-hidden flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={certImage}
          alt="شهادة الإتمام"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="absolute left-[10%] right-[10%] top-[32%] z-20 flex flex-col items-center gap-2 text-center text-xl font-black text-blue-950 sm:text-4xl">
          <p>تشهد أكاديمية إبداع قلم للتدريب</p>

          <p>بأن المتدرب</p>

          <p>{traineeName}</p>

          <p>قد اجتاز دورة {courseName}</p>

          <p>وأنه استوفى متطلبات إتمامها</p>

          <p>متمنين له دوام التوفيق والنجاح</p>
        </div>

        <div className="absolute bottom-[6%] right-[8%] z-20 flex flex-col items-start gap-1 text-sm font-bold text-gray-800">
          <div>
            <span>رقم الشهادة: </span>
            <span className="font-mono text-gray-900" dir="ltr">
              {certNumber || "-----"}
            </span>
          </div>
          <div>
            <span>تاريخ الإصدار: </span>
            <span className="text-gray-900">
              {displayDate.toLocaleDateString("ar-SA-u-ca-gregory-nu-latn", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="no-print mt-4">
        <button
          onClick={() => window.print()}
          className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-slate-950 rounded-lg font-black shadow-md transition"
        >
          اطبع الشهادة
        </button>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <main dir="rtl" className="min-h-screen bg-slate-950 p-8 text-white flex items-center justify-center">
          جارٍ التحميل...
        </main>
      }
    >
      <Inner />
    </Suspense>
  );
}