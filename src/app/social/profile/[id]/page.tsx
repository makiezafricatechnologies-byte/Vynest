
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MessageCircle, 
  MapPin, 
  ShieldCheck, 
  Trophy, 
  Loader2,
  ChevronLeft,
  Grid,
  Bookmark,
  Fingerprint
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { doc, query, collection, where, orderBy } from "firebase/firestore";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ScholarProfilePage() {
  const { id } = useParams();
  const db = useFirestore();
  const router = useRouter();

  const scholarRef = useMemoFirebase(() => 
    (db && id) ? doc(db, "students", id as string) : null, 
    [db, id]
  );
  const { data: scholar, isLoading } = useDoc(scholarRef);

  const postsQuery = useMemoFirebase(() => {
    if (!db || !id) return null;
    return query(collection(db, "posts"), where("studentId", "==", id), orderBy("timestamp", "desc"));
  }, [db, id]);

  const { data: posts } = useCollection(postsQuery);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="pb-32 bg-[#FAFAFA] min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-12">
        
        {/* Profile Header Node */}
        <div className="flex flex-col items-center gap-10 pt-10">
          <div className="w-full flex justify-between items-center">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-2xl h-14 w-14 bg-white shadow-sm border border-slate-100">
              <ChevronLeft className="h-7 w-7" />
            </Button>
            <Badge className="bg-emerald-100 text-emerald-700 border-none font-black px-6 py-2 rounded-full uppercase text-[10px] tracking-widest">IDENTITY VERIFIED</Badge>
          </div>

          <div className="relative">
            <Avatar className="w-48 h-48 md:w-56 md:h-56 border-8 border-white shadow-2xl">
              <AvatarImage src={`https://picsum.photos/seed/${id}/400/400`} className="object-cover" />
              <AvatarFallback className="bg-primary/5 text-primary text-6xl font-black">{scholar?.name?.[0] || "S"}</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-4 -right-4 p-4 bg-primary text-white rounded-[1.5rem] shadow-3xl border-4 border-white animate-bounce">
              <Trophy className="h-8 w-8" />
            </div>
          </div>

          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-none">{scholar?.name || "Fellow Scholar"}</h1>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-[0.4em]">{scholar?.institution || "Institutional Node"}</p>
            <div className="flex justify-center gap-6 pt-4">
              <div className="text-center">
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{posts?.length || 0}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Broadcasts</p>
              </div>
              <div className="w-px h-10 bg-slate-100 mx-4" />
              <div className="text-center">
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{scholar?.pointsBalance?.toLocaleString() || "0"}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Merit Sync</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 w-full max-w-sm">
            <Link href={`/social/inbox?peer=${id}`} className="flex-1">
              <Button className="w-full h-16 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-primary transition-all flex gap-3">
                <MessageCircle className="h-5 w-5" /> SYNC PRIVATE
              </Button>
            </Link>
            <Button variant="outline" className="h-16 w-16 rounded-2xl border-slate-200 shadow-sm bg-white hover:bg-slate-50">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </Button>
          </div>
        </div>

        {/* Info Grid Node */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="rounded-[2.5rem] border-none bg-white p-10 shadow-sm border border-slate-50 flex items-center gap-8">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shadow-inner">
              <Fingerprint className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Scholar Level</p>
              <p className="text-xl font-black text-slate-900 uppercase">BRONZE SURVIVOR</p>
            </div>
          </Card>
          <Card className="rounded-[2.5rem] border-none bg-white p-10 shadow-sm border border-slate-50 flex items-center gap-8">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shadow-inner">
              <MapPin className="h-8 w-8 text-rose-500" />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Live Area Sync</p>
              <p className="text-xl font-black text-slate-900 uppercase">ACTIVE HUB</p>
            </div>
          </Card>
        </div>

        {/* Gallery Node */}
        <div className="space-y-8">
          <div className="flex items-center gap-8 border-b border-slate-100 pb-6">
            <button className="flex items-center gap-3 text-slate-900 font-black text-[10px] uppercase tracking-widest border-b-2 border-primary pb-6 -mb-6.5">
              <Grid className="h-4 w-4" /> BROADCASTS
            </button>
            <button className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest pb-6 -mb-6.5">
              <Bookmark className="h-4 w-4" /> SAVED HUB
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 md:gap-6">
            {posts?.map((post) => (
              <div key={post.id} className="aspect-square rounded-xl md:rounded-3xl overflow-hidden bg-slate-100 group relative">
                <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Broadcast" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-4">
                  <div className="flex items-center gap-2 font-black text-xs"><Heart className="h-4 w-4 fill-white" /> {post.likes?.length || 0}</div>
                </div>
              </div>
            ))}
            {posts?.length === 0 && (
              <div className="col-span-3 py-20 text-center space-y-4">
                <ImageIcon className="h-12 w-12 text-slate-100 mx-auto" />
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No social nodes initialized yet</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Navbar />
    </div>
  );
}
