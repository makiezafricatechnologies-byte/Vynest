
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Clock, Zap, Star, Search, Filter, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, updateDoc, increment } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

const GIGS = [
  { id: "1", title: "Tech Tutor: Python Basics", reward: 2500, points: 200, time: "2 hours", category: "Academic" },
  { id: "2", title: "Campus Delivery Node", reward: 800, points: 50, time: "1 hour", category: "Logistics" },
  { id: "3", title: "Event Photography Hub", reward: 5000, points: 300, time: "4 hours", category: "Creative" },
  { id: "4", title: "Code Debugging Protocol", reward: 3000, points: 250, time: "3 hours", category: "Tech" },
];

export default function GigsPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleClaimGig = async (gig: typeof GIGS[0]) => {
    if (!user || !db) {
      toast({ title: "Auth Required", description: "Sync your scholar identity to claim gigs.", variant: "destructive" });
      return;
    }

    setProcessingId(gig.id);
    try {
      const studentRef = doc(db, "students", user.uid);
      await updateDoc(studentRef, {
        walletBalance: increment(gig.reward),
        pointsBalance: increment(gig.points),
        updatedAt: new Date().toISOString()
      });
      toast({ 
        title: "Gig Synchronized", 
        description: `Protocol complete. KSh ${gig.reward} and ${gig.points} Merit Points added to hub.`,
      });
    } catch (error) {
      toast({ title: "Sync Error", description: "Failed to update financial node.", variant: "destructive" });
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 pt-10">
          <div className="space-y-3">
            <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Gig Grid</h1>
            <p className="font-black text-slate-400 uppercase tracking-[0.3em] text-xs">Monetize your 2026 skills. Earn Merit & Core Balance.</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
              <Input placeholder="Search opportunity nodes..." className="pl-14 h-16 rounded-2xl bg-white border-none shadow-sm font-bold" />
            </div>
            <Button variant="outline" className="h-16 w-16 rounded-2xl bg-white border-none shadow-sm">
              <Filter className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {GIGS.map((gig) => (
            <Card key={gig.id} className="rounded-[3rem] border-none shadow-sm overflow-hidden group bg-white hover:shadow-2xl transition-all duration-700">
              <CardContent className="p-10 space-y-8">
                <div className="flex justify-between items-start">
                  <Badge className="bg-primary/10 text-primary border-none font-black px-6 py-2 rounded-xl uppercase text-[10px] tracking-widest">{gig.category}</Badge>
                  <div className="flex items-center gap-2 text-amber-500 font-black animate-pulse">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="text-xs uppercase tracking-widest">High Priority</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-4xl font-black tracking-tighter leading-tight text-slate-900">{gig.title}</h3>
                  <div className="flex items-center gap-6 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {gig.time}</span>
                    <span className="flex items-center gap-2 text-amber-500"><Zap className="h-4 w-4 fill-current" /> {gig.points} Merit Points</span>
                  </div>
                </div>

                <div className="pt-8 flex justify-between items-center border-t border-slate-50">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Core Liquidity</p>
                    <p className="text-4xl font-headline font-black text-slate-900">KSh {gig.reward.toLocaleString()}</p>
                  </div>
                  <Button 
                    disabled={processingId === gig.id}
                    onClick={() => handleClaimGig(gig)}
                    className="h-16 px-12 rounded-[1.5rem] bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-xl hover:bg-primary transition-all active:scale-95"
                  >
                    {processingId === gig.id ? <Loader2 className="h-6 w-6 animate-spin" /> : "INITIALIZE GIG"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
