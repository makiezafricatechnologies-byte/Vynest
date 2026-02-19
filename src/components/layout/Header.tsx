
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, User as UserIcon, Bell, MapPin, Loader2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { doc } from "firebase/firestore";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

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
      // Use watchPosition for real-time accurate tracking
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLocating(false);
        },
        () => setIsLocating(false),
        {
          enableHighAccuracy: true,
          timeout: 5000,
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
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b h-20 flex items-center shadow-sm font-body">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 w-full flex items-center justify-between gap-4 md:gap-12">
        
        {/* Left Section: Active Search Node */}
        <div className="flex-1 hidden lg:block">
          <form onSubmit={handleSearch} className="relative group max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Vynesto hubs..." 
              className="w-full h-12 pl-12 pr-4 rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:bg-white transition-all font-bold text-sm shadow-inner"
            />
          </form>
        </div>

        {/* Center: Brand Anchor */}
        <Link href="/" className="flex flex-col items-center group shrink-0">
          <Logo size="sm" className="group-hover:scale-110 transition-all duration-500" />
          <div className="mt-1 flex flex-col items-center">
            <span className="font-headline font-black text-[10px] tracking-tight text-slate-900 uppercase leading-none">VYNESTO</span>
            <span className="text-[5px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">EST 2026</span>
          </div>
        </Link>

        {/* Right Section: Scholar Status */}
        <div className="flex-1 flex items-center justify-end gap-3 md:gap-6">
          {/* Live GPS Lock - High Fidelity display */}
          <div className={cn(
            "flex items-center gap-3 bg-slate-50 border border-slate-100 px-3 md:px-5 py-2.5 rounded-2xl shadow-sm transition-all duration-500",
            location ? "bg-emerald-50/50 border-emerald-100" : ""
          )}>
            {isLocating ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : location ? (
              <MapPin className="h-4 w-4 text-emerald-500 animate-pulse" />
            ) : (
              <MapPin className="h-4 w-4 text-slate-300" />
            )}
            <div className="hidden sm:flex flex-col min-w-[100px]">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">LIVE GPS TELEMETRY</span>
              <span className="text-[10px] font-black text-slate-900 tracking-tighter mt-1">
                {location ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}` : "ACQUIRING NODE..."}
              </span>
            </div>
            {location && (
              <a 
                href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} 
                target="_blank" 
                className="ml-2 p-1.5 bg-white rounded-lg hover:bg-slate-50 text-slate-400 hover:text-primary transition-all shadow-sm"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <button className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-colors hidden md:block">
            <Bell className="h-5 w-5 text-slate-600" />
            <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white" />
          </button>

          {user ? (
            <Link href="/profile" className="flex items-center gap-3 group">
              <div className="hidden lg:block text-right">
                <p className="text-xs font-black text-slate-900 leading-none group-hover:text-primary transition-colors">
                  {studentData?.name || user.displayName || "Scholar"}
                </p>
                <p className="text-[8px] font-black text-primary uppercase tracking-widest mt-1">Verified Node</p>
              </div>
              <Avatar className="h-10 w-10 md:h-11 md:w-11 border-2 border-white shadow-xl group-hover:ring-2 group-hover:ring-primary/20 transition-all cursor-pointer">
                <AvatarImage src={studentData?.avatarUrl || user.photoURL || ""} className="object-cover" />
                <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs uppercase">
                  {(studentData?.name?.[0] || user.displayName?.[0]) || <UserIcon className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link href="/auth">
              <div className="h-11 w-11 md:h-12 md:w-12 rounded-full bg-slate-100 border-2 border-slate-50 flex items-center justify-center hover:bg-primary/10 transition-colors shadow-sm">
                <UserIcon className="h-5 w-5 md:h-6 md:w-6 text-slate-400" />
              </div>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
