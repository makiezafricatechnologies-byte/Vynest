"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  CreditCard, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  BrainCircuit,
  Gift,
  ArrowRight
} from "lucide-react";
import { useUser } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function WalletPage() {
  const { user } = useUser();
  const [balance, setBalance] = useState(4250);
  const [points, setPoints] = useState(1420);

  // Redemption logic: 10 points = 1 KES
  const redeemableValue = points / 10;

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <h1 className="text-4xl font-bold text-slate-900">Financial Hub</h1>

        {/* Digital Vynesto Card - Visa Style */}
        <section className="flex justify-center">
          <div className="relative w-full max-w-md aspect-[1.586/1] visa-gradient rounded-[2rem] p-8 shadow-2xl text-white overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold tracking-[0.3em] opacity-70 uppercase">Vynesto Merit Node</p>
                  <h3 className="text-2xl font-black italic tracking-tighter">VYNESTO</h3>
                </div>
                <div className="bg-amber-400 w-12 h-9 rounded-md shadow-inner flex items-center justify-center">
                  <div className="w-8 h-6 border border-amber-600/30 rounded-sm" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold opacity-60 uppercase">Points Balance</p>
                  <p className="text-3xl font-mono font-bold tracking-widest">{points.toLocaleString()} PTS</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold opacity-60 uppercase">Node Holder</p>
                    <p className="text-sm font-bold tracking-wide uppercase">{user?.displayName || "SCHOLAR NODE"}</p>
                  </div>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg" className="h-6 w-auto opacity-40 brightness-0 invert" alt="Visa" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Points Redemption Info */}
        <Card className="rounded-3xl border-slate-100 shadow-sm bg-white p-8">
          <CardContent className="p-0 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center shadow-sm">
                <Gift className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold">Redeem Merit</h4>
                <p className="text-sm text-slate-500 font-medium">10 Points = KSh 1. Current value: <span className="text-primary font-bold">KSh {redeemableValue}</span></p>
              </div>
            </div>
            <Button className="rounded-full px-8 h-12 font-bold shadow-lg shadow-primary/20">
              Redeem for Rent <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Core Balance */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="rounded-3xl border-slate-100 shadow-sm bg-white p-8 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Liquid Balance</span>
              <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold">KES</Badge>
            </div>
            <h3 className="text-5xl font-extrabold text-slate-900">KSh {balance.toLocaleString()}</h3>
            <div className="flex gap-4">
              <Button className="flex-1 rounded-2xl h-14 font-bold"><Plus className="h-5 w-5 mr-2" /> Top Up</Button>
              <Button variant="outline" className="flex-1 rounded-2xl h-14 font-bold">History</Button>
            </div>
          </Card>

          <Card className="rounded-3xl border-slate-100 shadow-sm bg-white p-8 space-y-6">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-primary" />
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Survivor AI Strategy</span>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-slate-500">NEEDS (50%)</span>
                <span className="font-bold">KSh {(balance * 0.5).toLocaleString()}</span>
              </div>
              <Progress value={50} className="h-2" />
              <p className="text-[10px] text-slate-400 font-medium italic">Rent, Food, Transportation</p>
            </div>
          </Card>
        </section>

        {/* Sync Logs */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold">Synchronization Logs</h3>
          <div className="space-y-4">
            {[
              { type: 'Housing', desc: 'Hostel Sync - Vynesto Heights', amount: -15000, date: 'Oct 05' },
              { type: 'Points', desc: 'Gig Reward - Tech Tutoring', amount: +2500, date: 'Oct 02' },
            ].map((tx, i) => (
              <Card key={i} className="rounded-2xl border-slate-50 shadow-sm bg-white">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tx.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                      {tx.amount > 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{tx.desc}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase">{tx.date} • {tx.type}</p>
                    </div>
                  </div>
                  <div className={`text-xl font-extrabold ${tx.amount > 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                    {tx.amount > 0 ? '+' : ''}KSh {Math.abs(tx.amount).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}