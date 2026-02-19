
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Plus, 
  MoreHorizontal, 
  Camera,
  Search,
  Users,
  Bell,
  Sparkles,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const STORIES = [
  { id: 1, name: "Alice", avatar: "https://picsum.photos/seed/s1/200/200", isLive: true },
  { id: 2, name: "Bob", avatar: "https://picsum.photos/seed/s2/200/200", isLive: false },
  { id: 3, name: "Charlie", avatar: "https://picsum.photos/seed/s3/200/200", isLive: false },
  { id: 4, name: "Dana", avatar: "https://picsum.photos/seed/s4/200/200", isLive: true },
  { id: 5, name: "Ezra", avatar: "https://picsum.photos/seed/s5/200/200", isLive: false },
  { id: 6, name: "Jane", avatar: "https://picsum.photos/seed/s6/200/200", isLive: false },
];

const POSTS = [
  {
    id: 1,
    user: "UoN Tech Hub",
    avatar: "https://picsum.photos/seed/u1/200/200",
    image: "https://picsum.photos/seed/post1/1000/1000",
    caption: "Great synchronization today at the Vynesto Summit! 🚀 Every scholar matters. #VynestoNode #CampusLife2026",
    likes: 1420,
    comments: 124,
    time: "2 HOURS AGO"
  },
  {
    id: 2,
    user: "Scholar Jane",
    avatar: "https://picsum.photos/seed/u2/200/200",
    image: "https://picsum.photos/seed/post2/1000/1000",
    caption: "Late night study sessions powered by Safaricom Bundles. 📚 Real academic survivors know the grind. #AcademicNode",
    likes: 890,
    comments: 42,
    time: "5 HOURS AGO"
  },
  {
    id: 3,
    user: "Campus Admin",
    avatar: "https://picsum.photos/seed/u3/200/200",
    image: "https://picsum.photos/seed/post3/1000/1000",
    caption: "Institutional hubs are ready for the final semester sync. Let's thrive! ✨",
    likes: 2400,
    comments: 310,
    time: "1 DAY AGO"
  }
];

export default function SocialPage() {
  const [likes, setLikes] = useState<Record<number, number>>({ 1: 1420, 2: 890, 3: 2400 });

  return (
    <div className="pb-32 bg-[#FAFAFA] min-h-screen font-body">
      <Header />
      <main className="max-w-xl mx-auto p-4 space-y-8">
        
        {/* Stories Node */}
        <div className="flex gap-5 overflow-x-auto pb-6 pt-4 scrollbar-hide">
          <div className="flex flex-col items-center gap-3 shrink-0">
            <div className="w-20 h-20 rounded-full border-2 border-slate-200 border-dashed flex items-center justify-center p-1.5 cursor-pointer hover:border-primary transition-colors">
              <div className="w-full h-full bg-slate-50 rounded-full flex items-center justify-center text-primary group">
                <Plus className="h-8 w-8 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">My Story</span>
          </div>
          {STORIES.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-3 shrink-0">
              <div className={`w-20 h-20 rounded-full border-[3px] p-1 cursor-pointer transition-all ${story.isLive ? 'border-primary animate-pulse' : 'border-slate-100'}`}>
                <Avatar className="w-full h-full border-2 border-white shadow-sm">
                  <AvatarImage src={story.avatar} className="object-cover" />
                  <AvatarFallback className="bg-slate-100 font-black">{story.name[0]}</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{story.name}</span>
            </div>
          ))}
        </div>

        {/* Suggestion Bar */}
        <Card className="rounded-[2.5rem] border-none bg-slate-900 text-white p-8 space-y-6 shadow-2xl relative overflow-hidden group">
           <div className="relative z-10 flex justify-between items-center">
              <div className="space-y-1">
                 <h4 className="text-xl font-black tracking-tight flex items-center gap-3">
                   <Users className="h-5 w-5 text-primary" /> Sync Peers
                 </h4>
                 <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Connect with verified scholars</p>
              </div>
              <Button size="icon" className="rounded-xl bg-white/10 hover:bg-primary transition-all">
                <Search className="h-4 w-4" />
              </Button>
           </div>
           <Sparkles className="absolute -right-10 -bottom-10 h-32 w-32 opacity-5 group-hover:scale-110 transition-all duration-1000" />
        </Card>

        {/* Feed Node */}
        <div className="space-y-10">
          {POSTS.map((post) => (
            <Card key={post.id} className="rounded-[2.5rem] border-none bg-white shadow-sm overflow-hidden group hover:shadow-2xl transition-all duration-700">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20 p-0.5">
                    <AvatarImage src={post.avatar} className="object-cover rounded-full" />
                    <AvatarFallback className="bg-slate-50 font-black">{post.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-black text-sm tracking-tight text-slate-900">{post.user}</span>
                    <span className="text-[8px] font-black text-primary uppercase tracking-[0.2em]">Institutional Hub</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-xl text-slate-300 hover:text-slate-900">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="aspect-square w-full overflow-hidden bg-slate-50 cursor-pointer" onDoubleClick={() => setLikes(prev => ({...prev, [post.id]: prev[post.id] + 1}))}>
                <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Post" />
              </div>

              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <button 
                      onClick={() => setLikes(prev => ({...prev, [post.id]: prev[post.id] + 1}))}
                      className="flex items-center gap-2.5 text-slate-800 hover:text-rose-500 transition-all active:scale-125"
                    >
                      <Heart className={cn("h-7 w-7", likes[post.id] > POSTS.find(p => p.id === post.id)!.likes ? "fill-rose-500 text-rose-500" : "")} />
                      <span className="font-black text-sm tracking-tighter">{likes[post.id].toLocaleString()}</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-slate-800 hover:text-primary transition-colors">
                      <MessageSquare className="h-7 w-7" />
                      <span className="font-black text-sm tracking-tighter">{post.comments}</span>
                    </button>
                    <button className="text-slate-800 hover:text-primary transition-colors">
                      <Send className="h-7 w-7" />
                    </button>
                  </div>
                  <Badge variant="outline" className="border-slate-100 font-black text-[9px] uppercase tracking-widest h-8 px-4 bg-slate-50/50">
                    SYNCED
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    <span className="font-black mr-2 uppercase text-[11px] tracking-tight">{post.user}</span>
                    {post.caption}
                  </p>
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] pt-2">{post.time}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Floating Sync Button */}
        <div className="fixed bottom-32 right-8 z-40">
           <Button className="h-16 w-16 rounded-3xl bg-slate-900 text-white shadow-3xl shadow-slate-200 hover:bg-primary transition-all active:scale-90">
             <Camera className="h-8 w-8" />
           </Button>
        </div>
      </main>
      <Navbar />
    </div>
  );
}
