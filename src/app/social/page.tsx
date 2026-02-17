
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Send, Plus, MoreHorizontal, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORIES = [
  { id: 1, name: "Alice", avatar: "https://picsum.photos/seed/s1/100/100" },
  { id: 2, name: "Bob", avatar: "https://picsum.photos/seed/s2/100/100" },
  { id: 3, name: "Charlie", avatar: "https://picsum.photos/seed/s3/100/100" },
  { id: 4, name: "Dana", avatar: "https://picsum.photos/seed/s4/100/100" },
  { id: 5, name: "Ezra", avatar: "https://picsum.photos/seed/s5/100/100" },
];

const POSTS = [
  {
    id: 1,
    user: "UoN Tech Hub",
    avatar: "https://picsum.photos/seed/u1/100/100",
    image: "https://picsum.photos/seed/post1/800/800",
    caption: "Great synchronization today at the Vynesto Summit! 🚀 #VynestoNode #CampusLife",
    likes: 124,
    comments: 12
  },
  {
    id: 2,
    user: "Scholar Jane",
    avatar: "https://picsum.photos/seed/u2/100/100",
    image: "https://picsum.photos/seed/post2/800/800",
    caption: "Late night study sessions powered by Safaricom Bundles. 📚 #AcademicNode",
    likes: 89,
    comments: 4
  }
];

export default function SocialPage() {
  const [likes, setLikes] = useState<Record<number, number>>({ 1: 124, 2: 89 });

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen">
      <Header />
      <main className="max-w-xl mx-auto p-4 space-y-8">
        {/* Stories Bar */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="w-20 h-20 rounded-full border-2 border-primary border-dashed flex items-center justify-center p-1 cursor-pointer">
              <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center">
                <Plus className="h-6 w-6 text-primary" />
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">My Story</span>
          </div>
          {STORIES.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-20 h-20 rounded-full border-2 border-primary p-1 cursor-pointer">
                <Avatar className="w-full h-full border-2 border-white">
                  <AvatarImage src={story.avatar} />
                  <AvatarFallback>{story.name[0]}</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{story.name}</span>
            </div>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-8">
          {POSTS.map((post) => (
            <Card key={post.id} className="rounded-[2rem] border-none bg-white smart-shadow overflow-hidden">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback>{post.user[0]}</AvatarFallback>
                  </Avatar>
                  <span className="font-bold text-sm tracking-tight">{post.user}</span>
                </div>
                <MoreHorizontal className="h-5 w-5 text-slate-400 cursor-pointer" />
              </div>
              
              <div className="aspect-square w-full overflow-hidden bg-slate-100">
                <img src={post.image} className="w-full h-full object-cover" alt="Post" />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button 
                      onClick={() => setLikes(prev => ({...prev, [post.id]: prev[post.id] + 1}))}
                      className="flex items-center gap-2 text-slate-600 hover:text-rose-500 transition-colors"
                    >
                      <Heart className="h-7 w-7" />
                      <span className="font-bold text-sm">{likes[post.id]}</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-600">
                      <MessageCircle className="h-7 w-7" />
                      <span className="font-bold text-sm">{post.comments}</span>
                    </button>
                    <Send className="h-7 w-7 text-slate-600 cursor-pointer" />
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-700">
                  <span className="font-bold mr-2">{post.user}</span>
                  {post.caption}
                </p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Synchronization: 2 hours ago</p>
              </div>
            </Card>
          ))}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
