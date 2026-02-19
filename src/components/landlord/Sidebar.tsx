
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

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

export function Sidebar() {
  const pathname = usePathname();
  const auth = useAuth();
  const router = useRouter();

  return (
    <aside className="w-72 h-screen bg-[#0F172A] text-white flex flex-col fixed left-0 top-0 z-50 border-r border-white/5">
      <div className="p-8 flex items-center gap-4">
        <Logo size="md" variant="light" className="bg-primary rounded-xl p-2" />
        <div>
          <h2 className="text-xl font-headline font-black tracking-tighter leading-none">LANDLORD</h2>
          <p className="text-[7px] font-black tracking-[0.4em] text-primary uppercase mt-1">SaaS NODE 2026</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-hide py-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all group",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-500 group-hover:text-primary")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <button 
          onClick={() => signOut(auth).then(() => router.push('/'))}
          className="flex items-center gap-4 px-6 py-4 w-full rounded-2xl text-sm font-bold text-rose-400 hover:bg-rose-500/10 transition-all"
        >
          <LogOut className="h-5 w-5" />
          Terminate Session
        </button>
      </div>
    </aside>
  );
}
