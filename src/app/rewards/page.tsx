
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Star, Target, Zap, Shield, Gift, Flame, ShoppingBag, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

const BADGES = [
  { name: "Early Bird", icon: Flame, color: "text-orange-500", bg: "bg-orange-100", earned: true },
  { name: "Top Booker", icon: Shield, color: "text-blue-500", bg: "bg-blue-100", earned: true },
  { name: "Smart Shopper", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-100", earned: true },
  { name: "AI Explorer", icon: Star, color: "text-purple-500", bg: "bg-purple-100", earned: false },
  { name: "Campus Hero", icon: Target, color: "text-red-500", bg: "bg-red-100", earned: false },
];

export default function RewardsPage() {
  const { user } = useUser();
  const db = useFirestore();

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData, isLoading } = useDoc(studentRef);

  const LEADERBOARD = [
    { rank: 1, name: "Alice Mwangi", points: 42500, avatar: "https://picsum.photos/seed/u1/100/100" },
    { rank: 2, name: "John Doe", points: 38200, avatar: "https://picsum.photos/seed/u2/100/100" },
    { rank: 3, name: "Sarah King", points: 34100, avatar: "https://picsum.photos/seed/u3/100/100" },
    { 
      rank: 4, 
      name: studentData?.name || user?.displayName || "Scholar", 
      points: studentData?.pointsBalance || 0, 
      avatar: studentData?.avatarUrl || user?.photoURL || "https://picsum.photos/seed/u4/100/100", 
      me: true 
    },
    { rank: 5, name: "Peter Parker", points: 12000, avatar: "https://picsum.photos/seed/u5/100/100" },
  ];

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        {/* Points Header */}
        <section className="text-center space-y-4 pt-10">
          <div className="relative inline-flex items-center justify-center w-32 h-32 bg-amber-50 text-amber-500 rounded-full border-8 border-white shadow-2xl transition-transform hover:scale-105 duration-500">
            <Trophy className="h-16 w-16" />
            <div className="absolute -top-2 -right-2 bg-primary text-white p-2 rounded-full shadow-lg">
              <Star className="h-5 w-5 fill-current" />
            </div>
          </div>
          <div className="space-y-1">
            {isLoading ? (
              <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-slate-300" /></div>
            ) : (
              <h2 className="text-6xl md:text-8xl font-headline font-black tracking-tighter text-slate-900 leading-none">
                {studentData?.pointsBalance?.toLocaleString() || "0"} 
                <span className="text-2xl text-slate-300 ml-2 font-body uppercase">pts</span>
              </h2>
            )}
            <p className="text-slate-400 font-black uppercase text-xs tracking-[0.4em]">Verified Merit Balance Node</p>
          </div>
        </section>

        {/* Badges Hub */}
        <section className="space-y-8">
          <div className="flex justify-between items-end px-2">
            <h3 className="text-2xl font-black tracking-tight uppercase">Badges Unlocked</h3>
            <span className="text-[10px] font-black text-primary uppercase tracking-widest cursor-pointer hover:underline">Sync All Nodes</span>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide px-2">
            {BADGES.map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-4 shrink-0 group">
                <div className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center transition-all duration-500 shadow-sm ${badge.earned ? badge.bg + ' group-hover:scale-110 group-hover:shadow-xl' : 'bg-slate-100 grayscale opacity-40'}`}>
                  <badge.icon className={`h-10 w-10 ${badge.earned ? badge.color : 'text-slate-400'}`} />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${badge.earned ? 'text-slate-900' : 'text-slate-400'}`}>{badge.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Leaderboard Hub */}
        <section className="space-y-8">
          <h3 className="text-2xl font-black tracking-tight uppercase px-2">Institutional Ranking</h3>
          <Card className="rounded-[3rem] border-none shadow-sm overflow-hidden bg-white">
            <CardContent className="p-0">
              {LEADERBOARD.sort((a, b) => b.points - a.points).map((entry, i) => (
                <div 
                  key={i} 
                  className={`flex items-center justify-between p-8 border-b border-slate-50 last:border-0 transition-colors ${entry.me ? 'bg-amber-50/50' : 'hover:bg-slate-50/50'}`}
                >
                  <div className="flex items-center gap-6">
                    <span className={`text-2xl font-black w-8 text-center ${i < 3 ? 'text-amber-500' : 'text-slate-300'}`}>{i + 1}</span>
                    <Avatar className="h-16 w-16 border-4 border-white shadow-sm">
                      <AvatarImage src={entry.avatar} className="object-cover" />
                      <AvatarFallback className="bg-slate-100 text-slate-400 font-black">{entry.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <span className={`text-xl font-black tracking-tight ${entry.me ? 'text-primary' : 'text-slate-900'}`}>{entry.name}</span>
                      {entry.me && (
                        <div className="flex items-center gap-2">
                          <Badge className="bg-primary border-none text-[8px] h-5 px-3 font-black uppercase tracking-widest">PRO SCHOLAR</Badge>
                          <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Sync Active</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-headline font-black tracking-tighter text-slate-900">{entry.points.toLocaleString()}</span>
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">PTS</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Merit Gigs */}
        <section className="space-y-8 pb-10">
          <h3 className="text-2xl font-black tracking-tight uppercase px-2">Earn Merit Nodes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="rounded-[2.5rem] border-none shadow-sm bg-primary text-white p-10 hover:shadow-2xl transition-all group relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-center">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md">
                    <Gift className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="font-black text-2xl tracking-tight">Sync Housing Hub</span>
                    <p className="text-[10px] font-bold opacity-60 uppercase tracking-[0.2em] mt-1">20% Escrow Commitment</p>
                  </div>
                </div>
                <Badge className="bg-white/20 text-white border-none font-black text-xs h-10 px-6">+50 PTS</Badge>
              </div>
              <Zap className="absolute -right-8 -bottom-8 h-32 w-32 text-white opacity-5 group-hover:scale-125 transition-transform duration-1000" />
            </Card>

            <Card className="rounded-[2.5rem] border-none shadow-sm bg-slate-900 text-white p-10 hover:shadow-2xl transition-all group relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-center">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="font-black text-2xl tracking-tight">Marketplace Order</span>
                    <p className="text-[10px] font-bold opacity-60 uppercase tracking-[0.2em] mt-1">Essential Sync Protocol</p>
                  </div>
                </div>
                <Badge className="bg-amber-500 text-white border-none font-black text-xs h-10 px-6">+20 PTS</Badge>
              </div>
              <Flame className="absolute -right-8 -bottom-8 h-32 w-32 text-white opacity-5 group-hover:scale-125 transition-transform duration-1000" />
            </Card>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
