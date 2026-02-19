
import type { Metadata } from 'next';
import './globals.css';
import { ResumeProvider } from '@/store/resume-store';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/navbar';

export const metadata: Metadata = {
  title: 'ResumeKeeper - Professional Portfolio Builder',
  description: 'Create and maintain your online resume and portfolio with AI assistance.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background pb-20 md:pb-0">
        <ResumeProvider>
          <div className="min-h-screen flex flex-col">
            <header className="bg-white border-b border-border py-4 sticky top-0 z-40">
              <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">R</div>
                  <h1 className="text-xl font-headline font-bold text-primary tracking-tight">ResumeKeeper</h1>
                </div>
                <Navbar />
              </div>
            </header>
            <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
              {children}
            </main>
          </div>
          <Toaster />
        </ResumeProvider>
      </body>
    </html>
  );
}
