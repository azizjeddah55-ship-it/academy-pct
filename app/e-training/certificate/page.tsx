"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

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
  const certRef = useRef<HTMLDivElement>(null);

  const registrationId =
    searchParams.get("registrationId") ||
    (typeof window !== "undefined" ? sessionStorage.getItem("last_trainee_id") || "" : "");
  const courseName =
    searchParams.get("course") ||
    (typeof window !== "undefined" ? sessionStorage.getItem("last_course_name") || "أساسيات الذكاء الاصطناعي" : "أساسيات الذكاء الاصطناعي");

  const [traineeName, setTraineeName] = useState<string>("اسم المتدرب / المتدربة");
  const [certNumber, setCertNumber] = useState<string>("");
  const [issuedAt, setIssuedAt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [generating, setGenerating] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(1);

  const certImage = "/certificates/cert.png";

  useEffect(() => {
    const updateScale = () => {
      const availableWidth = window.innerWidth - 32;
      if (availableWidth < 1123) {
        setScale(availableWidth / 1123);
      } else {
        setScale(1);
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchTraineeData = async () => {
      try {
        const name = (typeof window !== "undefined" ? localStorage.getItem("last_trainee_name") : "") || "";
        if (!name) return;

        setTraineeName(name);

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

  const handleDownloadOrPrint = async () => {
    if (!certRef.current || generating) return;
    setGenerating(true);

    try {
      const canvas = await html2canvas(certRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        width: 1123,
        height: 794,
        onclone: (clonedDoc) => {
          const el = clonedDoc.querySelector(".cert-capture") as HTMLElement;
          if (el) {
            el.style.transform = "none";
          }
        },
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      pdf.addImage(imgData, "PNG", 0, 0, 297, 210);
      pdf.save(`certificate-${certNumber || "academy-pct"}.pdf`);
    } catch (err) {
      console.error("خطأ أثناء إنشاء الشهادة:", err);
      alert("حدث خطأ أثناء تجهيز ملف الشهادة يرجى المحاولة مرة أخرى.");
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <main dir="rtl" className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-bold">
        جار تجهيز الشهادة...
      </main>
    );
  }

  const displayDate = issuedAt ? new Date(issuedAt) : new Date();

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 p-4 flex flex-col items-center justify-center select-none overflow-x-hidden">
      <div
        style={{
          width: `${1123 * scale}px`,
          height: `${794 * scale}px`,
        }}
        className="relative flex items-center justify-center overflow-hidden rounded-lg shadow-2xl"
      >
        <div
          ref={certRef}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
          className="cert-capture relative w-[1123px] h-[794px] bg-white overflow-hidden flex-shrink-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={certImage}
            alt="شهادة الإتمام"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="absolute left-[10%] right-[10%] top-[32%] z-20 flex flex-col items-center gap-3 text-center text-3xl font-black text-blue-950">
            <p>تشهد أكاديمية إبداع قلم للتدريب</p>
            <p>بأن المتدرب</p>
            <p className="text-4xl text-blue-900 my-1">{traineeName}</p>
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
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 w-full max-w-md">
        <button
          onClick={handleDownloadOrPrint}
          disabled={generating}
          className="flex-1 px-6 py-4 bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-slate-950 rounded-xl font-black shadow-lg transition text-center"
        >
          {generating ? "⏳ جار تجهيز الشهادة..." : "📥 تحميل وحفظ الشهادة A4"}
        </button>

        <button
          onClick={() => router.push("/")}
          className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition"
        >
          الرئيسية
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
          جار التحميل...
        </main>
      }
    >
      <Inner />
    </Suspense>
  );
}
