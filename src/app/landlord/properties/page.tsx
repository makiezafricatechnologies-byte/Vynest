
"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Plus, MapPin, Search, SlidersHorizontal, Star, ShieldCheck, 
  Zap, Loader2, Trash2, Edit2, Image as ImageIcon, Camera,
  Video, FileText, Building2, CheckCircle2, Info, Navigation
} from "lucide-react";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger 
} from "@/components/ui/dialog";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, addDoc, serverTimestamp, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { initializePaystackPayment } from "@/services/paystack-service";

const AMENITIES = ["WiFi", "Electricity", "Water", "Security", "Road Status", "Bed", "Chair", "Mattress", "Wardrobe"];
const RULES = ["No Noise after 10PM", "No Smoking", "Latest Entry 11PM", "No Unauthorized Guests", "Clean Common Areas"];
const ROOM_TYPES = [
  { id: "bedsitter", label: "Bedsitter" },
  { id: "single", label: "Single Room" },
  { id: "one_bedroom", label: "One Bedroom" },
  { id: "shared", label: "Shared Hub" }
];

const INSTITUTIONS = [
  { id: "uon", name: "University of Nairobi", lat: -1.2801, lng: 36.8163 },
  { id: "ku", name: "Kenyatta University", lat: -1.1811, lng: 36.9275 },
  { id: "jkuat", name: "JKUAT", lat: -1.0912, lng: 37.0117 }
];

