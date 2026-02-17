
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
  Radio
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
    // Cleanup audio on unmount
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

    setStatus("sending");

    // Initialize Alarm Audio
    if (!audioRef.current) {
      audioRef.current = new Audio("https://actions.google.com/sounds/v1/alarms/emergency_siren.ogg");
      audioRef.current.loop = true;
    }

    try {
      audioRef.current.play();
    } catch (e) {
      console.warn("Audio playback blocked by browser. Interaction required.");
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);

        // Sync to Firestore for Security Dispatch
        try {
          await addDoc(collection(db, "emergency_alerts"), {
            studentId: user.uid,
            studentName: user.displayName || "Unknown Scholar",
            location: coords,
            contactsAlerted: studentProfile?.emergencyContacts || [],
            status: "active_danger",
            createdAt: serverTimestamp()
          });

          setTimeout(() => {
            setStatus("sent");
            toast({
              title: "SOS BROADCAST ACTIVE",
              description: "Security and contacts notified with emergency audio.",
              variant: "destructive"
            });
          }, 1500);
        } catch (err) {
          console.error(err);
          setStatus("idle");
          audioRef.current?.pause();
        }
      }, (err) => {
        console.error(err);
        toast({ title: "GPS Error", description: "Could not sync location. protocol failed.", variant: "destructive" });
        setStatus("idle");
        audioRef.current?.pause();
      });
    } else {
      alert("Geolocation is not supported by this browser.");
      setStatus("idle");
    }
  };

  const stopSOS = () => {
    setStatus("idle");
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  return (
    <div className={`pb-24 min-h-screen transition-colors duration-500 ${status === 'sent' ? 'bg-rose-50' : 'bg-slate-50'}`}>
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-10">
        
        {/* Protocol Header */}
        <div className="text-center space-y-4 pt-8">
          <div className={`
            inline-flex items-center justify-center p-8 rounded-full border-4 transition-all duration-500
            ${status === 'sent' ? 'bg-rose-600 text-white animate-pulse border-white' : 'bg-white text-rose-600 border-rose-600 shadow-xl'}
          `}>
            <ShieldAlert className="h-16 w-16" />
          </div>
          <h2 className="text-5xl font-headline font-black tracking-tighter">Emergency Hub</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">
            {status === 'sent' ? 'DANGER STATUS: CRITICAL - BROADCASTING' : 'Protocol: Immediate Sync with Security & Contacts'}
          </p>
        </div>

        {/* SOS Trigger Node */}
        <section className="flex flex-col items-center justify-center py-8">
          <button 
            disabled={status === 'sending'}
            onClick={status === 'sent' ? stopSOS : triggerSOS}
            className={`
              relative w-64 h-64 rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 z-20
              ${status === 'sent' ? 'bg-slate-900 shadow-2xl' : 'bg-rose-600 shadow-rose-200'}
              shadow-[0_0_80px_-20px_rgba(225,29,72,0.6)] border-8 border-white
            `}
          >
            {status === 'sending' ? (
              <Loader2 className="h-24 w-24 text-white animate-spin" />
            ) : status === 'sent' ? (
              <div className="text-center text-white space-y-1">
                <div className="font-black text-3xl">STOP SOS</div>
                <p className="text-[9px] font-black uppercase tracking-widest opacity-70">Tap to deactivate alarm</p>
              </div>
            ) : (
              <div className="text-center text-white space-y-1">
                <div className="font-black text-6xl">SOS</div>
                <p className="text-[10px] font-black opacity-80 uppercase tracking-widest">Tap to broadcast</p>
              </div>
            )}
            
            {(status === 'idle' || status === 'sent') && (
              <div className={`absolute inset-0 rounded-full -z-10 ${status === 'sent' ? 'animate-ping bg-rose-500/40' : 'animate-pulse bg-rose-500/20'}`} />
            )}
          </button>
        </section>

        {/* Live Broadcast Status */}
        {status === 'sent' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-none shadow-2xl bg-rose-600 text-white rounded-[2.5rem] overflow-hidden">
              <CardContent className="p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4 items-center">
                    <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md">
                      <Radio className="h-8 w-8 text-white animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-black text-2xl tracking-tight">SOS SIGNAL ACTIVE</h4>
                      <p className="text-xs font-bold opacity-80 uppercase tracking-widest">GPS Synchronized & Transmitting</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Live Lat/Lng</p>
                    {location && (
                      <p className="font-mono font-bold text-sm">
                        {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Alerted Contacts */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 flex items-center gap-2">
                    <BellRing className="h-3 w-3" /> Contacts alerted with high-priority audio:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {studentProfile?.emergencyContacts?.map((contact: any, i: number) => (
                      <div key={i} className="bg-white/10 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm">
                        <UserCheck className="h-5 w-5 opacity-70" />
                        <div>
                          <p className="text-xs font-black leading-none">{contact.name}</p>
                          <p className="text-[10px] opacity-60 mt-1 uppercase font-bold">{contact.relationship}</p>
                        </div>
                      </div>
                    )) || (
                      <p className="text-xs font-bold opacity-60 italic col-span-3">No specific contacts synced. Global security alerted.</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Contact Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="rounded-[2.5rem] border-none bg-white shadow-sm hover:shadow-xl transition-all group">
            <CardContent className="p-8 flex items-center gap-6">
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-xl text-slate-900">Security Hotline</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">+254 104 334 439</p>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[2.5rem] border-none bg-white shadow-sm hover:shadow-xl transition-all group">
            <CardContent className="p-8 flex items-center gap-6">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-xl text-slate-900">Live Support Node</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Available 24/7</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Safety Protocol */}
        <section className="space-y-6 pt-6">
          <h3 className="text-2xl font-headline font-black tracking-tight">Safety Protocol</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Maintain position in a well-lit area.",
              "Keep device connected for GPS telemetry.",
              "Wait for visual confirmation from security."
            ].map((tip, i) => (
              <div key={i} className="flex gap-4 items-start bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div className="bg-primary/10 p-2 rounded-lg"><AlertCircle className="h-5 w-5 text-primary" /></div>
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
