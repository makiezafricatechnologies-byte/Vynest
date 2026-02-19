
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
  MapPin, Fingerprint, Map, Loader2, RefreshCw,
  Users, Share2, UploadCloud, Lock, ShieldAlert,
  SmartphoneNfc
} from "lucide-react";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc, updateDoc, collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";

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
    username: "",
    admissionNo: "",
    dob: "",
    phone: "",
    institution: "",
    course: "",
    inboxLockEnabled: true,
    emergencyContacts: [
      { name: "", relationship: "Parent/Guardian", phone: "" },
      { name: "", relationship: "Relative", phone: "" },
      { name: "", relationship: "Peer", phone: "" }
    ],
  });

  useEffect(() => {
    if (studentData) {
      setProfileData({
        name: studentData.name || user?.displayName || "",
        username: studentData.username || studentData.name?.toLowerCase().replace(/\s/g, '_') || "",
        admissionNo: studentData.admissionNo || "",
        dob: studentData.dob || "",
        phone: studentData.phone || "",
        institution: studentData.institution || "",
        course: studentData.course || "",
        inboxLockEnabled: studentData.inboxLockEnabled !== undefined ? studentData.inboxLockEnabled : true,
        emergencyContacts: studentData.emergencyContacts || [
          { name: "", relationship: "Parent/Guardian", phone: "" },
          { name: "", relationship: "Relative", phone: "" },
          { name: "", relationship: "Peer", phone: "" }
        ],
      });
      setProfilePhoto(studentData.avatarUrl || user?.photoURL || null);
    }
  }, [studentData, user]);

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
        toast({ title: "Portal Synchronized", description: "Identity and security nodes locked." });
      }
    } catch (error: any) {
      toast({ title: "Sync Error", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  if (isDataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="h-12 w-12 animate-spin text-primary opacity-20" />
      </div>
    );
  }

  return (
    <div className="pb-24 bg-white min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        <div className="flex flex-col items-center gap-8 py-10">
          <div className="relative group">
            <div className="p-1 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-primary">
              <Avatar className="w-48 h-48 border-4 border-white shadow-2xl transition-transform duration-500 hover:scale-105">
                <AvatarImage src={profilePhoto || ""} className="object-cover" />
                <AvatarFallback className="bg-slate-50 text-slate-200 text-6xl font-black">{profileData.name?.[0] || "S"}</AvatarFallback>
              </Avatar>
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-4 right-4 p-4 bg-slate-900 text-white rounded-2xl shadow-2xl hover:bg-primary transition-all active:scale-90"
            >
              <Camera className="h-6 w-6" />
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handlePhotoUpload} />
          </div>
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-headline font-black tracking-tighter lowercase">@{profileData.username || "scholar_node"}</h1>
            <p className="text-slate-400 font-bold uppercase text-[9px] tracking-[0.4em]">{profileData.name}</p>
            <div className="flex justify-center gap-3 pt-4">
              <Badge className="bg-emerald-50 text-emerald-600 border-none font-black uppercase text-[8px] h-7 px-4 rounded-xl">ACTIVE HUB</Badge>
              <Badge variant="outline" className="border-slate-100 flex items-center gap-2 h-7 px-4 font-black text-[8px] uppercase rounded-xl">
                <SmartphoneNfc className="h-3 w-3 text-primary" /> PASSKEY ENABLED
              </Badge>
            </div>
          </div>
        </div>

        {/* High-Security Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="rounded-[2.5rem] border-none bg-slate-900 text-white p-8 space-y-6 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-2xl shadow-inner">
                  <Fingerprint className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight">Inbox Passkey</h3>
              </div>
              <div className="flex items-center justify-between bg-white/5 p-5 rounded-2xl border border-white/10">
                <div className="space-y-1">
                  <p className="font-black text-[10px] uppercase tracking-widest text-primary">Biometric Sync</p>
                  <p className="text-[9px] text-slate-400 font-medium">Require phone unlock for Inbox</p>
                </div>
                <Switch 
                  checked={profileData.inboxLockEnabled}
                  onCheckedChange={(checked) => setProfileData({...profileData, inboxLockEnabled: checked})}
                />
              </div>
              <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed italic">
                *Requires hardware-level encryption synchronization with your mobile node.
              </p>
            </div>
          </Card>

          <Card className="rounded-[2.5rem] border-none bg-slate-50 p-8 space-y-6 shadow-sm border border-slate-100 flex flex-col justify-center">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl shadow-inner">
                  <RefreshCw className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Testing Sync</h3>
              </div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Restore hub to test liquidity (KSh 200k / 40k PTS).</p>
              <Button 
                onClick={handleResetHub}
                disabled={isResetting}
                className="w-full h-12 rounded-xl bg-slate-900 text-white font-black uppercase text-[10px] tracking-widest hover:bg-primary shadow-xl"
              >
                {isResetting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "RESET TEST BALANCES"}
              </Button>
            </div>
          </Card>
        </div>

        <form onSubmit={handleSave} className="space-y-10 pb-20">
          <Card className="rounded-[3rem] border-none bg-white p-10 shadow-sm border border-slate-100">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-2xl flex items-center gap-4 font-headline font-black uppercase">
                <UserIcon className="h-6 w-6 text-primary" /> Identity ledger
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-slate-400 font-black uppercase text-[9px] tracking-[0.2em] ml-1">Scholar Designation (@)</Label>
                <Input value={profileData.username} onChange={(e) => setProfileData({...profileData, username: e.target.value.toLowerCase().replace(/\s/g, '_')})} placeholder="username" className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner text-base font-black lowercase text-primary" />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-400 font-black uppercase text-[9px] tracking-[0.2em] ml-1">Full Designation</Label>
                <Input value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner text-base font-bold" />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-400 font-black uppercase text-[9px] tracking-[0.2em] ml-1">Admission Number</Label>
                <Input required value={profileData.admissionNo} onChange={(e) => setProfileData({...profileData, admissionNo: e.target.value})} placeholder="CIT-01-0000/2026" className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner text-base font-bold" />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-400 font-black uppercase text-[9px] tracking-[0.2em] ml-1">Institutional Hub</Label>
                <Input value={profileData.institution} onChange={(e) => setProfileData({...profileData, institution: e.target.value})} placeholder="University of Nairobi" className="h-14 rounded-2xl bg-slate-50 border-none shadow-inner text-base font-bold" />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="submit" className="flex-1 h-16 rounded-[1.5rem] text-sm font-black bg-slate-900 uppercase tracking-widest shadow-2xl hover:bg-primary transition-all" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : "SYNCHRONIZE IDENTITY"}
            </Button>
            <Button type="button" variant="outline" onClick={() => signOut(auth).then(() => router.push("/"))} className="h-16 rounded-[1.5rem] px-8 text-rose-600 border-rose-100 hover:bg-rose-50">
              <LogOut className="h-6 w-6" />
            </Button>
          </div>
        </form>
      </main>
      <Navbar />
    </div>
  );
}
