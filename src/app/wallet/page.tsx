
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, TrendingUp, TrendingDown, Gift, ArrowRight,
  ShieldCheck, BrainCircuit, CreditCard
} from "lucide-react";
import { useUser } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function WalletPage() {
  const { user } = useUser();
  const [balance] = useState(4250);
  const [points] = useState(1420);

  const redeemableValue = points / 10;

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <h1 className="text-4xl font-headline font-bold text-slate-900">Financial Hub</h1>

        {/* Digital Vynesto Card - Premium Visa Style */}
        <section className="flex justify-center">
          <div className="relative w-full max-w-md aspect-[1.586/1] visa-card-gradient rounded-[2rem] p-10 shadow-2xl text-white group cursor-pointer transition-transform duration-700 hover:scale-[1.02]">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold tracking-[0.4em] opacity-60 uppercase">Vynesto Merit Node</p>
                  <h3 className="text-2xl font-headline font-bold italic tracking-tighter">VYNESTO</h3>
                </div>
                <div className="bg-gradient-to-br from-amber-200 to-amber-500 w-14 h-10 rounded-lg shadow-inner flex items-center justify-center border border-amber-300/30">
                  <div className="w-10 h-7 border border-black/10 rounded-md" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Points Balance</p>
                  <p className="text-4xl font-mono font-bold tracking-[0.2em]">{points.toLocaleString()} PTS</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Scholar Designation</p>
                    <p className="text-sm font-bold tracking-widest uppercase">{user?.displayName || "SCHOLAR NODE"}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <ShieldCheck className="h-6 w-6 text-emerald-400" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg" className="h-4 w-auto brightness-0 invert opacity-40" alt="Visa" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Redemption Engine */}
        <Card className="rounded-[2rem] border-none glass-card p-10">
          <CardContent className="p-0 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-amber-50 text-accent rounded-3xl flex items-center justify-center shadow-inner">
                <Gift className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-bold">Redeem Merit Points</h4>
                <p className="text-slate-500 font-medium">Current protocol: <span className="font-bold text-slate-900">10 Points = KSh 1</span>. You have <span className="text-primary font-bold">KSh {redeemableValue.toLocaleString()}</span> ready for sync.</p>
              </div>
            </div>
            <Button className="rounded-2xl px-10 h-16 font-bold text-lg shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90">
              Redeem for Rent <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Liquid Balance */}
          <Card className="rounded-[2.5rem] border-none bg-white p-10 space-y-8 smart-shadow">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Liquid Balance</span>
              <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold px-4 py-1">KES UNIT</Badge>
            </div>
            <h3 className="text-6xl font-black text-slate-900">KSh {balance.toLocaleString()}</h3>
            <div className="flex gap-4">
              <Button className="flex-1 rounded-2xl h-14 font-bold bg-primary"><Plus className="h-5 w-5 mr-2" /> Top Up Node</Button>
              <Button variant="outline" className="flex-1 rounded-2xl h-14 font-bold border-slate-200">History Log</Button>
            </div>
          </Card>

          {/* AI Strategy */}
          <Card className="rounded-[2.5rem] border-none bg-slate-900 text-white p-10 space-y-8 smart-shadow">
            <div className="flex items-center gap-3">
              <BrainCircuit className="h-6 w-6 text-primary" />
              <span className="text-sm font-bold opacity-60 uppercase tracking-widest">Survivor AI Protocol</span>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold opacity-60">ACADEMIC NEEDS (50%)</span>
                  <span className="font-bold">KSh {(balance * 0.5).toLocaleString()}</span>
                </div>
                <Progress value={50} className="h-3 bg-white/10" />
              </div>
              <p className="text-xs opacity-60 font-medium italic">Protocol mapped: Rent, Unit Materials, Transportation Sync.</p>
              <Button variant="outline" className="w-full h-12 rounded-xl border-white/20 hover:bg-white/5 font-bold">View Spending Audit</Button>
            </div>
          </Card>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
