
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, TrendingUp, TrendingDown, Gift, ArrowRight,
  ShieldCheck, BrainCircuit, CreditCard, Receipt
} from "lucide-react";
import { useUser } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function WalletPage() {
  const { user } = useUser();
  const [balance] = useState(4250);
  const [points] = useState(1420);

  const redeemableValue = points / 10;

  const SmartReceipt = () => (
    <div className="p-8 space-y-6 bg-white rounded-3xl border shadow-inner font-body">
      <div className="flex justify-between items-start border-b pb-4">
        <div className="space-y-1">
          <h3 className="font-headline font-bold text-primary text-2xl tracking-tighter">VYNESTO</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Smart Receipt v2.6</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-slate-500">Ref: VYN-998822</p>
          <p className="text-xs font-bold text-slate-500">Nov 14, 2026</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-slate-500 font-medium">Bedsitter Rental (UoN)</span>
          <span className="font-bold">KSh 6,500.00</span>
        </div>
        <div className="flex justify-between text-emerald-600">
          <span className="font-medium">Merit Points Applied</span>
          <span className="font-bold">- KSh 142.00</span>
        </div>
        <div className="flex justify-between border-t pt-4 text-xl font-headline font-bold">
          <span>Total Paid</span>
          <span>KSh 6,358.00</span>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-2xl space-y-2">
        <p className="text-[10px] font-black text-primary uppercase tracking-widest">Message from CEO Hon. Ezra Maina</p>
        <p className="text-xs text-slate-600 leading-relaxed italic">
          "Your academic progress is our priority. This transaction brings you one step closer to synchronization. Keep thriving, scholar."
        </p>
      </div>
      
      <div className="text-center pt-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Validated via Vynesto Security Core</p>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <h1 className="text-3xl font-headline font-bold text-slate-900">Financial Hub</h1>

        {/* Digital Vynesto Card - Premium Visa Style */}
        <section className="flex justify-center">
          <div className="relative w-full max-w-md aspect-[1.586/1] visa-card-gradient rounded-[2rem] p-10 shadow-2xl text-white group cursor-pointer transition-transform duration-700 hover:scale-[1.02]">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold tracking-[0.4em] opacity-60 uppercase">Vynesto Merit Card</p>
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
                    <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Scholar Name</p>
                    <p className="text-sm font-bold tracking-widest uppercase">{user?.displayName || "SCHOLAR NAME"}</p>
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

        {/* Redemption Hub */}
        <Card className="rounded-[2rem] border-none bg-white p-8 shadow-sm">
          <CardContent className="p-0 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-amber-50 text-accent rounded-2xl flex items-center justify-center shadow-inner">
                <Gift className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold">Redeem Merit Points</h4>
                <p className="text-slate-500 text-sm font-medium">10 Points = KSh 1. You have <span className="text-primary font-bold">KSh {redeemableValue.toLocaleString()}</span> for redemption.</p>
              </div>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1 md:flex-none h-12 rounded-xl font-bold">
                    <Receipt className="mr-2 h-4 w-4" /> Last Receipt
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-slate-50">
                  <DialogHeader>
                    <DialogTitle className="font-headline font-bold text-center">Your Smart Receipt</DialogTitle>
                  </DialogHeader>
                  <SmartReceipt />
                </DialogContent>
              </Dialog>
              <Button className="flex-1 md:flex-none h-12 rounded-xl font-bold bg-primary px-8">
                Redeem for Rent <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Liquid Wallet */}
          <Card className="rounded-[2rem] border-none bg-white p-8 space-y-6 shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Liquid Wallet</span>
              <Badge variant="secondary" className="bg-slate-50 text-slate-500 font-bold px-3 py-0.5">KES</Badge>
            </div>
            <h3 className="text-5xl font-bold text-slate-900">KSh {balance.toLocaleString()}</h3>
            <div className="flex gap-4">
              <Button className="flex-1 rounded-xl h-12 font-bold bg-primary"><Plus className="h-4 w-4 mr-2" /> Top Up</Button>
              <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold">History</Button>
            </div>
          </Card>

          {/* AI Strategy Tool */}
          <Card className="rounded-[2rem] border-none bg-slate-900 text-white p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-3">
              <BrainCircuit className="h-5 w-5 text-primary" />
              <span className="text-xs font-bold opacity-60 uppercase tracking-widest">Survivor AI Strategy</span>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest">ACADEMIC NEEDS (50%)</span>
                  <span className="font-bold text-sm">KSh {(balance * 0.5).toLocaleString()}</span>
                </div>
                <Progress value={50} className="h-2 bg-white/10" />
              </div>
              <p className="text-xs opacity-60 leading-relaxed font-medium">Protocol Active: Allocating for Rent, Materials, and Sync Hub access.</p>
              <Button variant="outline" className="w-full h-11 rounded-xl border-white/20 hover:bg-white/5 font-bold text-xs uppercase tracking-widest">View Spending Audit</Button>
            </div>
          </Card>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
