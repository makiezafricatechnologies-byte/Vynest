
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
  MapPin,
  BellRing,
  Heart
} from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from "@/firebase";
import { doc, query, collection, orderBy, limit } from "firebase/firestore";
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

  const eventsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "events"), orderBy("timestamp", "desc"), limit(3));
  }, [db]);
  const { data: events } = useCollection(eventsQuery);

  const fetchLocationName = useCallback(async (lat: number, lng: number) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`, {
        headers: { 'Accept-Language': 'en' }
      });
      const data = await response.json();
      const city = data.address.city || data.address.town || data.address.village || data.address.county || "Academic Node";
      setLocationName(city);
    } catch (error) {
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
          setLocError(err.code === 1 ? "PERMISSION_DENIED" : "SYNC_FAILED");
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [fetchLocationName]);

  return (
    <div className="pb-32 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-12 md:space-y-20">
        
        {/* 1. TOP: Live Telemetry Hub */}
        <section className="pt-6">
          <Card className="bg-slate-900 text-white border-none rounded-[3rem] md:rounded-[4.5rem] shadow-2xl overflow-hidden relative group min-h-[450px] md:min-h-[550px]">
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
                    <Button variant="ghost" onClick={() => window.location.reload()} className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20">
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
                    <div className="w-2.5 h-2.5 bg-white rounded-full animate-ping" /> SYNC ACTIVE
                  </Badge>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Vynesto Protocol v2.6.4</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2. Institutional Announcements Node */}
        <section className="space-y-10">
          <div className="flex justify-between items-end px-2">
            <div className="space-y-2">
              <h3 className="text-3xl md:text-5xl font-headline font-black tracking-tighter uppercase leading-none">Institutional Sync</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Official Broadcast Node 2026</p>
            </div>
            <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] h-8 px-6 uppercase tracking-widest">3 New Alerts</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(events && events.length > 0 ? events : [
              { id: 'e1', title: 'Campus Election Node', description: 'Institutional delegates synchronization starting Dec 05.', date: 'Today' },
              { id: 'e2', title: 'Fee Portal Maintenance', description: 'System telemetry offline for updates from 02:00 AM.', date: 'Tomorrow' },
              { id: 'e3', title: 'Sports Convergence Hub', description: 'Main stadium host for internal faculty games.', date: 'Dec 10' }
            ]).map((ev: any) => (
              <Card key={ev.id} className="rounded-[2.5rem] border-none bg-white p-8 shadow-sm hover:shadow-2xl transition-all duration-500 group">
                <CardContent className="p-0 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="p-4 bg-primary/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <BellRing className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{ev.date || 'SCHEDULED'}</span>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-black tracking-tight leading-tight uppercase">{ev.title}</h4>
                    <p className="text-sm text-slate-500 font-medium line-clamp-2">{ev.description}</p>
                  </div>
                  <div className="pt-4 flex items-center gap-6">
                    <button className="flex items-center gap-2 text-slate-400 hover:text-rose-500 transition-colors">
                      <Heart className="h-4 w-4" /> <span className="text-[10px] font-black uppercase">Like Node</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
                      <ChevronRight className="h-4 w-4" /> <span className="text-[10px] font-black uppercase">Details</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 3. Financial & Merit Quick-Stats Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <Card className="bg-white border-none rounded-[3rem] md:rounded-[4.5rem] shadow-sm overflow-hidden relative group hover:shadow-2xl transition-all duration-700">
            <CardContent className="p-10 md:p-16 space-y-8 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4 text-slate-400">
                  <div className="p-3 bg-primary/5 rounded-xl"><Wallet className="h-6 w-6 text-primary" /></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Liquid Hub Balance</span>
                </div>
                <Badge className="bg-primary text-white border-none font-black text-[10px] px-6 py-2 rounded-xl">KES ACTIVE</Badge>
              </div>
              <div className="space-y-2">
                {isLoading ? <Loader2 className="h-16 w-16 animate-spin text-primary" /> : (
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
                  <div className="p-3 bg-amber-50 rounded-xl"><Trophy className="h-6 w-6 text-amber-500" /></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Merit Points Sync</span>
                </div>
                <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[10px] px-6 py-2 rounded-xl uppercase tracking-widest">GOLD RANK</Badge>
              </div>
              <div className="space-y-2">
                {isLoading ? <Loader2 className="h-16 w-16 animate-spin text-amber-500" /> : (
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
      </main>
      <Navbar />
    </div>
  );
}
