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
  MapPin, Fingerprint, Map, Loader2, ExternalLink, RefreshCw
} from "lucide-react";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc, updateDoc } from "firebase/firestore";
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
  const [isResetting, setIsResetting] = useState(false);
  
  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData, isLoading: isDataLoading } = useDoc(studentRef);

  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [profileData, setProfileData] = useState({
    name: "",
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
    if (studentData) {
      setProfileData({
        name: studentData.name || user?.displayName || "",
        admissionNo: studentData.admissionNo || "",
        dob: studentData.dob || "",
        phone: studentData.phone || "",
        institution: studentData.institution || "",
        course: studentData.course || "",
        emergencyContacts: studentData.emergencyContacts || [
          { name: "", relationship: "Parent/Guardian", phone: "" },
          { name: "", relationship: "Relative", phone: "" },
          { name: "", relationship: "Peer", phone: "" }
        ],
        gpsLocation: studentData.gpsLocation || null,
      });
      setProfilePhoto(studentData.avatarUrl || user?.photoURL || null);
    }
  }, [studentData, user]);

  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setProfileData(prev => ({
            ...prev,
            gpsLocation: { lat: pos.coords.latitude, lng: pos.coords.longitude }
          }));
        },
        (err) => console.warn("GPS Permission Denied", err),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  const handleResetHub = async () => {
    if (!user || !db) return;
    setIsResetting(true);
    try {
      const studentRef = doc(db, "students", user.uid);
      await updateDoc(studentRef, {
        pointsBalance: 40000,
        walletBalance: 200000,
        updatedAt: new Date().toISOString()
      });
      toast({ title: "Hub Reset Successful", description: "Balances synchronized to KSh 200,000 and 40,000 PTS." });
    } catch (error: any) {
      toast({ title: "Reset Error", description: error.message, variant: "destructive" });
    } finally {
      setIsResetting(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (file.size > 800000) {
      toast({ 
        title: "Image too large", 
        description: "Please select an image smaller than 800KB for optimal synchronization.", 
        variant: "destructive" 
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setProfilePhoto(base64String);
      
      try {
        const studentRef = doc(db, "students", user.uid);
        await setDoc(studentRef, { avatarUrl: base64String }, { merge: true });
        toast({ title: "Avatar Synchronized", description: "Profile photo updated in your scholar hub." });
      } catch (error: any) {
        toast({ title: "Upload Error", description: error.message, variant: "destructive" });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileData.admissionNo) {
      toast({ title: "Admission Number Required", description: "Official ID is mandatory for 2026 verification.", variant: "destructive" });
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

        toast({ title: "Portal Synchronized", description: "Your identity node is locked and secure." });
      }
    } catch (error: any) {
      toast({ title: "Sync Error", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  if (isDataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="pb-24 bg-slate-50/50 min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        <div className="flex flex-col items-center gap-8 py-10">
          <div className="relative group">
            <Avatar className="w-56 h-56 border-8 border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-transform duration-500 hover:scale-105">
              <AvatarImage src={profilePhoto || ""} className="object-cover" />
              <AvatarFallback className="bg-primary text-white text-6xl font-black">{profileData.name?.[0] || user?.displayName?.[0] || "S"}</AvatarFallback>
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
            <h1 className="text-5xl font-headline font-black tracking-tighter">{profileData.name || user?.displayName || "New Scholar"}</h1>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">{user?.email}</p>
            <div className="flex justify-center gap-4 pt-4">
              <Badge className="bg-emerald-100 text-emerald-700 border-none font-black uppercase text-[10px] h-8 px-6">STATUS: SYNCED</Badge>
              <Badge variant="outline" className="border-slate-200 flex items-center gap-3 h-8 px-6 font-black text-[10px] uppercase">
                <Fingerprint className="h-4 w-4 text-primary" /> RANK: BRONZE
              </Badge>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-12">
          {/* Dev Test Controls */}
          <Card className="rounded-[3.5rem] border-none bg-amber-50 p-12 shadow-inner border border-amber-100">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-xl flex items-center gap-4 font-headline font-black text-amber-700 uppercase">
                <RefreshCw className="h-6 w-6" /> Test Environment Control
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
              <p className="text-xs font-bold text-amber-600 leading-relaxed">If your balances are not showing the required test amounts (200k / 40k), use the button below to force-reset your scholarship telemetry.</p>
              <Button 
                type="button" 
                onClick={handleResetHub}
                disabled={isResetting}
                className="h-14 rounded-2xl bg-amber-600 text-white font-black uppercase text-[10px] tracking-widest hover:bg-amber-700 shadow-lg shadow-amber-200"
              >
                {isResetting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <RefreshCw className="h-4 w-4 mr-2" />}
                RESET TEST BALANCES (200K / 40K)
              </Button>
            </CardContent>
          </Card>

          {/* Identity Card */}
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

          {/* Live Location Node with Map */}
          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white overflow-hidden shadow-2xl relative group">
            <div className="p-12 space-y-10">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
                <div className="space-y-3 text-center md:text-left">
                  <h3 className="text-3xl font-headline font-black flex items-center justify-center md:justify-start gap-4 uppercase tracking-tighter">
                    <Map className="h-10 w-10 text-primary" /> Live GPS Hub
                  </h3>
                  <p className="opacity-60 font-bold uppercase text-[10px] tracking-[0.4em] leading-relaxed max-w-sm">Synchronized real-time telemetry node for institutional security.</p>
                </div>
                {profileData.gpsLocation ? (
                  <div className="bg-white/10 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/10 text-center space-y-3 shadow-2xl">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">STATUS: TRANSMITTING</p>
                    <p className="font-mono font-black text-2xl tracking-tighter text-white">
                      {profileData.gpsLocation.lat.toFixed(6)}° <br/> {profileData.gpsLocation.lng.toFixed(6)}°
                    </p>
                    <a 
                      href={`https://www.google.com/maps?q=${profileData.gpsLocation.lat},${profileData.gpsLocation.lng}`} 
                      target="_blank"
                      className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest hover:underline pt-2"
                    >
                      OPEN IN FULL MAPS <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ) : (
                  <Button type="button" onClick={() => {}} className="bg-white text-slate-900 rounded-[1.5rem] h-16 px-12 font-black text-lg hover:bg-primary hover:text-white transition-all">
                    INITIALIZING GPS...
                  </Button>
                )}
              </div>

              {profileData.gpsLocation && (
                <div className="relative h-80 w-full rounded-[2.5rem] overflow-hidden border-4 border-white/5 shadow-inner bg-slate-800 group">
                  <iframe
                    title="Live Tracking Node"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    src={`https://maps.google.com/maps?q=${profileData.gpsLocation.lat},${profileData.gpsLocation.lng}&z=16&output=embed`}
                    className="grayscale-[0.5] contrast-[1.2] opacity-80 group-hover:opacity-100 transition-opacity duration-1000"
                  />
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
                  <div className="absolute bottom-6 left-6 bg-slate-900/90 backdrop-blur-xl px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] border border-white/10">
                    Precision Area Hub Synchronized
                  </div>
                </div>
              )}
            </div>
            <MapPin className="absolute -right-20 -bottom-20 w-80 h-80 opacity-5 group-hover:scale-110 transition-transform duration-1000 pointer-events-none" />
          </Card>

          {/* Emergency Contacts */}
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
