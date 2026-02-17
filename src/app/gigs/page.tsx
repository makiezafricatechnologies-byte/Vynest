
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Clock, Zap, Star, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

const GIGS = [
  { id: "1", title: "Tech Tutor: Python Basics", reward: 2500, points: 200, time: "2 hours", category: "Academic" },
  { id: "2", title: "Campus Delivery Node", reward: 800, points: 50, time: "1 hour", category: "Logistics" },
  { id: "3", title: "Event Photography Hub", reward: 5000, points: 300, time: "4 hours", category: "Creative" },
  { id: "4", title: "Code Debugging Protocol", reward: 3000, points: 250, time: "3 hours", category: "Tech" },
];

export default function GigsPage() {
  return (
    <div className="pb-24 bg-background min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl md:text-7xl">Gig Grid</h1>
            <p className="font-bold text-muted-foreground uppercase tracking-widest text-sm">Monetize your skills. Earn Merit & Core Balance.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search protocols..." className="pl-12 h-14 border-4 border-black rounded-2xl brutal-shadow-sm" />
            </div>
            <Button variant="outline" className="h-14 w-14 border-4 border-black rounded-2xl brutal-shadow-sm">
              <Filter className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GIGS.map((gig) => (
            <Card key={gig.id} className="border-4 border-black rounded-[3rem] brutal-shadow overflow-hidden group bg-white hover:-translate-y-1 transition-all">
              <CardContent className="p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <Badge className="bg-primary text-white border-2 border-black font-black px-4 h-8 uppercase text-[10px]">{gig.category}</Badge>
                  <div className="flex items-center gap-2 text-warning font-black">
                    <Star className="h-5 w-5 fill-current" />
                    <span>NEW</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-3xl leading-none">{gig.title}</h3>
                  <div className="flex items-center gap-4 text-muted-foreground font-bold text-sm">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {gig.time}</span>
                    <span className="flex items-center gap-1"><Zap className="h-4 w-4 text-warning" /> {gig.points} PTS</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center border-t-2 border-black/5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-muted-foreground uppercase">CORE REWARD</p>
                    <p className="text-3xl font-black">KSh {gig.reward.toLocaleString()}</p>
                  </div>
                  <Button className="h-14 px-10 rounded-2xl border-4 border-black bg-black text-white font-black brutal-shadow group-hover:bg-primary transition-colors">
                    INITIALIZE
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
