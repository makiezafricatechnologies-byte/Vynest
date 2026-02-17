"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Wallet, 
  Trophy, 
  Bed, 
  ShoppingBag, 
  ArrowUpRight, 
  Plus, 
  Brain, 
  AlertTriangle, 
  ShieldCheck,
  Zap
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  const isVerified = false; // Simulated status

  return (
    <div className="pb-24 bg-background min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        {/* Identity Greeting Node */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl leading-tight">Identity: James</h1>
            <div className="flex items-center gap-3">
              <Badge className="bg-black text-white border-2 border-black font-black uppercase text-xs h-8 px-4">NODE 00420</Badge>
              <p className="font-bold text-muted-foreground uppercase tracking-widest text-sm">UoN • COMP SCI • YEAR 3</p>
            </div>
          </div>
          
          {!isVerified && (
            <div className="bg-warning/10 border-4 border-warning p-6 rounded-[2.5rem] brutal-shadow flex items-center gap-6 max-w-md">
              <div className="w-16 h-16 bg-warning rounded-2xl flex items-center justify-center border-4 border-black brutal-shadow shrink-0">
                <AlertTriangle className="h-8 w-8 text-black" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-black">PROTOCOL WARNING</h4>
                <p className="text-sm font-bold text-black/70 leading-tight">Verification incomplete. Escrow services and high-value gigs locked.</p>
                <Link href="/verify" className="inline-block text-black font-black text-xs underline underline-offset-4 mt-1">INITIALIZE VERIFICATION</Link>
              </div>
            </div>
          )}
        </section>

        {/* Tactical Action Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-primary text-white border-4 border-black rounded-[3.5rem] overflow-hidden relative brutal-shadow group transition-all hover:-translate-y-2">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex items-center gap-3 text-white/80">
                <Wallet className="h-6 w-6" />
                <span className="text-lg font-black uppercase tracking-widest">Core Balance</span>
              </div>
              <div className="text-5xl md:text-7xl font-black">KSh 4,250</div>
              <div className="flex gap-4 pt-4">
                <Button className="bg-white text-primary border-4 border-black brutal-shadow rounded-2xl px-8 h-14 font-black text-lg active:scale-95">
                  TOP UP <Plus className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" className="border-4 border-white bg-transparent text-white rounded-2xl px-8 h-14 font-black text-lg hover:bg-white/10">
                  SURVIVOR PLAN
                </Button>
              </div>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Wallet className="w-64 h-64" />
            </div>
          </Card>

          <Card className="bg-accent text-white border-4 border-black rounded-[3.5rem] overflow-hidden relative brutal-shadow group transition-all hover:-translate-y-2">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex items-center gap-3 text-white/80">
                <Trophy className="h-6 w-6" />
                <span className="text-lg font-black uppercase tracking-widest">Merit Points</span>
              </div>
              <div className="text-5xl md:text-7xl font-black">1,420 pts</div>
              <div className="flex gap-4 pt-4">
                <Button className="bg-black text-white border-4 border-white brutal-shadow rounded-2xl px-8 h-14 font-black text-lg active:scale-95">
                  REDEEM <ArrowUpRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Trophy className="w-64 h-64" />
            </div>
          </Card>
        </section>

        {/* Fast Sync Nodes */}
        <section className="space-y-8 pt-6">
          <h3 className="text-3xl">Synchronization Nodes</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Link href="/housing" className="group space-y-4">
              <div className="aspect-square bg-white border-4 border-black rounded-[2.5rem] flex items-center justify-center text-black brutal-shadow group-hover:bg-primary group-hover:text-white transition-all active:scale-90">
                <Bed className="h-12 w-12" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest block text-center">Shelter Hub</span>
            </Link>
            <Link href="/shopping" className="group space-y-4">
              <div className="aspect-square bg-white border-4 border-black rounded-[2.5rem] flex items-center justify-center text-black brutal-shadow group-hover:bg-accent group-hover:text-white transition-all active:scale-90">
                <ShoppingBag className="h-12 w-12" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest block text-center">Market Node</span>
            </Link>
            <Link href="/wellness" className="group space-y-4">
              <div className="aspect-square bg-white border-4 border-black rounded-[2.5rem] flex items-center justify-center text-black brutal-shadow group-hover:bg-purple-600 group-hover:text-white transition-all active:scale-90">
                <Brain className="h-12 w-12" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest block text-center">Brain Sync</span>
            </Link>
            <Link href="/campus" className="group space-y-4">
              <div className="aspect-square bg-destructive border-4 border-black rounded-[2.5rem] flex items-center justify-center text-white brutal-shadow group-hover:scale-105 transition-all active:scale-90">
                <Zap className="h-12 w-12" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest block text-center text-destructive">Emergency</span>
            </Link>
          </div>
        </section>

        {/* Protocol Feeds */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12">
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-3xl">Campus Protocol Stream</h3>
            {[1, 2].map((i) => (
              <Card key={i} className="overflow-hidden border-4 border-black rounded-[3rem] brutal-shadow group cursor-pointer bg-white">
                <div className="relative h-64 w-full overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/feed${i}/1200/600`} 
                    alt="Campus News" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-8 left-8">
                    <Badge className="bg-primary border-2 border-black h-10 px-6 font-black uppercase">LIVE PROTOCOL</Badge>
                  </div>
                </div>
                <CardContent className="p-8 space-y-4">
                  <h4 className="text-3xl leading-none">TECH CONVERGENCE 2024</h4>
                  <p className="text-lg font-medium text-muted-foreground leading-relaxed">Join students from across the country for a weekend of innovation, networking, and awesome prizes.</p>
                  <div className="flex items-center gap-4 pt-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((u) => (
                        <div key={u} className="w-10 h-10 rounded-full border-2 border-black bg-muted overflow-hidden">
                          <img src={`https://picsum.photos/seed/u${u}/100/100`} alt="user" />
                        </div>
                      ))}
                    </div>
                    <span className="text-sm font-black uppercase text-muted-foreground tracking-widest">240+ SYNCED</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl">Tier Telemetry</h3>
            <Card className="border-4 border-black rounded-[3rem] brutal-shadow bg-white p-10 space-y-8">
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <h4 className="text-2xl">GOLD STATUS</h4>
                  <p className="font-bold text-muted-foreground uppercase text-xs">Synchronization 80%</p>
                </div>
                <div className="text-4xl font-black text-primary">80%</div>
              </div>
              <Progress value={80} className="h-6 bg-muted border-4 border-black rounded-full overflow-hidden">
                <div className="h-full bg-primary" />
              </Progress>
              <div className="pt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center border-2 border-black">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-black uppercase">Free Shuttle Access</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center border-2 border-black">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-black uppercase">Zero Marketplace Fees</span>
                </div>
              </div>
              <Button className="w-full h-14 rounded-2xl border-4 border-black font-black brutal-shadow bg-black text-white">UPGRADE NODE</Button>
            </Card>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}