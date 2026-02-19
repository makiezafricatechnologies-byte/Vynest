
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
  MapPin, Fingerprint, Map, Loader2, ExternalLink, RefreshCw,
  Users, Share2, UploadCloud
} from "lucide-react";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc, updateDoc, collection, addDoc } from "firebase/firestore";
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
  const [isSyncingContacts, setIsSyncingContacts] = useState(false);
  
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

  const handleSyncContacts = async () => {
    if (!user || !db) return;
    setIsSyncingContacts(true);
    try {
      // Simulate contact upload protocol
      await addDoc(collection(db, "students", user.uid, "synced_contacts"), {
        timestamp: new Date().toISOString(),
        status: 'encrypted',
        count: 142
      });
      toast({ title: "Contacts Synchronized", description: "142 peer nodes bridged to Vynesto ecosystem." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Contact protocol offline." });
    } finally {
      setIsSyncingContacts(false);
    }
  };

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
      toast({ title: "Image too large", description: "Max 800KB for optimal sync.", variant: "destructive" });
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setProfilePhoto(base64String);
      try {
        const studentRef = doc(db, "students", user.uid);
        await setDoc(studentRef, { avatarUrl: base64String }, { merge: true });
        toast({ title: "Avatar Synchronized", description: "Visual node updated." });
      } catch (error: any) {
        toast({ title: "Upload Error", description: error.message, variant: "destructive" });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileData.admissionNo) {
      toast({ title: "Admission Number Required", description: "Official ID is mandatory.", variant: "destructive" });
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
        toast({ title: "Portal Synchronized", description: "Your identity node is locked." });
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
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handlePhotoUpload} />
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

        {/* Sync Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="rounded-[3rem] border-none bg-slate-900 text-white p-10 space-y-6 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-4">
                <Users className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-black uppercase tracking-tight">Peer Sync</h3>
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Bridge your personal contact nodes to find fellow scholars instantly.</p>
              <Button 
                onClick={handleSyncContacts}
                disabled={isSyncingContacts}
                className="w-full h-14 rounded-2xl bg-white text-slate-900 font-black uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all shadow-xl"
              >
                {isSyncingContacts ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <UploadCloud className="h-4 w-4 mr-2" />}
                SYNC CONTACT NODES
              </Button>
            </div>
            <Share2 className="absolute -right-10 -bottom-10 h-48 w-48 text-white opacity-5 rotate-12 group-hover:scale-110 transition-transform duration-1000" />
          </Card>

          <Card className="rounded-[3rem] border-none bg-amber-50 p-10 space-y-6 shadow-sm border border-amber-100 flex flex-col justify-center">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <RefreshCw className="h-8 w-8 text-amber-600" />
                <h3 className="text-xl font-black uppercase tracking-tight text-amber-700">Testing Sync</h3>
              </div>
              <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest leading-relaxed">Reset your hub to initial testing liquidity nodes.</p>
              <Button 
                onClick={handleResetHub}
                disabled={isResetting}
                className="w-full h-14 rounded-2xl bg-amber-600 text-white font-black uppercase text-[10px] tracking-widest hover:bg-amber-700 shadow-lg shadow-amber-200"
              >
                {isResetting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <RefreshCw className="h-4 w-4 mr-2" />}
                RESET TEST BALANCES
              </Button>
            </div>
          </Card>
        </div>

        <form onSubmit={handleSave} className="space-y-12">
          {/* Identity Hub */}
          <Card className="rounded-[3.5rem] border-none bg-white p-12 shadow-sm border border-slate-50">
            <CardHeader className="p-0 mb-10 border-b pb-8">
              <CardTitle className="text-3xl flex items-center gap-4 font-headline font-black">
                <UserIcon className="h-8 w-8 text-primary" /> IDENTITY HUB
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Full Legal Designation</Label>
                <Input value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" />
              </div>
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Admission Number</Label>
                <Input required value={profileData.admissionNo} onChange={(e) => setProfileData({...profileData, admissionNo: e.target.value})} placeholder="CIT-01-0000/2026" className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" />
              </div>
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Temporal Node (DOB)</Label>
                <Input type="date" value={profileData.dob} onChange={(e) => setProfileData({...profileData, dob: e.target.value})} className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" />
              </div>
              <div className="space-y-3">
                <Label className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">Institution Hub</Label>
                <Input value={profileData.institution} onChange={(e) => setProfileData({...profileData, institution: e.target.value})} placeholder="University of Nairobi" className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner text-lg font-bold" />
              </div>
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
