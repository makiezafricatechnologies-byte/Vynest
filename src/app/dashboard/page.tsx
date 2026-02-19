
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
  Megaphone,
  Star,
  ChevronRight,
  ShieldCheck,
  Zap,
  Loader2,
  MapPin,
  Map,
  ExternalLink,
  Target
} from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const { user } = useUser();
  const db = useFirestore();
  
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData, isLoading } = useDoc(studentRef);

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      setIsLocating(true);
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLocating(false);
        },
        (err) => {
          console.warn("GPS Permission Denied or Failed", err);
          setIsLocating(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  return (
    <div className="pb-32 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-12 md:space-y-20">
        
        {/* 1. TOP: Live Telemetry & Identity Hub */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          {/* High-Fidelity Location Node */}
          <Card className="lg:col-span-7 bg-slate-900 text-white border-none rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl overflow-hidden relative group min-h-[350px]">
            <div className="absolute inset-0 z-0">
              {location ? (
                <iframe
                  title="Live Tracking Node"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src={`https://maps.google.com/maps?q=${location.lat},${location.lng}&z=16&output=embed`}
                  className="grayscale-[0.8] contrast-[1.2] opacity-30 hover:opacity-50 transition-opacity duration-1000"
                />
              ) : (
                <div className="w-full h-full bg-slate-800 animate-pulse" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            </div>

            <CardContent className="p-8 md:p-14 space-y-8 relative z-10 h-full flex flex-col justify-end">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary rounded-lg shadow-lg">
                      <Target className="h-5 w-5 text-white animate-pulse" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Live Area Hub 2026</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter leading-none">
                    {isLocating ? "Acquiring Sync..." : location ? "Area Locked" : "Initializing GPS..."}
                  </h2>
                </div>
                {location && (
                  <a href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} target="_blank">
                    <Button variant="ghost" size="icon" className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20">
                      <ExternalLink className="h-6 w-6 text-white" />
                    </Button>
                  </a>
                )}
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-10 border-t border-white/10">
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Precision Coordinates</p>
                  <p className="text-2xl font-mono font-black tracking-widest">
                    {location ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}` : "0.000000, 0.000000"}
                  </p>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-6 py-2 rounded-full font-black text-[9px] uppercase tracking-[0.3em] flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                  TRANSMITTING
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats Column */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-8">
            <Card className="bg-white border-none rounded-[2.5rem] md:rounded-[3.5rem] shadow-sm overflow-hidden relative group flex flex-col justify-center">
              <CardContent className="p-8 md:p-14 space-y-6 relative z-10">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3 text-slate-400">
                    <Wallet className="h-5 w-5 text-primary" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Liquid Hub Balance</span>
                  </div>
                  <Badge className="bg-primary border-none font-black text-[10px] px-4 py-1">KES ACTIVE</Badge>
                </div>
                <div className="space-y-1">
                  {isLoading ? (
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  ) : (
                    <div className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-none">
                      KSh {studentData?.walletBalance?.toLocaleString() || "0"}
                    </div>
                  )}
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Verified Digital Assets</p>
                </div>
                <Link href="/wallet" className="inline-flex items-center gap-3 text-primary font-black text-xs uppercase tracking-widest hover:gap-5 transition-all">
                  Manage Wallet <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-white border-none rounded-[2.5rem] md:rounded-[3.5rem] shadow-sm overflow-hidden relative group flex flex-col justify-center border-t-8 border-amber-400">
              <CardContent className="p-8 md:p-14 space-y-6 relative z-10">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3 text-slate-400">
                    <Trophy className="h-5 w-5 text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Merit Points Sync</span>
                  </div>
                  <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[10px] px-4 py-1 uppercase tracking-widest">GOLD RANK</Badge>
                </div>
                <div className="space-y-1">
                  {isLoading ? (
                    <Loader2 className="h-12 w-12 animate-spin text-amber-500" />
                  ) : (
                    <div className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-none">
                      {studentData?.pointsBalance?.toLocaleString() || "0"} <span className="text-lg text-slate-300 font-body uppercase">pts</span>
                    </div>
                  )}
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Institutional Merit Reward</p>
                </div>
                <Link href="/rewards" className="inline-flex items-center gap-3 text-amber-500 font-black text-xs uppercase tracking-widest hover:gap-5 transition-all">
                  Redeem Merit <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 2. Institutional Node: Events & Deadlines */}
        <section className="space-y-8 md:space-y-12">
          <div className="flex justify-between items-end px-2">
             <div className="space-y-2">
               <h3 className="text-3xl md:text-5xl font-headline font-black tracking-tighter text-slate-900 uppercase">Institutional Sync</h3>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Academic Node 2026</p>
             </div>
             <Badge variant="outline" className="hidden sm:flex border-slate-200 font-black text-[10px] h-10 px-8 bg-white shadow-sm rounded-full">PORTAL ACTIVE</Badge>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <Card className="lg:col-span-2 rounded-[2.5rem] md:rounded-[4rem] border-none bg-white shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all duration-700">
              <div className="md:w-1/2 relative h-64 md:h-auto">
                <img src="https://picsum.photos/seed/uonevent/800/800" className="w-full h-full object-cover" alt="Event" />
                <div className="absolute top-6 left-6 md:top-10 md:left-10">
                  <Badge className="bg-rose-600 border-none font-black text-[10px] px-6 py-2 shadow-2xl uppercase tracking-widest">CRITICAL SYNC</Badge>
                </div>
              </div>
              <CardContent className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center space-y-6 md:space-y-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                    <Calendar className="h-5 w-5" /> 24 Nov 2026
                  </div>
                  <h4 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-slate-900">Academic Convergence Hub</h4>
                </div>
                <p className="text-sm md:text-base font-medium text-slate-500 leading-relaxed">Join 5,000 scholars for the ultimate networking session at the Main Campus Hub. Synchronize your future goals.</p>
                <Button className="w-full rounded-2xl h-14 md:h-16 bg-slate-900 text-white font-black text-xs md:text-sm uppercase tracking-widest shadow-xl hover:bg-primary transition-all">Attend Session</Button>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="rounded-[2.5rem] md:rounded-[4rem] border-none bg-primary text-white p-8 md:p-12 space-y-10 shadow-2xl shadow-primary/20 relative overflow-hidden h-full">
                <h4 className="font-black text-xl md:text-2xl flex items-center gap-4 tracking-tight"><Clock className="h-6 w-6 text-white/60" /> SYNC DEADLINES</h4>
                <div className="space-y-10 relative z-10">
                  {[
                    { label: "Fee Balance Sync", date: "Dec 01", urgent: true },
                    { label: "Hostel Reporting", date: "Nov 30", urgent: false },
                    { label: "Exam Registration", date: "Dec 15", urgent: false }
                  ].map((d, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/10 pb-6 last:border-0 last:pb-0">
                      <div>
                        <p className="font-black text-lg tracking-tight">{d.label}</p>
                        <p className={`text-[10px] font-black uppercase mt-1 tracking-widest ${d.urgent ? 'text-amber-300' : 'opacity-60'}`}>{d.date}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 opacity-40" />
                    </div>
                  ))}
                </div>
                <Zap className="absolute -right-10 -bottom-10 h-48 w-48 text-white opacity-5" />
              </Card>
            </div>
          </div>
        </section>

        {/* 3. Flash Sales Synchronizations */}
        <section className="space-y-10 md:space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 px-2">
            <div className="space-y-3">
              <h3 className="text-3xl md:text-5xl font-headline font-black tracking-tighter flex items-center gap-4 uppercase">
                <Flame className="text-orange-500 h-10 w-10 md:h-12 md:w-12 animate-pulse" /> FLASH DEALS
              </h3>
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.3em]">Scholar Essential Marketplace Node</p>
            </div>
            <Link href="/shopping" className="w-full md:w-auto">
              <Button variant="outline" className="w-full md:w-auto rounded-2xl h-14 md:h-16 px-12 font-black border-slate-200 hover:bg-slate-50 text-xs uppercase tracking-widest shadow-sm">Explore All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600", category: "Essentials" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600", category: "Wellness" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600", category: "Tech" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600", category: "Study" }
            ].map((prod, i) => (
              <Card key={i} className="border-none rounded-[2rem] md:rounded-[3rem] shadow-sm overflow-hidden group bg-white hover:shadow-2xl transition-all duration-700">
                <div className="aspect-square relative overflow-hidden bg-slate-50">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[1500ms]" />
                  <Badge className="absolute top-4 left-4 md:top-6 md:left-6 bg-rose-500 border-none font-black shadow-2xl px-4 py-1.5 rounded-xl">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <CardContent className="p-6 md:p-10 space-y-6 md:space-y-8">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{prod.category}</p>
                    <h4 className="font-black text-slate-900 text-sm md:text-lg leading-tight line-clamp-1">{prod.name}</h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl md:text-3xl font-black text-primary tracking-tighter">KSh {prod.price}</span>
                    <Button size="icon" className="rounded-2xl h-10 w-10 md:h-14 md:w-14 bg-slate-900 text-white hover:bg-primary transition-all shadow-xl">
                      <ShoppingBag className="h-5 w-5 md:h-6 md:w-6" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Sponsor Synchronization Highlights */}
        <section className="space-y-10 md:space-y-16 pb-16">
          <div className="flex justify-between items-end px-2">
            <h3 className="text-3xl md:text-5xl font-headline font-black tracking-tighter flex items-center gap-4 uppercase">
              <ShieldCheck className="h-8 w-8 md:h-12 md:w-12 text-primary" /> Sponsor Synchronization
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <Card className="rounded-[2.5rem] md:rounded-[4.5rem] border-none bg-white p-2 shadow-sm group hover:shadow-2xl transition-all duration-700">
              <div className="relative h-64 md:h-96 w-full rounded-[2.25rem] md:rounded-[4rem] overflow-hidden">
                <img src="https://picsum.photos/seed/safpromo/1200/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Safaricom" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-8 md:p-14 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400 mb-2">Institutional Partner Hub</p>
                  <h4 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight">Safaricom Scholar Bundles</h4>
                  <p className="text-xs md:text-base font-medium opacity-80 mt-4 leading-relaxed max-w-sm md:max-w-md">Get 50GB + 2GB daily for academic synchronization nodes at KSh 1,000/mo.</p>
                </div>
              </div>
            </Card>
            
            <Card className="rounded-[2.5rem] md:rounded-[4.5rem] border-none bg-white p-2 shadow-sm group hover:shadow-2xl transition-all duration-700">
              <div className="relative h-64 md:h-96 w-full rounded-[2.25rem] md:rounded-[4rem] overflow-hidden">
                <img src="https://picsum.photos/seed/equitybank/1200/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Equity" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-8 md:p-14 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-400 mb-2">Official Financial Node</p>
                  <h4 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight">Equity Scholar Loans</h4>
                  <p className="text-xs md:text-base font-medium opacity-80 mt-4 leading-relaxed max-w-sm md:max-w-md">Flexible tuition synchronization for verified 2026 academic survivors.</p>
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
