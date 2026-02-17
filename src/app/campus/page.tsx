
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldAlert, MapPin, Phone, MessageSquare, Loader2, AlertCircle } from "lucide-react";

export default function CampusPage() {
  const [isAlerting, setIsAlerting] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const triggerSOS = () => {
    setIsAlerting(true);
    setStatus("sending");
    
    // Simulate finding location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        // Simulate Firebase RTDB push
        setTimeout(() => {
          setStatus("sent");
        }, 2000);
      });
    }
  };

  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        <div className="text-center space-y-2 py-8">
          <div className="inline-flex items-center justify-center p-6 bg-destructive/10 text-destructive rounded-full mb-4">
            <ShieldAlert className="h-12 w-12" />
          </div>
          <h2 className="text-3xl font-headline font-bold">Emergency Support</h2>
          <p className="text-muted-foreground px-8">In case of any emergency on campus, use the SOS button below to alert security.</p>
        </div>

        <section className="flex flex-col items-center justify-center py-12">
          <button 
            disabled={status !== 'idle'}
            onClick={triggerSOS}
            className={`
              relative w-64 h-64 rounded-full flex items-center justify-center transition-all duration-300 active:scale-95
              ${status === 'sent' ? 'bg-green-500 shadow-green-200' : 'bg-destructive shadow-destructive/30'}
              shadow-[0_0_60px_-15px_rgba(239,68,68,0.5)] border-[12px] border-white
            `}
          >
            {status === 'sending' ? (
              <Loader2 className="h-24 w-24 text-white animate-spin" />
            ) : status === 'sent' ? (
              <div className="text-center text-white space-y-2">
                <div className="font-bold text-4xl">SENT</div>
                <p className="text-xs opacity-90">Help is on the way</p>
              </div>
            ) : (
              <div className="text-center text-white space-y-2">
                <div className="font-bold text-6xl">SOS</div>
                <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Hold to Alert</p>
              </div>
            )}
            
            {status === 'idle' && (
              <div className="absolute inset-0 rounded-full animate-ping bg-destructive/20 -z-10" />
            )}
          </button>
        </section>

        {status === 'sent' && (
          <Card className="border-green-500 bg-green-50">
            <CardContent className="p-4 flex gap-4 items-center">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-green-900">Location Shared</h4>
                <p className="text-sm text-green-700">Security team has your coordinates and is responding.</p>
                {location && <p className="text-[10px] mt-1 font-mono">{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</p>}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-sm cursor-pointer hover:bg-muted transition-colors">
            <CardContent className="p-6 flex flex-col items-center gap-3">
              <Phone className="h-8 w-8 text-primary" />
              <span className="font-bold text-sm">Call Security</span>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm cursor-pointer hover:bg-muted transition-colors">
            <CardContent className="p-6 flex flex-col items-center gap-3">
              <MessageSquare className="h-8 w-8 text-accent" />
              <span className="font-bold text-sm">Chat Helpdesk</span>
            </CardContent>
          </Card>
        </div>

        <section className="space-y-4">
          <h3 className="font-headline font-bold text-lg">Safety Guidelines</h3>
          <div className="space-y-3">
            {[
              "Stay in a well-lit area if possible.",
              "Keep your phone active and location services on.",
              "Wait for the confirmation message from the security dispatcher."
            ].map((tip, i) => (
              <div key={i} className="flex gap-3 items-start bg-white p-4 rounded-xl shadow-sm">
                <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                <p className="text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
