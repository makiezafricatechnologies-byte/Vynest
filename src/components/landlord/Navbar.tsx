"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Home, 
  CalendarCheck, 
  Users, 
  Wallet, 
  ShieldCheck, 
  BarChart3, 
  MessageSquare, 
  Settings,
  Sparkles
} from "lucide-react";
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const menuItems = [
  { label: "Overview", icon: LayoutDashboard, href: "/landlord" },
  { label: "Properties", icon: Home, href: "/landlord/properties" },
  { label: "Bookings", icon: CalendarCheck, href: "/landlord/bookings" },
  { label: "Tenants", icon: Users, href: "/landlord/tenants" },
  { label: "Earnings", icon: Wallet, href: "/landlord/earnings" },
  { label: "Escrow Hub", icon: ShieldCheck, href: "/landlord/escrow" },
  { label: "Analytics", icon: BarChart3, href: "/landlord/analytics" },
  { label: "Reviews", icon: MessageSquare, href: "/landlord/reviews" },
  { label: "Settings", icon: Settings, href: "/landlord/settings" },
];

export function LandlordNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F172A] text-white border-t border-white/5 px-2 py-2 tab-bar-safe shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
      <ScrollArea className="w-full">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center gap-1 px-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 min-w-[70px] md:min-w-[100px] group relative",
                  isActive 
                    ? "text-[#FBBF24] bg-[#1E3A8A] shadow-inner" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className={cn("h-4 w-4 mb-1 transition-transform", isActive && "scale-110", "group-hover:scale-110")} />
                <span className="text-[8px] font-black uppercase tracking-tighter whitespace-nowrap">{item.label}</span>
                {isActive && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#FBBF24] rounded-b-full shadow-[0_0_8px_#FBBF24]" />
                )}
              </Link>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </nav>
  );
}
