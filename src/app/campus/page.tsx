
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
  Volume2,
  Radio,
  UserCheck,
  PhoneCall,
  XCircle,
  AlertTriangle,
  Loader2,
  Wifi
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { 
  initializeEmergencyRequest, 
  updateEmergencyLocation, 
  sendEmergencySMS, 
  isAndroid, 
  triggerVibration 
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

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentProfile } = useDoc(studentRef);

  // Initialize audio on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      // High-fidelity emergency siren from a reliable source
      const siren = new Audio("https://www.soundjay.com/buttons/beep-01a.mp3"); // Fallback small sound
      // Use a more appropriate siren for danger
      const dangerSiren = new Audio("https://cdn.pixabay.com/download/audio/2022/03/10/audio_784d84381d.mp3?filename=police-siren-loop-71641.mp3");
      dangerSiren.loop = true;
      dangerSiren.volume = 1.0;
      audioRef.current = dangerSiren;
    }
    
    return () => {
      stopProtocols();
    };
  }, []);

  // Handle countdown logic safely via useEffect to avoid render-phase state updates
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (sosState === "countdown") {
      if (countdown === 0) {
        triggerSOS();
      } else {
        timer = setTimeout(() => {
          setCountdown(prev => prev - 1);
        }, 1000);
      }
    }
    return () => clearTimeout(timer);
  }, [sosState, countdown]);

  const stopProtocols = () => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (trackingIntervalRef.current) clearInterval(trackingIntervalRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const startHold = () => {
    if (sosState !== "idle") return;
    setSosState("holding");
    holdTimerRef.current = setTimeout(() => {
      setSosState("countdown");
      setCountdown(5);
    }, 3000); 
  };

  const endHold = () => {
    if (sosState === "holding") {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      setSosState("idle");
    }
  };

  const cancelCountdown = () => {
    stopProtocols();
    setSosState("idle");
    toast({ title: "Protocol Aborted", description: "Emergency trigger cancelled." });
  };

  const triggerSOS = async () => {
    if (!user || !db) return;
    
    setSosState("active");
    
    // Play Siren Immediately (Interaction handled via startHold -> Trigger)
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.warn("Audio blocked:", e));
    }

    // Android-specific triggers
    if (isAndroid()) {
      triggerVibration();
      toast({ title: "HARDWARE ALARM ACTIVE", description: "Mobile vibration nodes engaged." });
    }

    // Capture Location & Initialize Broadcast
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

          await sendEmergencySMS(
            studentProfile?.name || user.displayName || "Scholar",
            coords,
            studentProfile?.emergencyContacts || []
          );

          // Start 10s Live Telemetry Tracking
          trackingIntervalRef.current = setInterval(() => {
            navigator.geolocation.getCurrentPosition((newPos) => {
              const newCoords = { lat: newPos.coords.latitude, lng: newPos.coords.longitude };
              setLocation(newCoords);
              updateEmergencyLocation(db, rId, newCoords);
            });
          }, 10000);

          toast({ title: "ALERT BROADCASTING", description: "All emergency nodes synchronized." });

        } catch (err) {
          console.error("SOS Sync Error:", err);
        }
      }, (err) => {
        toast({ variant: "destructive", title: "GPS Error", description: "Could not acquire location." });
      });
    }
  };

  const deactivateSOS = () => {
    stopProtocols();
    setSosState("idle");
    toast({ title: "Safety Confirmed", description: "SOS protocol deactivated." });
  };

  return (
    <div className={`pb-24 min-h-screen transition-all duration-700 ${sosState === 'active' ? 'bg-red-50' : 'bg-slate-50'}`}>
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        
        {/* State Indicator */}
        <div className="text-center space-y-4 pt-10">
          <div className={`
            inline-flex items-center justify-center p-12 rounded-full border-8 transition-all duration-500
            ${sosState === 'active' ? 'bg-[#DC2626] text-white animate-sos-pulse border-white shadow-[0_0_120px_rgba(220,38,38,0.5)]' : 
              sosState === 'countdown' ? 'bg-amber-500 text-white animate-pulse border-white' :
              'bg-white text-[#DC2626] border-red-100 shadow-xl'}
          `}>
            {sosState === 'active' ? <Volume2 className="h-24 w-24 animate-bounce" /> : 
             sosState === 'countdown' ? <span className="text-6xl font-black">{countdown}</span> :
             <ShieldAlert className="h-24 w-24" />}
          </div>
          <div className="space-y-2">
            <h2 className="text-5xl font-headline font-black tracking-tighter text-slate-900 uppercase">
              {sosState === 'active' ? 'CRITICAL DANGER' : 'Emergency Hub'}
            </h2>
            <p className={`text-xs font-black uppercase tracking-[0.3em] ${sosState === 'active' ? 'text-red-600 animate-pulse' : 'text-slate-400'}`}>
              {sosState === 'active' ? 'BROADCASTING LIVE SIREN & TELEMETRY' : 
               sosState === 'countdown' ? 'TRIGGERING PROTOCOL...' :
               sosState === 'holding' ? 'HOLD TO ACTIVATE' :
               'Institutional Security Synchronization'}
            </p>
          </div>
        </div>

        {/* SOS Action Button */}
        <section className="flex flex-col items-center justify-center py-10">
          {sosState === 'active' ? (
            <button 
              onClick={deactivateSOS}
              className="w-80 h-80 rounded-full bg-slate-900 text-white flex flex-col items-center justify-center border-[16px] border-white shadow-2xl active:scale-95 transition-all"
            >
              <span className="font-black text-4xl leading-tight text-center uppercase">SAFE? <br/>STOP ALARM</span>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mt-4 text-emerald-400">RESOLVE SESSION</p>
            </button>
          ) : (
            <div className="relative group">
               {sosState === 'countdown' ? (
                <button 
                  onClick={cancelCountdown}
                  className="w-80 h-80 rounded-full bg-white text-red-600 flex flex-col items-center justify-center border-[16px] border-red-100 shadow-2xl active:scale-95 transition-all"
                >
                  <XCircle className="h-20 w-20 mb-2" />
                  <span className="font-black text-2xl uppercase tracking-widest">CANCEL</span>
                </button>
              ) : (
                <button 
                  onMouseDown={startHold}
                  onMouseUp={endHold}
                  onTouchStart={startHold}
                  onTouchEnd={endHold}
                  className={`
                    w-80 h-80 rounded-full bg-[#DC2626] text-white flex flex-col items-center justify-center border-[16px] border-white shadow-[0_0_100px_-20px_rgba(220,38,38,0.7)] 
                    transition-all active:scale-90
                    ${sosState === 'holding' ? 'scale-110 brightness-110' : ''}
                  `}
                >
                  <div className="font-black text-8xl tracking-tighter">SOS</div>
                  <p className="text-[10px] font-black opacity-80 uppercase tracking-[0.4em]">Hold for 3s</p>
                </button>
              )}
            </div>
          )}
        </section>

        {/* Active Telemetry & Contact Status */}
        {sosState === 'active' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-20">
            <Card className="border-none shadow-2xl bg-[#DC2626] text-white rounded-[3.5rem] overflow-hidden">
              <CardContent className="p-12 space-y-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex gap-8 items-center">
                    <div className="p-6 bg-white/20 rounded-3xl backdrop-blur-2xl border border-white/20 shadow-inner">
                      <Volume2 className="h-12 w-12 text-white animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-black text-4xl tracking-tight uppercase">Siren Active</h4>
                      <p className="text-xs font-bold opacity-80 uppercase tracking-[0.3em] mt-2">Hybrid Alarm Engaged</p>
                    </div>
                  </div>
                  <div className="text-center md:text-right space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Live GPS Tracking (10s Cycle)</p>
                    {location ? (
                      <div className="bg-white/10 px-6 py-2 rounded-2xl border border-white/10 font-mono font-black text-lg">
                        {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 justify-center md:justify-end text-sm font-black animate-pulse">
                        <Loader2 className="h-4 w-4 animate-spin" /> ACQUIRING SYNC...
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6 pt-10 border-t border-white/15">
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] opacity-70">
                    <PhoneCall className="h-4 w-4" /> Broadcasting to Emergency Contacts:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {studentProfile?.emergencyContacts?.filter((c: any) => c.name).map((contact: any, i: number) => (
                      <div key={i} className="bg-white/10 p-8 rounded-[2.5rem] flex flex-col items-center gap-4 backdrop-blur-xl border border-white/15">
                        <UserCheck className="h-8 w-8 text-white/60" />
                        <div className="text-center">
                          <p className="text-lg font-black leading-tight">{contact.name}</p>
                          <p className="text-[10px] opacity-60 mt-2 uppercase font-black tracking-widest">{contact.relationship}</p>
                        </div>
                        <Badge className="bg-emerald-500 text-white border-none font-black text-[9px] uppercase tracking-widest px-4 py-1">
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

        {/* Informational Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="rounded-[3.5rem] border-none bg-white p-10 flex items-center gap-8 shadow-sm">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <div>
              <h4 className="font-black text-xl text-slate-900 uppercase">Hybrid Protocol</h4>
              <p className="text-xs text-slate-400 font-bold tracking-tight">Vynesto ensures Web & Android synchronization.</p>
            </div>
          </Card>
          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white p-10 flex items-center gap-8 shadow-xl">
            <div className="w-16 h-16 bg-white/10 text-white rounded-2xl flex items-center justify-center shrink-0">
              <MapPin className="h-8 w-8" />
            </div>
            <div>
              <h4 className="font-black text-xl uppercase tracking-tight">Safety Node</h4>
              <p className="text-xs opacity-60 font-bold tracking-tight">Live telemetry is monitored by institutional core.</p>
            </div>
          </Card>
        </div>
      </main>
      <Navbar />
    </div>
  );
}
