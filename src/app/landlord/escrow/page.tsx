
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  Lock, 
  Unlock, 
  History, 
  Wallet,
  ArrowRight,
  Info,
  Clock,
  Loader2
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

export default function LandlordEscrow() {
  return (
    <div className="p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tighter">Escrow Hub</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">Secure Deposit Liquidity Protocol 2026</p>
        </div>
        <div className="flex items-center gap-4 bg-[#1E3A8A]/5 p-4 rounded-2xl border border-[#1E3A8A]/10">
          <ShieldCheck className="h-6 w-6 text-[#1E3A8A]" />
          <div className="space-y-0.5">
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Hub Security Status</p>
            <p className="text-xs font-black text-[#1E3A8A] uppercase">Fully Encrypted</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="rounded-[3rem] border-none shadow-sm bg-[#1E3A8A] text-white p-10 space-y-8 relative overflow-hidden group">
          <div className="relative z-10 space-y-10">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md"><Lock className="h-8 w-8" /></div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Total Held</h3>
            </div>
            <p className="text-6xl font-headline font-black tracking-tighter leading-none">KSh 42,500</p>
            <p className="text-xs font-bold opacity-60 leading-relaxed italic">"20% Security deposits held in institutional escrow nodes."</p>
          </div>
          <Unlock className="absolute -right-10 -bottom-10 h-64 w-64 opacity-5 rotate-12 group-hover:scale-110 transition-transform duration-[2000ms]" />
        </Card>

        <Card className="lg:col-span-2 rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8 flex flex-col justify-center">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center shadow-inner">
              <Unlock className="h-10 w-10" />
            </div>
            <div className="space-y-2 flex-1">
              <h4 className="text-3xl font-black uppercase tracking-tight">Release Eligibility</h4>
              <p className="text-slate-400 text-sm font-medium">Funds are released 24 hours after scholar move-in synchronization.</p>
            </div>
            <Button className="h-16 px-10 rounded-2xl bg-slate-900 font-black text-xs uppercase tracking-widest shadow-xl">
              REQUEST RELEASE
            </Button>
          </div>
        </Card>
      </div>

      <Card className="rounded-[3.5rem] border-none shadow-sm bg-white overflow-hidden">
        <div className="p-10 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-4">
            <History className="h-6 w-6 text-primary" /> Active Escrow Node Ledger
          </h3>
          <Badge variant="outline" className="border-slate-100 font-black text-[9px] uppercase tracking-widest px-4 py-1.5">Live Sync</Badge>
        </div>
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow className="border-none hover:bg-transparent">
              <TableHead className="px-10 h-14 font-black text-[9px] uppercase tracking-widest text-slate-400">Transaction Node</TableHead>
              <TableHead className="h-14 font-black text-[9px] uppercase tracking-widest text-slate-400">Scholar Hub</TableHead>
              <TableHead className="h-14 font-black text-[9px] uppercase tracking-widest text-slate-400">Property Hub</TableHead>
              <TableHead className="h-14 font-black text-[9px] uppercase tracking-widest text-slate-400">Escrow Value</TableHead>
              <TableHead className="h-14 font-black text-[9px] uppercase tracking-widest text-slate-400">Sync Status</TableHead>
              <TableHead className="h-14 font-black text-[9px] uppercase tracking-widest text-slate-400 text-right pr-10">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3, 4].map((i) => (
              <TableRow key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors h-24">
                <TableCell className="px-10">
                  <div className="space-y-1">
                    <p className="text-sm font-black text-slate-900 leading-none">#ESC-{i}920</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Initial Sync: 12 Jan</p>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-xs font-black text-slate-700">Alice Mwangi</p>
                  <p className="text-[8px] text-slate-400 uppercase font-black">@alice_sync</p>
                </TableCell>
                <TableCell>
                  <p className="text-xs font-black text-slate-700">Vynesto suites</p>
                  <p className="text-[8px] text-slate-400 uppercase font-black">Room 4B</p>
                </TableCell>
                <TableCell>
                  <p className="text-sm font-black text-[#1E3A8A]">KSh 4,500</p>
                  <p className="text-[8px] text-slate-300 font-bold uppercase">20% Deposit</p>
                </TableCell>
                <TableCell>
                  <Badge className="bg-blue-50 text-blue-600 border-none font-black text-[8px] uppercase tracking-widest px-3 py-1">
                    HELD IN HUB
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-10">
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-slate-50 text-slate-400 hover:text-primary">
                    <Info className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
