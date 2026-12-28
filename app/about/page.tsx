export const dynamic = 'force-dynamic';
import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 flex flex-col items-center">
      <main className="max-w-4xl mx-auto py-16 text-center">
        
        {/* عنوان الصفحة */}
        <h1 className="text-4xl font-extrabold text-blue-600 mb-6">
          من نحن - أكاديمية إبداع قلم للتدريب
        </h1>
        
        {/* مقدمة تعهدية */}
        <p className="text-xl text-slate-600 leading-relaxed mb-12 max-w-3xl mx-auto">
          نحن مؤسسة تدريبية رائدة تهدف إلى تمكين الأفراد وتطوير مهاراتهم الإبداعية والشخصية، ونؤمن أن القلم والفكر هما أساس كل تغيير وتطوير سلوكي ناجح.
        </p>

        {/* شبكة الأهداف والرؤية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-right" dir="rtl">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">رسالتنا</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              تقديم برامج تدريبية وتطويرية نوعية تعتمد على أحدث الطرق العلمية والوسائل التفاعلية لبناء جيل متمكن.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-3xl mb-3">👁️‍🗨️</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">رؤيتنا</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              أن نكون المنصة والوجهة الأولى في العالم العربي لإكساب المهارات الاحترافية وتعديل السلوك وتأهيل المدربين.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-3xl mb-3">💎</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">قيمنا</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              الإبداع في الطرح، الأمانة في التدريب، والالتزام بتقديم أفضل تجربة تعليمية مع نخبة من أمهر المدربين.
            </p>
          </div>

        </div>

        {/* زر العودة للرئيسية */}
        <div className="mt-12">
          <a href="/" className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition shadow-md">
            العودة للرئيسية
          </a>
        </div>

      </main>
    </div>
  );
}

