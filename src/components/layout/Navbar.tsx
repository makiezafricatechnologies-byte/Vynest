
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Bed, 
  ShoppingBag, 
  BrainCircuit, 
  ShieldAlert, 
  Trophy, 
  Wallet,
  Users,
  GraduationCap,
  Briefcase,
  FileText,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const navItems = [
  { label: 'Home', icon: Home, href: '/dashboard' },
  { label: 'Social', icon: Users, href: '/social' },
  { label: 'Housing', icon: Bed, href: '/housing' },
  { label: 'Shop', icon: ShoppingBag, href: '/shopping' },
  { label: 'Learn', icon: GraduationCap, href: '/learn' },
  { label: 'Wellness', icon: BrainCircuit, href: '/wellness' },
  { label: 'Gigs', icon: Briefcase, href: '/gigs' },
  { label: 'Resume', icon: FileText, href: '/resume' },
  { label: 'Sponsors', icon: Search, href: '/sponsorship' },
  { label: 'SOS', icon: ShieldAlert, href: '/campus', variant: 'danger' },
  { label: 'Wallet', icon: Wallet, href: '/wallet' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t px-2 py-3 tab-bar-safe shadow-2xl">
      <ScrollArea className="w-full">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center gap-2 px-4 pb-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 min-w-[70px]",
                  isActive ? "text-primary bg-primary/10" : "text-slate-400 hover:text-primary hover:bg-slate-50",
                  item.variant === 'danger' && !isActive && "text-rose-500",
                  item.variant === 'danger' && isActive && "bg-rose-500 text-white shadow-lg shadow-rose-200"
                )}
              >
                <Icon className={cn("h-5 w-5 mb-1", isActive && "scale-110")} />
                <span className="text-[9px] font-black uppercase tracking-tighter whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </nav>
  );
}
