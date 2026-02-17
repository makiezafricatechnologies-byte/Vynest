
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldAlert, MapPin, Phone, MessageSquare, Loader2, AlertCircle } from "lucide-react";

export default function CampusPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const triggerSOS = () => {
    setStatus("sending");
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        // Simulate Firebase RTDB push
        setTimeout(() => {
          setStatus("sent");
        }, 2000);
      }, (err) => {
        console.error(err);
        setStatus("idle");
      });
    } else {
      alert("Geolocation is not supported by this browser.");
      setStatus("idle");
    }
  };

  return (
    <div className="pb-24 bg-background min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="text-center space-y-4 py-8">
          <div className="inline-flex items-center justify-center p-8 bg-destructive/10 text-destructive rounded-full border-4 border-destructive mb-4 brutal-shadow-sm">
            <ShieldAlert className="h-16 w-16" />
          </div>
          <h2 className="text-5xl font-headline font-bold">Emergency Hub</h2>
          <p className="text-muted-foreground px-8 max-w-2xl mx-auto font-bold uppercase tracking-wide">
            Protocol: Immediate broadcast to campus security and emergency responders.
          </p>
        </div>

        <section className="flex flex-col items-center justify-center py-12">
          <button 
            disabled={status !== 'idle'}
            onClick={triggerSOS}
            className={`
              relative w-72 h-72 rounded-full flex items-center justify-center transition-all duration-300 active:scale-95
              ${status === 'sent' ? 'bg-green-500 shadow-green-200' : 'bg-destructive shadow-destructive/30'}
              shadow-[0_0_80px_-20px_rgba(239,68,68,0.6)] border-[16px] border-black brutal-shadow
            `}
          >
            {status === 'sending' ? (
              <Loader2 className="h-24 w-24 text-white animate-spin" />
            ) : status === 'sent' ? (
              <div className="text-center text-white space-y-2">
                <div className="font-black text-5xl">SENT</div>
                <p className="text-xs font-black uppercase tracking-widest opacity-90">Help is on the way</p>
              </div>
            ) : (
              <div className="text-center text-white space-y-2">
                <div className="font-black text-7xl">SOS</div>
                <p className="text-sm font-black opacity-80 uppercase tracking-widest">Hold to Alert</p>
              </div>
            )}
            
            {status === 'idle' && (
              <div className="absolute inset-0 rounded-full animate-ping bg-destructive/20 -z-10" />
            )}
          </button>
        </section>

        {status === 'sent' && (
          <Card className="border-4 border-green-500 bg-green-50 rounded-[2.5rem] brutal-shadow">
            <CardContent className="p-8 flex gap-6 items-center">
              <div className="p-5 bg-white rounded-2xl border-4 border-green-500 shadow-sm">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-black text-2xl text-green-900">LOCATION SYNCHRONIZED</h4>
                <p className="text-sm font-bold text-green-700">Security team has your coordinates and is responding.</p>
                {location && <p className="text-xs mt-2 font-mono bg-white inline-block px-2 py-1 border-2 border-green-500">{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</p>}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-4 border-black rounded-[2.5rem] brutal-shadow cursor-pointer hover:bg-muted transition-colors bg-white">
            <CardContent className="p-8 flex flex-col items-center gap-4">
              <Phone className="h-12 w-12 text-primary" />
              <span className="font-black text-xl uppercase">Call Security</span>
            </CardContent>
          </Card>
          <Card className="border-4 border-black rounded-[2.5rem] brutal-shadow cursor-pointer hover:bg-muted transition-colors bg-white">
            <CardContent className="p-8 flex flex-col items-center gap-4">
              <MessageSquare className="h-12 w-12 text-accent" />
              <span className="font-black text-xl uppercase">Live Chat Node</span>
            </CardContent>
          </Card>
        </div>

        <section className="space-y-6">
          <h3 className="text-3xl font-headline font-bold">Safety Guidelines</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Stay in a well-lit area if possible.",
              "Keep your phone active and location services on.",
              "Wait for the confirmation message from the security dispatcher."
            ].map((tip, i) => (
              <div key={i} className="flex gap-4 items-start bg-white p-6 rounded-2xl border-4 border-black brutal-shadow-sm">
                <AlertCircle className="h-6 w-6 text-primary shrink-0" />
                <p className="text-sm font-bold">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
