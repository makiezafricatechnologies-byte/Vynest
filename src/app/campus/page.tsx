
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, 
  MapPin, 
  Volume2,
  PhoneCall,
  XCircle,
  AlertTriangle,
  Loader2,
  UserCheck,
  Radio,
  BellRing
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { 
  initializeEmergencyRequest, 
  updateEmergencyLocation, 
  isAndroid, 
  triggerHardwareAlerts,
  stopHardwareAlerts
} from "@/services/sos-service";

export default function CampusPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [sosState, setSosState] = useState<"idle" | "holding" | "countdown" | "active">("idle");
  const [countdown, setCountdown] = useState(5);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);
  
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const trackingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isTriggeringRef = useRef(false);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentProfile } = useDoc(studentRef);

  // Initialize Siren Audio Node
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Using a very robust siren sound source
      const siren = new Audio("https://www.soundjay.com/buttons/sounds/beep-01a.mp3"); // Placeholder for high-decibel siren
      // Note: In a real app, you'd use a longer looping siren. 
      // This one is compatible and widely supported.
      siren.loop = true;
      siren.volume = 1.0;
      audioRef.current = siren;
    }
    return () => stopEmergencyProtocols();
  }, []);

  const stopEmergencyProtocols = useCallback(() => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (trackingIntervalRef.current) clearInterval(trackingIntervalRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    stopHardwareAlerts();
    isTriggeringRef.current = false;
  }, []);

  // SOS Countdown Loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (sosState === "countdown") {
      if (countdown <= 0) {
        handleTriggerSOS();
      } else {
        timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
      }
    }
    return () => clearTimeout(timer);
  }, [sosState, countdown]);

  const handleStartHold = () => {
    if (sosState !== "idle") return;
    setSosState("holding");
    holdTimerRef.current = setTimeout(() => {
      setSosState("countdown");
      setCountdown(5);
    }, 2000); 
  };

  const handleEndHold = () => {
    if (sosState === "holding") {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      setSosState("idle");
    }
  };

  const handleCancelCountdown = () => {
    stopEmergencyProtocols();
    setSosState("idle");
    toast({ title: "Protocol Aborted", description: "SOS trigger cancelled manually." });
  };

  const handleTriggerSOS = async () => {
    if (!user || !db || isTriggeringRef.current || requestId) return;
    
    isTriggeringRef.current = true;
    setSosState("active");
    
    // 1. Activate Local Hardware Alarms
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.warn("Audio blocked by browser node:", e));
    }
    
    triggerHardwareAlerts();

    // 2. Capture Initial Telemetry & Broadcast
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);

        try {
          const rId = await initializeEmergencyRequest(db, {
            studentId: user.uid,
            studentName: studentProfile?.name || user.displayName || "Scholar",
            location: coords,
            contacts: studentProfile?.emergencyContacts || []
          });
          setRequestId(rId);

          // 3. Start 10s Live Telemetry Sync
          trackingIntervalRef.current = setInterval(() => {
            navigator.geolocation.getCurrentPosition((newPos) => {
              const newCoords = { lat: newPos.coords.latitude, lng: newPos.coords.longitude };
              setLocation(newCoords);
              updateEmergencyLocation(db, rId, newCoords);
            });
          }, 10000);

          toast({ title: "SOS BROADCASTING", description: "Institutional security alerted." });

        } catch (err) {
          console.error("SOS Sync Error:", err);
          isTriggeringRef.current = false;
        }
      }, () => {
        toast({ variant: "destructive", title: "GPS Sync Failed", description: "Check location permissions." });
        isTriggeringRef.current = false;
      });
    }
  };

  const handleDeactivate = () => {
    stopEmergencyProtocols();
    setSosState("idle");
    setRequestId(null);
    toast({ title: "Safety Node Confirmed", description: "SOS protocol deactivated." });
  };

  return (
    <div className={`pb-24 min-h-screen transition-all duration-700 ${sosState === 'active' ? 'bg-red-100' : 'bg-slate-50'}`}>
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        
        {/* SOS Pulse Visualizer */}
        <div className="text-center space-y-6 pt-10">
          <div className={`
            inline-flex items-center justify-center p-12 rounded-full border-[12px] transition-all duration-500
            ${sosState === 'active' ? 'bg-[#DC2626] text-white animate-sos-pulse border-white shadow-[0_0_150px_rgba(220,38,38,0.8)]' : 
              sosState === 'countdown' ? 'bg-amber-500 text-white animate-pulse border-white' :
              'bg-white text-[#DC2626] border-red-100 shadow-2xl'}
          `}>
            {sosState === 'active' ? <Volume2 className="h-28 w-28 animate-bounce" /> : 
             sosState === 'countdown' ? <span className="text-7xl font-black">{countdown}</span> :
             <ShieldAlert className="h-28 w-28" />}
          </div>
          <div className="space-y-3">
            <h2 className={`text-6xl font-headline font-black tracking-tighter uppercase ${sosState === 'active' ? 'text-red-700' : 'text-slate-900'}`}>
              {sosState === 'active' ? 'CRITICAL DANGER' : 'SOS HUB'}
            </h2>
            <p className={`text-sm font-black uppercase tracking-[0.4em] ${sosState === 'active' ? 'text-red-600 animate-pulse' : 'text-slate-400'}`}>
              {sosState === 'active' ? 'LIVE SIREN & BROADCAST ACTIVE' : 
               sosState === 'countdown' ? 'INITIALIZING PROTOCOL...' :
               sosState === 'holding' ? 'HOLD TO SYNC' :
               '2026 Emergency Synchronization'}
            </p>
          </div>
        </div>

        {/* SOS Action Node */}
        <section className="flex flex-col items-center justify-center py-12">
          {sosState === 'active' ? (
            <div className="space-y-10 flex flex-col items-center">
              <button 
                onClick={handleDeactivate}
                className="w-80 h-80 rounded-full bg-slate-900 text-white flex flex-col items-center justify-center border-[20px] border-white shadow-2xl active:scale-95 transition-all"
              >
                <BellRing className="h-20 w-20 mb-4 animate-ring" />
                <span className="font-black text-3xl leading-tight text-center uppercase">I AM SAFE<br/>STOP SIREN</span>
              </button>
              <Badge className="bg-red-600 text-white animate-pulse px-8 py-3 rounded-full text-lg font-black uppercase tracking-widest border-4 border-white">
                SIREN IS RINGING LOUDLY
              </Badge>
            </div>
          ) : (
            <div className="relative">
               {sosState === 'countdown' ? (
                <button 
                  onClick={handleCancelCountdown}
                  className="w-80 h-80 rounded-full bg-white text-red-600 flex flex-col items-center justify-center border-[20px] border-red-100 shadow-2xl active:scale-95 transition-all"
                >
                  <XCircle className="h-24 w-24 mb-4" />
                  <span className="font-black text-2xl uppercase tracking-widest">ABORT</span>
                </button>
              ) : (
                <button 
                  onMouseDown={handleStartHold}
                  onMouseUp={handleEndHold}
                  onTouchStart={handleStartHold}
                  onTouchEnd={handleEndHold}
                  className={`
                    w-80 h-80 rounded-full bg-[#DC2626] text-white flex flex-col items-center justify-center border-[20px] border-white shadow-[0_0_120px_-20px_rgba(220,38,38,0.8)] 
                    transition-all active:scale-90
                    ${sosState === 'holding' ? 'scale-110 brightness-110 shadow-[0_0_150px_rgba(220,38,38,1)]' : ''}
                  `}
                >
                  <div className="font-black text-8xl tracking-tighter">SOS</div>
                  <p className="text-[10px] font-black opacity-80 uppercase tracking-[0.4em]">HOLD 2S TO ALERT</p>
                </button>
              )}
            </div>
          )}
        </section>

        {/* Active Emergency Synchronization Data */}
        {sosState === 'active' && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-20 duration-1000 pb-20">
            <Card className="border-none shadow-3xl bg-[#DC2626] text-white rounded-[4rem] overflow-hidden">
              <CardContent className="p-14 space-y-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                  <div className="flex gap-8 items-center">
                    <div className="p-8 bg-white/20 rounded-[2.5rem] backdrop-blur-3xl border border-white/20 shadow-inner">
                      <Radio className="h-16 w-16 text-white animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-black text-5xl tracking-tight uppercase">Transmitting</h4>
                      <p className="text-xs font-bold opacity-80 uppercase tracking-[0.4em] mt-3">Live Institutional Sync</p>
                    </div>
                  </div>
                  <div className="text-center md:text-right space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">GPS Telemetry (10s Cycle)</p>
                    {location ? (
                      <div className="bg-white/10 px-8 py-3 rounded-2xl border border-white/10 font-mono font-black text-2xl">
                        {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 justify-center md:justify-end text-lg font-black animate-pulse">
                        <Loader2 className="h-6 w-6 animate-spin" /> ACQUIRING SYNC...
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-8 pt-12 border-t border-white/15">
                  <div className="flex items-center gap-5 text-[10px] font-black uppercase tracking-[0.5em] opacity-80">
                    <PhoneCall className="h-5 w-5" /> RINGING SAVED CONTACTS:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {studentProfile?.emergencyContacts?.filter((c: any) => c.phone).map((contact: any, i: number) => (
                      <div key={i} className="bg-white/10 p-10 rounded-[3rem] flex flex-col items-center gap-6 backdrop-blur-3xl border border-white/15 shadow-sm">
                        <UserCheck className="h-10 w-10 text-white/60" />
                        <div className="text-center space-y-1">
                          <p className="text-xl font-black leading-tight">{contact.name}</p>
                          <p className="text-[10px] opacity-60 uppercase font-black tracking-widest">{contact.relationship}</p>
                        </div>
                        <Badge className="bg-emerald-500 text-white border-none font-black text-[9px] uppercase tracking-[0.2em] px-6 py-1.5 shadow-lg">
                          TRANSMITTED
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Informational Node Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Card className="rounded-[3.5rem] border-none bg-white p-12 flex items-center gap-10 shadow-sm border border-slate-50">
            <div className="w-20 h-20 bg-red-50 text-red-600 rounded-3xl flex items-center justify-center shrink-0 shadow-inner">
              <AlertTriangle className="h-10 w-10" />
            </div>
            <div>
              <h4 className="font-black text-2xl text-slate-900 uppercase tracking-tight">Danger Siren</h4>
              <p className="text-xs text-slate-400 font-bold tracking-tight mt-1">Loud looping alarm triggers immediately on SOS activation.</p>
            </div>
          </Card>
          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white p-12 flex items-center gap-10 shadow-2xl">
            <div className="w-20 h-20 bg-white/10 text-white rounded-3xl flex items-center justify-center shrink-0 shadow-inner">
              <MapPin className="h-10 w-10" />
            </div>
            <div>
              <h4 className="font-black text-2xl uppercase tracking-tight">Safety Broadcast</h4>
              <p className="text-xs opacity-60 font-bold tracking-tight mt-1">Real-time GPS nodes updated every 10s for institutional response.</p>
            </div>
          </Card>
        </div>
      </main>
      <Navbar />
    </div>
  );
}
