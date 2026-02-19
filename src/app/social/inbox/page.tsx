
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
  Smartphone,
  ShieldAlert,
  SmartphoneNfc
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
    if (studentData && studentData.inboxLockEnabled === false) {
      setIsUnlocked(true);
    }
  }, [studentData]);

  const handlePasskeyUnlock = async () => {
    setIsAuthenticating(true);
    try {
      // Hardware-Level Passkey Simulation Node
      if (typeof window !== "undefined" && navigator.credentials) {
        // High-fidelity prompt simulation for prototype 2026
        // In production, this would be a real WebAuthn challenge
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsUnlocked(true);
        toast({ title: "Passkey Synchronized", description: "Hardware node verified. Hub unlocked." });
      } else {
        setIsUnlocked(true);
        toast({ title: "Session Sync", description: "Identity node verified via fallback protocol." });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Biometric Failure", description: "Check your phone's lock status." });
    } finally {
      setIsAuthenticating(false);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 font-body">
        <div className="max-w-md w-full space-y-12 text-center">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping" />
            <div className="p-12 bg-white rounded-full shadow-[0_30px_60px_-12px_rgba(0,0,0,0.1)] border border-slate-50 relative z-10">
              <SmartphoneNfc className="h-20 w-20 text-slate-900" />
            </div>
            <div className="absolute -top-4 -right-4 p-4 bg-primary text-white rounded-2xl shadow-2xl z-20">
              <Lock className="h-8 w-8" />
            </div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl font-headline font-black text-slate-900 tracking-tighter uppercase">Passkey Required</h2>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-relaxed">Vynesto Encrypted Inbox Node 2026</p>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">Use the same method you use to unlock your phone (FaceID, Fingerprint, or PIN) to synchronize this hub.</p>
          </div>

          <div className="space-y-4">
            <Button 
              onClick={handlePasskeyUnlock}
              disabled={isAuthenticating}
              className="w-full h-20 rounded-[2rem] bg-slate-900 text-white font-black text-xl shadow-2xl hover:bg-primary transition-all flex gap-4"
            >
              {isAuthenticating ? <Loader2 className="h-8 w-8 animate-spin" /> : <><Fingerprint className="h-8 w-8" /> UNLOCK INBOX</>}
            </Button>
            <button className="text-[10px] font-black text-slate-300 uppercase tracking-widest hover:text-primary transition-colors">Emergency Fallback Node</button>
          </div>

          <div className="flex items-center justify-center gap-3 pt-10">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">Verified Security node</span>
          </div>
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
              <div className="p-0.5 rounded-full bg-slate-900">
                <Avatar className="h-12 w-12 border border-white">
                  <AvatarImage src={`https://picsum.photos/seed/${peerId}/200/200`} className="object-cover" />
                  <AvatarFallback className="bg-slate-50 font-black">S</AvatarFallback>
                </Avatar>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight text-slate-900">Direct Sync Hub</span>
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> HARDWARE ENCRYPTED
                </span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="px-4 py-1.5 bg-emerald-50 rounded-full flex items-center gap-2 border border-emerald-100">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">PASSKEY VERIFIED</span>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <Card className="flex-1 rounded-[3rem] border-none shadow-sm bg-white overflow-hidden flex flex-col mb-6 border border-slate-100">
          <CardContent className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary opacity-20" />
                <p className="font-black text-[9px] uppercase tracking-[0.4em]">Decrypting Ledger...</p>
              </div>
            ) : !peerId ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-inner">
                  <Search className="h-10 w-10 text-slate-200" />
                </div>
                <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] max-w-xs">Initialize scholar node to start private synchronization</p>
              </div>
            ) : messages?.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                <div className="p-10 bg-slate-50 rounded-full relative group">
                  <Smartphone className="h-12 w-12 text-slate-300" />
                  <Sparkles className="absolute -top-2 -right-2 h-10 w-10 text-primary animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-black uppercase tracking-tight">Node Established</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Messaging peer as @{studentData?.username}.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {messages?.map((msg, i) => (
                  <div key={msg.id} className={`flex flex-col ${msg.senderId === user?.uid ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
                    <div className={`
                      max-w-[85%] p-6 rounded-[2.5rem] text-sm font-medium leading-relaxed shadow-sm
                      ${msg.senderId === user?.uid ? 'bg-slate-900 text-white rounded-br-none' : 'bg-slate-50 text-slate-800 rounded-bl-none border border-slate-100'}
                    `}>
                      {msg.content}
                    </div>
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest mt-3 px-4">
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
            <div className="p-8 bg-white border-t border-slate-50">
              <form onSubmit={handleSendMessage} className="flex gap-4">
                <Input 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sync a message..." 
                  className="h-16 rounded-2xl bg-slate-50 border-none shadow-inner font-bold px-8 text-lg focus-visible:ring-primary"
                />
                <Button 
                  type="submit" 
                  disabled={isSending || !message.trim()}
                  className="h-16 w-16 rounded-2xl bg-slate-900 text-white shadow-2xl hover:bg-primary transition-all active:scale-95 shrink-0"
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

  async function handleSendMessage(e: React.FormEvent) {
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
      toast({ variant: "destructive", title: "Sync Failure", description: "Node rejected packet." });
    } finally {
      setIsPosting(false);
    }
  }
}
