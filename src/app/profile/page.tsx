"use client";

import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShieldCheck, LogOut, Camera, Save, User as UserIcon, MapPin, Phone, Mail, Calendar } from "lucide-react";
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
    emergencyContact1: "",
    emergencyContact2: "",
    emergencyContact3: "",
    gpsLocation: null as { lat: number; lng: number } | null,
  });

  useEffect(() => {
    // Capture GPS on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setProfileData(prev => ({
            ...prev,
            gpsLocation: { lat: pos.coords.latitude, lng: pos.coords.longitude }
          }));
        },
        (err) => console.warn("GPS Access Denied", err)
      );
    }
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileData.admissionNo) {
      toast({ title: "Admission Number Required", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      if (user) {
        // Update Auth Profile
        await updateProfile(user, { displayName: profileData.name });

        // Update Firestore
        const studentRef = doc(db, "students", user.uid);
        await setDoc(studentRef, {
          ...profileData,
          id: user.uid,
          email: user.email,
          updatedAt: new Date().toISOString(),
        }, { merge: true });

        toast({ title: "Profile Synchronized Successfully" });
      }
    } catch (error: any) {
      toast({ title: "Sync Failed", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const triggerPhoto = () => fileInputRef.current?.click();

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        <div className="flex flex-col items-center gap-6">
          <div className="relative group">
            <Avatar className="w-40 h-40 border-4 border-white shadow-xl">
              <AvatarImage src={user?.photoURL || ""} />
              <AvatarFallback className="bg-primary text-white text-5xl font-bold">{user?.displayName?.[0] || "S"}</AvatarFallback>
            </Avatar>
            <button 
              onClick={triggerPhoto}
              className="absolute bottom-2 right-2 p-3 bg-primary text-white rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <Camera className="h-5 w-5" />
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold">{user?.displayName || "New Scholar"}</h1>
            <p className="text-slate-500 font-medium">{user?.email}</p>
            <div className="flex justify-center gap-2 mt-3">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 font-bold">NODE VERIFIED</Badge>
              {profileData.gpsLocation && (
                <Badge variant="outline" className="flex items-center gap-1 border-slate-200">
                  <MapPin className="h-3 w-3" /> GPS SYNCED
                </Badge>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          <Card className="rounded-3xl shadow-sm border-slate-100 overflow-hidden">
            <CardHeader className="bg-white border-b border-slate-50 py-6">
              <CardTitle className="text-xl flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-primary" /> Identity Credentials
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input 
                    value={profileData.name} 
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    placeholder="John Doe" 
                    className="h-12 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Admission Number (Required)</Label>
                  <Input 
                    required
                    value={profileData.admissionNo}
                    onChange={(e) => setProfileData({...profileData, admissionNo: e.target.value})}
                    placeholder="CIT-01-0000/2021" 
                    className="h-12 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Date of Birth</Label>
                  <Input 
                    type="date"
                    value={profileData.dob}
                    onChange={(e) => setProfileData({...profileData, dob: e.target.value})}
                    className="h-12 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Phone Contact</Label>
                  <Input 
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    placeholder="+254..." 
                    className="h-12 rounded-xl" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm border-slate-100 overflow-hidden">
            <CardHeader className="bg-white border-b border-slate-50 py-6">
              <CardTitle className="text-xl flex items-center gap-2 text-red-600">
                <ShieldCheck className="h-5 w-5" /> Emergency Protocols
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <Label>Emergency Contact 1 (Parent/Guardian)</Label>
                  <Input 
                    value={profileData.emergencyContact1}
                    onChange={(e) => setProfileData({...profileData, emergencyContact1: e.target.value})}
                    placeholder="Name - Phone" 
                    className="h-12 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Emergency Contact 2</Label>
                  <Input 
                    value={profileData.emergencyContact2}
                    onChange={(e) => setProfileData({...profileData, emergencyContact2: e.target.value})}
                    placeholder="Name - Phone" 
                    className="h-12 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Emergency Contact 3</Label>
                  <Input 
                    value={profileData.emergencyContact3}
                    onChange={(e) => setProfileData({...profileData, emergencyContact3: e.target.value})}
                    placeholder="Name - Phone" 
                    className="h-12 rounded-xl" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="submit" className="flex-1 h-14 rounded-full text-lg font-bold shadow-lg shadow-primary/20" disabled={isLoading}>
              {isLoading ? "Syncing..." : "Update Node"}
            </Button>
            <Button type="button" variant="outline" onClick={handleLogout} className="h-14 rounded-full px-8 text-red-600 border-red-100 hover:bg-red-50">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </form>
      </main>
      <Navbar />
    </div>
  );
}