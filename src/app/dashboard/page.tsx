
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
  ChevronRight,
  User as UserIcon
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/firebase";

export default function Dashboard() {
  const { user } = useUser();
  const isVerified = false;

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-10">
        {/* Identity Section */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 py-4">
          <div className="flex items-center gap-6">
             <div className="h-20 w-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                <UserIcon className="h-10 w-10" />
             </div>
             <div className="space-y-1">
                <h1 className="text-4xl md:text-5xl font-headline font-black text-slate-900 tracking-tighter">Welcome, {user?.displayName?.split(' ')[0] || "Scholar"}</h1>
                <div className="flex items-center gap-3">
                  <Badge className="bg-emerald-100 text-emerald-700 border-none font-black uppercase text-[10px] h-6 px-4">STATUS: ACTIVE</Badge>
                  <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">UoN Hub • 2026 Cycle</p>
                </div>
             </div>
          </div>
          
          {!isVerified && (
            <div className="bg-amber-50 border border-amber-200/50 p-6 rounded-[2.5rem] flex items-center gap-6 max-w-md shadow-sm">
              <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shrink-0">
                <AlertTriangle className="h-7 w-7 text-white" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-amber-900 text-sm uppercase tracking-tight">Sync Protocol Warning</h4>
                <p className="text-xs text-amber-700/80 font-medium">Identity verification incomplete. High-value syncs locked.</p>
                <Link href="/profile" className="inline-block text-amber-900 font-black text-[10px] uppercase tracking-widest underline underline-offset-4 mt-2 hover:text-amber-700 transition-colors">Resolve Now</Link>
              </div>
            </div>
          )}
        </section>

        {/* Core Financial Balances */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-white border-none rounded-[3rem] shadow-sm overflow-hidden relative group transition-all hover:shadow-xl hover:-translate-y-1 duration-500">
            <CardContent className="p-12 space-y-8 relative z-10">
              <div className="flex items-center gap-3 text-slate-400">
                <Wallet className="h-6 w-6" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Liquid Synchronization</span>
              </div>
              <div className="text-5xl md:text-7xl font-headline font-black text-slate-900 tracking-tighter">KSh 4,250</div>
              <div className="flex gap-4 pt-4">
                <Link href="/wallet">
                  <Button className="bg-primary text-white rounded-2xl px-10 h-14 font-black text-base shadow-2xl shadow-primary/30 active:scale-95 transition-all">
                    Sync Funds <Plus className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000">
              <Wallet className="w-64 h-64 text-primary" />
            </div>
          </Card>

          <Card className="bg-slate-900 text-white border-none rounded-[3rem] shadow-2xl overflow-hidden relative group transition-all hover:-translate-y-1 duration-500">
            <CardContent className="p-12 space-y-8 relative z-10">
              <div className="flex items-center gap-3 text-white/40">
                <Trophy className="h-6 w-6" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Merit Synchronization</span>
              </div>
              <div className="text-5xl md:text-7xl font-headline font-black tracking-tighter text-amber-400">1,420 <span className="text-2xl text-white/40">pts</span></div>
              <div className="flex gap-4 pt-4">
                <Link href="/rewards">
                  <Button className="bg-white text-slate-900 rounded-2xl px-10 h-14 font-black text-base active:scale-95 transition-all shadow-xl">
                    Redeem Merit <ArrowUpRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000">
              <Trophy className="w-64 h-64 text-amber-400" />
            </div>
          </Card>
        </section>

        {/* Dynamic Synchronization Hubs */}
        <section className="space-y-8 pt-8">
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-headline font-black tracking-tight">Active Sync Hubs</h3>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Ecosystem 2026</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Shelter Hub', icon: Bed, href: '/housing', color: 'bg-blue-600', shadow: 'shadow-blue-200' },
              { label: 'Market Hub', icon: ShoppingBag, href: '/shopping', color: 'bg-primary', shadow: 'shadow-primary/20' },
              { label: 'Gig Hub', icon: Briefcase, href: '/gigs', color: 'bg-amber-600', shadow: 'shadow-amber-200' },
              { label: 'SOS Hub', icon: Zap, href: '/campus', color: 'bg-rose-600', shadow: 'shadow-rose-200' },
            ].map((hub) => (
              <Link key={hub.label} href={hub.href} className="group space-y-4">
                <div className={`aspect-square ${hub.color} rounded-[3rem] flex items-center justify-center text-white shadow-2xl ${hub.shadow} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <hub.icon className="h-12 w-12" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] block text-center text-slate-500 group-hover:text-primary transition-colors">{hub.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Streams & Progress */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-10 pb-12">
          <div className="lg:col-span-2 space-y-10">
            <h3 className="text-2xl font-headline font-black tracking-tight">Ecosystem Stream</h3>
            {[1, 2].map((i) => (
              <Card key={i} className="overflow-hidden border-none rounded-[3.5rem] shadow-sm bg-white hover:shadow-xl transition-all duration-700 cursor-pointer group">
                <div className="relative h-72 w-full overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/feed2026_${i}/1200/600`} 
                    alt="Campus" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute top-8 left-8">
                    <Badge className="bg-primary border-none h-10 px-6 font-black text-[10px] uppercase tracking-widest shadow-2xl">Verified Hub Event</Badge>
                  </div>
                </div>
                <CardContent className="p-10 space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="text-3xl font-black tracking-tighter">Academic Convergence 2026</h4>
                    <span className="text-[10px] font-black text-slate-300 uppercase">24 Nov</span>
                  </div>
                  <p className="text-base font-medium text-slate-500 leading-relaxed max-w-2xl">Join 5,000 scholars for the ultimate networking session. Synchronize your future with industry leaders.</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-10">
            <h3 className="text-2xl font-headline font-black tracking-tight">Sync Protocol</h3>
            <Card className="border-none rounded-[3.5rem] shadow-2xl bg-white p-10 space-y-10 border-t-8 border-primary">
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <h4 className="font-black text-slate-900 text-xl tracking-tight uppercase">Gold Sync Status</h4>
                  <p className="font-bold text-slate-400 uppercase text-[10px] tracking-[0.3em]">80% Synchronized</p>
                </div>
                <div className="text-4xl font-black text-primary tracking-tighter">80%</div>
              </div>
              <div className="space-y-6">
                 <Progress value={80} className="h-4 bg-slate-50" />
                 <p className="text-xs text-slate-500 font-medium leading-relaxed">You are 20% away from unlocking the **Gold Sync** tier which offers zero shopping fees and exclusive high-value gigs.</p>
              </div>
              <Button className="w-full h-16 rounded-[2rem] font-black text-base bg-slate-900 text-white shadow-2xl shadow-slate-200 active:scale-95 transition-all">OPTIMIZE HUB</Button>
            </Card>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
