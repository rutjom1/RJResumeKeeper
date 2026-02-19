
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UserCircle, Briefcase, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Profile', href: '/profile', icon: UserCircle },
    { name: 'Projects', href: '/projects', icon: Briefcase },
    { name: 'Preview', href: '/preview', icon: Eye },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border md:relative md:border-t-0 md:bg-transparent md:mb-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-around items-center h-16 md:justify-start md:gap-8 md:h-12">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 text-xs font-medium transition-colors md:flex-row md:text-sm md:gap-2",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
                <span>{item.name}</span>
                {isActive && <div className="hidden md:block absolute -bottom-4 left-0 right-0 h-0.5 bg-primary" />}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
