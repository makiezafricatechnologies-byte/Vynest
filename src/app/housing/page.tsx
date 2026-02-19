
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

  const filteredProperties = useMemo(() => {
    let list = PROPERTIES;
    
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
      <main className="max-w-7xl mx-auto p-4 md:p-10 space-y-10 md:space-y-16">
        <div className="space-y-8 pt-6 px-2">
          <div className="flex justify-between items-end gap-6">
            <div className="space-y-3">
              <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase leading-none">Housing Hub</h2>
              <p className="text-slate-400 font-black uppercase text-[10px] md:text-xs tracking-[0.4em]">Verified Scholar Residences 2026</p>
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative h-16 w-16 md:h-20 md:w-20 rounded-3xl bg-white border-none shadow-2xl">
                  <ClipboardCheck className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                  {bookings.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-7 h-7 rounded-full flex items-center justify-center font-black border-4 border-white shadow-lg">
                      {bookings.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md bg-white rounded-l-[3rem] border-none shadow-2xl p-10">
                <SheetHeader>
                  <SheetTitle className="text-3xl font-headline font-black tracking-tight">Housing Checklist</SheetTitle>
                </SheetHeader>
                <div className="mt-10 space-y-8 overflow-y-auto max-h-[70vh] pr-4">
                  {bookings.length === 0 ? (
                    <div className="text-center py-20 space-y-6">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto shadow-inner">
                        <ClipboardCheck className="h-12 w-12 text-slate-100" />
                      </div>
                      <p className="font-black text-slate-300 uppercase tracking-widest text-xs">No hubs synchronized yet</p>
                    </div>
                  ) : (
                    bookings.map((prop) => (
                      <div key={prop.id} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 space-y-8 shadow-sm">
                        <div className="flex gap-6 items-center">
                          <img src={prop.image} className="w-20 h-20 rounded-[1.5rem] object-cover shadow-md" alt="" />
                          <div className="flex-1">
                            <h4 className="font-black text-lg leading-tight line-clamp-1">{prop.title}</h4>
                            <p className="text-sm text-primary font-black mt-1">KSh {prop.price.toLocaleString()}/mo</p>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => removeFromChecklist(prop.id)} className="h-12 w-12 rounded-xl text-slate-300 hover:text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                        <Button 
                          onClick={() => handleEscrowPayment(prop)}
                          className="w-full h-14 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-primary transition-all"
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

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-300" />
              <Input 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search location, hub, or institution..." 
                className="pl-16 h-16 md:h-20 rounded-3xl bg-white border-none shadow-sm text-lg md:text-xl font-bold focus-visible:ring-2 focus-visible:ring-primary/20" 
              />
            </div>
            <Button variant="outline" size="icon" className="hidden lg:flex h-20 w-20 rounded-3xl border-none bg-white shadow-sm hover:bg-slate-50">
              <SlidersHorizontal className="h-8 w-8" />
            </Button>
          </div>

          {studentData?.institution && (
            <div className="flex items-center gap-4 bg-primary/5 p-6 rounded-3xl border border-primary/10 shadow-sm">
               <div className="p-3 bg-white rounded-xl shadow-inner">
                 <GraduationCap className="h-6 w-6 text-primary" />
               </div>
               <div className="space-y-1">
                 <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-primary/60">Institutional Filter Node</span>
                 <p className="text-xs md:text-sm font-black uppercase tracking-widest text-primary leading-none">Best for {studentData.institution}</p>
               </div>
            </div>
          )}
        </div>

        {/* Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-12 px-2">
          {filteredProperties.map((prop) => (
            <Card key={prop.id} className={`overflow-hidden border-none shadow-sm group bg-white rounded-[3rem] md:rounded-[4.5rem] hover:shadow-3xl transition-all duration-700 ${prop.institution === studentData?.institution ? 'ring-4 ring-primary/10' : ''}`}>
              <div className="relative h-72 md:h-96 w-full overflow-hidden">
                <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute top-8 right-8 bg-white/95 backdrop-blur px-5 py-2.5 rounded-2xl flex items-center gap-2 shadow-2xl">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span className="text-lg font-black">{prop.rating}</span>
                </div>
                {prop.institution === studentData?.institution && (
                  <div className="absolute top-8 left-8">
                    <Badge className="bg-primary text-white border-none font-black px-6 py-2.5 shadow-2xl rounded-2xl text-[10px] md:text-xs uppercase tracking-widest flex gap-3 items-center">
                       <Zap className="h-4 w-4 fill-current animate-pulse" /> BEST MATCH
                    </Badge>
                  </div>
                )}
                <div className="absolute bottom-8 left-8 right-8">
                  <Badge className="bg-slate-900/90 text-white font-black h-14 w-full md:w-auto px-10 text-xl shadow-3xl backdrop-blur-xl rounded-2xl border-none flex justify-center md:inline-flex">KSh {prop.price.toLocaleString()}/mo</Badge>
                </div>
              </div>
              <CardContent className="p-10 md:p-14 space-y-10">
                <div className="space-y-3">
                  <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter leading-tight">{prop.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-black uppercase tracking-widest">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>{prop.location}</span>
                  </div>
                </div>
                
                <div className="flex gap-4 flex-wrap">
                  {prop.amenities.map(a => (
                    <div key={a} className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-500 shadow-inner">
                      {a === 'WiFi' && <Zap className="h-4 w-4 text-primary" />}
                      {a === 'Security' && <Shield className="h-4 w-4 text-emerald-500" />}
                      {a === 'Gym' && <Zap className="h-4 w-4 text-amber-500" />}
                      {a}
                    </div>
                  ))}
                </div>

                <div className="pt-6 flex gap-6">
                  <Button 
                    onClick={() => handleEscrowPayment(prop)}
                    className="flex-1 rounded-[1.5rem] md:rounded-[2rem] font-black h-16 md:h-20 text-lg md:text-xl bg-slate-900 shadow-2xl shadow-slate-200 text-white hover:bg-primary transition-all active:scale-95"
                  >
                    BOOK HUB
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-16 w-16 md:h-20 md:w-20 rounded-[1.5rem] md:rounded-[2rem] border-slate-200 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all shadow-sm"
                    onClick={() => addToChecklist(prop)}
                  >
                    <ClipboardCheck className="h-8 w-8 md:h-10 md:w-10" />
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
