"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  CalendarCheck, 
  TrendingUp, 
  ShieldCheck, 
  Plus,
  ArrowUpRight,
  Clock,
  MapPin,
  ChevronRight,
  Wallet
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import Link from "next/link";

const data = [
  { name: 'Sept', revenue: 45000 },
  { name: 'Oct', revenue: 52000 },
  { name: 'Nov', revenue: 48000 },
  { name: 'Dec', revenue: 61000 },
  { name: 'Jan', revenue: 55000 },
  { name: 'Feb', revenue: 72000 },
];

export default function LandlordDashboard() {
  return (
    <div className="p-4 md:p-8 space-y-8 md:space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-headline font-black tracking-tighter">Business Overview</h1>
          <p className="text-slate-400 font-bold uppercase text-[9px] tracking-[0.3em]">Real-time Asset Performance 2026</p>
        </div>
        <Link href="/landlord/properties">
          <Button size="sm" className="h-11 px-6 rounded-xl bg-[#1E3A8A] hover:bg-primary text-white font-black text-[10px] uppercase tracking-widest shadow-xl flex gap-2">
            <Plus className="h-4 w-4" /> Add New Property
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="smart-card p-5 md:p-6 space-y-3">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-blue-50 rounded-xl text-[#1E3A8A]"><Home className="h-5 w-5" /></div>
            <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[8px]">+12%</Badge>
          </div>
          <div className="space-y-0.5">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Properties</p>
            <p className="text-3xl font-headline font-black text-slate-900">08</p>
          </div>
        </Card>

        <Card className="smart-card p-5 md:p-6 space-y-3">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl"><CalendarCheck className="h-5 w-5" /></div>
            <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[8px]">94%</Badge>
          </div>
          <div className="space-y-0.5">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Bookings</p>
            <p className="text-3xl font-headline font-black text-slate-900">32</p>
          </div>
        </Card>

        <Card className="smart-card bg-[#1E3A8A] text-white p-5 md:p-6 space-y-3">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-white/10 rounded-xl text-white"><TrendingUp className="h-5 w-5" /></div>
            <ArrowUpRight className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="space-y-0.5">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Monthly Rev</p>
            <p className="text-3xl font-headline font-black">KSh 142k</p>
          </div>
        </Card>

        <Card className="smart-card p-5 md:p-6 space-y-3">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-slate-50 text-slate-400 rounded-xl"><ShieldCheck className="h-5 w-5" /></div>
            <Badge variant="outline" className="text-slate-400 font-black text-[8px] px-1 h-4">Pending</Badge>
          </div>
          <div className="space-y-0.5">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Escrow Hold</p>
            <p className="text-3xl font-headline font-black text-slate-900">KSh 28k</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        {/* Revenue Chart */}
        <Card className="lg:col-span-8 smart-card p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-black uppercase tracking-tight">Revenue Trend</h3>
            <select className="bg-slate-50 border-none rounded-lg text-[9px] font-black uppercase tracking-widest px-3 py-1.5 outline-none">
              <option>Last 6 Months</option>
              <option>Year 2026</option>
            </select>
          </div>
          <div className="h-[250px] md:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 9, fontWeight: 900}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 9, fontWeight: 900}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px'}}
                  itemStyle={{fontWeight: 900, fontSize: '11px'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#1E3A8A" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-4 smart-card p-6 md:p-8 space-y-6">
          <h3 className="text-lg font-black uppercase tracking-tight">Recent Hub Syncs</h3>
          <div className="space-y-5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3 group cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-[#1E3A8A] shadow-inner group-hover:bg-primary group-hover:text-white transition-all">
                  <CalendarCheck className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-0.5">
                  <p className="text-[11px] font-black text-slate-900 leading-none">New Booking Node</p>
                  <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">#VYN-{i}20</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-[#1E3A8A] leading-none">KSh 4,500</p>
                  <p className="text-[7px] text-slate-300 font-bold mt-1">2m ago</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full h-10 rounded-xl border-slate-100 font-black text-[9px] uppercase tracking-widest hover:bg-slate-50">
            View All Entries <ChevronRight className="h-3 w-3 ml-1" />
          </Button>
        </Card>
      </div>
    </div>
  );
}
