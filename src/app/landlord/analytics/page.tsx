
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Target, 
  PieChart as PieIcon, 
  ShieldCheck,
  Zap,
  Loader2
} from "lucide-react";

const revenueData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 6000 },
  { name: 'Thu', value: 8000 },
  { name: 'Fri', value: 5000 },
  { name: 'Sat', value: 9000 },
  { name: 'Sun', value: 7000 },
];

const occupancyData = [
  { name: 'Occupied', value: 85, color: '#1E3A8A' },
  { name: 'Available', value: 15, color: '#F1F5F9' },
];

export default function LandlordAnalytics() {
  return (
    <div className="p-10 space-y-10">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-black tracking-tighter">Institutional Analytics</h1>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">Asset Performance Node v2.6</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Occupancy Hub */}
        <Card className="lg:col-span-4 rounded-[3.5rem] border-none shadow-sm bg-white p-10 space-y-8 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
              <Target className="h-6 w-6 text-primary" /> Occupancy Rate
            </h3>
            <p className="text-slate-400 text-xs font-medium">Real-time room synchronization status.</p>
          </div>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={occupancyData}
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {occupancyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-5xl font-headline font-black text-slate-900 tracking-tighter">85%</span>
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">SYNCED Hubs</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" /> Occupied
              </span>
              <span className="font-black text-slate-900">32 Units</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-200" /> Vacant
              </span>
              <span className="font-black text-slate-900">06 Units</span>
            </div>
          </div>
        </Card>

        {/* Growth Trends */}
        <Card className="lg:col-span-8 rounded-[3.5rem] border-none shadow-sm bg-white p-10 space-y-10">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-emerald-500" /> Growth Trajectory
              </h3>
              <p className="text-slate-400 text-xs font-medium">Weekly engagement & conversion metrics.</p>
            </div>
            <div className="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 flex items-center gap-4">
               <Zap className="h-5 w-5 text-emerald-600 fill-current animate-pulse" />
               <div className="text-right leading-none">
                 <p className="text-[8px] font-black text-emerald-700 uppercase tracking-widest">ROI node</p>
                 <p className="text-xl font-headline font-black text-emerald-700">+24.8%</p>
               </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10, fontWeight: 900}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10, fontWeight: 900}} />
                <Tooltip 
                  cursor={{fill: '#F8FAFC'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '16px'}}
                />
                <Bar dataKey="value" fill="#1E3A8A" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
