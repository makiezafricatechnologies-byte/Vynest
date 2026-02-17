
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
  Zap,
  Briefcase,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/firebase";

export default function Dashboard() {
  const { user } = useUser();
  const isVerified = false;

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-10">
        {/* Identity Section */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-headline font-bold text-slate-900">Scholar: {user?.displayName || "New Academic"}</h1>
            <div className="flex items-center gap-3">
              <Badge className="bg-primary/10 text-primary border-none font-bold uppercase text-[10px] h-6 px-3">RANK: BRONZE</Badge>
              <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">UoN • COMP SCI • YEAR 3</p>
            </div>
          </div>
          
          {!isVerified && (
            <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex items-center gap-5 max-w-md shadow-sm">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shadow-md shrink-0">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-amber-900 text-sm">SECURITY WARNING</h4>
                <p className="text-xs text-amber-700 font-medium">Protocol incomplete. High-value gigs locked.</p>
                <Link href="/profile" className="inline-block text-amber-900 font-black text-[10px] uppercase tracking-widest underline underline-offset-4 mt-1">Verify Profile</Link>
              </div>
            </div>
          )}
        </section>

        {/* Core Balances */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-white border-none rounded-[2rem] shadow-sm overflow-hidden relative group transition-all hover:shadow-md">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex items-center gap-3 text-slate-400">
                <Wallet className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Liquid Balance</span>
              </div>
              <div className="text-4xl md:text-6xl font-headline font-black text-slate-900">KSh 4,250</div>
              <div className="flex gap-4 pt-2">
                <Link href="/wallet">
                  <Button className="bg-primary text-white rounded-xl px-6 h-12 font-bold active:scale-95 shadow-lg shadow-primary/20">
                    Top Up <Plus className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
            <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
              <Wallet className="w-48 h-48" />
            </div>
          </Card>

          <Card className="bg-slate-900 text-white border-none rounded-[2rem] shadow-xl overflow-hidden relative group transition-all">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex items-center gap-3 text-white/40">
                <Trophy className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Merit Points</span>
              </div>
              <div className="text-4xl md:text-6xl font-headline font-black">1,420 pts</div>
              <div className="flex gap-4 pt-2">
                <Link href="/rewards">
                  <Button className="bg-white text-slate-900 rounded-xl px-6 h-12 font-bold active:scale-95">
                    Redeem <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
            <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
              <Trophy className="w-48 h-48" />
            </div>
          </Card>
        </section>

        {/* Quick Hubs */}
        <section className="space-y-6 pt-4">
          <h3 className="text-xl font-headline font-bold">Synchronized Hubs</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Shelter Hub', icon: Bed, href: '/housing', color: 'bg-blue-500' },
              { label: 'Market Hub', icon: ShoppingBag, href: '/shopping', color: 'bg-primary' },
              { label: 'Gig Hub', icon: Briefcase, href: '/gigs', color: 'bg-amber-500' },
              { label: 'SOS Hub', icon: Zap, href: '/campus', color: 'bg-rose-500' },
            ].map((hub) => (
              <Link key={hub.label} href={hub.href} className="group space-y-3">
                <div className={`aspect-square ${hub.color} rounded-[2rem] flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-all duration-300`}>
                  <hub.icon className="h-10 w-10" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest block text-center text-slate-500">{hub.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Status Streams */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-6">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-headline font-bold">Campus Life Feed</h3>
            {[1, 2].map((i) => (
              <Card key={i} className="overflow-hidden border-none rounded-[2rem] shadow-sm bg-white hover:shadow-md transition-shadow cursor-pointer group">
                <div className="relative h-60 w-full overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/feed2026_${i}/1000/500`} 
                    alt="Campus" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-primary border-none h-8 px-4 font-bold text-[10px] uppercase">Official Event</Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-3">
                  <h4 className="text-xl font-bold">Academic Convergence 2026</h4>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed">Join 5,000 scholars for the ultimate networking session this December. Secure your spot now.</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-headline font-bold">Sync Progress</h3>
            <Card className="border-none rounded-[2rem] shadow-sm bg-white p-8 space-y-6">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900">GOLD STATUS</h4>
                  <p className="font-bold text-slate-400 uppercase text-[10px] tracking-widest">80% Synchronized</p>
                </div>
                <div className="text-3xl font-black text-primary">80%</div>
              </div>
              <Progress value={80} className="h-3 bg-slate-100" />
              <Button className="w-full h-12 rounded-xl font-bold bg-slate-900 text-white shadow-lg shadow-slate-200">Upgrade Hub</Button>
            </Card>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
