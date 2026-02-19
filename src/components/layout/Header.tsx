
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, User as UserIcon, Bell, MapPin, Loader2, ExternalLink, X } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { doc } from "firebase/firestore";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchVisible, setIsSearchVisible] = useState(false);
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
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLocating(false);
        },
        () => setIsLocating(false),
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shopping?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchVisible(false);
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
              placeholder="Search Vynesto..." 
              className="w-full h-11 md:h-12 pl-11 pr-4 rounded-2xl bg-slate-100 border-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:bg-white transition-all font-bold text-xs md:text-sm shadow-inner"
            />
          </form>
        </div>

        {/* Right Section: Telemetry & Identity */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          {/* High-Fidelity Location Node */}
          <div className={cn(
            "hidden lg:flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl transition-all duration-500",
            location ? "bg-emerald-50/50 border-emerald-100 shadow-sm" : ""
          )}>
            {isLocating ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : location ? (
              <MapPin className="h-4 w-4 text-emerald-500 animate-pulse" />
            ) : (
              <MapPin className="h-4 w-4 text-slate-300" />
            )}
            <div className="flex flex-col">
              <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest leading-none">GPS LOCK</span>
              <span className="text-[9px] font-black text-slate-900 tracking-tighter mt-0.5">
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "ACQUIRING..."}
              </span>
            </div>
            {location && (
              <a 
                href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} 
                target="_blank" 
                className="ml-1 p-1 hover:bg-white rounded-lg text-slate-400 hover:text-primary transition-all"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          {/* Notifications Node */}
          <Button variant="ghost" size="icon" className="relative h-10 w-10 md:h-11 md:w-11 rounded-full text-slate-600 hover:bg-slate-100 transition-colors hidden sm:flex">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
          </Button>

          {/* Scholar Identity Node */}
          {user ? (
            <Link href="/profile" className="flex items-center gap-2 md:gap-3 group">
              <div className="hidden xl:flex flex-col text-right">
                <p className="text-[10px] font-black text-slate-900 leading-none group-hover:text-primary transition-colors">
                  {studentData?.name?.split(' ')[0] || user.displayName?.split(' ')[0] || "Scholar"}
                </p>
                <p className="text-[7px] font-black text-primary uppercase tracking-[0.2em] mt-1">VERIFIED</p>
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
