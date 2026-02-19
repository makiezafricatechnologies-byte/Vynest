"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, User as UserIcon, Bell, MapPin, Loader2 } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { doc } from "firebase/firestore";
import { Logo } from "@/components/brand/Logo";

export function Header() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  useEffect(() => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLocating(false);
        },
        () => setIsLocating(false)
      );
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shopping?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b h-20 flex items-center shadow-sm font-body">
      <div className="max-w-screen-2xl mx-auto px-6 w-full flex items-center justify-between gap-4 md:gap-8">
        
        {/* Left Section: Search or GPS (Adaptive) */}
        <div className="flex-1 hidden md:block">
          <form onSubmit={handleSearch} className="relative group max-w-sm">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scholar hubs..." 
              className="w-full h-11 pl-12 pr-4 rounded-xl bg-slate-50 border-none focus-visible:ring-primary focus-visible:bg-white transition-all font-bold text-sm shadow-inner"
            />
          </form>
        </div>

        {/* Center: Brand Identity (Small & Forever) */}
        <Link href="/" className="flex flex-col items-center group">
          <Logo size="sm" className="group-hover:scale-110 transition-all duration-500" />
          <div className="mt-1 flex flex-col items-center">
            <span className="font-headline font-black text-[12px] tracking-tight text-slate-900 uppercase leading-none">VYNESTO</span>
            <span className="text-[6px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">EST 2026</span>
          </div>
        </Link>

        {/* Right Section: Status & Scholar Profile */}
        <div className="flex-1 flex items-center justify-end gap-3 md:gap-6">
          {/* Live GPS Lock (Smart Indicator) */}
          <div className="hidden sm:flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl shadow-sm">
            {isLocating ? (
              <Loader2 className="h-3 w-3 animate-spin text-primary" />
            ) : location ? (
              <MapPin className="h-3 w-3 text-emerald-500 animate-pulse" />
            ) : (
              <MapPin className="h-3 w-3 text-slate-300" />
            )}
            <div className="flex flex-col">
              <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest leading-none">GPS LOCK</span>
              <span className="text-[9px] font-bold text-slate-900">
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "SYNCING..."}
              </span>
            </div>
          </div>

          <button className="relative p-2 rounded-xl hover:bg-slate-50 transition-colors hidden sm:block">
            <Bell className="h-5 w-5 text-slate-600" />
            <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white" />
          </button>

          {user ? (
            <Link href="/profile" className="flex items-center gap-3 group">
              <div className="hidden xl:block text-right">
                <p className="text-xs font-black text-slate-900 leading-none group-hover:text-primary transition-colors">
                  {studentData?.name || user.displayName || "Scholar"}
                </p>
                <p className="text-[8px] font-black text-primary uppercase tracking-widest mt-1">Verified Node</p>
              </div>
              <Avatar className="h-10 w-10 border-2 border-white shadow-xl group-hover:ring-2 group-hover:ring-primary/20 transition-all cursor-pointer">
                <AvatarImage src={studentData?.avatarUrl || user.photoURL || ""} className="object-cover" />
                <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs uppercase">
                  {(studentData?.name?.[0] || user.displayName?.[0]) || <UserIcon className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link href="/auth">
              <Button className="rounded-xl h-10 px-6 font-black bg-slate-900 text-white flex gap-2 shadow-xl hover:bg-primary transition-all text-xs">
                <UserIcon className="h-4 w-4" />
                Initialize Hub
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
