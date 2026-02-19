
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-2xl border-t px-2 py-4 tab-bar-safe shadow-[0_-10px_40px_rgba(0,0,0,0.05)] md:px-10">
      <ScrollArea className="w-full">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center gap-2 md:gap-6 px-4 pb-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center p-3 md:p-4 rounded-[1.25rem] transition-all duration-500 min-w-[75px] md:min-w-[90px] group",
                  isActive ? "text-primary bg-primary/5 shadow-inner" : "text-slate-400 hover:text-primary hover:bg-slate-50",
                  item.variant === 'danger' && !isActive && "text-rose-500",
                  item.variant === 'danger' && isActive && "bg-rose-500 text-white shadow-xl shadow-rose-200"
                )}
              >
                <Icon className={cn("h-5 w-5 md:h-6 md:w-6 mb-1.5 transition-transform duration-500", isActive && "scale-110", "group-hover:scale-110")} />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-tighter whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </nav>
  );
}
