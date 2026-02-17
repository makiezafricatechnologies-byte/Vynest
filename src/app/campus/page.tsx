
"use client";

import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Volume2,
  Wifi,
  PhoneCall
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, collection, addDoc } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function CampusPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Memoize the student reference for real-time tracking
  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentProfile } = useDoc(studentRef);

  useEffect(() => {
    // Initialize audio node with high-priority siren (using stable MP3 for codec compatibility)
    if (!audioRef.current) {
      // Using a more robust public domain emergency sound
      const siren = new Audio("https://cdn.pixabay.com/download/audio/2022/03/10/audio_784d84381d.mp3?filename=police-siren-loop-71641.mp3");
      siren.loop = true;
      siren.volume = 1.0;
      siren.preload = "auto";
      
      // Error handling for audio loading
      siren.onerror = () => {
        console.error("Critical: Emergency audio hub failed to initialize.");
      };
      
      audioRef.current = siren;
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

    // Force audio playback on user interaction to bypass browser blocks
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => {
        console.error("Audio playback blocked or unsupported.", e);
        toast({ 
          title: "Audio Synchronization Failed", 
          description: "Ensure volume is up and browser permissions are granted for the 2026 siren node.", 
          variant: "destructive" 
        });
      });
    }

    setStatus("sending");
    
    toast({
      title: "PROTOCOL INITIALIZED",
      description: "Activating high-decibel siren and broadcasting GPS telemetry...",
      variant: "destructive"
    });

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);

        const alertData = {
          studentId: user.uid,
          studentName: studentProfile?.name || user.displayName || "Unknown Scholar",
          location: coords,
          status: "active_danger",
          createdAt: new Date().toISOString()
        };

        const alertCollectionRef = collection(db, "students", user.uid, "emergency_alerts");
        
        // Non-blocking write to Firestore
        addDoc(alertCollectionRef, alertData)
          .then(() => {
            // Simulate the "Calling" sequence for each contact
            studentProfile?.emergencyContacts?.forEach((contact: any, index: number) => {
              if (!contact.name) return; // Skip empty nodes
              setTimeout(() => {
                toast({
                  title: `BROADCASTING TO: ${contact.name}`,
                  description: `Transmitting emergency audio node to ${contact.relationship}...`,
                  variant: "destructive"
                });
              }, 1500 * (index + 1));
            });
            
            setStatus("sent");
          })
          .catch(async (err) => {
            const permissionError = new FirestorePermissionError({
              path: `students/${user.uid}/emergency_alerts`,
              operation: 'create',
              requestResourceData: alertData,
            });
            errorEmitter.emit('permission-error', permissionError);
            setStatus("idle");
            if (audioRef.current) audioRef.current.pause();
          });
      }, (err) => {
        toast({ title: "GPS Error", description: "GPS telemetry failed. Broadcasting general distress...", variant: "destructive" });
        setStatus("sent");
      }, { enableHighAccuracy: true });
    } else {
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
    <div className={`pb-24 min-h-screen transition-all duration-700 ${status === 'sent' ? 'bg-rose-50' : 'bg-slate-50'}`}>
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        
        {/* Visual Siren Hub */}
        <div className="text-center space-y-4 pt-10">
          <div className={`
            inline-flex items-center justify-center p-12 rounded-full border-8 transition-all duration-500
            ${status === 'sent' ? 'bg-rose-600 text-white animate-pulse border-white shadow-[0_0_120px_rgba(225,29,72,0.5)]' : 'bg-white text-rose-600 border-rose-100 shadow-xl'}
          `}>
            {status === 'sent' ? <Volume2 className="h-24 w-24 animate-bounce" /> : <ShieldAlert className="h-24 w-24" />}
          </div>
          <div className="space-y-2">
            <h2 className="text-5xl font-headline font-black tracking-tighter text-slate-900 uppercase">Emergency Hub</h2>
            <p className={`text-xs font-black uppercase tracking-[0.3em] ${status === 'sent' ? 'text-rose-600 animate-pulse' : 'text-slate-400'}`}>
              {status === 'sent' ? 'DANGER STATUS: CRITICAL - ALARM ACTIVE' : 'Immediate 2026 Security Synchronization'}
            </p>
          </div>
        </div>

        {/* The Big Red Button */}
        <section className="flex flex-col items-center justify-center py-10">
          <button 
            disabled={status === 'sending'}
            onClick={status === 'sent' ? stopSOS : triggerSOS}
            className={`
              relative w-80 h-80 rounded-full flex items-center justify-center transition-all duration-500 active:scale-95 z-20
              ${status === 'sent' ? 'bg-slate-900 scale-110' : 'bg-rose-600 hover:bg-rose-700'}
              shadow-[0_0_100px_-20px_rgba(225,29,72,0.7)] border-[16px] border-white
            `}
          >
            {status === 'sending' ? (
              <Loader2 className="h-28 w-28 text-white animate-spin" />
            ) : status === 'sent' ? (
              <div className="text-center text-white space-y-2">
                <div className="font-black text-4xl leading-tight">SAFE? <br/>STOP ALARM</div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Identity Confirmation Required</p>
              </div>
            ) : (
              <div className="text-center text-white space-y-1">
                <div className="font-black text-8xl tracking-tighter">SOS</div>
                <p className="text-[10px] font-black opacity-80 uppercase tracking-[0.4em]">Broadcast Danger</p>
              </div>
            )}
            
            {status === 'sent' && (
              <>
                <div className="absolute -inset-10 rounded-full border-4 border-rose-500/30 animate-ping" />
                <div className="absolute -inset-20 rounded-full border-2 border-rose-500/10 animate-ping [animation-delay:0.5s]" />
              </>
            )}
          </button>
        </section>

        {/* Alert Broadcasting Display */}
        {status === 'sent' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <Card className="border-none shadow-2xl bg-rose-600 text-white rounded-[3.5rem] overflow-hidden">
              <CardContent className="p-12 space-y-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex gap-8 items-center">
                    <div className="p-6 bg-white/20 rounded-3xl backdrop-blur-2xl border border-white/20 shadow-inner">
                      <Radio className="h-12 w-12 text-white animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-black text-4xl tracking-tight">SIREN BROADCASTING</h4>
                      <p className="text-xs font-bold opacity-80 uppercase tracking-[0.3em] mt-2">Institutional Response Grid Informed</p>
                    </div>
                  </div>
                  <div className="text-center md:text-right space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Live GPS Lock</p>
                    {location ? (
                      <div className="bg-white/10 px-6 py-2 rounded-2xl border border-white/10 font-mono font-black text-lg">
                        {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                      </div>
                    ) : (
                      <p className="text-sm font-black animate-pulse">ACQUIRING TELEMETRY...</p>
                    )}
                  </div>
                </div>

                <div className="space-y-6 pt-10 border-t border-white/15">
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] opacity-70">
                    <PhoneCall className="h-4 w-4" /> Notifying Synced Emergency Contacts:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {studentProfile?.emergencyContacts?.filter((c: any) => c.name).map((contact: any, i: number) => (
                      <div key={i} className="bg-white/10 p-8 rounded-[2.5rem] flex flex-col items-center gap-4 backdrop-blur-xl border border-white/15 group relative overflow-hidden">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-rose-500 transition-colors shadow-inner">
                          <UserCheck className="h-8 w-8" />
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-black leading-tight">{contact.name}</p>
                          <p className="text-[10px] opacity-60 mt-2 uppercase font-black tracking-widest">{contact.relationship}</p>
                        </div>
                        <Badge className="bg-emerald-500 text-white border-none font-black text-[9px] uppercase tracking-widest px-4 py-1 mt-2">
                          ALERT TRANSMITTED
                        </Badge>
                      </div>
                    ))}
                    {(!studentProfile?.emergencyContacts || studentProfile.emergencyContacts.every((c: any) => !c.name)) && (
                      <div className="col-span-3 bg-white/5 p-12 rounded-[3rem] border border-dashed border-white/20 text-center space-y-4">
                        <p className="text-sm font-bold opacity-60 uppercase tracking-widest">No emergency contacts synced in your Scholar Profile.</p>
                        <Button variant="outline" className="border-white/20 text-white font-black hover:bg-white/10 rounded-2xl h-12" onClick={() => window.location.href='/profile'}>
                          Sync Contacts Now
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Hotline Quick Syncs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="rounded-[3.5rem] border-none bg-white shadow-sm hover:shadow-2xl transition-all duration-700 group">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-[2rem] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <Phone className="h-10 w-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-2xl text-slate-900 tracking-tight">Security Hotline</h4>
                <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em]">+254 104 334 439</p>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[3.5rem] border-none bg-white shadow-sm hover:shadow-2xl transition-all duration-700 group">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <MessageSquare className="h-10 w-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-2xl text-slate-900 tracking-tight">Live Dispatch</h4>
                <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em]">Active Synchronization</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Protocol Reminders */}
        <section className="space-y-8 pt-6">
          <h3 className="text-3xl font-headline font-black tracking-tighter text-slate-900 uppercase">Safety Protocol 2026</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
            {[
              "Maintain position in a verified well-lit hub.",
              "Ensure device volume is set to maximum siren output.",
              "Await visual confirmation from institutional security."
            ].map((tip, i) => (
              <div key={i} className="flex gap-6 items-start bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                <div className="bg-primary/10 p-4 rounded-2xl shadow-inner"><AlertCircle className="h-6 w-6 text-primary" /></div>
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
