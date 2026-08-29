import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

export const metadata: Metadata = {
  title: 'Apex Law Firm — Sara AI Receptionist',
  description: 'AI-powered voice receptionist dashboard for Apex Law Firm. Manage calls, clients, callbacks, and urgent matters.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-page min-h-screen text-charcoal">
        <Sidebar />
        <div className="ml-[250px] min-h-screen flex flex-col">
          <Topbar />
          <main className="flex-1 p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
