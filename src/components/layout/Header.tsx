
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, ShoppingCart, User as UserIcon, Bell } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b h-20 flex items-center shadow-sm">
      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between gap-4 md:gap-12">
        
        {/* Left: Vynesto Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="bg-primary text-white w-12 h-12 flex items-center justify-center rounded-2xl shadow-xl text-2xl font-black group-hover:rotate-6 transition-transform duration-300">V</div>
          <div className="hidden lg:flex flex-col">
            <span className="font-headline font-black text-2xl tracking-tighter leading-none text-slate-900">VYNESTO</span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mt-0.5">Scholar Portal 2026</span>
          </div>
        </Link>

        {/* Center: Smart Search Bar */}
        <div className="flex-1 max-w-2xl mx-auto hidden md:block">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search for courses, housing, or student services..." 
              className="w-full h-12 pl-14 pr-4 rounded-2xl bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:bg-white transition-all font-medium text-slate-900 placeholder:text-slate-400 shadow-inner"
            />
          </div>
        </div>

        {/* Right: Cart and Scholar Identity */}
        <div className="flex items-center gap-2 md:gap-6 shrink-0">
          <div className="flex items-center gap-1 md:gap-2">
            <Link href="/shopping" className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
              <ShoppingCart className="h-6 w-6 text-slate-600" />
              <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm">3</span>
            </Link>
            
            <button className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-colors hidden sm:block">
              <Bell className="h-6 w-6 text-slate-600" />
              <div className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
          </div>

          <div className="h-8 w-px bg-slate-100 hidden md:block" />

          {user ? (
            <Link href="/profile" className="flex items-center gap-3">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-bold text-slate-900 leading-none">{user.displayName || "Scholar"}</p>
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-1">Verified Hub</p>
              </div>
              <Avatar className="h-11 w-11 border-2 border-white shadow-md hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
                <AvatarImage src={user.photoURL || ""} />
                <AvatarFallback className="bg-primary/5 text-primary font-bold uppercase">
                  {user.displayName?.[0] || <UserIcon className="h-5 w-5" />}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link href="/auth">
              <div className="flex items-center gap-3 p-1 pl-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
                <div className="hidden md:block text-right">
                  <p className="text-xs font-black text-slate-900 uppercase tracking-tight">Sync Access</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sign In</p>
                </div>
                <div className="h-11 w-11 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg">
                  <UserIcon className="h-5 w-5" />
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
