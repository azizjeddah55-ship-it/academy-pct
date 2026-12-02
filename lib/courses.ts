export type Course = {
  slug: string; // اسم الدورة في الروابط (حروف إنجليزية صغيرة وشرطات)
  name: string; // الاسم الذي يظهر للمتدرب
  description: string; // وصف قصير يظهر في صفحة الدروس
  paid: boolean; // true = مدفوعة (تمرّ بالدفع والتفعيل) ، false = مجانية
};

export const COURSES: Course[] = [
  {
    slug: "ai-career-money",
    name: "الذكاء الاصطناعي — مهنة ومال",
    description:
      "تهدف الدورة إلى مساعدتك على فهم الذكاء الاصطناعي، واكتشاف الفرص المهنية والعملية المرتبطة به، والتعرف على طرق الاستفادة منه في تقديم الخدمات وبناء مصادر دخل جديدة.",
    paid: true,
  },
  {
    slug: "tot",
    name: "تدريب المدربين 201 المتقدمة TOT",
    description:
      "برنامج تدريبي متقدم يركز على تطوير شخصية المدرب ومهاراته المهنية، وتعزيز قدرته على التعامل الاحترافي مع المتدربين، وتوظيف استراتيجيات ونظريات ومنهجيات التدريب بصورة أكثر فاعلية.",
    paid: true,
  },
];

export function getCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug);
}

export function isPaidCourse(slug: string) {
  return getCourse(slug)?.paid === true;
}