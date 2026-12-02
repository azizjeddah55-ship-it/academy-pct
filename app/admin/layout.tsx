"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // صفحة الدخول ما تحتاج حماية
    if (pathname === "/admin/login") {
      setChecked(true);
      return;
    }
    const isAuth = localStorage.getItem("admin_auth") === "true";
    if (!isAuth) {
      router.replace("/admin/login");
    } else {
      setChecked(true);
    }
  }, [pathname, router]);

  if (!checked && pathname !== "/admin/login") return null;
  return <>{children}</>;
}