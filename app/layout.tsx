import { Noto_Kufi_Arabic } from 'next/font/google'
import "./globals.css";

const kufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={kufi.className}>
      <body className={`${kufi.className} antialiased bg-white`}>
        {children}
      </body>
    </html>
  );
}