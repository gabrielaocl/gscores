import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'gscores - Modern Gothic Sports Dashboard',
  description: 'Premium live sports scores, schedules, and broadcast info with a modern gothic aesthetic.',
  icons: {
    icon: '/logo/gscores-icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-[#08060D] text-[#F8F7FF]">
      <body className="min-h-screen bg-[#08060D] text-[#F8F7FF] antialiased">
        {children}
      </body>
    </html>
  );
}
