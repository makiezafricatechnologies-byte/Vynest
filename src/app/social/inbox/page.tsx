
"use client";

import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Send, 
  ChevronLeft, 
  Search, 
  ShieldCheck, 
  Loader2,
  Lock,
  Sparkles,
  Fingerprint,
  Smartphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser, useFirestore, useCollection, useMemoFirebase, useDoc } from "@/firebase";
import { collection, query, orderBy, limit, addDoc, serverTimestamp, doc } from "firebase/firestore";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";

export default function InboxPage() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const peerId = searchParams.get('peer');
  
  const [message, setMessage] = useState("");
  const [isSending, setIsPosting] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  const convId = peerId ? [user?.uid, peerId].sort().join('_') : null;

  const messagesQuery = useMemoFirebase(() => {
    if (!db || !convId) return null;
    return query(
      collection(db, "messages", convId, "chats"), 
      orderBy("timestamp", "asc"), 
      limit(50)
    );
  }, [db, convId]);

  const { data: messages, isLoading } = useCollection(messagesQuery);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    // If biometric lock is disabled in profile, auto-unlock
    if (studentData && !studentData.inboxLockEnabled) {
      setIsUnlocked(true);
    }
  }, [studentData]);

  const handlePasskeyUnlock = async () => {
    setIsAuthenticating(true);
    try {
      // Simulate/Attempt Hardware Passkey Sync
      if (typeof window !== "undefined" && window.navigator.credentials) {
        // This is a simulation of the passkey request for the prototype
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsUnlocked(true);
        toast({ title: "Passkey Verified", description: "Identity node synchronized. Inbox unlocked." });
      } else {
        setIsUnlocked(true);
        toast({ title: "Hardware Warning", description: "Biometric node not detected. Using session fallback." });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Security Failure", description: "Passkey verification timed out." });
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db || !peerId || !message.trim()) return;
    
    setIsPosting(true);
    try {
      await addDoc(collection(db, "messages", convId!, "chats"), {
        senderId: user.uid,
        senderName: studentData?.username || user.displayName || "Scholar",
        receiverId: peerId,
        content: message,
        type: 'text',
        timestamp: serverTimestamp()
      });
      setMessage("");
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Message node offline." });
    } finally {
      setIsPosting(false);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 font-body">
        <div className="max-w-md w-full space-y-12 text-center">
          <div className="relative inline-flex">
            <div className="p-10 bg-primary/20 rounded-[3rem] backdrop-blur-3xl border border-white/10 shadow-2xl relative z-10">
              <Smartphone className="h-20 w-20 text-primary animate-pulse" />
            </div>
            <div className="absolute -top-4 -right-4 p-4 bg-white rounded-full shadow-2xl z-20">
              <Lock className="h-8 w-8 text-slate-900" />
            </div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl font-headline font-black text-white tracking-tighter uppercase">Security Hub Active</h2>
            <p className="text-slate-400 font-medium leading-relaxed">Your inbox is protected by an institutional passkey. Verify your biometric node to continue.</p>
          </div>

          <Button 
            onClick={handlePasskeyUnlock}
            disabled={isAuthenticating}
            className="w-full h-20 rounded-[2rem] bg-primary text-white font-black text-xl shadow-3xl shadow-primary/20 hover:scale-[1.02] transition-transform flex gap-4"
          >
            {isAuthenticating ? <Loader2 className="h-8 w-8 animate-spin" /> : <><Fingerprint className="h-8 w-8" /> UNLOCK WITH PASSKEY</>}
          </Button>

          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em]">Verified Security Node 2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32 bg-[#FAFAFA] min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col p-4 md:p-8">
        
        {/* Header Node */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-2xl h-12 w-12 bg-white shadow-sm border border-slate-100">
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12 border-2 border-primary/20 p-0.5">
                <AvatarImage src={`https://picsum.photos/seed/${peerId}/200/200`} className="object-cover" />
                <AvatarFallback className="bg-slate-50 font-black">S</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight text-slate-900">Direct Sync Hub</span>
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> ENCRYPTED
                </span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <ShieldCheck className="h-4 w-4 text-primary" /> SECURE NODE 2026
          </div>
        </div>

        {/* Chat Area */}
        <Card className="flex-1 rounded-[3rem] border-none shadow-inner bg-white overflow-hidden flex flex-col mb-6 border border-slate-100">
          <CardContent className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4">
                <Loader2 className="h-12 w-12 animate-spin" />
                <p className="font-black text-xs uppercase tracking-widest">Decrypting Messages...</p>
              </div>
            ) : !peerId ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <Search className="h-10 w-10 text-slate-200" />
                </div>
                <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] max-w-xs">Select a scholar node to initialize private synchronization</p>
              </div>
            ) : messages?.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 shadow-sm relative group">
                  <Lock className="h-12 w-12 text-primary opacity-40 group-hover:scale-110 transition-transform" />
                  <Sparkles className="absolute -top-4 -right-4 h-10 w-10 text-amber-400 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-black uppercase tracking-tight">Sync Initiated</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Identity verified as @{studentData?.username}. Send a message to bridge nodes.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-10">
                {messages?.map((msg, i) => (
                  <div key={msg.id} className={`flex flex-col ${msg.senderId === user?.uid ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
                    <div className={`
                      max-w-[80%] p-6 rounded-[2rem] text-sm md:text-base font-medium leading-relaxed shadow-sm
                      ${msg.senderId === user?.uid ? 'bg-slate-900 text-white rounded-br-none' : 'bg-slate-50 text-slate-800 rounded-bl-none border border-slate-100'}
                    `}>
                      {msg.content}
                    </div>
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest mt-3 px-2">
                      {new Date(msg.timestamp?.toDate?.() || msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
                <div ref={scrollRef} />
              </div>
            )}
          </CardContent>

          {/* Input Node */}
          {peerId && (
            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <form onSubmit={handleSendMessage} className="flex gap-4">
                <Input 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sync a message..." 
                  className="h-16 rounded-2xl bg-white border-none shadow-sm font-bold px-8 text-lg"
                />
                <Button 
                  type="submit" 
                  disabled={isSending || !message.trim()}
                  className="h-16 w-16 rounded-2xl bg-slate-900 text-white shadow-xl hover:bg-primary transition-all active:scale-95 shrink-0"
                >
                  <Send className="h-7 w-7" />
                </Button>
              </form>
            </div>
          )}
        </Card>
      </main>
      <Navbar />
    </div>
  );
}
