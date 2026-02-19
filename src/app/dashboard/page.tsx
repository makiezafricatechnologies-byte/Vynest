
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Wallet, 
  Trophy, 
  Calendar, 
  Clock, 
  Flame, 
  ShoppingBag, 
  ArrowRight, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Loader2,
  ExternalLink,
  Target,
  LocateFixed,
  AlertTriangle,
  MapPin
} from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useState, useEffect, useCallback } from "react";

export default function Dashboard() {
  const { user } = useUser();
  const db = useFirestore();
  
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData, isLoading } = useDoc(studentRef);

  const fetchLocationName = useCallback(async (lat: number, lng: number) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`, {
        headers: {
          'Accept-Language': 'en'
        }
      });
      const data = await response.json();
      const city = data.address.city || data.address.town || data.address.village || data.address.county || "Academic Node";
      setLocationName(city);
    } catch (error) {
      console.error("Geocoding failed", error);
      setLocationName("Unknown Area");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      setIsLocating(true);
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const newCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setLocation(newCoords);
          setIsLocating(false);
          setLocError(null);
          fetchLocationName(newCoords.lat, newCoords.lng);
        },
        (err) => {
          console.warn("GPS Permission Denied or Failed", err);
          setLocError(err.code === 1 ? "PERMISSION_DENIED" : "SYNC_FAILED");
          setIsLocating(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    } else {
      setLocError("HARDWARE_NOT_SUPPORTED");
    }
  }, [fetchLocationName]);

  return (
    <div className="pb-32 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-12 md:space-y-20">
        
        {/* 1. TOP: Live Telemetry Hub */}
        <section className="pt-6">
          <Card className="bg-slate-900 text-white border-none rounded-[3rem] md:rounded-[4.5rem] shadow-2xl overflow-hidden relative group min-h-[450px] md:min-h-[550px]">
            {/* Map Background Node */}
            <div className="absolute inset-0 z-0">
              {location ? (
                <iframe
                  title="Live Tracking Node"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src={`https://maps.google.com/maps?q=${location.lat},${location.lng}&z=16&output=embed`}
                  className="grayscale-[0.6] contrast-[1.2] opacity-40 hover:opacity-60 transition-opacity duration-1000"
                />
              ) : locError ? (
                <div className="w-full h-full bg-slate-800 flex items-center justify-center p-10 text-center">
                  <div className="space-y-6">
                    <div className="w-20 h-20 bg-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mx-auto">
                      <AlertTriangle className="h-10 w-10" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black uppercase tracking-tight">GPS Sync Blocked</h3>
                      <p className="text-slate-400 text-sm max-w-xs mx-auto">Please enable location permissions in your browser nodes to synchronize your 2026 Academic Area.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-slate-800 animate-pulse flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Pinging Satellite Hub...</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            </div>

            {/* Content Node */}
            <CardContent className="p-8 md:p-20 space-y-10 relative z-10 h-full flex flex-col justify-end">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary rounded-2xl shadow-[0_0_30px_rgba(124,58,237,0.5)] animate-pulse">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Live Institutional Tracking</span>
                      <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-none mt-1">
                        {isLocating ? "ACQUIRING..." : location ? "AREA LOCKED" : "OFFLINE"}
                      </h2>
                    </div>
                  </div>
                </div>
                
                {location && (
                  <div className="flex gap-4 w-full md:w-auto">
                    <a href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} target="_blank" className="flex-1 md:flex-none">
                      <Button className="w-full h-16 md:h-20 px-10 rounded-2xl bg-white text-slate-900 font-black text-xs md:text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-2xl flex gap-4">
                        OPEN FULL MAPS <ExternalLink className="h-5 w-5" />
                      </Button>
                    </a>
                    <Button 
                      variant="ghost" 
                      onClick={() => window.location.reload()}
                      className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20"
                    >
                      <LocateFixed className="h-6 w-6 text-white" />
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pt-12 border-t border-white/10">
                <div className="space-y-3">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-primary" /> Precision Telemetry Node
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="text-3xl md:text-5xl font-mono font-black tracking-tighter text-white">
                      {location ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}` : "0.000000, 0.000000"}
                    </p>
                    {locationName && (
                      <p className="text-xl md:text-2xl font-black text-primary uppercase tracking-tighter animate-in fade-in slide-in-from-left-4 duration-1000">
                        {locationName} SYNCED
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-4">
                  <Badge className="bg-emerald-500 text-white border-none px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.4em] flex items-center gap-3 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                    <div className="w-2.5 h-2.5 bg-white rounded-full animate-ping" />
                    SYNC ACTIVE
                  </Badge>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Vynesto Protocol v2.6.4</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2. Financial & Merit Quick-Stats Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <Card className="bg-white border-none rounded-[3rem] md:rounded-[4.5rem] shadow-sm overflow-hidden relative group hover:shadow-2xl transition-all duration-700">
            <CardContent className="p-10 md:p-16 space-y-8 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4 text-slate-400">
                  <div className="p-3 bg-primary/5 rounded-xl">
                    <Wallet className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Liquid Hub Balance</span>
                </div>
                <Badge className="bg-primary text-white border-none font-black text-[10px] px-6 py-2 rounded-xl">KES ACTIVE</Badge>
              </div>
              <div className="space-y-2">
                {isLoading ? (
                  <Loader2 className="h-16 w-16 animate-spin text-primary" />
                ) : (
                  <div className="text-6xl md:text-9xl font-headline font-black tracking-tighter leading-none text-slate-900">
                    KSh {studentData?.walletBalance?.toLocaleString() || "0"}
                  </div>
                )}
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Verified Institutional Digital Assets</p>
              </div>
              <Link href="/wallet" className="inline-flex items-center gap-4 text-primary font-black text-xs md:text-sm uppercase tracking-widest hover:gap-6 transition-all pt-4">
                MANAGE WALLET NODE <ArrowRight className="h-5 w-5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-white border-none rounded-[3rem] md:rounded-[4.5rem] shadow-sm overflow-hidden relative group border-t-[16px] border-amber-400 hover:shadow-2xl transition-all duration-700">
            <CardContent className="p-10 md:p-16 space-y-8 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4 text-slate-400">
                  <div className="p-3 bg-amber-50 rounded-xl">
                    <Trophy className="h-6 w-6 text-amber-500" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Merit Points Sync</span>
                </div>
                <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[10px] px-6 py-2 rounded-xl uppercase tracking-widest">GOLD RANK</Badge>
              </div>
              <div className="space-y-2">
                {isLoading ? (
                  <Loader2 className="h-16 w-16 animate-spin text-amber-500" />
                ) : (
                  <div className="text-6xl md:text-9xl font-headline font-black tracking-tighter leading-none text-slate-900">
                    {studentData?.pointsBalance?.toLocaleString() || "0"} <span className="text-2xl md:text-4xl text-slate-300 font-body uppercase">pts</span>
                  </div>
                )}
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Verified Academic Merit</p>
              </div>
              <Link href="/rewards" className="inline-flex items-center gap-4 text-amber-500 font-black text-xs md:text-sm uppercase tracking-widest hover:gap-6 transition-all pt-4">
                REDEEM MERIT HUB <ArrowRight className="h-5 w-5" />
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* 3. Institutional Events Node */}
        <section className="space-y-10 md:space-y-16">
          <div className="flex justify-between items-end px-2">
             <div className="space-y-3">
               <h3 className="text-4xl md:text-7xl font-headline font-black tracking-tighter text-slate-900 uppercase leading-none">Institutional Sync</h3>
               <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-[0.4em]">Global Academic Network 2026</p>
             </div>
             <Badge variant="outline" className="hidden sm:flex border-slate-200 font-black text-[10px] h-12 px-10 bg-white shadow-sm rounded-full tracking-widest">PORTAL SECURED</Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <Card className="lg:col-span-2 rounded-[3rem] md:rounded-[5rem] border-none bg-white shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all duration-700">
              <div className="md:w-1/2 relative h-80 md:h-auto overflow-hidden">
                <img src="https://picsum.photos/seed/uonevent/1200/1200" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" alt="Event" />
                <div className="absolute top-8 left-8 md:top-12 md:left-12">
                  <Badge className="bg-rose-600 border-none font-black text-xs px-8 py-3 shadow-3xl uppercase tracking-widest rounded-2xl">CRITICAL SYNC</Badge>
                </div>
              </div>
              <CardContent className="md:w-1/2 p-10 md:p-20 flex flex-col justify-center space-y-8 md:space-y-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-[10px] font-black text-primary uppercase tracking-[0.3em]">
                    <Calendar className="h-6 w-6" /> 24 Nov 2026
                  </div>
                  <h4 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] text-slate-900 uppercase">Academic Convergence Hub</h4>
                </div>
                <p className="text-base md:text-lg font-medium text-slate-500 leading-relaxed">Join 5,000 scholars for the ultimate networking session at the Main Campus Hub. Synchronize your future goals with the 2026 Core.</p>
                <Button className="w-full rounded-2xl h-16 md:h-20 bg-slate-900 text-white font-black text-xs md:text-sm uppercase tracking-widest shadow-2xl hover:bg-primary transition-all">Attend Session Hub</Button>
              </CardContent>
            </Card>

            <div className="space-y-8 md:space-y-12">
              <Card className="rounded-[3rem] md:rounded-[5rem] border-none bg-primary text-white p-10 md:p-16 space-y-12 shadow-3xl shadow-primary/20 relative overflow-hidden h-full group">
                <h4 className="font-black text-2xl md:text-3xl flex items-center gap-6 tracking-tight uppercase leading-none">
                  <Clock className="h-8 w-8 text-white/60 animate-pulse" /> SYNC DEADLINES
                </h4>
                <div className="space-y-12 relative z-10">
                  {[
                    { label: "Fee Balance Sync", date: "Dec 01", urgent: true },
                    { label: "Hostel Reporting", date: "Nov 30", urgent: false },
                    { label: "Exam Registration", date: "Dec 15", urgent: false }
                  ].map((d, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/10 pb-8 last:border-0 last:pb-0 group/item">
                      <div className="space-y-2">
                        <p className="font-black text-xl md:text-2xl tracking-tighter uppercase group-hover/item:translate-x-2 transition-transform">{d.label}</p>
                        <p className={`text-[10px] font-black uppercase tracking-[0.3em] ${d.urgent ? 'text-amber-300' : 'opacity-60'}`}>{d.date}</p>
                      </div>
                      <ChevronRight className="h-6 w-6 opacity-40 group-hover/item:opacity-100 transition-all" />
                    </div>
                  ))}
                </div>
                <Zap className="absolute -right-16 -bottom-16 h-64 w-64 text-white opacity-5 rotate-12 group-hover:scale-125 transition-transform duration-1000" />
              </Card>
            </div>
          </div>
        </section>

        {/* 4. Flash Sales Node */}
        <section className="space-y-12 md:space-y-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 px-2">
            <div className="space-y-4">
              <h3 className="text-4xl md:text-7xl font-headline font-black tracking-tighter flex items-center gap-6 uppercase leading-none">
                <Flame className="text-orange-500 h-12 w-12 md:h-16 md:w-16 animate-pulse" /> FLASH DEALS
              </h3>
              <p className="text-slate-400 font-black uppercase text-[10px] md:text-xs tracking-[0.5em] ml-2">Essential Scholar Marketplace Node</p>
            </div>
            <Link href="/shopping" className="w-full md:w-auto">
              <Button variant="outline" className="w-full md:w-auto rounded-2xl h-16 md:h-20 px-16 font-black border-slate-200 hover:bg-slate-50 text-xs uppercase tracking-widest shadow-sm">Explore All Hubs</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12 px-2">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/800/800", category: "Essentials" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/800/800", category: "Wellness" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/800/800", category: "Tech" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/800/800", category: "Study" }
            ].map((prod, i) => (
              <Card key={i} className="border-none rounded-[3rem] md:rounded-[4rem] shadow-sm overflow-hidden group bg-white hover:shadow-3xl transition-all duration-700">
                <div className="aspect-square relative overflow-hidden bg-slate-50">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[1500ms]" />
                  <Badge className="absolute top-6 left-6 md:top-10 md:left-12 bg-rose-500 border-none font-black shadow-3xl px-6 py-2 rounded-2xl text-[10px] md:text-xs uppercase tracking-widest">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <CardContent className="p-8 md:p-14 space-y-8 md:space-y-12">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{prod.category}</p>
                    <h4 className="font-black text-slate-900 text-lg md:text-2xl leading-tight line-clamp-1 uppercase tracking-tighter">{prod.name}</h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl md:text-5xl font-black text-primary tracking-tighter leading-none">KSh {prod.price}</span>
                    <Button size="icon" className="rounded-2xl h-12 w-12 md:h-16 md:w-16 bg-slate-900 text-white hover:bg-primary transition-all shadow-2xl">
                      <ShoppingBag className="h-6 w-6 md:h-8 md:w-8" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 5. Sponsor Sync Highlights */}
        <section className="space-y-12 md:space-y-20 pb-20">
          <div className="flex justify-between items-end px-2">
            <h3 className="text-4xl md:text-7xl font-headline font-black tracking-tighter flex items-center gap-6 uppercase leading-none">
              <ShieldCheck className="h-12 w-12 md:h-16 md:w-16 text-primary" /> Sponsor Synchronization
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 px-2">
            <Card className="rounded-[3rem] md:rounded-[5rem] border-none bg-white p-3 shadow-sm group hover:shadow-3xl transition-all duration-700">
              <div className="relative h-80 md:h-[500px] w-full rounded-[2.5rem] md:rounded-[4.5rem] overflow-hidden">
                <img src="https://picsum.photos/seed/safaricom2026/1600/1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Safaricom" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-10 md:p-20 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-400 mb-4">Institutional Partner Hub</p>
                  <h4 className="text-4xl md:text-7xl font-black tracking-tighter leading-[0.9] uppercase">Safaricom Scholar Bundles</h4>
                  <p className="text-sm md:text-lg font-medium opacity-80 mt-8 leading-relaxed max-w-sm md:max-w-lg">Get 50GB + 2GB daily for academic synchronization nodes at KSh 1,000/mo. Exclusively for 2026 survivors.</p>
                </div>
              </div>
            </Card>
            
            <Card className="rounded-[3rem] md:rounded-[5rem] border-none bg-white p-3 shadow-sm group hover:shadow-3xl transition-all duration-700">
              <div className="relative h-80 md:h-[500px] w-full rounded-[2.5rem] md:rounded-[4.5rem] overflow-hidden">
                <img src="https://picsum.photos/seed/equitybank/1600/1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Equity" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-10 md:p-20 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-400 mb-4">Official Financial Node</p>
                  <h4 className="text-4xl md:text-7xl font-black tracking-tighter leading-[0.9] uppercase">Equity Scholar Loans</h4>
                  <p className="text-sm md:text-lg font-medium opacity-80 mt-8 leading-relaxed max-w-sm md:max-w-lg">Flexible tuition synchronization for verified 2026 academic survivors. Zero interest for the first cycle.</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

      </main>
      <Navbar />
    </div>
  );
}
