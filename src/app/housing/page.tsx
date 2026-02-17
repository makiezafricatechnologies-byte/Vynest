
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Wifi, Shield, Utensils, SlidersHorizontal, Checklist, ClipboardCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/hooks/use-toast";

const PROPERTIES = [
  {
    id: "1",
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
    id: "2",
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
    id: "3",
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

  const addToChecklist = (prop: typeof PROPERTIES[0]) => {
    if (bookings.find(b => b.id === prop.id)) {
      toast({ title: "Already Syncing", description: "This property is already in your checklist." });
      return;
    }
    setBookings(prev => [...prev, prop]);
    toast({ title: "Checklist Updated", description: `${prop.title} added to your potential hubs.` });
  };

  const removeFromChecklist = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-8">
        {/* Search & Filter */}
        <div className="space-y-6 pt-6">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-headline font-black">Verified Housing Hub</h2>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative h-12 w-12 rounded-2xl bg-white border-2">
                  <ClipboardCheck className="h-5 w-5" />
                  {bookings.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white">
                      {bookings.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-white rounded-l-[2.5rem]">
                <SheetHeader>
                  <SheetTitle className="text-2xl font-headline font-black">Housing Checklist</SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-6">
                  {bookings.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <ClipboardCheck className="h-16 w-16 mx-auto text-slate-100" />
                      <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">No properties synced</p>
                    </div>
                  ) : (
                    bookings.map((prop) => (
                      <div key={prop.id} className="bg-slate-50 p-5 rounded-3xl border space-y-4">
                        <div className="flex gap-4 items-center">
                          <img src={prop.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                          <div className="flex-1">
                            <h4 className="font-bold text-sm leading-tight">{prop.title}</h4>
                            <p className="text-xs text-primary font-bold">KSh {prop.price.toLocaleString()}/mo</p>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => removeFromChecklist(prop.id)} className="text-slate-400 hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button className="w-full h-10 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-widest">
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
              <Input placeholder="Search location, hostel, or amenities..." className="pl-12 h-14 rounded-2xl bg-white border-2 text-lg shadow-sm" />
            </div>
            <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2 bg-white shadow-sm">
              <SlidersHorizontal className="h-6 w-6" />
            </Button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['All', 'Hostels', 'Apartments', 'Studio', 'Shared'].map((filter) => (
              <Badge 
                key={filter}
                variant={activeFilter === filter ? 'default' : 'outline'}
                className={`cursor-pointer px-6 py-2 rounded-xl whitespace-nowrap font-black uppercase tracking-widest text-[10px] h-10 transition-all ${activeFilter === filter ? 'bg-primary shadow-lg shadow-primary/20' : 'bg-white'}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>

        {/* Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((prop) => (
            <Card key={prop.id} className="overflow-hidden border-none shadow-md group bg-white rounded-[2.5rem] hover:shadow-xl transition-all">
              <div className="relative h-64 w-full overflow-hidden">
                <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-md">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-black">{prop.rating}</span>
                </div>
                <div className="absolute bottom-6 left-6">
                  <Badge className="bg-primary/95 text-white font-black h-10 px-4 text-sm shadow-xl backdrop-blur">KSh {prop.price.toLocaleString()}/mo</Badge>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-2xl font-headline font-black text-slate-900 leading-tight">{prop.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-slate-400 font-bold">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{prop.location}</span>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  {prop.amenities.map(a => (
                    <div key={a} className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-xl border text-[10px] font-black uppercase tracking-widest text-slate-500">
                      {a === 'WiFi' && <Wifi className="h-3 w-3 text-primary" />}
                      {a === 'Security' && <Shield className="h-3 w-3 text-emerald-500" />}
                      {a === 'Gym' && <Zap className="h-3 w-3 text-amber-500" />}
                      {a}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex gap-4">
                  <Button className="flex-1 rounded-2xl font-black h-14 bg-slate-900 shadow-lg text-white">HUB DETAILS</Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 rounded-2xl font-black h-14 border-primary text-primary hover:bg-primary/5 shadow-sm"
                    onClick={() => addToChecklist(prop)}
                  >
                    SYNC TO CHECKLIST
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
