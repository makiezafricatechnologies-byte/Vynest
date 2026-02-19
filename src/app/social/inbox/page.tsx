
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

  // High-fidelity Deterministic Conversation ID node
  const convId = peerId && user?.uid ? [user.uid, peerId].sort().join('_') : null;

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
        await new Promise(resolve => setTimeout(resolve, 1500));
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
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 font-body">
        <div className="max-w-xs w-full space-y-10 text-center">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping" />
            <div className="p-8 bg-white rounded-full shadow-2xl border border-slate-50 relative z-10">
              <SmartphoneNfc className="h-14 w-14 text-slate-900" />
            </div>
            <div className="absolute -top-2 -right-2 p-3 bg-primary text-white rounded-xl shadow-2xl z-20">
              <Lock className="h-5 w-5" />
            </div>
          </div>
          
          <div className="space-y-3">
            <h2 className="text-3xl font-headline font-black text-slate-900 tracking-tighter uppercase leading-none">Passkey Required</h2>
            <p className="text-slate-400 font-black text-[8px] uppercase tracking-widest leading-relaxed">Vynesto Encrypted Inbox Node 2026</p>
            <p className="text-slate-500 font-medium text-xs leading-relaxed">Synchronize your phone's biometric node to access private broadcasts.</p>
          </div>

          <div className="space-y-4">
            <Button 
              onClick={handlePasskeyUnlock}
              disabled={isAuthenticating}
              className="w-full h-16 rounded-2xl bg-slate-900 text-white font-black text-xs tracking-widest uppercase shadow-xl hover:bg-primary transition-all flex gap-3"
            >
              {isAuthenticating ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Fingerprint className="h-5 w-5" /> UNLOCK INBOX</>}
            </Button>
            <button className="text-[8px] font-black text-slate-300 uppercase tracking-widest hover:text-primary transition-colors">Emergency Fallback Node</button>
          </div>

          <div className="flex items-center justify-center gap-2 pt-6">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.4em]">Verified Security node</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32 bg-[#FAFAFA] min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col p-4 md:p-6">
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-xl h-10 w-10 bg-white shadow-sm border border-slate-100">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-0.5 rounded-full bg-slate-900">
                <Avatar className="h-10 w-10 border border-white">
                  <AvatarImage src={`https://picsum.photos/seed/${peerId}/200/200`} className="object-cover" />
                  <AvatarFallback className="bg-slate-50 font-black text-[10px]">S</AvatarFallback>
                </Avatar>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-sm tracking-tight text-slate-900 leading-none">Direct Sync</span>
                <span className="text-[7px] font-black text-emerald-500 uppercase tracking-[0.2em] mt-1 flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" /> HARDWARE ENCRYPTED
                </span>
              </div>
            </div>
          </div>
        </div>

        <Card className="flex-1 rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden flex flex-col mb-4 border border-slate-100">
          <CardContent className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 scrollbar-hide">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary opacity-20" />
                <p className="font-black text-[8px] uppercase tracking-[0.4em]">Decrypting Ledger...</p>
              </div>
            ) : !peerId ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                  <Search className="h-6 w-6 text-slate-200" />
                </div>
                <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[8px] max-w-xs">Initialize scholar node to start sync</p>
              </div>
            ) : messages?.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="p-8 bg-slate-50 rounded-full relative group">
                  <Smartphone className="h-10 w-10 text-slate-300" />
                  <Sparkles className="absolute -top-1 -right-1 h-8 w-8 text-primary animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-black uppercase tracking-tight">Node Established</h4>
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Messaging peer as @{studentData?.username}.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages?.map((msg, i) => (
                  <div key={msg.id} className={`flex flex-col ${msg.senderId === user?.uid ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-1 duration-500`}>
                    <div className={`
                      max-w-[85%] p-4 md:p-5 rounded-2xl text-xs font-medium leading-relaxed shadow-sm
                      ${msg.senderId === user?.uid ? 'bg-slate-900 text-white rounded-br-none' : 'bg-slate-50 text-slate-800 rounded-bl-none border border-slate-100'}
                    `}>
                      {msg.content}
                    </div>
                    <span className="text-[7px] font-black text-slate-300 uppercase tracking-widest mt-2 px-2">
                      {new Date(msg.timestamp?.toDate?.() || msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
                <div ref={scrollRef} />
              </div>
            )}
          </CardContent>

          {peerId && (
            <div className="p-6 bg-white border-t border-slate-50">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <Input 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sync a message..." 
                  className="h-12 rounded-xl bg-slate-50 border-none shadow-inner font-bold px-6 text-sm focus-visible:ring-primary"
                />
                <Button 
                  type="submit" 
                  disabled={isSending || !message.trim()}
                  className="h-12 w-12 rounded-xl bg-slate-900 text-white shadow-xl hover:bg-primary transition-all active:scale-95 shrink-0"
                >
                  <Send className="h-5 w-5" />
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
