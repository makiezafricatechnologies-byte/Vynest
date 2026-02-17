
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border px-2 py-2 tab-bar-safe">
      <div className="max-w-screen-md mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200",
                isActive ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary",
                item.variant === 'danger' && !isActive && "text-destructive",
                item.variant === 'danger' && isActive && "bg-destructive text-white"
              )}
            >
              <Icon className={cn("h-6 w-6 mb-1", isActive && "scale-110")} />
              <span className="text-[10px] uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
