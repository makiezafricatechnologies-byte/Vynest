
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, ShoppingCart, User as UserIcon, ClipboardCheck } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm border-b h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between gap-4 md:gap-12">
        
        {/* Left: Vynesto Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="bg-primary text-white w-12 h-12 flex items-center justify-center rounded-2xl shadow-lg text-2xl font-black group-hover:scale-105 transition-transform duration-300">V</div>
          <div className="hidden lg:flex flex-col">
            <span className="font-headline font-black text-2xl tracking-tighter leading-none text-slate-900">VYNESTO</span>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">Scholar Portal 2026</span>
          </div>
        </Link>

        {/* Center: Working Search Bar */}
        <div className="flex-1 max-w-xl mx-auto hidden md:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search courses, hostels, or products..." 
              className="w-full h-12 pl-12 pr-4 rounded-2xl bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:bg-white transition-all font-medium text-slate-900 placeholder:text-slate-400 shadow-inner"
            />
          </div>
        </div>

        {/* Right: Cart and Student Login */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/shopping" className="relative group p-2 rounded-xl hover:bg-slate-50 transition-colors">
            <ShoppingCart className="h-6 w-6 text-slate-600 group-hover:text-primary transition-colors" />
            <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm">2</span>
          </Link>
          
          <Link href="/housing" className="relative group p-2 rounded-xl hover:bg-slate-50 transition-colors hidden sm:flex">
            <ClipboardCheck className="h-6 w-6 text-slate-600 group-hover:text-accent transition-colors" />
          </Link>

          {user ? (
            <Link href="/profile" className="flex items-center gap-3 pl-4 border-l-2 border-slate-100 ml-2">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-black text-slate-900 leading-none">{user.displayName || "Scholar"}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Synced Status</p>
              </div>
              <Avatar className="h-11 w-11 border-2 border-white shadow-md hover:scale-105 transition-transform ring-2 ring-slate-50">
                <AvatarImage src={user.photoURL || ""} />
                <AvatarFallback className="bg-primary/5 text-primary font-black">
                  {user.displayName?.[0] || <UserIcon className="h-5 w-5" />}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <div className="flex items-center gap-4 ml-2 pl-4 border-l-2 border-slate-100">
              <Link href="/auth">
                <Button className="rounded-xl px-8 h-12 font-black shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 text-white transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wide text-xs">
                  Create Account
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
