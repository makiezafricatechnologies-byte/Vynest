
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
  ShieldCheck, LogOut, Camera, Save, User as UserIcon, 
  MapPin, Phone, Calendar, Star, Fingerprint, Map 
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
          updatedAt: new Date().toISOString(),
        }, { merge: true });

        toast({ title: "Protocol Synchronized", description: "Profile data is now encrypted and stored." });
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
        <div className="flex flex-col items-center gap-8 py-8">
          <div className="relative group">
            <Avatar className="w-48 h-48 border-8 border-white shadow-2xl">
              <AvatarImage src={user?.photoURL || ""} />
              <AvatarFallback className="bg-primary text-white text-6xl font-bold">{user?.displayName?.[0] || "S"}</AvatarFallback>
            </Avatar>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-4 right-4 p-4 bg-primary text-white rounded-2xl shadow-xl hover:scale-110 transition-transform"
            >
              <Camera className="h-6 w-6" />
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
          </div>
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-headline font-bold">{user?.displayName || "New Scholar"}</h1>
            <p className="text-slate-500 font-medium">{user?.email}</p>
            <div className="flex justify-center gap-3 pt-2">
              <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold h-8 px-4">NODE VERIFIED</Badge>
              <Badge variant="outline" className="border-slate-200 flex items-center gap-2 h-8 px-4 font-bold">
                <Fingerprint className="h-3 w-3" /> RANK: BRONZE
              </Badge>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-12">
          {/* Identity Credentials */}
          <Card className="rounded-[2.5rem] border-none bg-white p-10 smart-shadow">
            <CardHeader className="p-0 mb-8 border-b pb-6">
              <CardTitle className="text-2xl flex items-center gap-3 font-headline">
                <UserIcon className="h-6 w-6 text-primary" /> Identity Credentials
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Full Designation</Label>
                <Input 
                  value={profileData.name} 
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Admission Number (Required)</Label>
                <Input 
                  required
                  value={profileData.admissionNo}
                  onChange={(e) => setProfileData({...profileData, admissionNo: e.target.value})}
                  placeholder="CIT-01-0000/2024"
                  className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Temporal Node (DOB)</Label>
                <Input 
                  type="date"
                  value={profileData.dob}
                  onChange={(e) => setProfileData({...profileData, dob: e.target.value})}
                  className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Institution Hub</Label>
                <Input 
                  value={profileData.institution}
                  onChange={(e) => setProfileData({...profileData, institution: e.target.value})}
                  placeholder="University of Nairobi"
                  className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                />
              </div>
            </CardContent>
          </Card>

          {/* GPS Node */}
          <Card className="rounded-[2.5rem] border-none bg-primary text-white p-10 smart-shadow overflow-hidden relative">
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="space-y-2">
                <h3 className="text-2xl font-headline font-bold flex items-center gap-3">
                  <Map className="h-6 w-6" /> Location Synchronization
                </h3>
                <p className="opacity-80 font-medium">Your current GPS coordinates are synced for emergency protocol broadcasting.</p>
              </div>
              {profileData.gpsLocation ? (
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-center space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Status: LOCKED</p>
                  <p className="font-mono font-bold">{profileData.gpsLocation.lat.toFixed(6)}, {profileData.gpsLocation.lng.toFixed(6)}</p>
                </div>
              ) : (
                <Button className="bg-white text-primary rounded-2xl h-14 px-8 font-bold">Initialize GPS</Button>
              )}
            </div>
            <MapPin className="absolute -right-12 -bottom-12 w-48 h-48 opacity-10" />
          </Card>

          {/* Emergency Protocols */}
          <Card className="rounded-[2.5rem] border-none bg-white p-10 smart-shadow">
            <CardHeader className="p-0 mb-8 border-b pb-6">
              <CardTitle className="text-2xl flex items-center gap-3 font-headline text-rose-600">
                <ShieldCheck className="h-6 w-6" /> Emergency Protocols
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-8">
              {profileData.emergencyContacts.map((contact, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Contact {i+1} Name</Label>
                    <Input 
                      value={contact.name}
                      onChange={(e) => {
                        const newContacts = [...profileData.emergencyContacts];
                        newContacts[i].name = e.target.value;
                        setProfileData({...profileData, emergencyContacts: newContacts});
                      }}
                      className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Relationship</Label>
                    <Input 
                      value={contact.relationship}
                      onChange={(e) => {
                        const newContacts = [...profileData.emergencyContacts];
                        newContacts[i].relationship = e.target.value;
                        setProfileData({...profileData, emergencyContacts: newContacts});
                      }}
                      className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Phone Synchronization</Label>
                    <Input 
                      value={contact.phone}
                      onChange={(e) => {
                        const newContacts = [...profileData.emergencyContacts];
                        newContacts[i].phone = e.target.value;
                        setProfileData({...profileData, emergencyContacts: newContacts});
                      }}
                      className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner" 
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-6 pb-12">
            <Button type="submit" className="flex-1 h-16 rounded-[2rem] text-xl font-bold shadow-2xl shadow-primary/30" disabled={isLoading}>
              {isLoading ? "Syncing Nodes..." : "Synchronize Identity"}
            </Button>
            <Button type="button" variant="outline" onClick={() => signOut(auth).then(() => router.push("/"))} className="h-16 rounded-[2rem] px-10 text-rose-600 border-rose-100 hover:bg-rose-50">
              <LogOut className="h-6 w-6" />
            </Button>
          </div>
        </form>
      </main>
      <Navbar />
    </div>
  );
}
