"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, TrendingUp, TrendingDown, Gift, ArrowRight,
  ShieldCheck, BrainCircuit, CreditCard, Receipt, Loader2,
  Trophy, Wallet as WalletIcon, Sparkles, User as UserIcon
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
    
    const amount = 500; // Fixed top-up for demo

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
            toast({ title: "Sync Successful", description: `KSh ${amount} synchronized to your hub balance.` });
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

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="pt-6 space-y-3">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Financial Hub</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Institutional Merit & Liquid Assets node</p>
        </div>

        {/* The Merit Card */}
        <section className="flex justify-center">
          <div className="relative w-full max-w-md aspect-[1.586/1] visa-card-gradient rounded-[3rem] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] text-white group cursor-pointer transition-transform duration-700 hover:scale-[1.02]">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <Logo size="sm" variant="light" className="bg-white/10 rounded-lg p-1" />
                  <div className="space-y-1">
                    <p className="text-[10px] font-black tracking-[0.5em] opacity-60 uppercase leading-none">Merit Hub</p>
                    <h3 className="text-2xl font-headline font-black italic tracking-tighter leading-none">VYNESTO</h3>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-200 to-amber-500 w-16 h-12 rounded-xl shadow-inner flex items-center justify-center border border-amber-300/30">
                  <div className="w-12 h-8 border border-black/10 rounded-lg" />
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-2">
                  <p className="text-[10px] font-black opacity-50 uppercase tracking-widest">Loyalty Points</p>
                  <p className="text-6xl font-mono font-black tracking-[0.2em] flex items-baseline gap-2">
                    {studentData?.pointsBalance?.toLocaleString() || "0"} 
                    <span className="text-xl font-body opacity-40">PTS</span>
                  </p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black opacity-50 uppercase tracking-widest">Scholar Identity</p>
                    <p className="text-base font-black tracking-widest uppercase">{studentData?.name || user?.displayName || "SCHOLAR NAME"}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <ShieldCheck className="h-8 w-8 text-emerald-400" />
                    <div className="flex gap-1">
                       <div className="w-8 h-8 rounded-full bg-rose-500/80" />
                       <div className="w-8 h-8 rounded-full bg-amber-500/80 -ml-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Visual shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        </section>

        {/* Redemption Node */}
        <Card className="rounded-[3.5rem] border-none bg-white p-12 shadow-sm border border-slate-50">
          <CardContent className="p-0 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center shadow-inner">
                <Gift className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black tracking-tight">Redeem Merit Hub</h4>
                <p className="text-slate-500 text-sm font-medium">10 Points = KSh 1. Current Value: <span className="text-primary font-black">KSh {((studentData?.pointsBalance || 0) / 10).toLocaleString()}</span></p>
              </div>
            </div>
            <Button className="w-full md:w-auto h-16 rounded-2xl font-black bg-slate-900 px-10 text-white shadow-xl hover:bg-primary transition-all group">
              REDEEM NODES <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>

        {/* Liquid Hub Balance */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-20">
          <Card className="rounded-[3.5rem] border-none bg-white p-12 space-y-8 shadow-sm border border-slate-50 overflow-hidden relative">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="space-y-12">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Liquid Asset Hub</span>
                  <Badge className="bg-emerald-50 text-emerald-600 font-black border-none px-4 py-1 uppercase text-[10px] tracking-widest">KES SYNC</Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-7xl font-headline font-black text-slate-900 tracking-tighter">
                    KSh {studentData?.walletBalance?.toLocaleString() || "0"}
                  </p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified Digital Currency</p>
                </div>
              </div>
              <div className="flex gap-6 pt-12">
                <Button 
                  onClick={handleTopUp} 
                  disabled={isProcessing}
                  className="flex-1 rounded-2xl h-16 font-black text-lg bg-primary shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all"
                >
                  {isProcessing ? <Loader2 className="h-6 w-6 animate-spin" /> : <><Plus className="h-6 w-6 mr-3" /> TOP UP HUB</>}
                </Button>
                <Button variant="outline" className="flex-1 rounded-2xl h-16 font-black text-lg border-slate-200 hover:bg-slate-50">HISTORY</Button>
              </div>
            </div>
            <WalletIcon className="absolute -right-16 -bottom-16 h-64 w-64 text-slate-50 -rotate-12" />
          </Card>

          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white p-12 space-y-8 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </div>
                <span className="text-[10px] font-black opacity-60 uppercase tracking-[0.3em]">AI Spending Optimizer</span>
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black opacity-60 uppercase tracking-widest text-primary">Academic Node Allocation</span>
                    <span className="font-black text-xl text-white">85% Optimized</span>
                  </div>
                  <Progress value={85} className="h-3 bg-white/10" />
                </div>
                <div className="space-y-4 p-8 bg-white/5 rounded-[2.5rem] border border-white/5 backdrop-blur-md">
                   <p className="text-xs opacity-60 leading-relaxed font-bold tracking-tight">
                    "Scholar, your liquid hub is growing. AI suggests using Merit Points to offset your next housing commitment."
                  </p>
                  <Button variant="outline" className="w-full h-12 rounded-xl border-white/20 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest">View Analytics</Button>
                </div>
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
