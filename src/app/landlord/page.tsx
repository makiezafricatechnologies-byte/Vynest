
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
    <div className="p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tighter">Business Overview</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">Real-time Asset Performance 2026</p>
        </div>
        <Link href="/landlord/properties">
          <Button className="h-14 px-8 rounded-2xl bg-[#1E3A8A] hover:bg-primary text-white font-black text-xs uppercase tracking-widest shadow-xl flex gap-3">
            <Plus className="h-5 w-5" /> Add New Property
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <Card className="rounded-[2.5rem] border-none shadow-sm bg-white p-8 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-blue-50 rounded-2xl text-[#1E3A8A]"><Home className="h-6 w-6" /></div>
            <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[8px]">+12%</Badge>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Properties</p>
            <p className="text-4xl font-headline font-black text-slate-900">08</p>
          </div>
        </Card>

        <Card className="rounded-[2.5rem] border-none shadow-sm bg-white p-8 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><CalendarCheck className="h-6 w-6" /></div>
            <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[8px]">94% Occupancy</Badge>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Bookings</p>
            <p className="text-4xl font-headline font-black text-slate-900">32</p>
          </div>
        </Card>

        <Card className="rounded-[2.5rem] border-none shadow-sm bg-[#1E3A8A] text-white p-8 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-white/10 rounded-2xl text-white"><TrendingUp className="h-6 w-6" /></div>
            <ArrowUpRight className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Revenue</p>
            <p className="text-4xl font-headline font-black">KSh 142k</p>
          </div>
        </Card>

        <Card className="rounded-[2.5rem] border-none shadow-sm bg-white p-8 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl"><ShieldCheck className="h-6 w-6" /></div>
            <Badge variant="outline" className="text-slate-400 font-black text-[8px]">Pending Release</Badge>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Escrow Hold</p>
            <p className="text-4xl font-headline font-black text-slate-900">KSh 28k</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Revenue Chart */}
        <Card className="lg:col-span-8 rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-black uppercase tracking-tight">Revenue Trend</h3>
            <select className="bg-slate-50 border-none rounded-xl text-[10px] font-black uppercase tracking-widest px-4 py-2 outline-none">
              <option>Last 6 Months</option>
              <option>Year 2026</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10, fontWeight: 900}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10, fontWeight: 900}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '16px'}}
                  itemStyle={{fontWeight: 900, fontSize: '12px'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#1E3A8A" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-4 rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8">
          <h3 className="text-2xl font-black uppercase tracking-tight">Recent Hub Syncs</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#1E3A8A] shadow-inner group-hover:bg-primary group-hover:text-white transition-all">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-0.5">
                  <p className="text-sm font-black text-slate-900 leading-none">New Booking Node</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Scholar ID: #VYN-{i}20</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-[#1E3A8A] leading-none">KSh 4,500</p>
                  <p className="text-[8px] text-slate-300 font-bold mt-1">2m ago</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full h-12 rounded-xl border-slate-100 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50">
            View All Ledger Entries <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </Card>
      </div>
    </div>
  );
}
