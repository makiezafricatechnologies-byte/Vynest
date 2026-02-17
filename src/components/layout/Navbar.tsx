"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Bed, ShoppingBag, BrainCircuit, ShieldAlert, Trophy, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', icon: Home, href: '/dashboard' },
  { label: 'Housing', icon: Bed, href: '/housing' },
  { label: 'Shop', icon: ShoppingBag, href: '/shopping' },
  { label: 'Wellness', icon: BrainCircuit, href: '/wellness' },
  { label: 'SOS', icon: ShieldAlert, href: '/campus', variant: 'danger' },
  { label: 'Rewards', icon: Trophy, href: '/rewards' },
  { label: 'Wallet', icon: Wallet, href: '/wallet' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t px-2 py-3 tab-bar-safe shadow-lg">
      <div className="max-w-screen-md mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300",
                isActive ? "text-primary bg-primary/5" : "text-slate-400 hover:text-primary",
                item.variant === 'danger' && !isActive && "text-rose-500",
                item.variant === 'danger' && isActive && "bg-rose-500 text-white shadow-lg shadow-rose-200"
              )}
            >
              <Icon className={cn("h-6 w-6 mb-1", isActive && "scale-110")} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}