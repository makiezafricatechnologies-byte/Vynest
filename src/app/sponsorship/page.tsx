
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Landmark, ShieldCheck, Mail, Calendar, Target, Zap, Globe, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const SPONSORS = [
  {
    id: "s1",
    name: "Safaricom Foundations",
    title: "Data & Tech Scholarship",
    value: "KSh 50,000 / Semester",
    deadline: "20 Dec 2026",
    category: "Connectivity",
    logo: "https://picsum.photos/seed/saf1/200/200"
  },
  {
    id: "s2",
    name: "Equity Bank Hub",
    title: "Wings to Fly High Hub",
    value: "Full Tuition + Rent",
    deadline: "15 Jan 2027",
    category: "Financial",
    logo: "https://picsum.photos/seed/eq1/200/200"
  },
  {
    id: "s3",
    name: "Vynesto Institutional Fund",
    title: "Hon. Ezra Maina Merit Grant",
    value: "KSh 25,000 Grant",
    deadline: "30 Nov 2026",
    category: "Merit Based",
    logo: "https://picsum.photos/seed/vyn1/200/200"
  }
];

export default function SponsorshipPage() {
  const [applyingId, setApplyingId] = useState<string | null>(null);

  const handleApply = (id: string) => {
    setApplyingId(id);
    setTimeout(() => {
      setApplyingId(null);
      toast({ 
        title: "Application Protocol Initialized", 
        description: "Institutional node verified. Please synchronize your supporting documents in the next 24 hours." 
      });
    }, 2000);
  };

  return (
    <div className="pb-32 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Sponsor Hub</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-[0.4em]">Apply for Scholarships & Institutional Grants</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
            <Input placeholder="Search scholarship nodes..." className="pl-14 h-16 rounded-[1.5rem] bg-white border-none shadow-sm font-bold text-lg" />
          </div>
          <Button className="h-16 px-10 rounded-[1.5rem] bg-slate-900 text-white font-black hover:bg-primary transition-all">SEARCH HUB</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <Card className="rounded-[2.5rem] border-none bg-emerald-600 text-white p-10 space-y-4 shadow-xl shadow-emerald-100">
             <Landmark className="h-10 w-10 opacity-60" />
             <div className="space-y-1">
               <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Total Funding Live</p>
               <p className="text-4xl font-black tracking-tighter">KSh 12.4M</p>
             </div>
           </Card>
           <Card className="rounded-[2.5rem] border-none bg-slate-900 text-white p-10 space-y-4 shadow-xl">
             <Target className="h-10 w-10 opacity-60 text-primary" />
             <div className="space-y-1">
               <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Available Slots</p>
               <p className="text-4xl font-black tracking-tighter">452 Nodes</p>
             </div>
           </Card>
           <Card className="rounded-[2.5rem] border-none bg-white p-10 space-y-4 shadow-sm border border-slate-100">
             <Globe className="h-10 w-10 text-primary opacity-60" />
             <div className="space-y-1">
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Partners</p>
               <p className="text-4xl font-black tracking-tighter text-slate-900">24 Hubs</p>
             </div>
           </Card>
        </div>

        {/* Sponsor Grid */}
        <section className="space-y-8">
          <h3 className="text-3xl font-black uppercase tracking-tight px-2">Active Opportunities</h3>
          <div className="space-y-6">
            {SPONSORS.map((s) => (
              <Card key={s.id} className="rounded-[3rem] border-none bg-white shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-700">
                <CardContent className="p-10 flex flex-col lg:flex-row items-center justify-between gap-10">
                  <div className="flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
                    <img src={s.logo} className="w-24 h-24 rounded-[2rem] object-cover shadow-inner bg-slate-50 border border-slate-100" alt={s.name} />
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <h4 className="text-3xl font-black text-slate-900 tracking-tight">{s.title}</h4>
                        <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] px-4 py-1.5 uppercase tracking-widest">{s.category}</Badge>
                      </div>
                      <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{s.name}</p>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-6 text-xs font-black text-slate-400 uppercase tracking-widest pt-2">
                        <span className="flex items-center gap-2 text-emerald-500"><Zap className="h-4 w-4" /> {s.value}</span>
                        <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> Deadline: {s.deadline}</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    disabled={applyingId === s.id}
                    onClick={() => handleApply(s.id)}
                    className="w-full lg:w-auto h-16 px-12 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-xl active:scale-95"
                  >
                    {applyingId === s.id ? <Loader2 className="h-6 w-6 animate-spin" /> : "INITIALIZE APPLICATION"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Support CTA */}
        <section className="pb-20">
          <Card className="rounded-[4rem] border-none bg-slate-900 text-white p-10 md:p-16 relative overflow-hidden group">
            <div className="relative z-10 max-w-2xl space-y-8 text-center mx-auto">
              <ShieldCheck className="h-16 w-16 text-primary mx-auto opacity-80" />
              <h3 className="text-4xl font-black tracking-tighter uppercase leading-tight">Become a Vynesto Sponsor</h3>
              <p className="text-slate-400 font-medium leading-relaxed">Join the global synchronization of 2026 Academic Survivors. Fund a node and shape the future of African scholarship.</p>
              <Button className="h-16 px-12 rounded-2xl bg-primary text-white font-black shadow-3xl shadow-primary/20 hover:scale-105 transition-all">
                PARTNER WITH US
              </Button>
            </div>
            <Landmark className="absolute -left-20 -bottom-20 w-96 h-96 opacity-5 rotate-12" />
          </Card>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
