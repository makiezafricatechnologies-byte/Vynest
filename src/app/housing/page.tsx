
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, MapPin, Star, Wifi, Shield, SlidersHorizontal, 
  ClipboardCheck, Trash2, Zap, GraduationCap, Navigation,
  Clock, CheckCircle2, Video, Loader2, ShieldCheck
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { doc, collection, query, where, orderBy } from "firebase/firestore";

const INSTITUTION_NODES = [
  { name: "University of Nairobi", lat: -1.2801, lng: 36.8163 },
  { name: "Kenyatta University", lat: -1.1811, lng: 36.9275 },
  { name: "JKUAT", lat: -1.0912, lng: 37.0117 }
];

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export default function HousingPage() {
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  
  const [checklist, setChecklist] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  const propertiesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "properties"), where("verificationStatus", "==", "verified"));
  }, [db]);

  const { data: remoteProperties, isLoading } = useCollection(propertiesQuery);

  const filteredProperties = useMemo(() => {
    if (!remoteProperties) return [];
    let list = [...remoteProperties];
    
    if (studentData?.institution) {
      list = list.sort((a, b) => {
        if (a.institutionPartner === studentData.institution && b.institutionPartner !== studentData.institution) return -1;
        if (a.institutionPartner !== studentData.institution && b.institutionPartner === studentData.institution) return 1;
        return 0;
      });
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.institutionPartner?.toLowerCase().includes(q)
      );
    }

    return list;
  }, [remoteProperties, studentData, searchQuery]);

  const handleEscrowPayment = (prop: any) => {
    const escrowAmount = prop.price * 0.2;
    router.push(`/checkout?type=housing&id=${prop.id}&amount=${escrowAmount}&name=${encodeURIComponent(prop.title)}`);
  };

  return (
    <div className="pb-32 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-10 space-y-10">
        <div className="space-y-8 pt-6">
          <div className="flex justify-between items-end gap-6">
            <div className="space-y-3">
              <h2 className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase leading-none">Housing Hub</h2>
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em]">Verified Scholar Residences 2026</p>
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="relative h-16 w-16 md:h-20 md:w-20 rounded-3xl bg-white border-none shadow-2xl">
                  <ClipboardCheck className="h-8 w-8 text-primary" />
                  {checklist.length > 0 && <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-7 h-7 rounded-full flex items-center justify-center font-black border-4 border-white">{checklist.length}</span>}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md bg-white rounded-l-[3rem] p-10">
                <SheetHeader><SheetTitle className="text-2xl font-black uppercase tracking-tight">Sync Checklist</SheetTitle></SheetHeader>
                <div className="mt-10 space-y-6">
                  {checklist.length === 0 ? (
                    <div className="text-center py-20 opacity-20"><ClipboardCheck className="h-16 w-16 mx-auto mb-4" /><p className="font-black text-[10px] uppercase">Node Empty</p></div>
                  ) : checklist.map(item => (
                    <div key={item.id} className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between border">
                      <div className="flex items-center gap-4">
                        <img src={item.images[0]} className="w-12 h-12 rounded-xl object-cover" />
                        <span className="font-black text-xs uppercase">{item.title}</span>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setChecklist(prev => prev.filter(x => x.id !== item.id))}><Trash2 className="h-4 w-4 text-slate-300" /></Button>
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="relative flex-1">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-300" />
            <Input 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search location, hub, or institution..." 
              className="pl-16 h-16 md:h-20 rounded-3xl bg-white border-none shadow-sm text-lg font-bold" 
            />
          </div>
        </div>

        {/* Listings */}
        {isLoading ? (
          <div className="py-24 flex flex-col items-center gap-4 text-slate-200">
            <Loader2 className="h-12 w-12 animate-spin text-primary opacity-20" />
            <p className="font-black text-[10px] uppercase tracking-[0.5em]">Synchronizing Asset Nodes...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {filteredProperties.map((prop) => {
              const instNode = INSTITUTION_NODES.find(n => n.name === prop.institutionPartner);
              const distance = (prop.location && instNode) ? calculateDistance(prop.location.lat, prop.location.lng, instNode.lat, instNode.lng) : 0;
              const walkTime = Math.round((distance / 5) * 60);
              const driveTime = Math.round((distance / 30) * 60);

              return (
                <Card key={prop.id} className="overflow-hidden border-none shadow-sm group bg-white rounded-[3rem] hover:shadow-3xl transition-all duration-700">
                  <div className="relative h-72 overflow-hidden">
                    <img src={prop.images?.[0]} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute top-6 left-6 flex flex-col gap-3">
                      <Badge className="bg-emerald-500 text-white border-none font-black px-4 py-1.5 shadow-2xl rounded-xl text-[9px] uppercase tracking-widest flex gap-2">
                        <ShieldCheck className="h-3 w-3" /> VERIFIED ASSET
                      </Badge>
                      {prop.isPromoted && (
                        <Badge className="bg-primary text-white border-none font-black px-4 py-1.5 shadow-2xl rounded-xl text-[9px] uppercase tracking-widest animate-pulse">
                          <Zap className="h-3 w-3 fill-current" /> TOP CHOICE
                        </Badge>
                      )}
                    </div>
                    <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-4 py-2 rounded-xl flex items-center gap-2 shadow-2xl">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-black">4.8</span>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="bg-slate-900/90 text-white p-4 backdrop-blur-xl rounded-2xl flex justify-between items-center shadow-3xl">
                        <div>
                          <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Rent Node</p>
                          <p className="text-xl font-headline font-black">KSh {prop.price.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Security Hub</p>
                          <p className="text-xs font-bold text-emerald-400">KSh {prop.deposit.toLocaleString()} DEP</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-8 space-y-8">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">{prop.title}</h3>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                        <GraduationCap className="h-4 w-4 text-primary" /> {prop.institutionPartner}
                      </div>
                    </div>

                    {/* Telemetry Nodes */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase flex items-center gap-1.5">
                          <Navigation className="h-3 w-3" /> Distance
                        </p>
                        <p className="text-sm font-black text-slate-900">{distance.toFixed(1)} km</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase flex items-center gap-1.5">
                          <Clock className="h-3 w-3" /> Walk Sync
                        </p>
                        <p className="text-sm font-black text-slate-900">{walkTime} min</p>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      {prop.amenities?.slice(0, 4).map(a => (
                        <Badge key={a} variant="outline" className="border-slate-100 text-[8px] font-black uppercase px-3 py-1 bg-slate-50 text-slate-400">{a}</Badge>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Button onClick={() => handleEscrowPayment(prop)} className="flex-1 rounded-2xl h-14 font-black text-xs uppercase bg-slate-900 shadow-xl hover:bg-primary transition-all">
                        BOOK HUB
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => setChecklist(p => [...p, prop])} className="h-14 w-14 rounded-2xl border-slate-200">
                        <ClipboardCheck className="h-6 w-6" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
      <Navbar />
    </div>
  );
}
