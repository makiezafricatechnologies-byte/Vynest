
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShieldCheck, LogOut, Camera, Save, User as UserIcon } from "lucide-react";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <div className="pb-24 bg-background min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <h1 className="text-5xl md:text-7xl">Node Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Identity Side */}
          <div className="space-y-8">
            <Card className="border-4 border-black rounded-[3.5rem] brutal-shadow bg-white overflow-hidden">
              <CardContent className="p-10 text-center space-y-6">
                <div className="relative inline-block">
                  <Avatar className="w-40 h-40 border-8 border-black brutal-shadow">
                    <AvatarImage src={user?.photoURL || ""} />
                    <AvatarFallback className="bg-primary text-white text-5xl font-black">{user?.displayName?.[0] || "S"}</AvatarFallback>
                  </Avatar>
                  <Button size="icon" className="absolute bottom-2 right-2 rounded-full border-4 border-black bg-white text-black hover:bg-muted">
                    <Camera className="h-5 w-5" />
                  </Button>
                </div>
                <div>
                  <h3 className="text-3xl">{user?.displayName || "Scholar Node"}</h3>
                  <p className="font-bold text-muted-foreground uppercase text-xs tracking-widest">{user?.email}</p>
                </div>
                <div className="flex justify-center gap-2">
                  <Badge className="bg-accent text-white border-2 border-black font-black uppercase text-[10px] h-8 px-4">VERIFIED ID</Badge>
                  <Badge variant="outline" className="border-2 border-black font-black uppercase text-[10px] h-8 px-4">YEAR 3</Badge>
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleLogout} variant="destructive" className="w-full h-16 rounded-[2rem] border-4 border-black brutal-shadow font-black text-xl">
              <LogOut className="mr-2 h-6 w-6" /> DEACTIVATE NODE
            </Button>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <Card className="border-4 border-black rounded-[3.5rem] brutal-shadow bg-white">
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Full Designation</Label>
                    <Input defaultValue={user?.displayName || ""} className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Academic Institution</Label>
                    <Input defaultValue="University of Nairobi" className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Sync Channel (Email)</Label>
                    <Input disabled value={user?.email || ""} className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold bg-muted" />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Contact Telemetry (Phone)</Label>
                    <Input placeholder="+254..." className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" />
                  </div>
                </div>
                
                <div className="pt-6">
                  <Button className="w-full h-16 rounded-[2rem] border-4 border-black brutal-shadow bg-primary text-white font-black text-xl active:scale-95 transition-all">
                    <Save className="mr-2 h-6 w-6" /> SYNCHRONIZE CHANGES
                  </Button>
                </div>

                <div className="p-8 bg-accent/10 border-4 border-accent rounded-[2.5rem] flex items-center gap-6">
                  <ShieldCheck className="h-10 w-10 text-accent" />
                  <div className="space-y-1">
                    <h4 className="font-black text-accent uppercase">Security Protocol</h4>
                    <p className="text-sm font-bold opacity-80">Your data is secured via end-to-end Firebase encryption protocols. Only nodes you authorize can access specific telemetry.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Navbar />
    </div>
  );
}
