
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  MapPin, 
  Search, 
  SlidersHorizontal, 
  Star, 
  ShieldCheck, 
  Zap,
  Loader2,
  Trash2,
  Edit2,
  Image as ImageIcon
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, addDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";

export default function LandlordProperties() {
  const { user } = useUser();
  const db = useFirestore();
  const [isAdding, setIsAdding] = useState(false);
  const [newProperty, setNewProperty] = useState({
    title: "",
    price: "",
    description: "",
    address: ""
  });

  const propertiesQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, "properties"), where("landlordId", "==", user.uid));
  }, [db, user]);

  const { data: properties, isLoading } = useCollection(propertiesQuery);

  const handleAddProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db) return;
    
    setIsAdding(true);
    try {
      // Simulation of KSh 1000 listing fee node
      await addDoc(collection(db, "properties"), {
        ...newProperty,
        price: Number(newProperty.price),
        landlordId: user.uid,
        verificationStatus: 'pending',
        availability: true,
        createdAt: serverTimestamp(),
        images: ["https://picsum.photos/seed/" + Math.random() + "/800/600"],
        location: { lat: -1.286389, lng: 36.817223 } // Mock GPS node
      });
      toast({ title: "Property Synced", description: "Node initialized. Awaiting institutional verification." });
      setIsAdding(false);
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Property node rejected." });
      setIsAdding(false);
    }
  };

  return (
    <div className="p-10 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tighter">Property Hub</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">Manage Institutional Accommodations 2026</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="h-14 px-8 rounded-2xl bg-[#1E3A8A] text-white font-black uppercase text-xs tracking-widest shadow-xl flex gap-3">
              <Plus className="h-5 w-5" /> Initialize Listing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl rounded-[2.5rem] border-none shadow-3xl p-10">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black uppercase tracking-tight">New Property Node</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddProperty} className="space-y-6 mt-6">
              <div className="space-y-2">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Property Title Node</p>
                <Input required value={newProperty.title} onChange={e => setNewProperty({...newProperty, title: e.target.value})} placeholder="e.g. Vynesto Executive Suites" className="h-12 bg-slate-50 border-none rounded-xl font-bold" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Monthly Rent (KES)</p>
                  <Input required type="number" value={newProperty.price} onChange={e => setNewProperty({...newProperty, price: e.target.value})} placeholder="15000" className="h-12 bg-slate-50 border-none rounded-xl font-bold" />
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">GPS Location Hub</p>
                  <Button type="button" variant="outline" className="w-full h-12 rounded-xl border-slate-100 font-black text-[10px] flex gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> SYNC LIVE GPS
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Area Designation</p>
                <Input required value={newProperty.address} onChange={e => setNewProperty({...newProperty, address: e.target.value})} placeholder="e.g. Parklands Main Hub" className="h-12 bg-slate-50 border-none rounded-xl font-bold" />
              </div>
              <Button disabled={isAdding} className="w-full h-16 rounded-2xl bg-slate-900 font-black text-xs uppercase tracking-widest shadow-xl">
                {isAdding ? <Loader2 className="h-6 w-6 animate-spin" /> : "PAY KSh 1,000 & INITIALIZE"}
              </Button>
              <p className="text-[8px] text-center text-slate-400 font-bold uppercase tracking-widest leading-relaxed">*One-time institutional synchronization fee required for new properties.</p>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-primary transition-colors" />
          <Input placeholder="Search your property network..." className="pl-14 h-16 bg-white border-none rounded-2xl shadow-sm text-lg font-bold" />
        </div>
        <Button variant="outline" className="h-16 w-16 rounded-2xl bg-white border-none shadow-sm">
          <SlidersHorizontal className="h-6 w-6" />
        </Button>
      </div>

      {/* Properties List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
        {isLoading ? (
          <div className="col-span-full py-24 flex flex-col items-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary opacity-20" />
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Synchronizing Asset ledger...</p>
          </div>
        ) : properties?.length === 0 ? (
          <div className="col-span-full py-32 text-center space-y-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
              <ImageIcon className="h-10 w-10 text-slate-100" />
            </div>
            <p className="text-slate-300 font-black text-xs uppercase tracking-[0.4em]">No active property nodes found</p>
          </div>
        ) : (
          properties?.map((prop) => (
            <Card key={prop.id} className="rounded-[3.5rem] border-none shadow-sm overflow-hidden bg-white group hover:shadow-2xl transition-all duration-700">
              <div className="relative h-64 overflow-hidden">
                <img src={prop.images?.[0] || "https://picsum.photos/seed/prop/800/600"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="" />
                <div className="absolute top-6 left-6 flex flex-col gap-3">
                  <Badge className={`${prop.verificationStatus === 'verified' ? 'bg-emerald-500' : 'bg-amber-500'} text-white border-none font-black px-4 py-1.5 shadow-xl rounded-xl text-[9px] uppercase tracking-widest flex items-center gap-2`}>
                    {prop.verificationStatus === 'verified' ? <ShieldCheck className="h-3 w-3" /> : <Loader2 className="h-3 w-3 animate-spin" />}
                    {prop.verificationStatus === 'verified' ? "VERIFIED NODE" : "SYNC PENDING"}
                  </Badge>
                </div>
                <div className="absolute bottom-6 right-6">
                  <Badge className="bg-slate-900/90 text-white font-black px-6 py-2 rounded-xl border-none shadow-2xl backdrop-blur-xl text-lg">KSh {prop.price.toLocaleString()}</Badge>
                </div>
              </div>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">{prop.title}</h3>
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <MapPin className="h-4 w-4 text-primary" /> {prop.address || "Unknown Hub"}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-xs font-black text-slate-900 uppercase">{prop.availability ? 'Available' : 'Occupied'}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Rating</p>
                    <div className="flex items-center gap-1.5 font-black text-amber-500 text-xs">
                      <Star className="h-3 w-3 fill-current" /> 4.8
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-50">
                  <Button variant="ghost" size="icon" className="flex-1 h-12 rounded-xl bg-slate-50 text-slate-400 hover:text-primary transition-all">
                    <Edit2 className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="flex-1 h-12 rounded-xl bg-slate-50 text-slate-400 hover:text-rose-500 transition-all">
                    <Trash2 className="h-5 w-5" />
                  </Button>
                  <Button className="flex-[3] h-12 rounded-xl bg-slate-900 font-black text-[10px] uppercase tracking-widest shadow-lg">
                    FULL ANALYTICS
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
