
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, User as UserIcon, Bell, Loader2 } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { doc } from "firebase/firestore";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shopping?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b h-20 flex items-center shadow-sm font-body">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 w-full flex items-center justify-between gap-4">
        
        {/* Left: Brand Node */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <Logo size="sm" className="group-hover:rotate-12 transition-all duration-500" />
          <div className="hidden sm:flex flex-col">
            <span className="font-headline font-black text-xs tracking-tight text-slate-900 uppercase leading-none">VYNESTO</span>
            <span className="text-[6px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">CORE 2026</span>
          </div>
        </Link>

        {/* Center: Adaptive Search Hub */}
        <div className="flex-1 max-w-2xl px-2">
          <form onSubmit={handleSearch} className="relative group w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Vynesto Hubs..." 
              className="w-full h-11 md:h-12 pl-11 pr-4 rounded-2xl bg-slate-100 border-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:bg-white transition-all font-bold text-xs md:text-sm shadow-inner"
            />
          </form>
        </div>

        {/* Right Section: Identity Node */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <Button variant="ghost" size="icon" className="relative h-10 w-10 md:h-11 md:w-11 rounded-full text-slate-600 hover:bg-slate-100 transition-colors hidden sm:flex">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
          </Button>

          {user ? (
            <Link href="/profile" className="flex items-center gap-2 md:gap-3 group">
              <div className="hidden xl:flex flex-col text-right">
                <p className="text-[10px] font-black text-slate-900 leading-none group-hover:text-primary transition-colors">
                  {studentData?.name?.split(' ')[0] || user.displayName?.split(' ')[0] || "Scholar"}
                </p>
                <p className="text-[7px] font-black text-primary uppercase tracking-[0.2em] mt-1">SYNCED</p>
              </div>
              <Avatar className="h-10 w-10 md:h-11 md:w-11 border-2 border-white shadow-lg ring-1 ring-slate-100 group-hover:ring-primary/20 transition-all cursor-pointer">
                <AvatarImage src={studentData?.avatarUrl || user.photoURL || ""} className="object-cover" />
                <AvatarFallback className="bg-primary/5 text-primary font-black text-xs">
                  {(studentData?.name?.[0] || user.displayName?.[0]) || <UserIcon className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link href="/auth">
              <Button size="icon" className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-slate-900 text-white shadow-xl hover:bg-primary transition-all">
                <UserIcon className="h-5 w-5" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
