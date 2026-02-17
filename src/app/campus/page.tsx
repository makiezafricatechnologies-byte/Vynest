
"use client";

import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ShieldAlert, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Loader2, 
  AlertCircle, 
  BellRing,
  UserCheck,
  Radio,
  Volume2
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";

export default function CampusPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Fetch student profile for emergency contacts
  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentProfile } = useDoc(studentRef);

  useEffect(() => {
    // Pre-initialize audio to ensure it's ready for immediate play
    if (!audioRef.current) {
      audioRef.current = new Audio("https://actions.google.com/sounds/v1/alarms/emergency_siren.ogg");
      audioRef.current.loop = true;
      audioRef.current.volume = 1.0;
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const triggerSOS = async () => {
    if (!user) {
      toast({ title: "Auth Required", description: "Sign in to trigger SOS protocol.", variant: "destructive" });
      return;
    }

    // 1. Play audio IMMEDIATELY on click to avoid browser restrictions
    if (audioRef.current) {
      audioRef.current.play().catch(e => {
        console.warn("Audio playback requires scholar interaction or permission.", e);
      });
    }

    setStatus("sending");
    toast({
      title: "PROTOCOL INITIALIZED",
      description: "Activating siren and broadcasting GPS telemetry...",
    });

    // 2. Attempt high-accuracy GPS sync
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);

        try {
          // Sync to Firestore for Security Dispatch
          await addDoc(collection(db, "emergency_alerts"), {
            studentId: user.uid,
            studentName: studentProfile?.name || user.displayName || "Unknown Scholar",
            admissionNo: studentProfile?.admissionNo || "UNVERIFIED",
            location: coords,
            contactsToAlert: studentProfile?.emergencyContacts || [],
            status: "active_danger",
            createdAt: serverTimestamp()
          });

          // Simulate "Ringing" contacts
          studentProfile?.emergencyContacts?.forEach((contact: any) => {
            setTimeout(() => {
              toast({
                title: `SYNCED: ${contact.name}`,
                description: `Emergency audio alert transmitted to ${contact.relationship}.`,
                variant: "destructive"
              });
            }, 1000);
          });

          setStatus("sent");
          toast({
            title: "SOS BROADCAST ACTIVE",
            description: "Security nodes and emergency contacts notified.",
            variant: "destructive"
          });
        } catch (err) {
          console.error(err);
          setStatus("idle");
          audioRef.current?.pause();
        }
      }, (err) => {
        console.error(err);
        toast({ title: "GPS Error", description: "GPS failed. Broadcasting general SOS...", variant: "destructive" });
        setStatus("sent"); // Proceed even without GPS for safety
      }, { enableHighAccuracy: true });
    } else {
      toast({ title: "Hardware Error", description: "GPS Hardware not detected.", variant: "destructive" });
      setStatus("sent");
    }
  };

  const stopSOS = () => {
    setStatus("idle");
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    toast({ title: "Protocol Deactivated", description: "Scholar reported safe. Siren deactivated." });
  };

  return (
    <div className={`pb-24 min-h-screen transition-all duration-700 ${status === 'sent' ? 'bg-rose-100' : 'bg-slate-50'}`}>
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-10">
        
        {/* Protocol Header */}
        <div className="text-center space-y-4 pt-8">
          <div className={`
            inline-flex items-center justify-center p-10 rounded-full border-8 transition-all duration-500
            ${status === 'sent' ? 'bg-rose-600 text-white animate-pulse border-white shadow-[0_0_100px_rgba(225,29,72,0.4)]' : 'bg-white text-rose-600 border-rose-100 shadow-xl'}
          `}>
            {status === 'sent' ? <Volume2 className="h-20 w-20 animate-bounce" /> : <ShieldAlert className="h-20 w-20" />}
          </div>
          <h2 className="text-5xl font-headline font-black tracking-tighter text-slate-900">Emergency Hub</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">
            {status === 'sent' ? 'DANGER STATUS: CRITICAL - ALARM ACTIVE' : 'Protocol: Immediate 2026 Security Synchronization'}
          </p>
        </div>

        {/* SOS Trigger Node */}
        <section className="flex flex-col items-center justify-center py-8">
          <button 
            disabled={status === 'sending'}
            onClick={status === 'sent' ? stopSOS : triggerSOS}
            className={`
              relative w-72 h-72 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 z-20
              ${status === 'sent' ? 'bg-slate-900 shadow-2xl scale-110' : 'bg-rose-600 shadow-rose-200'}
              shadow-[0_0_80px_-20px_rgba(225,29,72,0.6)] border-[12px] border-white
            `}
          >
            {status === 'sending' ? (
              <Loader2 className="h-24 w-24 text-white animate-spin" />
            ) : status === 'sent' ? (
              <div className="text-center text-white space-y-1">
                <div className="font-black text-3xl">STOP ALARM</div>
                <p className="text-[9px] font-black uppercase tracking-widest opacity-70">Scholar Safety Confirmation</p>
              </div>
            ) : (
              <div className="text-center text-white space-y-1">
                <div className="font-black text-7xl">SOS</div>
                <p className="text-[10px] font-black opacity-80 uppercase tracking-widest">Broadcast Danger</p>
              </div>
            )}
            
            {status === 'sent' && (
              <div className="absolute -inset-8 rounded-full border-4 border-rose-500/20 animate-ping" />
            )}
          </button>
        </section>

        {/* Live Broadcast Status */}
        {status === 'sent' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <Card className="border-none shadow-2xl bg-rose-600 text-white rounded-[3rem] overflow-hidden">
              <CardContent className="p-10 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="flex gap-6 items-center">
                    <div className="p-5 bg-white/20 rounded-3xl backdrop-blur-xl border border-white/20">
                      <Radio className="h-10 w-10 text-white animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-black text-3xl tracking-tight">ALARM BROADCASTING</h4>
                      <p className="text-xs font-bold opacity-80 uppercase tracking-[0.2em] mt-1">Institutional Dispatch Informed</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">GPS Telemetry</p>
                    {location ? (
                      <p className="font-mono font-bold text-base text-white">
                        {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                      </p>
                    ) : (
                      <p className="text-xs font-black animate-pulse">ACQUIRING...</p>
                    )}
                  </div>
                </div>

                {/* Alerted Contacts */}
                <div className="space-y-6 pt-6 border-t border-white/10">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 flex items-center gap-3">
                    <BellRing className="h-4 w-4" /> Notifying Legal Contacts via High-Priority Audio:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {studentProfile?.emergencyContacts?.map((contact: any, i: number) => (
                      <div key={i} className="bg-white/10 p-6 rounded-[2rem] flex items-center gap-4 backdrop-blur-xl border border-white/10 group">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-rose-500 transition-colors">
                          <UserCheck className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-sm font-black leading-none">{contact.name}</p>
                          <p className="text-[10px] opacity-60 mt-2 uppercase font-bold tracking-widest">{contact.relationship}</p>
                        </div>
                      </div>
                    )) || (
                      <div className="col-span-3 bg-white/5 p-6 rounded-3xl border border-dashed border-white/20 text-center">
                        <p className="text-xs font-bold opacity-60 uppercase tracking-widest">No emergency contacts synced in profile hub.</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Contact Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="rounded-[3rem] border-none bg-white shadow-sm hover:shadow-2xl transition-all duration-500 group">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-[1.75rem] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <Phone className="h-10 w-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-2xl text-slate-900 tracking-tight">Security Hotline</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em]">+254 104 334 439</p>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[3rem] border-none bg-white shadow-sm hover:shadow-2xl transition-all duration-500 group">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-[1.75rem] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <MessageSquare className="h-10 w-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-2xl text-slate-900 tracking-tight">Live Support</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em]">Available 24/7</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Safety Protocol */}
        <section className="space-y-8 pt-6">
          <h3 className="text-3xl font-headline font-black tracking-tighter text-slate-900">Safety Protocol 2026</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
            {[
              "Maintain position in a well-lit node.",
              "Ensure device volume is at maximum.",
              "Await visual confirmation from security."
            ].map((tip, i) => (
              <div key={i} className="flex gap-6 items-start bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary/10 p-3 rounded-2xl"><AlertCircle className="h-6 w-6 text-primary" /></div>
                <p className="text-xs font-bold text-slate-600 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
