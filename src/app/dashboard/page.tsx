"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Wallet, 
  Trophy, 
  ArrowRight, 
  ChevronRight,
  Target,
  LocateFixed,
  MapPin,
  BellRing,
  Heart,
  Loader2,
  ExternalLink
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
          fetchLocationName(newCoords.lat, newCoords.lng);
        },
        () => setIsLocating(false),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [fetchLocationName]);

  return (
    <div className="bg-slate-50/50 min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-6 space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-32">
        
        {/* Live Telemetry Node */}
        <section>
          <Card className="bg-slate-900 text-white border-none rounded-3xl shadow-xl overflow-hidden relative group min-h-[250px] md:min-h-[350px]">
            <div className="absolute inset-0 z-0">
              {location ? (
                <iframe
                  title="Live Tracking"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src={`https://maps.google.com/maps?q=${location.lat},${location.lng}&z=16&output=embed`}
                  className="grayscale-[0.4] opacity-40 hover:opacity-50 transition-opacity duration-700"
                />
              ) : (
                <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            </div>

            <CardContent className="p-6 md:p-8 space-y-4 relative z-10 h-full flex flex-col justify-end">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-primary rounded shadow-lg animate-pulse">
                      <Target className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">Live GPS Sync</span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black tracking-tighter">
                    {isLocating ? "ACQUIRING..." : locationName ? locationName : "OFFLINE"}
                  </h2>
                </div>
                
                {location && (
                  <div className="flex gap-2 w-full md:w-auto">
                    <a href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} target="_blank" className="flex-1">
                      <Button size="sm" className="w-full h-10 px-4 rounded-xl bg-white text-slate-900 font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                        FULL MAPS <ExternalLink className="h-3 w-3 ml-2" />
                      </Button>
                    </a>
                    <Button variant="ghost" size="sm" onClick={() => window.location.reload()} className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10">
                      <LocateFixed className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-4 border-t border-white/10">
                <div className="space-y-0.5">
                  <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <MapPin className="h-2.5 w-2.5 text-primary" /> precision telemetry
                  </p>
                  <p className="text-base md:text-xl font-mono font-black text-white">
                    {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "0.0000, 0.0000"}
                  </p>
                </div>
                <Badge className="bg-emerald-500 text-white border-none px-3 py-1 rounded-full font-black text-[8px] uppercase tracking-[0.1em] w-fit">
                  SYNC ACTIVE
                </Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Financial Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Card className="smart-card p-6 md:p-8 space-y-4 relative overflow-hidden">
            <div className="flex justify-between items-center relative z-10">
              <div className="flex items-center gap-2 text-slate-400">
                <div className="p-1.5 bg-primary/5 rounded"><Wallet className="h-3.5 w-3.5 text-primary" /></div>
                <span className="text-[8px] font-black uppercase tracking-[0.2em]">Liquid Hub</span>
              </div>
              <Badge className="bg-primary text-white border-none font-black text-[8px] px-2 h-5">KES ACTIVE</Badge>
            </div>
            <div className="relative z-10">
              {isLoading ? <Loader2 className="h-8 w-8 animate-spin text-primary" /> : (
                <div className="text-3xl md:text-5xl font-black tracking-tighter text-slate-900">
                  KSh {studentData?.walletBalance?.toLocaleString() || "0"}
                </div>
              )}
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Verified Assets</p>
            </div>
            <Link href="/wallet" className="inline-flex items-center gap-2 text-primary font-black text-[9px] uppercase tracking-widest hover:gap-3 transition-all relative z-10">
              MANAGE HUB <ArrowRight className="h-3 w-3" />
            </Link>
          </Card>

          <Card className="smart-card p-6 md:p-8 space-y-4 relative overflow-hidden border-t-4 border-amber-400">
            <div className="flex justify-between items-center relative z-10">
              <div className="flex items-center gap-2 text-slate-400">
                <div className="p-1.5 bg-amber-50 rounded"><Trophy className="h-3.5 w-3.5 text-amber-500" /></div>
                <span className="text-[8px] font-black uppercase tracking-[0.2em]">Merit Sync</span>
              </div>
              <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[8px] px-2 h-5">GOLD RANK</Badge>
            </div>
            <div className="relative z-10">
              {isLoading ? <Loader2 className="h-8 w-8 animate-spin text-amber-500" /> : (
                <div className="text-3xl md:text-5xl font-black tracking-tighter text-slate-900">
                  {studentData?.pointsBalance?.toLocaleString() || "0"} <span className="text-lg text-slate-300 font-body">PTS</span>
                </div>
              )}
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Verified Academic Merit</p>
            </div>
            <Link href="/rewards" className="inline-flex items-center gap-2 text-amber-500 font-black text-[9px] uppercase tracking-widest hover:gap-3 transition-all relative z-10">
              REDEEM MERIT <ArrowRight className="h-3 w-3" />
            </Link>
          </Card>
        </section>

        {/* Institutional Sync Node */}
        <section className="space-y-4">
          <div className="flex justify-between items-end px-1">
            <div className="space-y-0.5">
              <h3 className="text-xl md:text-2xl uppercase tracking-tighter">Institutional Alerts</h3>
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">Official Broadcast 2026</p>
            </div>
            <Badge variant="outline" className="text-[8px] font-black px-2 h-5">LIVE SYNC</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(events && events.length > 0 ? events : [
              { id: 'e1', title: 'Campus Election Node', description: 'Institutional delegates sync starts Dec 05.', date: 'TODAY' },
              { id: 'e2', title: 'Fee Portal Update', description: 'System telemetry offline for maintenance.', date: 'TOMORROW' },
              { id: 'e3', title: 'Sports Convergence', description: 'Main stadium host for faculty games.', date: 'DEC 10' }
            ]).map((ev: any) => (
              <Card key={ev.id} className="smart-card p-5 space-y-3 group hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-primary/5 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <BellRing className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">{ev.date}</span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-black leading-tight uppercase tracking-tight">{ev.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-2 leading-relaxed">{ev.description}</p>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button className="flex items-center gap-1.5 text-slate-400 hover:text-rose-500 transition-colors">
                    <Heart className="h-3 w-3" /> <span className="text-[8px] font-black uppercase">LIKE</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-colors ml-auto">
                    <ChevronRight className="h-3 w-3" /> <span className="text-[8px] font-black uppercase">DETAILS</span>
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
