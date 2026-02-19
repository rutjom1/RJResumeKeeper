
import type { Metadata } from 'next';
import './globals.css';
import { ResumeProvider } from '@/store/resume-store';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/navbar';
import Image from 'next/image';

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
            <footer className="bg-white border-t border-border py-12 mt-12">
              <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-6">
                <a 
                  href="https://9000-firebase-studio-1771497833552.cluster-omu5xfjeevhmgwf75twfksi4vc.cloudworkstations.dev"
                  className="flex flex-col items-center gap-4 group transition-all text-center"
                >
                  <div className="relative w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-lg group-hover:shadow-primary/20 group-hover:-translate-y-1 transition-all overflow-hidden">
                    <Image 
                      src="https://picsum.photos/seed/rk-footer-bg/200/200"
                      alt="ResumeKeeper Logo"
                      fill
                      className="object-cover opacity-20 mix-blend-overlay"
                      data-ai-hint="abstract technology"
                    />
                    <span className="relative z-10">R</span>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-headline font-bold text-primary tracking-tight">ResumeKeeper</h2>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">AI Resume Generator</p>
                  </div>
                </a>
                <div className="text-xs text-muted-foreground flex items-center gap-2 pt-4 border-t w-full justify-center">
                   <span>&copy; 2025 ResumeKeeper</span>
                   <span className="text-border">•</span>
                   <span>Built with Intelligence</span>
                </div>
              </div>
            </footer>
          </div>
          <Toaster />
        </ResumeProvider>
      </body>
    </html>
  );
}
