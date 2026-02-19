"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  User as UserIcon, 
  Bell, 
  Settings, 
  ShieldCheck, 
  LogOut, 
  LayoutDashboard, 
  Fingerprint,
  ChevronDown
} from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase, useAuth } from "@/firebase";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { doc } from "firebase/firestore";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { signOut } from "firebase/auth";

export function Header() {
  const { user } = useUser();
  const auth = useAuth();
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

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-[60] w-full bg-white/95 backdrop-blur-xl border-b h-14 flex items-center shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 w-full flex items-center justify-between gap-4">
        
        {/* Logo Node - Intelligent Routing */}
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2 group shrink-0">
          <Logo size="sm" className="h-7 w-7 group-hover:rotate-12 transition-all" />
          <div className="hidden sm:flex flex-col">
            <span className="font-headline font-black text-[10px] tracking-tight text-slate-900 uppercase leading-none">VYNESTO</span>
            <span className="text-[6px] font-black text-primary uppercase tracking-[0.3em]">CORE 2026</span>
          </div>
        </Link>

        {/* Smart Search Hub */}
        <div className="flex-1 max-w-sm px-2">
          <form onSubmit={handleSearch} className="relative group w-full">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hubs..." 
              className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-100 border-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:bg-white transition-all font-bold text-[11px] shadow-inner"
            />
          </form>
        </div>

        {/* Identity Node - Profile Sync */}
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="icon" className="relative h-8 w-8 rounded-full text-slate-600 hidden sm:flex">
            <Bell className="h-3.5 w-3.5" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white" />
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 group focus:outline-none bg-slate-50 hover:bg-slate-100 p-1 pr-2.5 rounded-full transition-all border border-slate-100">
                  <Avatar className="h-6 w-6 border border-white shadow-sm ring-1 ring-slate-100 transition-all">
                    <AvatarImage src={studentData?.avatarUrl || ""} className="object-cover" />
                    <AvatarFallback className="bg-primary/5 text-primary font-black text-[7px]">
                      {studentData?.name?.[0] || "S"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden lg:flex flex-col text-left">
                    <p className="text-[9px] font-black text-slate-900 leading-none">
                      {studentData?.name?.split(' ')[0] || "Scholar"}
                    </p>
                  </div>
                  <ChevronDown className="h-3 w-3 text-slate-400 group-data-[state=open]:rotate-180 transition-transform" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-2xl p-1.5 border-none shadow-2xl bg-white/95 backdrop-blur-xl">
                <DropdownMenuLabel className="px-3 py-2">
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[10px] font-black uppercase tracking-tight text-slate-900">@{studentData?.username || "scholar_node"}</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{studentData?.name}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-slate-100 mx-1.5" />
                
                <DropdownMenuItem asChild className="rounded-xl focus:bg-slate-50 cursor-pointer py-2 px-3">
                  <Link href="/dashboard" className="flex items-center gap-2.5">
                    <LayoutDashboard className="h-3.5 w-3.5 text-slate-400" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-700">Dashboard</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild className="rounded-xl focus:bg-slate-50 cursor-pointer py-2 px-3">
                  <Link href="/profile" className="flex items-center gap-2.5">
                    <UserIcon className="h-3.5 w-3.5 text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-700">Identity Sync</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild className="rounded-xl focus:bg-slate-50 cursor-pointer py-2 px-3">
                  <Link href="/profile" className="flex items-center gap-2.5">
                    <Fingerprint className="h-3.5 w-3.5 text-amber-500" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-700">Security</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-slate-100 mx-1.5" />
                
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="rounded-xl focus:bg-rose-50 cursor-pointer py-2 px-3 text-rose-600 focus:text-rose-700"
                >
                  <div className="flex items-center gap-2.5">
                    <LogOut className="h-3.5 w-3.5" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Terminate Sync</span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/auth">
              <Button size="icon" className="h-8 w-8 rounded-full bg-slate-900 text-white shadow-lg hover:bg-primary transition-all">
                <UserIcon className="h-3.5 w-3.5" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
