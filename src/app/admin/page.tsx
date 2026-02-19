
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, MapPin, Clock, AlertTriangle, 
  CheckCircle2, Loader2, Megaphone, Send, Sparkles 
} from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit, addDoc, serverTimestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminPage() {
  const db = useFirestore();
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [eventData, setEventData] = useState({ title: "", description: "" });
  
  const emergencyQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "emergency_requests"), orderBy("timestamp", "desc"), limit(20));
  }, [db]);

  const { data: requests, isLoading } = useCollection(emergencyQuery);

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !eventData.title.trim()) return;
    
    setIsBroadcasting(true);
    try {
      await addDoc(collection(db, "events"), {
        ...eventData,
        timestamp: serverTimestamp(),
        date: "JUST NOW",
        likes: []
      });
      setEventData({ title: "", description: "" });
      toast({ title: "Broadcast Synchronized", description: "Institutional event is now live on all student nodes." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Broadcast node offline." });
    } finally {
      setIsBroadcasting(false);
    }
  };

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-8 md:space-y-12">
        <div className="pt-6 space-y-2">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-slate-900 rounded-xl shadow-xl">
               <ShieldAlert className="h-6 w-6 text-primary animate-pulse" />
             </div>
             <h1 className="text-3xl md:text-5xl font-headline font-black tracking-tighter">Security Hub</h1>
          </div>
          <p className="text-slate-400 font-black uppercase text-[9px] tracking-[0.4em]">Institutional SOS Monitoring Node 2026</p>
        </div>

        <Tabs defaultValue="incidents" className="space-y-8">
          <TabsList className="bg-white/50 backdrop-blur rounded-xl p-1 border shadow-sm w-fit">
            <TabsTrigger value="incidents" className="rounded-lg font-black text-[9px] uppercase tracking-widest px-6">Live Incidents</TabsTrigger>
            <TabsTrigger value="broadcast" className="rounded-lg font-black text-[9px] uppercase tracking-widest px-6">Broadcast Sync</TabsTrigger>
          </TabsList>

          <TabsContent value="incidents" className="space-y-8 md:space-y-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
               <Card className="rounded-[2rem] border-none bg-white p-6 space-y-2 shadow-sm">
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active Alarms</p>
                 <p className="text-4xl font-headline font-black text-rose-600">{requests?.filter(r => r.status === 'active').length || 0}</p>
               </Card>
               <Card className="rounded-[2rem] border-none bg-white p-6 space-y-2 shadow-sm">
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Resolved Today</p>
                 <p className="text-4xl font-headline font-black text-emerald-500">12</p>
               </Card>
               <Card className="rounded-[2rem] border-none bg-slate-900 p-6 space-y-2 shadow-xl">
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest text-slate-500">Avg Response</p>
                 <p className="text-4xl font-headline font-black text-white">4.2<span className="text-sm opacity-40 ml-1">min</span></p>
               </Card>
               <Card className="rounded-[2rem] border-none bg-white p-6 space-y-2 shadow-sm">
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Security Force</p>
                 <p className="text-4xl font-headline font-black text-slate-900">24/7</p>
               </Card>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black tracking-tight uppercase px-2">Live Incident Log</h3>
              {isLoading ? (
                <div className="py-12 flex flex-col items-center justify-center text-slate-300 space-y-4">
                  <Loader2 className="h-8 w-8 animate-spin" />
                  <p className="font-black uppercase tracking-[0.3em] text-[8px]">Synchronizing Incident Node...</p>
                </div>
              ) : requests?.length === 0 ? (
                <div className="bg-white rounded-[2rem] p-12 text-center space-y-4 shadow-sm">
                   <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
                     <CheckCircle2 className="h-8 w-8" />
                   </div>
                   <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px]">All Scholar Hubs are Secure</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {requests?.map((req) => (
                    <Card key={req.id} className={`rounded-[2rem] border-none shadow-sm overflow-hidden transition-all duration-700 ${req.status === 'active' ? 'bg-rose-50 border-l-8 border-rose-500' : 'bg-white opacity-60'}`}>
                      <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                          <div className={`p-4 rounded-2xl shadow-inner ${req.status === 'active' ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                            <AlertTriangle className="h-6 w-6" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-3">
                              <h4 className="text-xl font-black text-slate-900 tracking-tight">{req.studentName}</h4>
                              <Badge className={`${req.status === 'active' ? 'bg-rose-600' : 'bg-slate-400'} border-none font-black text-[8px] px-2 py-1 uppercase tracking-widest`}>
                                {req.status}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                              <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-primary" /> {req.location?.lat.toFixed(4)}, {req.location?.lng.toFixed(4)}</span>
                              <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {new Date(req.timestamp).toLocaleTimeString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 w-full md:w-auto">
                          <a href={`https://www.google.com/maps?q=${req.location?.lat},${req.location?.lng}`} target="_blank" className="flex-1">
                            <Button className="w-full h-12 px-6 rounded-xl bg-slate-900 text-white font-black text-xs hover:bg-primary transition-all shadow-lg uppercase tracking-widest">
                              INTERCEPT
                            </Button>
                          </a>
                          <Button variant="outline" className="h-12 px-6 rounded-xl border-slate-200 text-slate-600 font-black text-xs hover:bg-slate-50 uppercase tracking-widest">
                            DETAILS
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="broadcast">
            <Card className="rounded-[2.5rem] border-none bg-white p-8 md:p-10 shadow-sm max-w-xl mx-auto space-y-8">
              <div className="space-y-2">
                <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                  <Megaphone className="h-6 w-6 text-primary" /> Broadcast Sync
                </h3>
                <p className="text-slate-400 text-xs font-medium">Post institutional alerts directly to the scholar ecosystem.</p>
              </div>

              <form onSubmit={handleBroadcast} className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 ml-1">Event Title Node</p>
                  <Input 
                    value={eventData.title}
                    onChange={e => setEventData({...eventData, title: e.target.value})}
                    placeholder="e.g. Faculty Sports Convergence" 
                    className="h-12 rounded-xl bg-slate-50 border-none shadow-inner font-bold text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 ml-1">Description Hub</p>
                  <Textarea 
                    value={eventData.description}
                    onChange={e => setEventData({...eventData, description: e.target.value})}
                    placeholder="Provide synchronization details..." 
                    className="min-h-[120px] rounded-2xl bg-slate-50 border-none shadow-inner p-6 text-sm font-medium"
                  />
                </div>
                <Button 
                  disabled={isBroadcasting || !eventData.title.trim()}
                  className="w-full h-14 rounded-2xl bg-slate-900 text-white font-black text-xs tracking-widest uppercase shadow-xl hover:bg-primary transition-all flex gap-3 items-center justify-center"
                >
                  {isBroadcasting ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Send className="h-5 w-5 text-primary" /> INITIALIZE BROADCAST</>}
                </Button>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Navbar />
    </div>
  );
}
