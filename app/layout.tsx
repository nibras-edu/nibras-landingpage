import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Cairo } from 'next/font/google';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'نبراس | منصة تعليمية للغة العربية',
  description: 'منصة نبراس التعليمية الرقمية - مؤسسة يوني',
};

export const viewport: Viewport = {
  themeColor: '#99151f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}