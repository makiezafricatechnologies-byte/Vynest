
"use client";

import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  ShieldCheck, LogOut, Camera, User as UserIcon, 
  MapPin, Fingerprint, Map, Loader2
} from "lucide-react";
import { useUser, useAuth, useFirestore } from "@/firebase";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(user?.photoURL || null);
  const [profileData, setProfileData] = useState({
    name: user?.displayName || "",
    admissionNo: "",
    dob: "",
    phone: "",
    institution: "",
    course: "",
    emergencyContacts: [
      { name: "", relationship: "Parent/Guardian", phone: "" },
      { name: "", relationship: "Relative", phone: "" },
      { name: "", relationship: "Peer", phone: "" }
    ],
    gpsLocation: null as { lat: number; lng: number } | null,
  });

  useEffect(() => {
    if (user?.photoURL) {
      setProfilePhoto(user.photoURL);
    }
  }, [user]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setProfileData(prev => ({
            ...prev,
            gpsLocation: { lat: pos.coords.latitude, lng: pos.coords.longitude }
          }));
        },
        (err) => console.warn("GPS Permission Denied", err)
      );
    }
  }, []);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setProfilePhoto(base64String);
      
      try {
        await updateProfile(user, { photoURL: base64String });
        toast({ title: "Avatar Updated", description: "Your profile synchronization is complete." });
      } catch (error: any) {
        toast({ title: "Upload Error", description: error.message, variant: "destructive" });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileData.admissionNo) {
      toast({ title: "Admission Number is Required", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      if (user) {
        await updateProfile(user, { displayName: profileData.name });
        const studentRef = doc(db, "students", user.uid);
        await setDoc(studentRef, {
          ...profileData,
          id: user.uid,
          email: user.email,
          avatarUrl: profilePhoto,
          updatedAt: new Date().toISOString(),
        }, { merge: true });

        toast({ title: "Protocol Synchronized", description: "Identity data is now locked and secure." });
      }
    } catch (error: any) {
      toast({ title: "Sync Error", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        <div className="flex flex-col items-center gap-8 py-10">
          <div className="relative group">
            <Avatar className="w-56 h-56 border-8 border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-transform duration-500 hover:scale-105">
              <AvatarImage src={profilePhoto || ""} className="object-cover" />
              <AvatarFallback className="bg-primary text-white text-6xl font-black">{user?.displayName?.[0] || "S"}</AvatarFallback>
            </Avatar>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-6 right-6 p-5 bg-slate-900 text-white rounded-[1.5rem] shadow-2xl hover:bg-primary transition-all active:scale-90"
            >
              <Camera className="h-7 w-7" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handlePhotoUpload}
            />
          </div>
          <div className="text-center space-y-3">
            <h1 className="text-5xl font-headline font-black tracking-tighter">{user?.displayName || "New Scholar"}</h1>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">{user?.email}</p>
            <div className="flex justify-center gap-4 pt-4">
              <Badge className="bg-emerald-100 text-emerald-700 border-none font-black uppercase text-[10px] h-8 px-6">NODE: VERIFIED</Badge>
              <Badge variant="outline" className="border-slate-200 flex items-center gap-3 h-8 px-6 font-black text-[10px] uppercase">
                <Fingerprint className="h-4 w-4 text-primary" /> RANK: BRONZE
              </Badge>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-12">
          {/* Identity Credentials */}
          <Card className="rounded-[3.5rem] border-none bg-white p-12 shadow-sm border border-slate-50">
            <CardHeader className="p-0 mb-10 border-b pb-8">
              <CardTitle className="text-3xl flex items-center gap-4 font-headline font-black">
                <UserIcon className="h-8 w-8 text-primary" /> IDENTITY HUB
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Full Legal Designation</Label>
                <Input 
                  value={profileData.name} 
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" 
                />
              </div>
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Admission Number (REQUIRED)</Label>
                <Input 
                  required
                  value={profileData.admissionNo}
                  onChange={(e) => setProfileData({...profileData, admissionNo: e.target.value})}
                  placeholder="CIT-01-0000/2026"
                  className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" 
                />
              </div>
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Temporal Node (DOB)</Label>
                <Input 
                  type="date"
                  value={profileData.dob}
                  onChange={(e) => setProfileData({...profileData, dob: e.target.value})}
                  className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" 
                />
              </div>
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Institution Hub</Label>
                <Input 
                  value={profileData.institution}
                  onChange={(e) => setProfileData({...profileData, institution: e.target.value})}
                  placeholder="University of Nairobi"
                  className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" 
                />
              </div>
            </CardContent>
          </Card>

          {/* GPS Node Card */}
          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white p-12 shadow-2xl overflow-hidden relative group">
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="space-y-3 text-center md:text-left">
                <h3 className="text-3xl font-headline font-black flex items-center justify-center md:justify-start gap-4">
                  <Map className="h-8 w-8 text-primary" /> LOCATION SYNC
                </h3>
                <p className="opacity-60 font-bold uppercase text-xs tracking-widest leading-relaxed max-w-sm">Live GPS coordinates are locked for emergency protocol broadcasting.</p>
              </div>
              {profileData.gpsLocation ? (
                <div className="bg-primary/20 backdrop-blur-xl p-8 rounded-[2.5rem] border border-primary/20 text-center space-y-2 shadow-2xl">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">STATUS: SYNCED</p>
                  <p className="font-mono font-black text-2xl tracking-tight text-white">
                    {profileData.gpsLocation.lat.toFixed(6)}° <br/> {profileData.gpsLocation.lng.toFixed(6)}°
                  </p>
                </div>
              ) : (
                <Button className="bg-white text-slate-900 rounded-[1.5rem] h-16 px-12 font-black text-lg hover:bg-primary hover:text-white transition-all">
                  INITIALIZE GPS
                </Button>
              )}
            </div>
            <MapPin className="absolute -right-20 -bottom-20 w-80 h-80 opacity-5 group-hover:scale-110 transition-transform duration-1000" />
          </Card>

          {/* Emergency Protocols */}
          <Card className="rounded-[3.5rem] border-none bg-white p-12 shadow-sm border border-slate-50">
            <CardHeader className="p-0 mb-10 border-b pb-8">
              <CardTitle className="text-3xl flex items-center gap-4 font-headline font-black text-rose-600">
                <ShieldCheck className="h-8 w-8" /> EMERGENCY CONTACTS
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-10">
              {profileData.emergencyContacts.map((contact, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                  <div className="space-y-2">
                    <Label className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Contact {i+1} Name</Label>
                    <Input 
                      value={contact.name}
                      onChange={(e) => {
                        const newContacts = [...profileData.emergencyContacts];
                        newContacts[i].name = e.target.value;
                        setProfileData({...profileData, emergencyContacts: newContacts});
                      }}
                      className="h-14 rounded-2xl bg-white border-none shadow-sm font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Relationship</Label>
                    <Input 
                      value={contact.relationship}
                      onChange={(e) => {
                        const newContacts = [...profileData.emergencyContacts];
                        newContacts[i].relationship = e.target.value;
                        setProfileData({...profileData, emergencyContacts: newContacts});
                      }}
                      className="h-14 rounded-2xl bg-white border-none shadow-sm font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Phone Synchronization</Label>
                    <Input 
                      value={contact.phone}
                      onChange={(e) => {
                        const newContacts = [...profileData.emergencyContacts];
                        newContacts[i].phone = e.target.value;
                        setProfileData({...profileData, emergencyContacts: newContacts});
                      }}
                      className="h-14 rounded-2xl bg-white border-none shadow-sm font-bold" 
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-6 pb-20">
            <Button type="submit" className="flex-1 h-20 rounded-[2.5rem] text-2xl font-black bg-primary shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : "SYNCHRONIZE IDENTITY"}
            </Button>
            <Button type="button" variant="outline" onClick={() => signOut(auth).then(() => router.push("/"))} className="h-20 rounded-[2.5rem] px-12 text-rose-600 border-rose-100 hover:bg-rose-50 transition-colors">
              <LogOut className="h-8 w-8" />
            </Button>
          </div>
        </form>
      </main>
      <Navbar />
    </div>
  );
}
