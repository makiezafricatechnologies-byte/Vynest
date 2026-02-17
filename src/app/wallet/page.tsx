
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, CreditCard, History, Plus, Smartphone, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function WalletPage() {
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDeposit = () => {
    if (!amount) return;
    setIsProcessing(true);
    // Simulate M-Pesa Daraja STK Push
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 3000);
  };

  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        <h2 className="text-2xl font-headline font-bold">Vynesto Wallet</h2>

        {/* Main Card */}
        <Card className="bg-primary text-white border-none shadow-2xl relative overflow-hidden">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-1">
              <span className="text-white/70 text-sm font-medium">Total Balance</span>
              <h3 className="text-4xl font-headline font-bold">KSh 4,250.00</h3>
            </div>
            <div className="flex gap-4">
              <Button variant="secondary" className="bg-white text-primary rounded-xl font-bold flex-1 h-12">
                <Plus className="h-5 w-5 mr-2" /> Top Up
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-xl font-bold flex-1 h-12">
                Withdraw
              </Button>
            </div>
          </CardContent>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </Card>

        {/* M-Pesa Integration */}
        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-green-500" /> M-Pesa Express
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Amount to Deposit</label>
              <Input 
                type="number" 
                placeholder="KSh 500" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                className="h-12 text-lg font-bold rounded-xl"
              />
            </div>
            <Button 
              className="w-full h-12 rounded-xl text-lg font-bold bg-[#33BE31] hover:bg-[#2da92c]"
              onClick={handleDeposit}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Sending Request...
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Success!
                </>
              ) : (
                <>Deposit via M-Pesa</>
              )}
            </Button>
            <p className="text-[10px] text-center text-muted-foreground italic">Powered by Daraja API v2.0</p>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-headline font-bold">Recent Transactions</h3>
            <Button variant="link" className="text-primary font-bold">View All</Button>
          </div>
          <div className="space-y-3">
            {[
              { type: 'Housing', desc: 'Hostel Rent - Jan', amount: -15000, date: 'Jan 2, 2024', status: 'Completed' },
              { type: 'Deposit', desc: 'M-Pesa Deposit', amount: 5000, date: 'Jan 1, 2024', status: 'Completed' },
              { type: 'Reward', desc: 'Points Conversion', amount: 250, date: 'Dec 28, 2023', status: 'Completed' },
            ].map((tx, i) => (
              <Card key={i} className="border-none shadow-sm bg-white">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${tx.amount > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {tx.amount > 0 ? <Plus className="h-5 w-5" /> : <Smartphone className="h-5 w-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{tx.desc}</h4>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className={`font-headline font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-foreground'}`}>
                      {tx.amount > 0 ? '+' : ''}KSh {Math.abs(tx.amount).toLocaleString()}
                    </div>
                    <Badge variant="secondary" className="text-[8px] h-4 uppercase">{tx.status}</Badge>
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
