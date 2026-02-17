
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Wifi, Shield, SlidersHorizontal, ClipboardCheck, Trash2, Zap } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const PROPERTIES = [
  {
    id: "h1",
    title: "Vynesto Luxury Suites",
    price: 15000,
    location: "Near UoN Main Gate",
    rating: 4.8,
    reviews: 124,
    type: "Studio Apartment",
    image: "https://picsum.photos/seed/h1/800/600",
    amenities: ["WiFi", "Water", "Gym"]
  },
  {
    id: "h2",
    title: "Greenwood Student Hostel",
    price: 8500,
    location: "Parklands Area",
    rating: 4.2,
    reviews: 89,
    type: "Shared Room",
    image: "https://picsum.photos/seed/h2/800/600",
    amenities: ["Security", "WiFi", "Dining"]
  },
  {
    id: "h3",
    title: "The Heights Residences",
    price: 22000,
    location: "Kilimani Campus Hub",
    rating: 4.9,
    reviews: 210,
    type: "1 Bedroom",
    image: "https://picsum.photos/seed/h3/800/600",
    amenities: ["Pool", "Security", "AC"]
  }
];

export default function HousingPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [bookings, setBookings] = useState<typeof PROPERTIES>([]);
  const router = useRouter();

  const addToChecklist = (prop: typeof PROPERTIES[0]) => {
    if (bookings.find(b => b.id === prop.id)) {
      toast({ title: "Already Synchronized", description: "This hub is already in your checklist." });
      return;
    }
    setBookings(prev => [...prev, prop]);
    toast({ title: "Checklist Updated", description: `${prop.title} added to your potential hubs.` });
  };

  const removeFromChecklist = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const handleEscrowPayment = (prop: typeof PROPERTIES[0]) => {
    const escrowAmount = prop.price * 0.2;
    router.push(`/checkout?type=housing&id=${prop.id}&amount=${escrowAmount}&name=${encodeURIComponent(prop.title)}`);
  };

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-8">
        {/* Search & Filter */}
        <div className="space-y-6 pt-6">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-headline font-black tracking-tight">Verified Housing Hubs</h2>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative h-14 w-14 rounded-2xl bg-white border-2 shadow-xl">
                  <ClipboardCheck className="h-6 w-6" />
                  {bookings.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white shadow-sm">
                      {bookings.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-white rounded-l-[2.5rem] border-none shadow-2xl">
                <SheetHeader>
                  <SheetTitle className="text-2xl font-headline font-black">Housing Checklist</SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-6">
                  {bookings.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                        <ClipboardCheck className="h-10 w-10 text-slate-100" />
                      </div>
                      <p className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">No hubs synchronized yet</p>
                    </div>
                  ) : (
                    bookings.map((prop) => (
                      <div key={prop.id} className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-6">
                        <div className="flex gap-4 items-center">
                          <img src={prop.image} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                          <div className="flex-1">
                            <h4 className="font-bold text-sm leading-tight line-clamp-1">{prop.title}</h4>
                            <p className="text-xs text-primary font-bold">KSh {prop.price.toLocaleString()}/mo</p>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => removeFromChecklist(prop.id)} className="text-slate-400 hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button 
                          onClick={() => handleEscrowPayment(prop)}
                          className="w-full h-12 rounded-xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-slate-200"
                        >
                          INITIALIZE 20% ESCROW
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input placeholder="Search location, hub, or amenities..." className="pl-12 h-14 rounded-2xl bg-white border-none shadow-sm text-lg" />
            </div>
            <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-none bg-white shadow-sm">
              <SlidersHorizontal className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((prop) => (
            <Card key={prop.id} className="overflow-hidden border-none shadow-sm group bg-white rounded-[2.5rem] hover:shadow-2xl transition-all duration-700">
              <div className="relative h-64 w-full overflow-hidden">
                <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-xl">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-black">{prop.rating}</span>
                </div>
                <div className="absolute bottom-6 left-6">
                  <Badge className="bg-primary text-white font-black h-11 px-6 text-base shadow-2xl backdrop-blur-md rounded-2xl border-none">KSh {prop.price.toLocaleString()}/mo</Badge>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-2xl font-headline font-black text-slate-900 leading-tight">{prop.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-slate-400 font-bold uppercase tracking-tight">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{prop.location}</span>
                  </div>
                </div>
                
                <div className="flex gap-3 flex-wrap">
                  {prop.amenities.map(a => (
                    <div key={a} className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 text-[9px] font-black uppercase tracking-widest text-slate-500">
                      {a === 'WiFi' && <Wifi className="h-3 w-3 text-primary" />}
                      {a === 'Security' && <Shield className="h-3 w-3 text-emerald-500" />}
                      {a === 'Gym' && <Zap className="h-3 w-3 text-amber-500" />}
                      {a}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex gap-4">
                  <Button 
                    onClick={() => handleEscrowPayment(prop)}
                    className="flex-1 rounded-2xl font-black h-14 bg-slate-900 shadow-xl text-white hover:bg-primary transition-all active:scale-95"
                  >
                    BOOK HUB
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 rounded-2xl font-black h-14 border-primary text-primary hover:bg-primary/5 shadow-sm"
                    onClick={() => addToChecklist(prop)}
                  >
                    SYNC LIST
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
