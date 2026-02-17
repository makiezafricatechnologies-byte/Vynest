
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, Trophy, Bed, ShoppingBag, ArrowUpRight, Plus, Brain } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        {/* Welcome Section */}
        <section className="space-y-1">
          <h2 className="text-2xl font-headline font-bold">Hello, James! 👋</h2>
          <p className="text-muted-foreground">Third Year • Computer Science • UoN</p>
        </section>

        {/* Balance Cards */}
        <section className="grid grid-cols-2 gap-4">
          <Card className="bg-primary text-white border-none overflow-hidden relative">
            <CardContent className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Wallet className="h-4 w-4" />
                <span className="text-sm font-medium">Wallet Balance</span>
              </div>
              <div className="text-2xl font-bold">KSh 4,250</div>
              <div className="pt-2">
                <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none rounded-lg h-8">
                  Top Up <Plus className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Wallet className="w-24 h-24" />
            </div>
          </Card>

          <Card className="bg-accent text-white border-none overflow-hidden relative">
            <CardContent className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-white/80">
                <Trophy className="h-4 w-4" />
                <span className="text-sm font-medium">Vynesto Points</span>
              </div>
              <div className="text-2xl font-bold">1,420 pts</div>
              <div className="pt-2">
                <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none rounded-lg h-8">
                  Redeem <ArrowUpRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Trophy className="w-24 h-24" />
            </div>
          </Card>
        </section>

        {/* Quick Actions */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-headline font-bold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-4 gap-4 text-center">
            <Link href="/housing" className="space-y-2">
              <div className="aspect-square bg-white border rounded-2xl flex items-center justify-center text-primary shadow-sm">
                <Bed className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">Housing</span>
            </Link>
            <Link href="/shopping" className="space-y-2">
              <div className="aspect-square bg-white border rounded-2xl flex items-center justify-center text-accent shadow-sm">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">Shop</span>
            </Link>
            <Link href="/wellness" className="space-y-2">
              <div className="aspect-square bg-white border rounded-2xl flex items-center justify-center text-purple-600 shadow-sm">
                <Brain className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">AI Study</span>
            </Link>
            <Link href="/rewards" className="space-y-2">
              <div className="aspect-square bg-white border rounded-2xl flex items-center justify-center text-amber-500 shadow-sm">
                <Trophy className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">Badges</span>
            </Link>
          </div>
        </section>

        {/* Rewards Progress */}
        <Card className="border-none shadow-md overflow-hidden bg-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-end mb-4">
              <div className="space-y-1">
                <h4 className="font-bold">Gold Tier Status</h4>
                <p className="text-xs text-muted-foreground">Only 580 pts until Platinum!</p>
              </div>
              <Badge variant="secondary" className="bg-amber-100 text-amber-700 font-bold">80%</Badge>
            </div>
            <Progress value={80} className="h-2 bg-muted" />
          </CardContent>
        </Card>

        {/* News & Updates */}
        <section className="space-y-4">
          <h3 className="text-lg font-headline font-bold">Campus Feed</h3>
          {[1, 2].map((i) => (
            <Card key={i} className="overflow-hidden border-none shadow-sm group cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative h-48 w-full">
                <img 
                  src={`https://picsum.photos/seed/feed${i}/800/400`} 
                  alt="Campus News" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary/90">Event</Badge>
                </div>
              </div>
              <CardContent className="p-4 space-y-2">
                <h4 className="font-bold text-lg leading-tight">Tech Hackathon 2024: Registration Now Open</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">Join students from across the country for a weekend of innovation, networking, and awesome prizes.</p>
                <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
                  <span>2 hours ago</span>
                  <span>•</span>
                  <span>50+ participants</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
      <Navbar />
    </div>
  );
}
