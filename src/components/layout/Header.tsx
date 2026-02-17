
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

export function Header() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  // Fetch real-time student profile for the avatar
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
        (err) => {
          console.warn("GPS Access Denied", err);
          setIsLocating(false);
        }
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
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b h-24 flex items-center shadow-sm font-body">
      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between gap-4 md:gap-8">
        
        {/* Left: Vynesto Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="bg-primary text-white w-12 h-12 flex items-center justify-center rounded-2xl shadow-xl text-2xl font-black group-hover:rotate-6 transition-transform duration-300 font-headline">V</div>
          <div className="hidden lg:flex flex-col">
            <span className="font-headline font-black text-2xl tracking-tighter leading-none text-slate-900 uppercase">VYNESTO</span>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">2026 Portal</span>
          </div>
        </Link>

        {/* Center: Smart Search Bar */}
        <div className="flex-1 max-w-2xl mx-auto">
          <form onSubmit={handleSearch} className="relative group flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search marketplace, hubs, or services..." 
                className="w-full h-12 pl-14 pr-4 rounded-2xl bg-slate-50 border-slate-200 focus-visible:ring-primary focus-visible:bg-white transition-all font-bold text-slate-900 shadow-inner"
              />
            </div>
            <Button type="submit" className="h-12 rounded-xl bg-slate-900 hover:bg-primary font-black px-6 hidden sm:flex text-white shadow-lg shadow-slate-200">
              Search
            </Button>
          </form>
        </div>

        {/* Right: GPS Status & Scholar Identity */}
        <div className="flex items-center gap-2 md:gap-6 shrink-0">
          {/* Live GPS Card */}
          <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            {isLocating ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : location ? (
              <MapPin className="h-4 w-4 text-emerald-500" />
            ) : (
              <MapPin className="h-4 w-4 text-slate-300" />
            )}
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">GPS LOCK</span>
              <span className="text-[10px] font-bold text-slate-900">
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "ACQUIRING..."}
              </span>
            </div>
          </div>

          <button className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-colors hidden sm:block">
            <Bell className="h-6 w-6 text-slate-600" />
            <div className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
          </button>

          {user ? (
            <Link href="/profile" className="flex items-center gap-3 pl-2 group">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-black text-slate-900 leading-none group-hover:text-primary transition-colors">
                  {studentData?.name || user.displayName || "Scholar"}
                </p>
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Verified Hub</p>
              </div>
              <Avatar className="h-12 w-12 border-2 border-white shadow-md hover:ring-4 hover:ring-primary/10 transition-all cursor-pointer">
                <AvatarImage src={studentData?.avatarUrl || user.photoURL || ""} className="object-cover" />
                <AvatarFallback className="bg-primary/5 text-primary font-bold uppercase">
                  {(studentData?.name?.[0] || user.displayName?.[0]) || <UserIcon className="h-6 w-6" />}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link href="/auth">
              <Button className="rounded-2xl h-12 px-8 font-black bg-slate-900 text-white flex gap-3 shadow-xl shadow-slate-200 hover:bg-primary transition-all">
                <UserIcon className="h-5 w-5" />
                <span className="hidden sm:inline">Initialize Sync</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
