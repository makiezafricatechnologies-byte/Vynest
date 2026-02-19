"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  Plus, Gift, ArrowRight,
  ShieldCheck, BrainCircuit, Wallet as WalletIcon, 
  Loader2, Sparkles, TrendingUp
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  const { data: studentData, isLoading } = useDoc(studentRef);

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
    <div className="pb-32 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-10 space-y-12 md:space-y-20">
        <div className="pt-8 space-y-4 px-2">
          <h1 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-none">Financial Hub</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] md:text-xs tracking-[0.5em] ml-2">Institutional Merit & Liquid Assets node</p>
        </div>

        {/* The Merit Card */}
        <section className="flex justify-center px-2">
          <div className="relative w-full max-w-2xl aspect-[1.586/1] visa-card-gradient rounded-[3rem] md:rounded-[4.5rem] p-8 md:p-16 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] text-white group cursor-pointer transition-all duration-700 hover:scale-[1.02] hover:shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)]">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4 md:gap-6">
                  <Logo size="md" variant="light" className="bg-white/10 rounded-2xl p-2 md:p-3" />
                  <div className="space-y-1 md:space-y-2">
                    <p className="text-[10px] md:text-xs font-black tracking-[0.5em] opacity-60 uppercase leading-none">Merit Hub</p>
                    <h3 className="text-3xl md:text-5xl font-headline font-black italic tracking-tighter leading-none">VYNESTO</h3>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-200 to-amber-500 w-16 h-12 md:w-24 md:h-16 rounded-xl md:rounded-2xl shadow-inner flex items-center justify-center border border-amber-300/30">
                  <div className="w-12 h-8 md:w-16 md:h-10 border border-black/10 rounded-lg" />
                </div>
              </div>

              <div className="space-y-10 md:space-y-14">
                <div className="space-y-3">
                  <p className="text-[10px] md:text-xs font-black opacity-50 uppercase tracking-widest">Verified Loyalty Points</p>
                  {isLoading ? (
                    <Loader2 className="h-12 w-12 animate-spin text-amber-400" />
                  ) : (
                    <p className="text-6xl md:text-9xl font-mono font-black tracking-[0.2em] flex items-baseline gap-4 leading-none">
                      {studentData?.pointsBalance?.toLocaleString() || "0"} 
                      <span className="text-xl md:text-3xl font-body opacity-40 font-bold uppercase">PTS</span>
                    </p>
                  )}
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-2 md:space-y-4">
                    <p className="text-[10px] md:text-xs font-black opacity-50 uppercase tracking-widest">Scholar Identity Node</p>
                    <p className="text-lg md:text-2xl font-black tracking-[0.2em] uppercase leading-none">{studentData?.name || user?.displayName || "SCHOLAR NAME"}</p>
                  </div>
                  <div className="flex flex-col items-end gap-4 md:gap-6">
                    <ShieldCheck className="h-10 w-10 md:h-14 md:w-14 text-emerald-400 drop-shadow-lg" />
                    <div className="flex gap-1">
                       <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-rose-500/80 backdrop-blur-sm" />
                       <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-amber-500/80 -ml-5 backdrop-blur-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
          </div>
        </section>

        {/* Redemption Node */}
        <Card className="rounded-[3rem] md:rounded-[4.5rem] border-none bg-white p-8 md:p-16 shadow-sm border border-slate-50 mx-2">
          <CardContent className="p-0 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8 md:gap-12">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-amber-50 text-amber-500 rounded-[2.5rem] md:rounded-[3.5rem] flex items-center justify-center shadow-inner">
                <Gift className="h-12 w-12 md:h-16 md:w-16" />
              </div>
              <div className="space-y-3">
                <h4 className="text-3xl md:text-5xl font-black tracking-tighter">Redeem Merit Hub</h4>
                <p className="text-slate-500 text-sm md:text-lg font-medium">10 Points = KSh 1. Available Liquidity: <span className="text-primary font-black">KSh {((studentData?.pointsBalance || 0) / 10).toLocaleString()}</span></p>
              </div>
            </div>
            <Link href="/checkout?type=redemption&amount=0&name=Merit%20Redemption">
              <Button className="w-full lg:w-auto h-16 md:h-20 rounded-2xl md:rounded-3xl font-black bg-slate-900 px-12 md:px-16 text-white text-lg md:text-xl shadow-2xl hover:bg-primary transition-all group">
                REDEEM NODES <ArrowRight className="ml-4 h-6 w-6 md:h-8 md:w-8 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Liquid Hub Balance */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 pb-20 px-2">
          <Card className="rounded-[3rem] md:rounded-[4.5rem] border-none bg-white p-10 md:p-16 space-y-10 md:space-y-16 shadow-sm border border-slate-50 overflow-hidden relative">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="space-y-12">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-[0.5em]">Liquid Asset Hub</span>
                  <Badge className="bg-emerald-50 text-emerald-600 font-black border-none px-6 py-2 uppercase text-[10px] md:text-xs tracking-widest rounded-full">KES SYNC</Badge>
                </div>
                <div className="space-y-4">
                  {isLoading ? (
                    <Loader2 className="h-16 w-16 animate-spin text-primary" />
                  ) : (
                    <p className="text-6xl md:text-9xl font-headline font-black text-slate-900 tracking-tighter leading-none">
                      KSh {studentData?.walletBalance?.toLocaleString() || "0"}
                    </p>
                  )}
                  <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Verified Institutional Digital Currency</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 pt-12 md:pt-20">
                <Button 
                  onClick={handleTopUp} 
                  disabled={isProcessing}
                  className="flex-1 rounded-[1.5rem] md:rounded-[2.5rem] h-16 md:h-24 font-black text-xl md:text-2xl bg-primary shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all"
                >
                  {isProcessing ? <Loader2 className="h-8 w-8 animate-spin" /> : <><Plus className="h-8 w-8 mr-4" /> TOP UP HUB</>}
                </Button>
                <Button variant="outline" className="flex-1 rounded-[1.5rem] md:rounded-[2.5rem] h-16 md:h-24 font-black text-xl md:text-2xl border-slate-200 hover:bg-slate-50">HISTORY</Button>
              </div>
            </div>
            <WalletIcon className="absolute -right-24 -bottom-24 h-80 w-80 md:h-[30rem] md:w-[30rem] text-slate-50 -rotate-12 pointer-events-none opacity-50" />
          </Card>

          <Card className="rounded-[3rem] md:rounded-[4.5rem] border-none bg-slate-900 text-white p-10 md:p-16 space-y-12 md:space-y-20 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-12 md:space-y-20">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-white/10 rounded-2xl md:rounded-3xl shadow-inner">
                  <BrainCircuit className="h-8 w-8 md:h-12 md:w-12 text-primary animate-pulse" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] md:text-xs font-black opacity-60 uppercase tracking-[0.4em]">AI Spending Optimizer</span>
                  <p className="text-xs md:text-sm font-black uppercase tracking-widest text-primary">Vynesto Intelligence Node v2.6</p>
                </div>
              </div>
              <div className="space-y-12 md:space-y-16">
                <div className="space-y-6">
                  <div className="flex justify-between items-end px-2">
                    <span className="text-[10px] md:text-xs font-black opacity-60 uppercase tracking-widest text-primary">Academic Node Allocation</span>
                    <span className="font-black text-2xl md:text-4xl text-white">85% Optimized</span>
                  </div>
                  <Progress value={85} className="h-4 md:h-6 bg-white/10 rounded-full" />
                </div>
                <div className="space-y-6 p-8 md:p-12 bg-white/5 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/5 backdrop-blur-3xl shadow-2xl">
                   <p className="text-sm md:text-xl opacity-80 leading-relaxed font-bold tracking-tight italic">
                    "Scholar, your liquid hub is growing at a stable rate. AI suggests using 40% of your Merit Points to offset your next housing commitment for maximum ROI."
                  </p>
                  <Button variant="outline" className="w-full h-14 md:h-16 rounded-2xl border-white/20 hover:bg-white/5 text-xs md:text-sm font-black uppercase tracking-widest transition-all">View Full Analytics Hub</Button>
                </div>
              </div>
            </div>
            <TrendingUp className="absolute -right-20 -bottom-20 w-96 h-96 opacity-5 group-hover:scale-110 transition-transform duration-[3000ms] pointer-events-none" />
          </Card>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