export default function LandlordProperties() {
  const { user } = useUser();
  const db = useFirestore();
  const [isAdding, setIsAdding] = useState(false);
  const [isPromoting, setIsPromoting] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "",
    institutionPartner: "",
    description: "",
    price: "",
    deposit: "",
    roomType: "",
    amenities: [] as string[],
    rules: [] as string[],
    customRules: "",
    address: "",
    location: null as { lat: number; lng: number } | null
  });

  const propertiesQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, "properties"), where("landlordId", "==", user.uid));
  }, [db, user]);

  const { data: properties, isLoading } = useCollection(propertiesQuery);

  const isFirstListing = properties?.length === 0;

  const handleSyncGPS = () => {
    if (!navigator.geolocation) {
      toast({ variant: "destructive", title: "GPS Error", description: "Hardware node offline." });
      return;
    }
    navigator.geolocation.getCurrentPosition((pos) => {
      setFormData(prev => ({
        ...prev,
        location: { lat: pos.coords.latitude, lng: pos.coords.longitude }
      }));
      toast({ title: "GPS Synchronized", description: "Property node locked to current coordinates." });
    });
  };

  const handlePromotion = (propertyId: string) => {
    if (!user?.email) return;
    setIsPromoting(propertyId);
    initializePaystackPayment({
      email: user.email,
      amount: 100,
      metadata: { type: 'promotion', propertyId },
      onSuccess: async () => {
        await updateDoc(doc(db!, "properties", propertyId), { isPromoted: true });
        toast({ title: "Promotion Synced", description: "Node boosted to Learn Hub." });
        setIsPromoting(null);
      },
      onClose: () => setIsPromoting(null)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db || !formData.location) {
      toast({ variant: "destructive", title: "Incomplete Sync", description: "GPS telemetry required." });
      return;
    }

    const processListing = async () => {
      setIsAdding(true);
      try {
        await addDoc(collection(db, "properties"), {
          ...formData,
          price: Number(formData.price),
          deposit: Number(formData.deposit),
          landlordId: user.uid,
          verificationStatus: 'pending',
          availability: true,
          isPromoted: false,
          images: ["https://picsum.photos/seed/" + Math.random() + "/800/600"],
          verificationVideo: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          createdAt: serverTimestamp(),
        });
        toast({ title: "Property Hub Initialized", description: "Awaiting Institutional and Vynesto approval." });
        setIsAdding(false);
      } catch (e) {
        toast({ variant: "destructive", title: "Sync Failure", description: "Network node offline." });
        setIsAdding(false);
      }
    };

    if (isFirstListing) {
      initializePaystackPayment({
        email: user.email!,
        amount: 1000,
        metadata: { type: 'listing_fee' },
        onSuccess: processListing,
        onClose: () => toast({ title: "Payment Aborted", description: "Listing fee required for first node." })
      });
    } else {
      processListing();
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-10 font-body">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tighter">Property Hub</h1>
          <p className="text-slate-400 font-bold uppercase text-[9px] tracking-[0.4em]">Asset Management Synchronization 2026</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="h-14 px-8 rounded-2xl bg-[#1E3A8A] text-white font-black uppercase text-xs tracking-widest shadow-xl flex gap-3">
              <Plus className="h-5 w-5" /> Initialize Listing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] border-none shadow-3xl p-10">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black uppercase tracking-tight flex items-center gap-4">
                <Building2 className="h-8 w-8 text-primary" /> New Asset Node
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-10 mt-8">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Property Hub Name</p>
                  <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Vynesto Executive Suites" className="h-12 bg-slate-50 border-none rounded-xl font-bold" />
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Institutional Partner</p>
                  <Select onValueChange={v => setFormData({...formData, institutionPartner: v})}>
                    <SelectTrigger className="h-12 bg-slate-50 border-none rounded-xl font-bold">
                      <SelectValue placeholder="Select Campus" />
                    </SelectTrigger>
                    <SelectContent>
                      {INSTITUTIONS.map(i => <SelectItem key={i.id} value={i.name}>{i.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Room Config */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Room Designation</p>
                  <Select onValueChange={v => setFormData({...formData, roomType: v})}>
                    <SelectTrigger className="h-12 bg-slate-50 border-none rounded-xl font-bold">
                      <SelectValue placeholder="Room Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {ROOM_TYPES.map(t => <SelectItem key={i.id} value={t.id}>{t.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Monthly Rent (KES)</p>
                  <Input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="15000" className="h-12 bg-slate-50 border-none rounded-xl font-bold" />
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Deposit (KES)</p>
                  <Input type="number" required value={formData.deposit} onChange={e => setFormData({...formData, deposit: e.target.value})} placeholder="5000" className="h-12 bg-slate-50 border-none rounded-xl font-bold" />
                </div>
              </div>

              {/* Amenities & Rules */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest border-b pb-2">Amenities Ledger</p>
                  <div className="grid grid-cols-2 gap-4">
                    {AMENITIES.map(a => (
                      <div key={a} className="flex items-center gap-3">
                        <Checkbox 
                          onCheckedChange={(checked) => {
                            setFormData(prev => ({
                              ...prev,
                              amenities: checked ? [...prev.amenities, a] : prev.amenities.filter(x => x !== a)
                            }));
                          }}
                        />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest border-b pb-2">Rule Protocol</p>
                  <div className="space-y-3">
                    {RULES.map(r => (
                      <div key={r} className="flex items-center gap-3">
                        <Checkbox 
                          onCheckedChange={(checked) => {
                            setFormData(prev => ({
                              ...prev,
                              rules: checked ? [...prev.rules, r] : prev.rules.filter(x => x !== r)
                            }));
                          }}
                        />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* GPS Telemetry */}
              <div className="space-y-4 bg-slate-900 p-8 rounded-[2rem] text-white">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                      <Navigation className="h-5 w-5 text-primary" /> GPS Sync
                    </h4>
                    <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Required for walking/driving time nodes</p>
                  </div>
                  <Button type="button" onClick={handleSyncGPS} className="bg-white text-slate-900 font-black text-[10px] h-10 px-6 rounded-xl hover:bg-primary hover:text-white transition-all">
                    SYNC LIVE LOCATION
                  </Button>
                </div>
                {formData.location && (
                  <div className="bg-white/10 p-4 rounded-xl border border-white/10 flex items-center justify-between">
                    <span className="font-mono text-xs opacity-60">COORDS LOCKED: {formData.location.lat.toFixed(6)}, {formData.location.lng.toFixed(6)}</span>
                    <Badge className="bg-emerald-500 text-white border-none text-[8px] px-3">ACTIVE</Badge>
                  </div>
                )}
              </div>

              {/* Media Nodes */}
              <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest border-b pb-2">Verification Media</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
                    <Camera className="h-6 w-6 text-slate-300" />
                    <span className="text-[8px] font-black text-slate-400 mt-2">PHOTO 1</span>
                  </div>
                  <div className="aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200">
                    <Camera className="h-6 w-6 text-slate-300" />
                    <span className="text-[8px] font-black text-slate-400 mt-2 uppercase">Live Only</span>
                  </div>
                  <div className="aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200">
                    <Video className="h-6 w-6 text-slate-300" />
                    <span className="text-[8px] font-black text-slate-400 mt-2 uppercase">30s Video</span>
                  </div>
                  <div className="aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200">
                    <FileText className="h-6 w-6 text-slate-300" />
                    <span className="text-[8px] font-black text-slate-400 mt-2 uppercase">Policy PDF</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Button disabled={isAdding} className="w-full h-20 rounded-[2rem] bg-slate-900 text-white font-black text-lg uppercase tracking-[0.2em] shadow-2xl hover:bg-primary transition-all">
                  {isAdding ? <Loader2 className="h-8 w-8 animate-spin" /> : isFirstListing ? "PAY KSh 1,000 & INITIALIZE ASSET" : "INITIALIZE ASSET NODE"}
                </Button>
                <p className="text-[8px] text-center text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                  *Institutional verification requires a one-time KSh 1,000 node fee for your first asset. Subsequent listings are subsidized.
                </p>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Ledger Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
        {isLoading ? (
          <div className="col-span-full py-24 flex flex-col items-center gap-4 text-slate-200">
            <Loader2 className="h-12 w-12 animate-spin text-primary opacity-20" />
            <p className="font-black text-[10px] uppercase tracking-[0.5em]">Synchronizing Asset ledger...</p>
          </div>
        ) : properties?.length === 0 ? (
          <div className="col-span-full py-32 text-center space-y-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border">
              <Building2 className="h-10 w-10 text-slate-100" />
            </div>
            <div className="space-y-2">
              <p className="text-slate-400 font-black text-xs uppercase tracking-[0.4em]">No active asset nodes</p>
              <p className="text-[10px] text-slate-300 max-w-xs mx-auto">Initialize your first property to begin institutional synchronization.</p>
            </div>
          </div>
        ) : (
          properties?.map((prop) => (
            <Card key={prop.id} className="rounded-[3.5rem] border-none shadow-sm overflow-hidden bg-white group hover:shadow-2xl transition-all duration-700">
              <div className="relative h-64 overflow-hidden">
                <img src={prop.images?.[0] || "https://picsum.photos/seed/prop/800/600"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="" />
                <div className="absolute top-6 left-6 flex flex-col gap-3">
                  <Badge className={`
                    ${prop.verificationStatus === 'verified' ? 'bg-emerald-500' : 'bg-amber-500'} 
                    text-white border-none font-black px-4 py-1.5 shadow-xl rounded-xl text-[9px] uppercase tracking-widest flex items-center gap-2
                  `}>
                    {prop.verificationStatus === 'verified' ? <ShieldCheck className="h-3 w-3" /> : <Loader2 className="h-3 w-3 animate-spin" />}
                    {prop.verificationStatus.replace('_', ' ').toUpperCase()}
                  </Badge>
                  {prop.isPromoted && (
                    <Badge className="bg-primary text-white border-none font-black px-4 py-1.5 shadow-xl rounded-xl text-[9px] uppercase tracking-widest">BOOSTED NODE</Badge>
                  )}
                </div>
                <div className="absolute bottom-6 right-6">
                  <Badge className="bg-slate-900/90 text-white font-black px-6 py-2 rounded-xl border-none shadow-2xl backdrop-blur-xl text-lg">KSh {prop.price.toLocaleString()}</Badge>
                </div>
              </div>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">{prop.title}</h3>
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Building2 className="h-4 w-4 text-primary" /> {prop.institutionPartner}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Room Type</p>
                    <p className="text-xs font-black text-slate-900 uppercase">{prop.roomType}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-xs font-black text-emerald-600 uppercase">{prop.availability ? 'Available' : 'Booked'}</p>
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-50">
                  <Button 
                    onClick={() => handlePromotion(prop.id)}
                    disabled={isPromoting === prop.id || prop.isPromoted}
                    className="flex-1 h-12 rounded-xl bg-primary text-white font-black text-[9px] uppercase tracking-widest shadow-lg flex gap-2"
                  >
                    {isPromoting === prop.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <><Zap className="h-3 w-3 fill-current" /> {prop.isPromoted ? 'BOOSTED' : 'BOOST KSh 100'}</>}
                  </Button>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl bg-slate-50 text-slate-400 hover:text-primary transition-all">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => deleteDoc(doc(db!, "properties", prop.id))}
                    className="h-12 w-12 rounded-xl bg-slate-50 text-slate-400 hover:text-rose-500 transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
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
