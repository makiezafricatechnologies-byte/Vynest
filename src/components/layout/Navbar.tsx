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
  FileText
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
  { label: 'SOS', icon: ShieldAlert, href: '/campus', variant: 'danger' },
  { label: 'Wallet', icon: Wallet, href: '/wallet' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t px-2 py-2 tab-bar-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <ScrollArea className="w-full">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center gap-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 min-w-[60px] md:min-w-[80px] group",
                  isActive ? "text-primary bg-primary/5 shadow-inner" : "text-slate-400 hover:text-primary",
                  item.variant === 'danger' && !isActive && "text-rose-500",
                  item.variant === 'danger' && isActive && "bg-rose-500 text-white shadow-md shadow-rose-100"
                )}
              >
                <Icon className={cn("h-4 w-4 mb-1 transition-transform", isActive && "scale-110", "group-hover:scale-110")} />
                <span className="text-[8px] font-black uppercase tracking-tighter whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </nav>
  );
}
