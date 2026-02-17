
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  User as UserIcon
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/firebase";

export default function Dashboard() {
  const { user } = useUser();

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        
        {/* 1. TOP: Financial Synchronization Core */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-slate-900 text-white border-none rounded-[2.5rem] shadow-2xl overflow-hidden relative group">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 opacity-60">
                  <Wallet className="h-5 w-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Liquid Synchronization</span>
                </div>
                <Badge className="bg-primary border-none font-black text-[10px]">KES</Badge>
              </div>
              <div className="text-6xl font-headline font-black tracking-tighter">KSh 4,250</div>
              <Link href="/wallet" className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest hover:gap-4 transition-all">
                Manage Wallet <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
              <Wallet className="w-64 h-64" />
            </div>
          </Card>

          <Card className="bg-white border-none rounded-[2.5rem] shadow-sm overflow-hidden relative group">
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 text-slate-400">
                  <Trophy className="h-5 w-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Merit Synchronization</span>
                </div>
                <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[10px]">GOLD</Badge>
              </div>
              <div className="text-6xl font-headline font-black tracking-tighter text-slate-900">1,420 <span className="text-xl text-slate-300">pts</span></div>
              <Link href="/rewards" className="inline-flex items-center gap-2 text-amber-500 font-black text-[10px] uppercase tracking-widest hover:gap-4 transition-all">
                Redeem Merit <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
              <Trophy className="w-64 h-64 text-amber-500" />
            </div>
          </Card>
        </section>

        {/* 2. Institutional Synchronization: Events & Deadlines */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-headline font-black tracking-tight">Institutional Node</h3>
             <Badge variant="outline" className="border-slate-200 font-black text-[10px] h-6 px-4">UON HUB SYNC</Badge>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Event */}
            <Card className="lg:col-span-2 rounded-[2.5rem] border-none bg-white shadow-sm overflow-hidden flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 relative h-64 md:h-auto">
                <img src="https://picsum.photos/seed/uonevent/800/800" className="w-full h-full object-cover" alt="Event" />
                <div className="absolute top-6 left-6">
                  <Badge className="bg-rose-600 border-none font-black text-[10px] px-4 py-1.5 shadow-xl">MAJOR EVENT</Badge>
                </div>
              </div>
              <CardContent className="md:w-1/2 p-10 flex flex-col justify-center space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest">
                    <Calendar className="h-4 w-4" /> 24 Nov 2026
                  </div>
                  <h4 className="text-3xl font-black tracking-tighter leading-none text-slate-900">Academic Convergence Hub</h4>
                </div>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">Join 5,000 scholars for the ultimate networking session. Synchronize your future with industry leaders at the Main Campus Hub.</p>
                <Button className="w-full rounded-2xl h-12 bg-slate-900 font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-200">Attend Sync</Button>
              </CardContent>
            </Card>

            {/* Deadlines Sidebar */}
            <div className="space-y-6">
              <Card className="rounded-[2.5rem] border-none bg-primary text-white p-8 space-y-6 shadow-xl shadow-primary/20">
                <h4 className="font-black text-lg flex items-center gap-3"><Clock className="h-5 w-5" /> SYNC DEADLINES</h4>
                <div className="space-y-6">
                  {[
                    { label: "Fee Balance Sync", date: "Dec 01", urgent: true },
                    { label: "Hostel Reporting", date: "Nov 30", urgent: false },
                    { label: "Exam Registration", date: "Dec 15", urgent: false }
                  ].map((d, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <div>
                        <p className="font-bold text-sm">{d.label}</p>
                        <p className={`text-[10px] font-black uppercase ${d.urgent ? 'text-amber-300' : 'opacity-60'}`}>{d.date}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 opacity-40" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 3. Flash Sales Synchronizations */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-4xl font-headline font-black tracking-tighter flex items-center justify-center md:justify-start gap-3">
                <Flame className="text-orange-500 h-10 w-10" /> FLASH DEALS
              </h3>
              <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Scholar Essential Sync</p>
            </div>
            <Link href="/shopping">
              <Button variant="outline" className="rounded-2xl h-12 px-8 font-black border-slate-200 hover:bg-slate-50">View All Syncs</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600", category: "Essentials" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600", category: "Wellness" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600", category: "Tech" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600", category: "Study" }
            ].map((prod, i) => (
              <Card key={i} className="border-none rounded-[2rem] shadow-sm overflow-hidden group bg-white hover:shadow-2xl transition-all duration-500">
                <div className="aspect-square relative overflow-hidden bg-slate-50">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <Badge className="absolute top-4 left-4 bg-rose-500 border-none font-black shadow-lg">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{prod.category}</p>
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{prod.name}</h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black text-primary tracking-tighter">KSh {prod.price}</span>
                    <Button size="icon" className="rounded-xl h-10 w-10 bg-slate-900 text-white hover:bg-primary">
                      <ShoppingBag className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Sponsor Synchronization Highlights */}
        <section className="space-y-8 pb-12">
          <div className="flex justify-between items-end">
            <h3 className="text-2xl font-headline font-black tracking-tight flex items-center gap-3">
              <Megaphone className="h-6 w-6 text-primary" /> Sponsor Highlights
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="rounded-[3rem] border-none bg-white p-2 shadow-sm group hover:shadow-xl transition-all duration-700">
              <div className="relative h-64 w-full rounded-[2.5rem] overflow-hidden">
                <img src="https://picsum.photos/seed/safpromo/1200/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Safaricom" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">Official Partner Sync</p>
                  <h4 className="text-3xl font-black tracking-tighter">Safaricom Scholar Bundles</h4>
                  <p className="text-sm font-medium opacity-80 mt-2">Get 50GB + 2GB daily for education nodes at KSh 1,000/mo.</p>
                </div>
              </div>
            </Card>
            
            <Card className="rounded-[3rem] border-none bg-white p-2 shadow-sm group hover:shadow-xl transition-all duration-700">
              <div className="relative h-64 w-full rounded-[2.5rem] overflow-hidden">
                <img src="https://picsum.photos/seed/equitybank/1200/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Equity" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-400">Official Partner Sync</p>
                  <h4 className="text-3xl font-black tracking-tighter">Equity Scholar Loans</h4>
                  <p className="text-sm font-medium opacity-80 mt-2">Flexible tuition synchronization for verified 2026 scholars.</p>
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

