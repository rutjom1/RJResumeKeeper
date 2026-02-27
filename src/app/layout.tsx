import type { Metadata } from 'next';
import './globals.css';
import { ResumeProvider } from '@/store/resume-store';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/navbar';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: 'ResumeKeeper - AI Resume Generator',
  description: 'Create and maintain your professional portfolio with AI assistance.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logoUrl = PlaceHolderImages.find(img => img.id === 'resumekeeper-logo')?.imageUrl || 'https://i.postimg.cc/x1WPmxvK/Resume-Keeper.png';
  const externalLink = "https://9000-firebase-studio-1771497833552.cluster-omu5xfjeevhmgwf75twfksi4vc.cloudworkstations.dev";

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
            <header className="bg-white border-b border-border py-4 sticky top-0 z-40 shadow-sm">
              <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
                <Link 
                  href={externalLink}
                  className="flex items-center gap-3 group transition-all"
                >
                  <div className="relative w-12 h-12 group-hover:scale-105 transition-transform bg-accent rounded-xl p-1.5 border border-primary/10 shadow-inner flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <Image 
                        src={logoUrl}
                        alt="ResumeKeeper Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h1 className="text-xl font-headline font-bold text-primary tracking-tight leading-none">ResumeKeeper</h1>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mt-1">AI Resume Generator</span>
                  </div>
                </Link>
                <Navbar />
              </div>
            </header>
            <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
              {children}
            </main>
            <footer className="bg-white border-t border-border py-12 mt-12">
              <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-6">
                <Link 
                  href={externalLink}
                  className="flex flex-col items-center gap-4 group transition-all text-center"
                >
                  <div className="relative w-24 h-24 shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-1 transition-all overflow-hidden rounded-3xl bg-accent border-2 border-primary/5 p-4 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <Image 
                        src={logoUrl}
                        alt="ResumeKeeper Logo"
                        fill
                        className="object-contain"
                        data-ai-hint="company logo"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-headline font-bold text-primary tracking-tight">ResumeKeeper</h2>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">AI Resume Generator</p>
                  </div>
                </Link>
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
