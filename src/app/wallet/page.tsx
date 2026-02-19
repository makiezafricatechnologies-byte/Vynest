"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, TrendingUp, TrendingDown, Gift, ArrowRight,
  ShieldCheck, BrainCircuit, CreditCard, Receipt, Loader2
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { initializePaystackPayment } from "@/services/paystack-service";
import { doc, updateDoc, increment } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/brand/Logo";

export default function WalletPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  const handleTopUp = () => {
    if (!user?.email) return;
    setIsProcessing(true);
    
    const amount = 500;

    initializePaystackPayment({
      email: user.email,
      amount: amount,
      metadata: { type: 'topup', scholarId: user.uid },
      onSuccess: async (reference) => {
        try {
          if (studentRef) {
            await updateDoc(studentRef, {
              walletBalance: increment(amount),
              updatedAt: new Date().toISOString()
            });
            toast({ title: "Sync Successful", description: `KSh ${amount} added to your hub balance.` });
          }
        } catch (error) {
          toast({ variant: "destructive", title: "Sync Failure", description: "Balance update failed. Contact support." });
        } finally {
          setIsProcessing(false);
        }
      },
      onClose: () => {
        setIsProcessing(false);
        toast({ title: "Sync Cancelled", description: "Top-up hub closed." });
      }
    });
  };

  const SmartReceipt = () => (
    <div className="p-10 space-y-10 bg-white rounded-[3rem] font-body relative overflow-hidden">
      <div className="absolute top-0 left-0 w-3 bg-primary h-full" />
      <div className="flex justify-between items-start border-b border-slate-100 pb-8">
        <div className="flex items-center gap-4">
          <Logo size="sm" />
          <div className="space-y-1">
            <h3 className="font-headline font-black text-primary text-2xl tracking-tighter leading-none">VYNESTO</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Official Smart Receipt v2.6</p>
          </div>
        </div>
        <div className="text-right space-y-2">
          <p className="text-xs font-black text-slate-900 uppercase tracking-widest">REF: VYN-LATEST</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date().toLocaleDateString()}</p>
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="bg-slate-50 p-8 rounded-[2rem] space-y-6 shadow-inner">
          <div className="flex justify-between text-sm font-bold text-slate-600">
            <span>Last Synchronization Event</span>
            <span>Verified</span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-6 text-3xl font-headline font-black text-slate-900">
            <span>Hub Value</span>
            <span>KSh {studentData?.walletBalance?.toLocaleString() || "0"}</span>
          </div>
        </div>

        <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 space-y-4 shadow-sm">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Message from CEO Hon. Ezra Maina</p>
          <p className="text-sm text-slate-700 leading-relaxed italic font-medium">
            "Your academic progress is our priority. Every transaction brings you one step closer to synchronization. Keep thriving, scholar."
          </p>
        </div>
      </div>
      
      <div className="text-center pt-10">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Validated via Vynesto Security Core</p>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="pt-6 space-y-3">
          <h1 className="text-5xl font-headline font-black tracking-tighter">Financial Hub</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Institutional Merit & Liquid Assets node</p>
        </div>

        <section className="flex justify-center">
          <div className="relative w-full max-w-md aspect-[1.586/1] visa-card-gradient rounded-[3rem] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] text-white group cursor-pointer transition-transform duration-700 hover:scale-[1.02]">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <Logo size="sm" variant="light" />
                  <div className="space-y-1">
                    <p className="text-[10px] font-black tracking-[0.5em] opacity-60 uppercase leading-none">Merit Card</p>
                    <h3 className="text-2xl font-headline font-black italic tracking-tighter leading-none">VYNESTO</h3>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-200 to-amber-500 w-16 h-12 rounded-xl shadow-inner flex items-center justify-center border border-amber-300/30">
                  <div className="w-12 h-8 border border-black/10 rounded-lg" />
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-2">
                  <p className="text-[10px] font-black opacity-50 uppercase tracking-widest">Points Balance</p>
                  <p className="text-5xl font-mono font-black tracking-[0.2em]">{studentData?.pointsBalance?.toLocaleString() || "0"} <span className="text-xl font-body opacity-40">PTS</span></p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black opacity-50 uppercase tracking-widest">Scholar Designation</p>
                    <p className="text-base font-black tracking-widest uppercase">{studentData?.name || user?.displayName || "SCHOLAR NAME"}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <ShieldCheck className="h-8 w-8 text-emerald-400" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg" className="h-5 w-auto brightness-0 invert opacity-40" alt="Visa" />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </section>

        <Card className="rounded-[3.5rem] border-none bg-white p-12 shadow-sm border border-slate-50">
          <CardContent className="p-0 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center shadow-inner">
                <Gift className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black tracking-tight">Redeem Merit Hub</h4>
                <p className="text-slate-500 text-sm font-medium">10 Points = KSh 1. Current value: <span className="text-primary font-black">KSh {((studentData?.pointsBalance || 0) / 10).toLocaleString()}</span></p>
              </div>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1 md:flex-none h-16 rounded-2xl font-black px-8 border-slate-200 shadow-sm">
                    <Receipt className="mr-3 h-5 w-5" /> RECENT SYNC
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-xl p-0 overflow-hidden rounded-[3rem] border-none shadow-3xl bg-slate-50">
                  <DialogHeader className="hidden">
                    <DialogTitle>Smart Receipt</DialogTitle>
                  </DialogHeader>
                  <SmartReceipt />
                </DialogContent>
              </Dialog>
              <Button className="flex-1 md:flex-none h-16 rounded-2xl font-black bg-slate-900 px-10 text-white shadow-xl">
                REDEEM FOR RENT <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Card className="rounded-[3.5rem] border-none bg-white p-12 space-y-8 shadow-sm border border-slate-50">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Liquid Asset Hub</span>
              <Badge className="bg-emerald-50 text-emerald-600 font-black border-none px-4 py-1 uppercase text-[10px] tracking-widest">KES NODES</Badge>
            </div>
            <div className="space-y-2">
              <p className="text-6xl font-headline font-black text-slate-900 tracking-tighter">KSh {studentData?.walletBalance?.toLocaleString() || "0"}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Available for immediate sync</p>
            </div>
            <div className="flex gap-6">
              <Button 
                onClick={handleTopUp} 
                disabled={isProcessing}
                className="flex-1 rounded-2xl h-16 font-black text-lg bg-primary shadow-2xl shadow-primary/20 hover:scale-105 transition-all"
              >
                {isProcessing ? <Loader2 className="h-6 w-6 animate-spin" /> : <><Plus className="h-6 w-6 mr-3" /> TOP UP HUB</>}
              </Button>
              <Button variant="outline" className="flex-1 rounded-2xl h-16 font-black text-lg border-slate-200">HISTORY</Button>
            </div>
          </Card>

          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white p-12 space-y-8 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </div>
                <span className="text-[10px] font-black opacity-60 uppercase tracking-[0.3em]">Survivor AI Optimization</span>
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black opacity-60 uppercase tracking-widest">ACADEMIC ALLOCATION (75%)</span>
                    <span className="font-black text-lg text-primary">KSh {((studentData?.walletBalance || 0) * 0.75).toLocaleString()}</span>
                  </div>
                  <Progress value={75} className="h-3 bg-white/10" />
                </div>
                <p className="text-xs opacity-60 leading-relaxed font-bold tracking-tight">
                  Active Protocol: AI recommends prioritizing 20% Escrow for "The Heights Residences" based on your current liquid hub growth.
                </p>
                <Button variant="outline" className="w-full h-14 rounded-2xl border-white/20 hover:bg-white/5 font-black text-xs uppercase tracking-[0.2em]">Audit Spending Nodes</Button>
              </div>
            </div>
            <TrendingUp className="absolute -right-20 -bottom-20 w-80 h-80 opacity-5 group-hover:scale-110 transition-transform duration-[2000ms]" />
          </Card>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
