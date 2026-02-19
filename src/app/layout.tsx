
import type { Metadata } from 'next';
import './globals.css';
import { ResumeProvider } from '@/store/resume-store';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/navbar';

export const metadata: Metadata = {
  title: 'ResumeKeeper - AI Resume Generator',
  description: 'Create and maintain your professional portfolio with AI assistance.',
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
                <a 
                  href="https://9000-firebase-studio-1771497833552.cluster-omu5xfjeevhmgwf75twfksi4vc.cloudworkstations.dev"
                  className="flex items-center gap-3 group transition-all"
                >
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">R</div>
                  <div className="flex flex-col">
                    <h1 className="text-xl font-headline font-bold text-primary tracking-tight leading-none">ResumeKeeper</h1>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mt-1">AI Resume Generator</span>
                  </div>
                </a>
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
