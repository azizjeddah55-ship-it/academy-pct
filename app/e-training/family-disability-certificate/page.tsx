"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState, Suspense } from 'react';

type Certificate = {
  traineeName: string;
  courseName: string;
  id: string;
  date: string;
};

function CertificateContent() {
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    // نجيب الاسم من كل مكان ممكن في المتصفح بدون ما نعتمد على API
    const getName = () => {
      // كل الأسماء المحتملة اللي ممكن تكون محفوظة من صفحة التسجيل
      const keys = [
        'last_trainee_name', 'family-disability-trainee-name', 'fullName', 'traineeName', 'name', 'userFullName', 'studentName',
        'lastRegistrationName', 'registrationName', 'userName'
      ];
      
      for (const key of keys) {
        const val = localStorage.getItem(key);
        if (val && val.trim().length > 2) return val.trim();
      }
      
      // جرب من sessionStorage
      for (const key of keys) {
        const val = sessionStorage.getItem(key);
        if (val && val.trim().length > 2) return val.trim();
      }

      // جرب من بيانات التسجيلات المحفوظة
      try {
        const regs = localStorage.getItem('registrations');
        if (regs) {
          const parsed = JSON.parse(regs);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const last = parsed[parsed.length - 1];
            return last.fullName || last.traineeName || last.name || '';
          }
        }
      } catch {}

      return '';
    };

    const name = getName();
    
    // حتى لو ما لقينا اسم، نعرض شهادة باسم افتراضي عشان ما تطلع رسالة الخطأ
    const finalName = name || "المتدرب الكريم"; if (name) { fetch("/api/certificates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ courseName: "تدريب أسرة المعاق", traineeName: name }) }).then(r => r.json()).then(d => { if (d?.certificate?.certificateNumber) { setCertificate(prev => prev ? { ...prev, id: d.certificate.certificateNumber } : prev); } }).catch(() => {}); }
    
    setCertificate({
      traineeName: finalName,
      courseName: "تدريب أسرة المعاق",
      id: `CERT-${Date.now()}`,
      date: new Date().toLocaleDateString('ar-SA', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
    });

    // طباعة تلقائية بعد التحميل
    setTimeout(() => {
      // window.print();
    }, 1000);

  }, []);

  if (!certificate) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        جاري تحميل الشهادة...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f0] p-4 md:p-8">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          main { padding: 0 !important; background: white !important; }
        }
      `}</style>

      <div className="no-print max-w-4xl mx-auto mb-6 flex justify-between items-center">
        <button 
          onClick={() => window.history.back()} 
          className="px-6 py-2 border border-black rounded"
        >
          رجوع
        </button>
        <button 
          onClick={() => window.print()} 
          className="px-8 py-3 bg-black text-white rounded-lg font-bold text-lg"
        >
          طباعة الشهادة
        </button>
      </div>

      {/* تصميم الشهادة - يظهر دائماً */}
      <div 
        id="certificate-print"
        className="max-w-4xl mx-auto bg-white border- border-double border-black p-10 md:p-16 text-center shadow-2xl"
      >
        <p className="text-xs tracking-[0.3em] text-gray-500">ACADEMY-PCT</p>
        <h1 className="text-3xl font-black mt-3">أكاديمية إبداع قلم للتدريب</h1>
        
        <div className="w-24 h- bg-black mx-auto my-8"></div>

        <h2 className="text-2xl">شهادة إتمام دورة تدريبية</h2>
        <h2 className="text-2xl font-bold mt-3 text-amber-800">تدريب أسرة المعاق</h2>

        <p className="mt-12 text-xl text-gray-700">تشهد الأكاديمية بأن المتدرب/ة</p>
        
        <p className="mt-6 text-5xl font-black text-black">
          {certificate.traineeName}
        </p>
        
        <p className="mt-8 text-lg leading-8 text-gray-700">
          قد أتم/ت جميع متطلبات الدورة التدريبية واجتاز/ت المادة العلمية بنجاح
        </p>

        <div className="mt-20 flex justify-between items-end text-sm">
          <div className="text-right">
            <p className="text-gray-500">رقم الشهادة</p>
            <p className="font-bold text-lg">{certificate.id}</p>
          </div>
          <div className="text-center">
            <div className="w-32 h- bg-black mx-auto mb-2"></div>
            <p>ختم الأكاديمية</p>
          </div>
          <div className="text-left">
            <p className="text-gray-500">تاريخ الإصدار</p>
            <p className="font-bold text-lg">{certificate.date}</p>
          </div>
        </div>
      </div>

      {/* إذا كانت الشهادة مرفوعة كصورة، ضعها هنا */}
      {/* <img src="/certificates/family-disability-template.jpg" className="w-full mt-8" /> */}
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">تحميل...</div>}>
      <CertificateContent />
    </Suspense>
  );
}
