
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
  X,
  Image as ImageIcon,
  User as UserIcon,
  ChevronRight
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
import { useRouter } from "next/navigation";

export default function SocialPage() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  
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
        comments: [],
        timestamp: serverTimestamp()
      });
      setNewPostCaption("");
      toast({ title: "Sync Successful", description: "Your post is now live in the institutional hub." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Could not broadcast your post." });
    } finally {
      setIsPosting(false);
    }
  };

  const handleCreateStory = async () => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "stories"), {
        studentId: user.uid,
        studentName: user.displayName || "Scholar",
        imageUrl: "https://picsum.photos/seed/" + Math.random() + "/1080/1920",
        likes: [],
        timestamp: serverTimestamp()
      });
      toast({ title: "Story Synchronized", description: "Your update is live for 24h." });
    } catch (e) {
      toast({ variant: "destructive", title: "Story Failure", description: "Could not upload story node." });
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
    <div className="pb-32 bg-[#FAFAFA] min-h-screen font-body">
      <Header />
      <main className="max-w-2xl mx-auto p-4 md:p-8 space-y-10 md:space-y-16">
        
        {/* Story Node */}
        <div className="flex gap-6 overflow-x-auto pb-6 pt-4 scrollbar-hide px-2">
          <div className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group" onClick={handleCreateStory}>
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-slate-200 border-dashed flex items-center justify-center p-1.5 bg-white shadow-sm group-hover:border-primary transition-all">
              <div className="w-full h-full bg-slate-50 rounded-full flex items-center justify-center text-primary">
                <Plus className="h-8 w-8 md:h-10 md:w-10 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest">Add Story</span>
          </div>

          {stories?.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer" onClick={() => toast({ title: "Story Sync", description: "Liking or replying will send a DM to scholar." })}>
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-[3px] border-primary p-1 animate-pulse">
                <Avatar className="w-full h-full border-2 border-white shadow-sm group-hover:scale-95 transition-transform">
                  <AvatarImage src={`https://picsum.photos/seed/${story.id}/200/200`} className="object-cover" />
                  <AvatarFallback className="bg-slate-100 font-black">{story.studentName[0]}</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[10px] md:text-xs font-black text-slate-800 uppercase tracking-widest">{story.studentName.split(' ')[0]}</span>
            </div>
          ))}
        </div>

        {/* Action Hub */}
        <div className="flex gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button className="flex-1 h-16 rounded-2xl bg-white text-slate-900 border border-slate-100 shadow-sm font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all flex gap-3">
                <Camera className="h-5 w-5 text-primary" /> INITIALIZE POST
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh] rounded-t-[3rem] border-none p-10 bg-white">
              <SheetHeader>
                <SheetTitle className="text-4xl font-headline font-black tracking-tighter uppercase">Broadcast Post Node</SheetTitle>
              </SheetHeader>
              <div className="mt-10 space-y-10">
                <div className="aspect-square w-full max-w-sm mx-auto rounded-[2rem] overflow-hidden bg-slate-100 relative group border-4 border-slate-50">
                  <img src={newPostImage} className="w-full h-full object-cover" alt="Preview" />
                  <Button 
                    variant="ghost" 
                    className="absolute inset-0 w-full h-full flex flex-col gap-4 bg-black/20 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                    onClick={() => setNewPostImage(`https://picsum.photos/seed/${Math.random()}/1000/1000`)}
                  >
                    <Camera className="h-12 w-12" />
                    <span className="font-black uppercase tracking-widest text-xs">Refresh Visual Hub</span>
                  </Button>
                </div>
                <div className="space-y-6">
                  <Textarea 
                    placeholder="Capture your academic cycle..." 
                    value={newPostCaption}
                    onChange={(e) => setNewPostCaption(e.target.value)}
                    className="min-h-[120px] rounded-[2rem] bg-slate-50 border-none shadow-inner p-8 text-lg font-medium"
                  />
                  <Button 
                    onClick={handleCreatePost} 
                    disabled={isPosting || !newPostCaption.trim()}
                    className="w-full h-20 rounded-[2rem] bg-slate-900 text-white font-black text-xl shadow-2xl hover:bg-primary transition-all flex gap-4 items-center justify-center"
                  >
                    {isPosting ? <Loader2 className="h-8 w-8 animate-spin" /> : <><Send className="h-8 w-8" /> BROADCAST POST</>}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/social/inbox">
            <Button size="icon" className="h-16 w-16 rounded-2xl bg-primary text-white shadow-xl shadow-primary/20 hover:scale-105 transition-all">
              <MessageCircle className="h-7 w-7" />
            </Button>
          </Link>
        </div>

        {/* Feed Node */}
        <div className="space-y-12 md:space-y-20 pb-20">
          {isPostsLoading ? (
            <div className="py-20 flex flex-col items-center text-slate-300 gap-4">
              <Loader2 className="h-12 w-12 animate-spin" />
              <p className="font-black uppercase text-xs tracking-widest">Pinging Satellite Hub...</p>
            </div>
          ) : posts?.length === 0 ? (
            <div className="bg-white rounded-[3rem] p-20 text-center space-y-6 shadow-sm border border-slate-50">
               <div className="w-24 h-24 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto shadow-inner">
                 <ImageIcon className="h-10 w-10" />
               </div>
               <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px]">Institutional feed is currently idle</p>
            </div>
          ) : (
            posts?.map((post) => (
              <Card key={post.id} className="rounded-[2.5rem] md:rounded-[4rem] border-none bg-white shadow-sm overflow-hidden group hover:shadow-2xl transition-all duration-700">
                <div className="p-6 md:p-10 flex items-center justify-between">
                  <Link href={`/social/profile/${post.studentId}`} className="flex items-center gap-4 md:gap-6 hover:opacity-80 transition-opacity">
                    <Avatar className="h-12 w-12 md:h-16 md:w-16 border-2 border-primary/20 p-0.5">
                      <AvatarImage src={`https://picsum.photos/seed/${post.studentId}/200/200`} className="object-cover rounded-full" />
                      <AvatarFallback className="bg-slate-50 font-black">{post.studentName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-black text-sm md:text-lg tracking-tight text-slate-900">{post.studentName}</span>
                      <span className="text-[8px] md:text-[10px] font-black text-primary uppercase tracking-[0.2em]">Verified Scholar</span>
                    </div>
                  </Link>
                  <Button variant="ghost" size="icon" className="h-10 w-10 md:h-12 md:w-12 rounded-xl text-slate-300 hover:text-slate-900">
                    <MoreHorizontal className="h-6 w-6 md:h-8 md:w-8" />
                  </Button>
                </div>
                
                <div 
                  className="aspect-square w-full overflow-hidden bg-slate-50 cursor-pointer relative" 
                  onDoubleClick={() => toggleLike(post)}
                >
                  <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Post" />
                </div>

                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-10">
                      <button 
                        onClick={() => toggleLike(post)}
                        className="flex items-center gap-3 text-slate-800 hover:text-rose-500 transition-all active:scale-125"
                      >
                        <Heart className={cn("h-8 w-8 md:h-10 md:w-10 transition-all", post.likes?.includes(user?.uid) ? "fill-rose-500 text-rose-500" : "")} />
                        <span className="font-black text-sm md:text-lg tracking-tighter">{(post.likes?.length || 0).toLocaleString()}</span>
                      </button>
                      <button className="flex items-center gap-3 text-slate-800 hover:text-primary transition-colors">
                        <MessageSquare className="h-8 w-8 md:h-10 md:w-10" />
                        <span className="font-black text-sm md:text-lg tracking-tighter">{post.comments?.length || 0}</span>
                      </button>
                      <Link href={`/social/inbox?peer=${post.studentId}`}>
                        <Send className="h-8 w-8 md:h-10 md:w-10 text-slate-800 hover:text-primary transition-colors" />
                      </Link>
                    </div>
                    <Badge variant="outline" className="hidden sm:flex border-slate-100 font-black text-[10px] uppercase tracking-widest h-10 px-6 bg-slate-50/50 rounded-full">
                      INSTITUTION SYNC
                    </Badge>
                  </div>
                  <div className="space-y-4">
                    <p className="text-sm md:text-lg font-medium text-slate-800 leading-relaxed">
                      <span className="font-black mr-2 uppercase text-[11px] md:text-sm tracking-tight">{post.studentName}</span>
                      {post.caption}
                    </p>
                    <p className="text-[9px] md:text-[11px] font-black text-slate-300 uppercase tracking-[0.3em] pt-4">
                      {post.timestamp ? new Date(post.timestamp?.toDate?.() || post.timestamp).toLocaleTimeString() : 'JUST NOW'}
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
