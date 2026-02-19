
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, MapPin, Clock, Phone, AlertTriangle, CheckCircle2, Search, Loader2 } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  const db = useFirestore();
  
  const emergencyQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "emergency_requests"), orderBy("timestamp", "desc"), limit(20));
  }, [db]);

  const { data: requests, isLoading } = useCollection(emergencyQuery);

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3">
          <div className="flex items-center gap-4">
             <div className="p-4 bg-slate-900 rounded-2xl shadow-xl">
               <ShieldAlert className="h-8 w-8 text-primary animate-pulse" />
             </div>
             <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Campus Security Hub</h1>
          </div>
          <p className="text-slate-400 font-black uppercase text-xs tracking-[0.4em]">Institutional SOS Monitoring Node 2026</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <Card className="rounded-[2.5rem] border-none bg-white p-8 space-y-4 shadow-sm">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Alarms</p>
             <p className="text-6xl font-headline font-black text-rose-600">{requests?.filter(r => r.status === 'active').length || 0}</p>
           </Card>
           <Card className="rounded-[2.5rem] border-none bg-white p-8 space-y-4 shadow-sm">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resolved Today</p>
             <p className="text-6xl font-headline font-black text-emerald-500">12</p>
           </Card>
           <Card className="rounded-[2.5rem] border-none bg-slate-900 p-8 space-y-4 shadow-xl">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Response</p>
             <p className="text-6xl font-headline font-black text-white">4.2<span className="text-xl opacity-40 ml-2">min</span></p>
           </Card>
           <Card className="rounded-[2.5rem] border-none bg-white p-8 space-y-4 shadow-sm">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Security Force</p>
             <p className="text-6xl font-headline font-black text-slate-900">24/7</p>
           </Card>
        </div>

        <div className="space-y-8">
          <h3 className="text-3xl font-black tracking-tight uppercase px-2">Live Incident Log</h3>
          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-slate-300 space-y-4">
              <Loader2 className="h-12 w-12 animate-spin" />
              <p className="font-black uppercase tracking-[0.3em] text-xs">Synchronizing Incident Node...</p>
            </div>
          ) : requests?.length === 0 ? (
            <div className="bg-white rounded-[3rem] p-24 text-center space-y-6 shadow-sm">
               <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
                 <CheckCircle2 className="h-12 w-12" />
               </div>
               <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-xs">All Scholar Hubs are Secure</p>
            </div>
          ) : (
            <div className="space-y-6">
              {requests?.map((req) => (
                <Card key={req.id} className={`rounded-[3rem] border-none shadow-sm overflow-hidden transition-all duration-700 ${req.status === 'active' ? 'bg-rose-50 border-l-[16px] border-rose-500' : 'bg-white opacity-60'}`}>
                  <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex items-center gap-8">
                      <div className={`p-8 rounded-[2rem] shadow-inner ${req.status === 'active' ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                        <AlertTriangle className="h-10 w-10" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <h4 className="text-3xl font-black text-slate-900 tracking-tight">{req.studentName}</h4>
                          <Badge className={`${req.status === 'active' ? 'bg-rose-600' : 'bg-slate-400'} border-none font-black text-[9px] px-4 py-1.5 uppercase tracking-widest`}>
                            {req.status}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-6 text-xs font-black text-slate-400 uppercase tracking-widest">
                          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {req.location?.lat.toFixed(6)}, {req.location?.lng.toFixed(6)}</span>
                          <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {new Date(req.timestamp).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <a href={`https://www.google.com/maps?q=${req.location?.lat},${req.location?.lng}`} target="_blank">
                        <Button className="h-16 px-10 rounded-2xl bg-slate-900 text-white font-black hover:bg-primary transition-all shadow-xl">
                          INTERCEPT
                        </Button>
                      </a>
                      <Button variant="outline" className="h-16 px-10 rounded-2xl border-slate-200 text-slate-600 font-black hover:bg-slate-50">
                        DETAILS
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
