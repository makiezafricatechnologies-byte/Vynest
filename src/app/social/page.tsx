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
  MessageSquare,
  Loader2,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit, addDoc, serverTimestamp, doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import Link from "next/link";

export default function SocialPage() {
  const { user } = useUser();
  const db = useFirestore();
  
  const [isPosting, setIsPosting] = useState(false);
  const [newPostCaption, setNewPostCaption] = useState("");
  const [newPostImage, setNewPostImage] = useState("https://picsum.photos/seed/" + Math.random() + "/1000/1000");

  const postsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "posts"), orderBy("timestamp", "desc"), limit(20));
  }, [db]);

  const storiesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "stories"), orderBy("timestamp", "desc"), limit(10));
  }, [db]);

  const { data: posts, isLoading: isPostsLoading } = useCollection(postsQuery);
  const { data: stories } = useCollection(storiesQuery);

  const handleCreatePost = async () => {
    if (!user || !db || !newPostCaption.trim()) return;
    setIsPosting(true);
    try {
      await addDoc(collection(db, "posts"), {
        studentId: user.uid,
        studentName: user.displayName || "Scholar",
        studentAvatar: user.photoURL || "",
        caption: newPostCaption,
        imageUrl: newPostImage,
        likes: [],
        timestamp: serverTimestamp()
      });
      setNewPostCaption("");
      toast({ title: "Sync Successful", description: "Post broadcasted." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Could not broadcast post." });
    } finally {
      setIsPosting(false);
    }
  };

  const toggleLike = async (post: any) => {
    if (!user || !db) return;
    const postRef = doc(db, "posts", post.id);
    const isLiked = post.likes?.includes(user.uid);
    updateDoc(postRef, {
      likes: isLiked ? arrayRemove(user.uid) : arrayUnion(user.uid)
    });
  };

  return (
    <div className="pb-24 bg-[#FAFAFA] min-h-screen">
      <Header />
      <main className="max-w-xl mx-auto p-4 md:p-6 space-y-6 animate-in fade-in duration-700">
        
        {/* Story Nodes - Compact */}
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide px-1">
          <div className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer" onClick={() => toast({ title: "Story Sync", description: "Initialize visual node..." })}>
            <div className="w-14 h-14 rounded-full border-2 border-slate-200 border-dashed flex items-center justify-center p-1 bg-white">
              <Plus className="h-5 w-5 text-primary" />
            </div>
            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Story</span>
          </div>

          {stories?.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer">
              <div className="w-14 h-14 rounded-full border-2 border-primary p-0.5">
                <Avatar className="w-full h-full border border-white">
                  <AvatarImage src={`https://picsum.photos/seed/${story.id}/200/200`} className="object-cover" />
                  <AvatarFallback className="bg-slate-100 text-[8px]">{story.studentName[0]}</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[8px] font-black text-slate-800 uppercase tracking-widest truncate w-14 text-center">{story.studentName.split(' ')[0]}</span>
            </div>
          ))}
        </div>

        {/* Action Node */}
        <div className="flex gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button className="flex-1 h-11 rounded-xl bg-white text-slate-900 border border-slate-100 shadow-sm font-black text-[10px] uppercase tracking-widest hover:bg-slate-50">
                <Camera className="h-4 w-4 mr-2 text-primary" /> BROADCAST NODE
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[70vh] rounded-t-[2rem] p-8">
              <SheetHeader>
                <SheetTitle className="text-2xl uppercase">Initialize Post</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="aspect-square w-full max-w-[200px] mx-auto rounded-xl overflow-hidden bg-slate-100 relative group">
                  <img src={newPostImage} className="w-full h-full object-cover" alt="Preview" />
                  <Button variant="ghost" className="absolute inset-0 w-full h-full bg-black/20 text-white opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setNewPostImage(`https://picsum.photos/seed/${Math.random()}/1000/1000`)}>
                    <Camera className="h-8 w-8" />
                  </Button>
                </div>
                <Textarea 
                  placeholder="Capture cycle..." 
                  value={newPostCaption}
                  onChange={(e) => setNewPostCaption(e.target.value)}
                  className="min-h-[100px] rounded-xl bg-slate-50 p-4 text-sm"
                />
                <Button onClick={handleCreatePost} disabled={isPosting || !newPostCaption.trim()} className="w-full h-12 rounded-xl bg-slate-900 font-black text-xs uppercase tracking-widest">
                  {isPosting ? <Loader2 className="h-4 w-4 animate-spin" /> : "BROADCAST"}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/social/inbox">
            <Button size="icon" className="h-11 w-11 rounded-xl bg-primary text-white shadow-md">
              <MessageCircle className="h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Feed Nodes - Smart Cards */}
        <div className="space-y-6 pb-10">
          {isPostsLoading ? (
            <div className="py-12 flex flex-col items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-slate-300" />
              <p className="text-[8px] font-black uppercase text-slate-400">Pinging Hub...</p>
            </div>
          ) : posts?.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center space-y-4 shadow-sm">
               <ImageIcon className="h-8 w-8 text-slate-100 mx-auto" />
               <p className="text-slate-400 font-black uppercase text-[8px] tracking-[0.2em]">Feed is idle</p>
            </div>
          ) : (
            posts?.map((post) => (
              <Card key={post.id} className="smart-card overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="p-4 flex items-center justify-between">
                  <Link href={`/social/profile/${post.studentId}`} className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 border border-primary/10">
                      <AvatarImage src={`https://picsum.photos/seed/${post.studentId}/200/200`} className="object-cover" />
                      <AvatarFallback className="text-[8px]">{post.studentName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-black text-xs text-slate-900">{post.studentName}</span>
                      <span className="text-[7px] font-black text-primary uppercase">Scholar Sync</span>
                    </div>
                  </Link>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-slate-900">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="aspect-square w-full overflow-hidden bg-slate-50 cursor-pointer" onDoubleClick={() => toggleLike(post)}>
                  <img src={post.imageUrl} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Post" />
                </div>

                <div className="p-4 space-y-4">
                  <div className="flex items-center gap-6">
                    <button onClick={() => toggleLike(post)} className="flex items-center gap-1.5 transition-all active:scale-125">
                      <Heart className={cn("h-5 w-5", post.likes?.includes(user?.uid) ? "fill-rose-500 text-rose-500" : "text-slate-800")} />
                      <span className="font-black text-xs">{(post.likes?.length || 0)}</span>
                    </button>
                    <button className="flex items-center gap-1.5">
                      <MessageSquare className="h-5 w-5 text-slate-800" />
                      <span className="font-black text-xs">0</span>
                    </button>
                    <Link href={`/social/inbox?peer=${post.studentId}`}>
                      <Send className="h-5 w-5 text-slate-800 hover:text-primary transition-colors" />
                    </Link>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-800 leading-relaxed">
                      <span className="font-black mr-2 uppercase text-[10px] tracking-tighter">{post.studentName}</span>
                      {post.caption}
                    </p>
                    <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest pt-2">
                      {post.timestamp ? new Date(post.timestamp?.toDate?.() || post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'JUST NOW'}
                    </p>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </main>
      <Navbar />
    </div>
  );
}