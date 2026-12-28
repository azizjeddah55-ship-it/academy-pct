"use client";
export const dynamic = 'force-dynamic';
import { useEffect, useState } from "react";

export default function AdminTraineePage(){
  const [data,setData]=useState<any[]>([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    fetch("/api/trainee-registrations")
   .then(r=>r.json())
   .then(d=>{ setData(d); setLoading(false); });
  },[]);

  return(
    <main dir="rtl" className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* نفس الأزرق الغامق في الصفحة الأولى */}
        <div className="rounded- bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-500/20">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black">كشف الدورات الحضورية</h1>
              <p className="mt-2 font-bold text-blue-100">عدد المتدربين: {data.length}</p>
            </div>
            <button onClick={()=>window.print()} className="rounded-full bg-white px-6 py-3 font-black text-blue-700 hover:bg-blue-50 transition">
              طباعة PDF
            </button>
          </div>
        </div>

        <div className="mt-6 rounded- bg-white border shadow p-6 overflow-auto">
          {loading? (
            <div className="p-10 text-center font-black">جاري التحميل...</div>
          ) : data.length === 0? (
            <div className="p-10 text-center font-bold text-slate-500">لا يوجد متدربين بعد</div>
          ) : (
            <table className="w-full text-right">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th className="p-4 font-black">الاسم</th>
                  <th className="p-4 font-black">الدورة</th>
                  <th className="p-4 font-black">الجوال</th>
                  <th className="p-4 font-black">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {data.map((r:any)=>(
                  <tr key={r.id} className="border-b hover:bg-blue-50/50">
                    <td className="p-4 font-bold">{r.name || r.fullName}</td>
                    <td className="p-4 font-bold text-blue-600">{r.course || r.courseName || r.trainingType}</td>
                    <td className="p-4 font-bold">{r.phone}</td>
                    <td className="p-4 text-sm font-bold text-slate-500">{new Date(r.createdAt).toLocaleDateString('ar-EG')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  )
}
