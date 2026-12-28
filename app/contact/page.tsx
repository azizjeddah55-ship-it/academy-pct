"use client";
export const dynamic = 'force-dynamic';

import React, { useState } from 'react';

export default function CertificatesPage() {
  // بيانات محاكاة لقاعدة بيانات الطلاب المقبولين وحالة شهاداتهم
  const mockStudents = [
    { name: "خالد الشمري", email: "khaled@example.com", course: "دورة تطوير مهارات المدربين المحترفين 201", hasCertificate: true, id: "EB-2026-01", date: "04-09-2026" },
    { name: "ريم العبدالله", email: "reem@example.com", course: "دورة أساسيات الذكاء الاصطناعي", hasCertificate: true, id: "EB-2026-02", date: "01-09-2026" },
    { name: "محمد القرني", email: "mohammed@example.com", course: "دورة الذكاء الاصطناعي AI مهنة ومال", hasCertificate: false, id: "EB-2026-03", date: "" }
  ];

  const [searchEmail, setSearchEmail] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const student = mockStudents.find(s => s.email.trim().toLowerCase() === searchEmail.trim().toLowerCase());
    setSearchResult(student || null);
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-6 flex flex-col items-center print:bg-white print:p-0">
      <main className="max-w-4xl w-full mx-auto py-12 text-center print:py-0">
        
        {/* رأس الصفحة - يختفي تلقائياً عند الطباعة */}
        <div className="mb-10 print:hidden">
          <h1 className="text-4xl font-extrabold text-blue-600 mb-4">
            منصة استخراج الشهادات المعتمدة
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            أدخل بريدك الإلكتروني المسجل للاستعلام عن شهادتك المعتمدة من أكاديمية إبداع قلم للتدريب وتحميلها فوراً.
          </p>
        </div>

        {/* نموذج الاستعلام البحثي - يختفي تلقائياً عند الطباعة */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-3 mb-12 print:hidden" dir="rtl">
          <input 
            type="email" 
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            placeholder="example@domain.com" 
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 bg-white transition text-sm text-right font-medium"
            required
          />
          <button 
            type="submit" 
            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-md whitespace-nowrap text-sm cursor-pointer"
          >
            🔎 استعلام عن الشهادة
          </button>
        </form>

        {/* 📜 قسم عرض النتيجة والتصميم الملكي المطور للشهادة */}
        {hasSearched && (
          <div className="animate-in fade-in zoom-in-95 duration-200" dir="rtl">
            {searchResult ? (
              searchResult.hasCertificate ? (
                <div className="space-y-8">
                  
                  <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl max-w-md mx-auto text-sm font-medium print:hidden">
                    🎉 مبارك! شهادتك معتمدة وجاهزة للتحميل والطباعة بالأسفل.
                  </div>

                  {/* 🖼️ لوحة الشهادة الفاخرة المطورة كلياً */}
                  <div className="border-[16px] border-double border-amber-600 bg-[#fdfbf7] p-1 md:p-2 rounded-2xl max-w-3xl mx-auto shadow-2xl relative overflow-hidden print:shadow-none print:border-amber-700">
                    {/* خلفية داخلية بزخارف كلاسيكية خفيفة */}
                    <div className="border border-amber-700/40 p-8 md:p-12 rounded-lg bg-[radial-gradient(#f7f3e9_1px,transparent_1px)] [background-size:16px_16px] text-center flex flex-col justify-between h-full min-h-[500px]">
                      
                      {/* ترويسة الشهادة */}
                      <div className="flex justify-between items-start mb-6">
                        <div className="text-right text-xs font-bold text-amber-800 space-y-1">
                          <p>الرقم التدريبي: <span className="font-mono text-slate-800">{searchResult.id}</span></p>
                          <p>التاريخ: <span className="font-mono text-slate-800">{searchResult.date}</span></p>
                        </div>
                        <div className="text-left font-serif font-black text-amber-700 text-lg tracking-wider">
                          أكاديمية إبداع قلم للتدريب
                        </div>
                      </div>
                      
                      {/* عنوان الشهادة الرئيسي */}
                      <div className="my-4">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-wide mb-4 font-serif">
                          شـهـادة اجـتـيـاز دورتـة تدريبية
                        </h2>
                        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto"></div>
                      </div>
                      
                      {/* صيغة الشهادة الرسمية */}
                      <div className="space-y-4 my-6">
                        <p className="text-base text-slate-600 italic">يسر إدارة الأكاديمية أن تشهد بأن المتدرب / المتدربة:</p>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-blue-800 my-4 tracking-normal bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                          {searchResult.name}
                        </h3>
                        <p className="text-slate-700 text-base leading-relaxed max-w-2xl mx-auto">
                          قد اجتاز بنجاح واقتدار الحقيبة التدريبية المتكاملة لـ:<br />
                          <span className="font-black text-slate-900 text-xl md:text-2xl inline-block mt-2 text-amber-800">
                            « {searchResult.course} »
                          </span>
                        </p>
                        <p className="text-sm text-slate-500 font-medium">
                          والتي اشتملت على التطبيقات العملية المعتمدة واستيفاء كافة الساعات التدريبية المقررة بالمنصة.
                        </p>
                      </div>
                      
                      {/* التوقيعات والأختام الرسمية السفلية */}
                      <div className="grid grid-cols-2 items-end mt-12 pt-6 border-t border-amber-700/20">
                        <div className="text-right space-y-1">
                          <p className="text-xs font-bold text-slate-500">اعتماد إدارة الأكاديمية</p>
                          <p className="text-sm font-black text-slate-800 mt-2">أكاديمية إبداع قلم 🖋️</p>
                          <div className="text-[10px] text-slate-400 font-serif">ختم الاعتماد الرقمي الموثق</div>
                        </div>
                        
                        <div className="text-left space-y-1">
                          <p className="text-xs font-bold text-slate-500">توقيع مدرب الدورة</p>
                          <p className="text-sm font-black text-amber-700 mt-2">د. عبدالعزيز الموسى</p>
                          <div className="w-24 h-px bg-slate-300 mx-0 my-1 float-left"></div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* زر الطباعة الفوري كـ PDF */}
                  <div className="pt-4 print:hidden">
                    <button 
                      onClick={() => window.print()}
                      className="px-8 py-3 bg-amber-600 text-slate-950 font-bold rounded-xl hover:bg-amber-500 transition shadow-lg hover:shadow-amber-600/20 inline-flex items-center gap-2 text-sm cursor-pointer"
                    >
                      🖨️ طباعة وحفظ الشهادة كـ PDF
                    </button>
                  </div>
                  
                </div>
              ) : (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 p-6 rounded-xl max-w-md mx-auto text-sm leading-relaxed print:hidden">
                  ⚠️ نود إحاطتكم بأن اسمكم مسجل بالنظام، ولكن **الشهادة لا تزال قيد Mراجعة والإصدار** من قبل إدارة الأكاديمية.
                </div>
              )
            ) : (
              <div className="bg-red-50 border border-red-200 text-red-800 p-6 rounded-xl max-w-md mx-auto text-sm leading-relaxed print:hidden">
                ❌ عذراً، هذا البريد الإلكتروني غير مسجل في قاعدة بيانات المتدربين لدينا حالياً. يرجى التحقق من صحته.
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}

