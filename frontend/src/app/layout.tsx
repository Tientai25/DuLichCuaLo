import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'] });

export const metadata: Metadata = {
  title: 'Cua Lo Travel - Khám Phá Biển Cửa Lò',
  description: 'Tìm khách sạn, nhà hàng, tour và dịch vụ tốt nhất tại biển Cửa Lò, Nghệ An, Việt Nam',
  keywords: 'Cua Lo, du lịch, Việt Nam, khách sạn, nhà hàng, tour, biển, Nghệ An',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
