
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Wifi, Shield, SlidersHorizontal, ClipboardCheck, Trash2, Zap, GraduationCap } from "lucide-react";
import { useState, useMemo } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

const PROPERTIES = [
  {
    id: "h1",
    title: "Vynesto Luxury Suites",
    price: 15000,
    location: "Near UoN Main Gate",
    institution: "University of Nairobi",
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
    institution: "University of Nairobi",
    rating: 4.2,
    reviews: 89,
    type: "Shared Room",
    image: "https://picsum.photos/seed/h2/800/600",
    amenities: ["Security", "WiFi", "Dining"]
  },
  {
    id: "h3",
    title: "Kenyatta Heights Hub",
    price: 22000,
    location: "Thika Road Hub",
    institution: "Kenyatta University",
    rating: 4.9,
    reviews: 210,
    type: "1 Bedroom",
    image: "https://picsum.photos/seed/h3/800/600",
    amenities: ["Pool", "Security", "AC"]
  }
];

export default function HousingPage() {
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  
  const [bookings, setBookings] = useState<typeof PROPERTIES>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  // Filter based on student's institution
  const filteredProperties = useMemo(() => {
    let list = PROPERTIES;
    
    // Priority filter by institution
    if (studentData?.institution) {
      list = [...list].sort((a, b) => {
        if (a.institution === studentData.institution && b.institution !== studentData.institution) return -1;
        if (a.institution !== studentData.institution && b.institution === studentData.institution) return 1;
        return 0;
      });
    }

    if (searchQuery) {
      list = list.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.institution.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return list;
  }, [studentData, searchQuery]);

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
    <div className="pb-32 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-8">
        <div className="space-y-6 pt-10 px-2">
          <div className="flex justify-between items-end gap-6">
            <div className="space-y-2">
              <h2 className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase">Housing Hub</h2>
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em]">Verified Scholar Residences 2026</p>
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative h-16 w-16 rounded-[1.5rem] bg-white border-none shadow-xl">
                  <ClipboardCheck className="h-7 w-7 text-primary" />
                  {bookings.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white">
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
                      <p className="font-black text-slate-300 uppercase tracking-widest text-[10px]">No hubs synchronized yet</p>
                    </div>
                  ) : (
                    bookings.map((prop) => (
                      <div key={prop.id} className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-6">
                        <div className="flex gap-4 items-center">
                          <img src={prop.image} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                          <div className="flex-1">
                            <h4 className="font-black text-sm leading-tight line-clamp-1">{prop.title}</h4>
                            <p className="text-xs text-primary font-black">KSh {prop.price.toLocaleString()}/mo</p>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => removeFromChecklist(prop.id)} className="text-slate-400 hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button 
                          onClick={() => handleEscrowPayment(prop)}
                          className="w-full h-12 rounded-xl bg-slate-900 text-white font-black text-[9px] uppercase tracking-[0.2em] shadow-xl"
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

          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
              <Input 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search location, hub, or institution..." 
                className="pl-14 h-16 rounded-[1.5rem] bg-white border-none shadow-sm text-lg font-bold" 
              />
            </div>
            <Button variant="outline" size="icon" className="h-16 w-16 rounded-[1.5rem] border-none bg-white shadow-sm">
              <SlidersHorizontal className="h-6 w-6" />
            </Button>
          </div>

          {studentData?.institution && (
            <div className="flex items-center gap-3 bg-primary/5 p-4 rounded-2xl border border-primary/10">
               <GraduationCap className="h-5 w-5 text-primary" />
               <span className="text-[10px] font-black uppercase tracking-widest text-primary">Priority Filter Active: {studentData.institution}</span>
            </div>
          )}
        </div>

        {/* Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-2">
          {filteredProperties.map((prop) => (
            <Card key={prop.id} className={`overflow-hidden border-none shadow-sm group bg-white rounded-[3.5rem] hover:shadow-2xl transition-all duration-700 ${prop.institution === studentData?.institution ? 'ring-2 ring-primary ring-offset-4 ring-offset-slate-50' : ''}`}>
              <div className="relative h-72 w-full overflow-hidden">
                <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute top-8 right-8 bg-white/95 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 shadow-xl">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-base font-black">{prop.rating}</span>
                </div>
                {prop.institution === studentData?.institution && (
                  <div className="absolute top-8 left-8">
                    <Badge className="bg-primary text-white border-none font-black px-4 py-1.5 shadow-2xl rounded-xl text-[9px] uppercase tracking-widest flex gap-2 items-center">
                       <Zap className="h-3.5 w-3.5 fill-current" /> BEST FOR YOU
                    </Badge>
                  </div>
                )}
                <div className="absolute bottom-8 left-8">
                  <Badge className="bg-slate-900 text-white font-black h-12 px-8 text-lg shadow-3xl backdrop-blur-md rounded-2xl border-none">KSh {prop.price.toLocaleString()}/mo</Badge>
                </div>
              </div>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">{prop.title}</h3>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest pt-1">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{prop.location}</span>
                  </div>
                </div>
                
                <div className="flex gap-4 flex-wrap">
                  {prop.amenities.map(a => (
                    <div key={a} className="flex items-center gap-2 bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500 shadow-inner">
                      {a === 'WiFi' && <Zap className="h-4 w-4 text-primary" />}
                      {a === 'Security' && <Shield className="h-4 w-4 text-emerald-500" />}
                      {a === 'Gym' && <Zap className="h-4 w-4 text-amber-500" />}
                      {a}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex gap-6">
                  <Button 
                    onClick={() => handleEscrowPayment(prop)}
                    className="flex-1 rounded-2xl font-black h-16 bg-slate-900 shadow-xl text-white hover:bg-primary transition-all active:scale-95"
                  >
                    BOOK HUB
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-16 w-16 rounded-2xl border-slate-200 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all shadow-sm"
                    onClick={() => addToChecklist(prop)}
                  >
                    <ClipboardCheck className="h-7 w-7" />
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
