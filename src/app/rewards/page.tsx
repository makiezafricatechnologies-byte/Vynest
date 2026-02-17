
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Star, Target, Zap, Shield, Gift, Flame, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const LEADERBOARD = [
  { rank: 1, name: "Alice Mwangi", points: 4250, avatar: "https://picsum.photos/seed/u1/100/100" },
  { rank: 2, name: "John Doe", points: 3820, avatar: "https://picsum.photos/seed/u2/100/100" },
  { rank: 3, name: "Sarah King", points: 3410, avatar: "https://picsum.photos/seed/u3/100/100" },
  { rank: 4, name: "James Bond", points: 1420, avatar: "https://picsum.photos/seed/u4/100/100", me: true },
  { rank: 5, name: "Peter Parker", points: 1200, avatar: "https://picsum.photos/seed/u5/100/100" },
];

const BADGES = [
  { name: "Early Bird", icon: Flame, color: "text-orange-500", bg: "bg-orange-100", earned: true },
  { name: "Top Booker", icon: Shield, color: "text-blue-500", bg: "bg-blue-100", earned: true },
  { name: "Smart Shopper", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-100", earned: true },
  { name: "AI Explorer", icon: Star, color: "text-purple-500", bg: "bg-purple-100", earned: false },
  { name: "Campus Hero", icon: Target, color: "text-red-500", bg: "bg-red-100", earned: false },
];

export default function RewardsPage() {
  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-8">
        {/* Points Header */}
        <section className="text-center space-y-3 pt-6">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-amber-100 text-amber-500 rounded-full border-4 border-white shadow-xl">
            <Trophy className="h-12 w-12" />
          </div>
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold">1,420 <span className="text-lg text-muted-foreground">pts</span></h2>
            <p className="text-muted-foreground font-medium uppercase text-xs tracking-widest">Your Current Balance</p>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-headline font-bold">Badges Unlocked</h3>
            <span className="text-sm text-primary font-bold">View All</span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {BADGES.map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${badge.earned ? badge.bg : 'bg-muted grayscale'} shadow-sm`}>
                  <badge.icon className={`h-8 w-8 ${badge.earned ? badge.color : 'text-muted-foreground'}`} />
                </div>
                <span className={`text-[10px] font-bold ${badge.earned ? 'text-foreground' : 'text-muted-foreground'}`}>{badge.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Leaderboard */}
        <section className="space-y-4">
          <h3 className="text-lg font-headline font-bold">Campus Leaderboard</h3>
          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-0">
              {LEADERBOARD.map((user, i) => (
                <div 
                  key={i} 
                  className={`flex items-center justify-between p-4 border-b last:border-0 ${user.me ? 'bg-primary/5' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-bold w-4 text-center ${i < 3 ? 'text-amber-500' : 'text-muted-foreground'}`}>{user.rank}</span>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-0.5">
                      <span className={`font-bold text-sm ${user.me ? 'text-primary' : ''}`}>{user.name}</span>
                      {user.me && <Badge variant="secondary" className="text-[8px] h-4 bg-primary text-white">YOU</Badge>}
                    </div>
                  </div>
                  <span className="font-headline font-bold text-sm">{user.points} pts</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Earning Opportunities */}
        <section className="space-y-4">
          <h3 className="text-lg font-headline font-bold">How to earn more?</h3>
          <div className="grid grid-cols-1 gap-3">
            <Card className="border-none shadow-sm bg-primary text-white">
              <CardContent className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Gift className="h-6 w-6" />
                  <span className="font-bold">Book a Hostel</span>
                </div>
                <Badge variant="secondary" className="bg-white/20 text-white border-none">+50 pts</Badge>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm bg-accent text-white">
              <CardContent className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-6 w-6" />
                  <span className="font-bold">Marketplace Order</span>
                </div>
                <Badge variant="secondary" className="bg-white/20 text-white border-none">+20 pts</Badge>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
