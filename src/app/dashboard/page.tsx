
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Wallet, 
  Trophy, 
  Calendar, 
  Clock, 
  Flame, 
  ShoppingBag, 
  ArrowRight, 
  Megaphone,
  Bell,
  Star,
  ChevronRight,
  User as UserIcon,
  ShieldCheck,
  Zap
} from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export default function Dashboard() {
  const { user } = useUser();
  const db = useFirestore();

  // Fetch student profile for accurate balance synchronization
  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        
        {/* 1. TOP: Financial Synchronization Core */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          <Card className="bg-slate-900 text-white border-none rounded-[3rem] shadow-2xl overflow-hidden relative group">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 opacity-60">
                  <Wallet className="h-5 w-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Liquid Hub Balance</span>
                </div>
                <Badge className="bg-primary border-none font-black text-[10px] px-4">KES</Badge>
              </div>
              <div className="text-7xl font-headline font-black tracking-tighter">
                KSh {studentData?.walletBalance?.toLocaleString() || "0"}
              </div>
              <Link href="/wallet" className="inline-flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-widest hover:gap-5 transition-all">
                Sync Wallet Node <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
              <Wallet className="w-80 h-80" />
            </div>
          </Card>

          <Card className="bg-white border-none rounded-[3rem] shadow-sm overflow-hidden relative group border-t-8 border-amber-400">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 text-slate-400">
                  <Trophy className="h-5 w-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Merit Points Sync</span>
                </div>
                <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[10px] px-4">GOLD RANK</Badge>
              </div>
              <div className="text-7xl font-headline font-black tracking-tighter text-slate-900">
                {studentData?.pointsBalance?.toLocaleString() || "1,420"} <span className="text-xl text-slate-300">pts</span>
              </div>
              <Link href="/rewards" className="inline-flex items-center gap-3 text-amber-500 font-black text-[10px] uppercase tracking-widest hover:gap-5 transition-all">
                Redeem Merit Node <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
              <Trophy className="w-80 h-80 text-amber-500" />
            </div>
          </Card>
        </section>

        {/* 2. Institutional Node: Events & Deadlines */}
        <section className="space-y-8">
          <div className="flex justify-between items-end px-2">
             <h3 className="text-3xl font-headline font-black tracking-tighter text-slate-900 uppercase">Institutional Sync</h3>
             <Badge variant="outline" className="border-slate-200 font-black text-[10px] h-8 px-6 bg-white shadow-sm">PORTAL 2026 ACTIVE</Badge>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Event */}
            <Card className="lg:col-span-2 rounded-[3.5rem] border-none bg-white shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all duration-700">
              <div className="md:w-1/2 relative h-72 md:h-auto">
                <img src="https://picsum.photos/seed/uonevent/800/800" className="w-full h-full object-cover" alt="Event" />
                <div className="absolute top-8 left-8">
                  <Badge className="bg-rose-600 border-none font-black text-[10px] px-6 py-2 shadow-2xl uppercase tracking-widest">CRITICAL SYNC</Badge>
                </div>
              </div>
              <CardContent className="md:w-1/2 p-12 flex flex-col justify-center space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                    <Calendar className="h-5 w-5" /> 24 Nov 2026
                  </div>
                  <h4 className="text-4xl font-black tracking-tighter leading-tight text-slate-900">Academic Convergence Hub</h4>
                </div>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">Join 5,000 scholars for the ultimate networking session at the Main Campus Hub. Synchronize your future goals.</p>
                <Button className="w-full rounded-[1.25rem] h-14 bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-xl hover:bg-primary transition-all">Attend Session</Button>
              </CardContent>
            </Card>

            {/* Deadlines Sidebar */}
            <div className="space-y-8">
              <Card className="rounded-[3.5rem] border-none bg-primary text-white p-10 space-y-8 shadow-2xl shadow-primary/20 relative overflow-hidden">
                <h4 className="font-black text-xl flex items-center gap-4 tracking-tight"><Clock className="h-6 w-6 text-white/60" /> SYNC DEADLINES</h4>
                <div className="space-y-8 relative z-10">
                  {[
                    { label: "Fee Balance Sync", date: "Dec 01", urgent: true },
                    { label: "Hostel Reporting", date: "Nov 30", urgent: false },
                    { label: "Exam Registration", date: "Dec 15", urgent: false }
                  ].map((d, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/10 pb-6 last:border-0 last:pb-0">
                      <div>
                        <p className="font-black text-base tracking-tight">{d.label}</p>
                        <p className={`text-[10px] font-black uppercase mt-1 tracking-widest ${d.urgent ? 'text-amber-300' : 'opacity-60'}`}>{d.date}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 opacity-40" />
                    </div>
                  ))}
                </div>
                <Zap className="absolute -right-10 -bottom-10 h-40 w-40 text-white opacity-5" />
              </Card>
            </div>
          </div>
        </section>

        {/* 3. Flash Sales Synchronizations */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 px-2">
            <div className="space-y-3">
              <h3 className="text-4xl font-headline font-black tracking-tighter flex items-center gap-4 uppercase">
                <Flame className="text-orange-500 h-10 w-10 animate-pulse" /> FLASH DEALS
              </h3>
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.3em]">Scholar Essential Marketplace Node</p>
            </div>
            <Link href="/shopping">
              <Button variant="outline" className="rounded-2xl h-14 px-10 font-black border-slate-200 hover:bg-slate-50 text-xs uppercase tracking-widest shadow-sm">Explore All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600", category: "Essentials" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600", category: "Wellness" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600", category: "Tech" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600", category: "Study" }
            ].map((prod, i) => (
              <Card key={i} className="border-none rounded-[2.5rem] shadow-sm overflow-hidden group bg-white hover:shadow-2xl transition-all duration-700">
                <div className="aspect-square relative overflow-hidden bg-slate-50">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[1500ms]" />
                  <Badge className="absolute top-6 left-6 bg-rose-500 border-none font-black shadow-2xl px-4 py-1.5">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <CardContent className="p-8 space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{prod.category}</p>
                    <h4 className="font-black text-slate-900 text-base leading-tight line-clamp-1">{prod.name}</h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-primary tracking-tighter">KSh {prod.price}</span>
                    <Button size="icon" className="rounded-[1.25rem] h-12 w-12 bg-slate-900 text-white hover:bg-primary transition-all shadow-xl">
                      <ShoppingBag className="h-6 w-6" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Sponsor Synchronization Highlights */}
        <section className="space-y-10 pb-16">
          <div className="flex justify-between items-end px-2">
            <h3 className="text-3xl font-headline font-black tracking-tighter flex items-center gap-4 uppercase">
              <ShieldCheck className="h-8 w-8 text-primary" /> Sponsor Synchronization
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <Card className="rounded-[3.5rem] border-none bg-white p-2 shadow-sm group hover:shadow-2xl transition-all duration-700">
              <div className="relative h-72 w-full rounded-[3rem] overflow-hidden">
                <img src="https://picsum.photos/seed/safpromo/1200/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Safaricom" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-10 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400 mb-2">Institutional Partner Hub</p>
                  <h4 className="text-4xl font-black tracking-tighter">Safaricom Scholar Bundles</h4>
                  <p className="text-sm font-medium opacity-80 mt-3 leading-relaxed max-w-sm">Get 50GB + 2GB daily for academic synchronization nodes at KSh 1,000/mo.</p>
                </div>
              </div>
            </Card>
            
            <Card className="rounded-[3.5rem] border-none bg-white p-2 shadow-sm group hover:shadow-2xl transition-all duration-700">
              <div className="relative h-72 w-full rounded-[3rem] overflow-hidden">
                <img src="https://picsum.photos/seed/equitybank/1200/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Equity" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-10 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-400 mb-2">Official Financial Node</p>
                  <h4 className="text-4xl font-black tracking-tighter">Equity Scholar Loans</h4>
                  <p className="text-sm font-medium opacity-80 mt-3 leading-relaxed max-w-sm">Flexible tuition synchronization for verified 2026 academic survivors.</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

      </main>
      <Navbar />
    </div>
  );
}
