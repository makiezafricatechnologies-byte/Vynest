"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Smartphone, 
  Plus, 
  ArrowRight, 
  Loader2, 
  CheckCircle2, 
  History, 
  TrendingDown, 
  TrendingUp,
  BrainCircuit,
  Lock
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function WalletPage() {
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [balance, setBalance] = useState(4250);

  // Survivor Plan Calculation (50/30/20 Rule)
  const survivorPlan = {
    needs: balance * 0.5,
    wants: balance * 0.3,
    savings: balance * 0.2,
  };

  const handleDeposit = () => {
    if (!amount) return;
    setIsProcessing(true);
    // Simulate Paystack/M-Pesa sync
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setBalance(prev => prev + parseInt(amount));
      setTimeout(() => setIsSuccess(false), 3000);
    }, 2500);
  };

  return (
    <div className="pb-24 bg-background min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <h1 className="text-5xl md:text-7xl">Wallet Node</h1>

        {/* Tactical Balance Display */}
        <Card className="bg-primary text-white border-4 border-black rounded-[3.5rem] brutal-shadow relative overflow-hidden">
          <CardContent className="p-12 space-y-8 relative z-10">
            <div className="space-y-2">
              <span className="text-white/70 font-black uppercase tracking-widest text-sm">TOTAL LIQUIDITY</span>
              <h3 className="text-6xl md:text-8xl font-black">KSh {balance.toLocaleString()}</h3>
            </div>
            <div className="flex gap-6">
              <Button className="bg-white text-primary rounded-2xl font-black text-xl border-4 border-black brutal-shadow flex-1 h-20 active:scale-95 transition-all">
                <Plus className="h-6 w-6 mr-3 stroke-[3]" /> TOP UP
              </Button>
              <Button className="bg-black text-white rounded-2xl font-black text-xl border-4 border-white brutal-shadow flex-1 h-20 active:scale-95 transition-all">
                WITHDRAW
              </Button>
            </div>
          </CardContent>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </Card>

        {/* Survivor AI Plan: 50/30/20 Module */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <BrainCircuit className="h-10 w-10 text-primary" />
            <h2 className="text-4xl">Survivor AI Plan</h2>
          </div>
          <Card className="border-4 border-black rounded-[3.5rem] brutal-shadow bg-white overflow-hidden">
            <div className="bg-black text-white p-6 flex justify-between items-center">
              <span className="font-black uppercase text-sm tracking-widest">Protocol: 50/30/20 Budgeting</span>
              <Badge className="bg-accent text-white border-none font-black">ACTIVE SYNC</Badge>
            </div>
            <CardContent className="p-10 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="font-black text-xs uppercase tracking-widest">NEEDS (50%)</span>
                    <span className="font-black text-xl text-primary">KSh {survivorPlan.needs.toLocaleString()}</span>
                  </div>
                  <Progress value={100} className="h-4 bg-muted border-2 border-black rounded-full" />
                  <p className="text-xs font-bold text-muted-foreground leading-tight">Rent, Food, Commute, Utilities.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="font-black text-xs uppercase tracking-widest">WANTS (30%)</span>
                    <span className="font-black text-xl text-accent">KSh {survivorPlan.wants.toLocaleString()}</span>
                  </div>
                  <Progress value={100} className="h-4 bg-muted border-2 border-black rounded-full" />
                  <p className="text-xs font-bold text-muted-foreground leading-tight">Entertainment, Fashion, Gadgets.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="font-black text-xs uppercase tracking-widest">SAVINGS/DEBT (20%)</span>
                    <span className="font-black text-xl text-warning">KSh {survivorPlan.savings.toLocaleString()}</span>
                  </div>
                  <Progress value={100} className="h-4 bg-muted border-2 border-black rounded-full" />
                  <p className="text-xs font-bold text-muted-foreground leading-tight">Emergencies, Investments, HELB.</p>
                </div>
              </div>
              
              <div className="p-8 bg-muted border-4 border-black rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 brutal-shadow">
                <div className="w-20 h-20 bg-primary text-white flex items-center justify-center rounded-2xl border-4 border-black brutal-shadow">
                  <Lock className="w-10 h-10" />
                </div>
                <div className="flex-1 space-y-2">
                  <h4 className="text-2xl leading-none">AUTO-SYNC PROTOCOL</h4>
                  <p className="font-bold text-muted-foreground text-sm">Lock your savings node automatically every Friday? High-interest student pools available.</p>
                </div>
                <Button className="h-14 px-10 rounded-2xl border-4 border-black bg-black text-white font-black brutal-shadow">INITIALIZE LOCK</Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Transaction Telemetry */}
        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <h3 className="text-4xl">Sync Logs</h3>
            <Button variant="link" className="font-black text-primary underline underline-offset-4">DOWNLOAD DATA</Button>
          </div>
          <div className="space-y-4">
            {[
              { type: 'Housing', desc: 'Hostel Sync - Jan Node', amount: -15000, date: 'JAN 02', status: 'SYNCHRONIZED' },
              { type: 'Deposit', desc: 'Paystack Liquidity Inflow', amount: 5000, date: 'JAN 01', status: 'SYNCHRONIZED' },
              { type: 'Market', desc: 'Campus Marketplace Sync', amount: -850, date: 'DEC 28', status: 'SYNCHRONIZED' },
            ].map((tx, i) => (
              <Card key={i} className="border-4 border-black rounded-[2rem] brutal-shadow bg-white hover:bg-muted/30 transition-colors cursor-pointer">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 rounded-xl border-4 border-black brutal-shadow flex items-center justify-center ${tx.amount > 0 ? 'bg-accent text-white' : 'bg-destructive text-white'}`}>
                      {tx.amount > 0 ? <TrendingUp className="h-6 w-6" /> : <TrendingDown className="h-6 w-6" />}
                    </div>
                    <div>
                      <h4 className="font-black text-lg uppercase leading-none">{tx.desc}</h4>
                      <p className="text-xs font-black text-muted-foreground tracking-widest mt-1">{tx.date} • {tx.type}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className={`text-2xl font-black ${tx.amount > 0 ? 'text-accent' : 'text-black'}`}>
                      {tx.amount > 0 ? '+' : ''}KSh {Math.abs(tx.amount).toLocaleString()}
                    </div>
                    <Badge className="bg-black text-white text-[8px] font-black h-5 border-none">{tx.status}</Badge>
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