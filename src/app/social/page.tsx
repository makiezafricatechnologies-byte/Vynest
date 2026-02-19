
"use client";

import { useState, useRef, useEffect } from "react";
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
  Image as ImageIcon,
  Play,
  Video as VideoIcon,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit, addDoc, serverTimestamp, doc, updateDoc, arrayUnion, arrayRemove, onSnapshot } from "firebase/firestore";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import Link from "next/link";

function CommentSection({ postId }: { postId: string }) {
  const db = useFirestore();
  const { user } = useUser();
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    if (!db || !postId) return;
    const q = query(collection(db, "posts", postId, "comments"), orderBy("timestamp", "asc"));
    return onSnapshot(q, (snapshot) => {
      setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  }, [db, postId]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db || !commentText.trim()) return;
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "posts", postId, "comments"), {
        studentId: user.uid,
        studentName: user.displayName || "Scholar",
        text: commentText,
        timestamp: serverTimestamp()
      });
      setCommentText("");
    } catch (e) {
      toast({ variant: "destructive", title: "Comment Failure", description: "Node rejected." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 pt-4 border-t border-slate-50">
      <div className="max-h-40 overflow-y-auto space-y-3 px-1 scrollbar-hide">
        {comments.map((c) => (
          <div key={c.id} className="text-[11px] leading-tight">
            <span className="font-black mr-2 uppercase tracking-tighter">{c.studentName}</span>
            <span className="text-slate-600">{c.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={handlePostComment} className="flex gap-2">
        <Input 
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..." 
          className="h-9 text-xs rounded-lg bg-slate-50 border-none shadow-inner"
        />
        <Button size="sm" type="submit" disabled={isSubmitting || !commentText.trim()} className="h-9 px-4 bg-slate-900 rounded-lg">
          {isSubmitting ? <Loader2 className="h-3 w-3 animate-spin" /> : "POST"}
        </Button>
      </form>
    </div>
  );
}

export default function SocialPage() {
  const { user } = useUser();
  const db = useFirestore();
  
  const [isPosting, setIsPosting] = useState(false);
  const [newPostCaption, setNewPostCaption] = useState("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaUrl, setMediaUrl] = useState("https://picsum.photos/seed/" + Math.random() + "/1000/1000");

  const postsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "posts"), orderBy("timestamp", "desc"), limit(30));
  }, [db]);

  const storiesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "stories"), orderBy("timestamp", "desc"), limit(12));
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
        imageUrl: mediaType === 'image' ? mediaUrl : "",
        videoUrl: mediaType === 'video' ? mediaUrl : "",
        type: mediaType,
        likes: [],
        timestamp: serverTimestamp()
      });
      setNewPostCaption("");
      toast({ title: "Sync Successful", description: "Broadcasted to Vynesto network." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Node offline." });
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

  const switchMedia = () => {
    if (mediaType === "image") {
      setMediaType("video");
      setMediaUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4");
    } else {
      setMediaType("image");
      setMediaUrl(`https://picsum.photos/seed/${Math.random()}/1000/1000`);
    }
  };

  return (
    <div className="pb-24 bg-white min-h-screen font-body">
      <Header />
      <main className="max-w-xl mx-auto animate-in fade-in duration-700">
        
        {/* Instagram Stories Node */}
        <div className="py-4 border-b border-slate-100 flex gap-4 overflow-x-auto px-4 scrollbar-hide">
          <div className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-slate-200 p-0.5 group-hover:border-primary transition-all">
                <Avatar className="w-full h-full border border-white">
                  <AvatarImage src={user?.photoURL || ""} className="object-cover" />
                  <AvatarFallback className="bg-slate-100 font-black">U</AvatarFallback>
                </Avatar>
              </div>
              <div className="absolute bottom-0 right-0 bg-primary text-white p-1 rounded-full border-2 border-white shadow-sm">
                <Plus className="h-3 w-3" />
              </div>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Your Story</span>
          </div>

          {stories?.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
              <div className="w-16 h-16 rounded-full border-2 border-primary p-0.5 animate-pulse">
                <Avatar className="w-full h-full border border-white">
                  <AvatarImage src={`https://picsum.photos/seed/${story.id}/200/200`} className="object-cover" />
                  <AvatarFallback className="bg-slate-100 font-black">S</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[9px] font-black text-slate-800 uppercase tracking-tighter truncate w-16 text-center">{story.studentName.split(' ')[0]}</span>
            </div>
          ))}
        </div>

        {/* Global Feed Node */}
        <div className="space-y-0 pb-10">
          {isPostsLoading ? (
            <div className="py-24 flex flex-col items-center gap-4">
              <Loader2 className="h-10 w-10 animate-spin text-primary opacity-20" />
              <p className="text-[10px] font-black uppercase text-slate-300 tracking-[0.3em]">Synchronizing Feed Hub...</p>
            </div>
          ) : posts?.length === 0 ? (
            <div className="py-32 text-center space-y-6">
               <ImageIcon className="h-16 w-16 text-slate-50 mx-auto" />
               <p className="text-slate-300 font-black uppercase text-[10px] tracking-[0.4em]">No social nodes active</p>
            </div>
          ) : (
            posts?.map((post) => (
              <article key={post.id} className="border-b border-slate-50 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {/* User Header */}
                <div className="p-4 flex items-center justify-between">
                  <Link href={`/social/profile/${post.studentId}`} className="flex items-center gap-3">
                    <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500">
                      <Avatar className="h-8 w-8 border border-white">
                        <AvatarImage src={`https://picsum.photos/seed/${post.studentId}/200/200`} className="object-cover" />
                        <AvatarFallback className="bg-slate-50 font-black">S</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-xs text-slate-900 lowercase tracking-tighter">@{post.studentName.toLowerCase().replace(/\s/g, '_')}</span>
                      <span className="text-[7px] font-black text-slate-400 uppercase">Verified Scholar</span>
                    </div>
                  </Link>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Media Node */}
                <div className="aspect-square w-full bg-black relative group" onDoubleClick={() => toggleLike(post)}>
                  {post.type === 'video' ? (
                    <video 
                      src={post.videoUrl} 
                      className="w-full h-full object-contain" 
                      controls={false}
                      autoPlay
                      muted
                      loop
                    />
                  ) : (
                    <img src={post.imageUrl} className="w-full h-full object-cover" alt="Post" />
                  )}
                  {post.type === 'video' && <VideoIcon className="absolute top-4 right-4 h-5 w-5 text-white/50" />}
                </div>

                {/* Interactions */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-5">
                    <button onClick={() => toggleLike(post)} className="transition-all active:scale-125">
                      <Heart className={cn("h-6 w-6", post.likes?.includes(user?.uid) ? "fill-rose-500 text-rose-500" : "text-slate-900")} />
                    </button>
                    <button>
                      <MessageCircle className="h-6 w-6 text-slate-900" />
                    </button>
                    <Link href={`/social/inbox?peer=${post.studentId}`}>
                      <Send className="h-6 w-6 text-slate-900" />
                    </Link>
                    <div className="ml-auto">
                      <Badge variant="outline" className="border-slate-100 text-[8px] h-5 px-3 uppercase font-black text-slate-400">Save Hub</Badge>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-black text-slate-900 tracking-tight">{(post.likes?.length || 0).toLocaleString()} likes</p>
                    <p className="text-xs font-medium text-slate-800 leading-snug">
                      <span className="font-black mr-2 lowercase tracking-tighter">@{post.studentName.toLowerCase().replace(/\s/g, '_')}</span>
                      {post.caption}
                    </p>
                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest pt-1">
                      {post.timestamp ? new Date(post.timestamp?.toDate?.() || post.timestamp).toLocaleDateString() : 'JUST NOW'}
                    </p>
                  </div>

                  {/* Real-time Comments Node */}
                  <CommentSection postId={post.id} />
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      {/* Floating Create Node */}
      <Sheet>
        <SheetTrigger asChild>
          <button className="fixed bottom-24 right-6 w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
            <Camera className="h-6 w-6" />
          </button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[80vh] rounded-t-[3rem] p-8 border-none shadow-3xl">
          <SheetHeader>
            <SheetTitle className="text-3xl font-black uppercase tracking-tight flex items-center justify-between">
              Broadcast Node
              <div className="flex gap-2">
                <Button variant={mediaType === 'image' ? 'default' : 'outline'} size="sm" onClick={() => setMediaType('image')} className="rounded-xl h-8 px-4 text-[10px] uppercase font-black">IMAGE</Button>
                <Button variant={mediaType === 'video' ? 'default' : 'outline'} size="sm" onClick={() => setMediaType('video')} className="rounded-xl h-8 px-4 text-[10px] uppercase font-black">VIDEO</Button>
              </div>
            </SheetTitle>
          </SheetHeader>
          <div className="mt-8 space-y-8 max-w-lg mx-auto">
            <div className="aspect-square w-full rounded-3xl overflow-hidden bg-slate-100 relative group border-4 border-slate-50 shadow-inner">
              {mediaType === 'video' ? (
                <video src={mediaUrl} className="w-full h-full object-contain" autoPlay muted loop />
              ) : (
                <img src={mediaUrl} className="w-full h-full object-cover" alt="Preview" />
              )}
              <button onClick={switchMedia} className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Plus className="h-12 w-12 text-white" />
              </button>
            </div>
            <div className="space-y-4">
              <Textarea 
                placeholder="Compose academic cycle broadcast..." 
                value={newPostCaption}
                onChange={(e) => setNewPostCaption(e.target.value)}
                className="min-h-[120px] rounded-2xl bg-slate-50 p-6 text-sm font-medium border-none shadow-inner"
              />
              <Button onClick={handleCreatePost} disabled={isPosting || !newPostCaption.trim()} className="w-full h-16 rounded-2xl bg-slate-900 font-black text-xs uppercase tracking-[0.2em] shadow-xl">
                {isPosting ? <Loader2 className="h-6 w-6 animate-spin" /> : "BROADCAST TO VYNESTO"}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <Navbar />
    </div>
  );
}
