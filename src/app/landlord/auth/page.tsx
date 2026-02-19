
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { ShieldCheck, Loader2, Mail, Lock, User as UserIcon, Building2 } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';

export default function LandlordAuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && user) {
      const checkRole = async () => {
        const docRef = doc(db, "students", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().role === 'landlord') {
          router.replace('/landlord');
        }
      };
      checkRole();
    }
  }, [user, isUserLoading, router, db]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Partner Session Synced", description: "Welcome back to the Landlord Hub." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Auth Failure", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      await updateProfile(firebaseUser, { displayName: name });
      
      await setDoc(doc(db, "students", firebaseUser.uid), {
        id: firebaseUser.uid,
        name: name,
        email: email,
        role: 'landlord',
        isVerified: false,
        walletBalance: 0,
        institutionPartner: "Pending Verification",
        createdAt: new Date().toISOString()
      });

      toast({
        title: "Partner Hub Created",
        description: "Institutional verification is now pending. KSh 1,000 listing fee node required.",
      });
      router.push('/landlord');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Registration Error", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const partnerRef = doc(db, "students", user.uid);
      const partnerDoc = await getDoc(partnerRef);
      
      if (!partnerDoc.exists()) {
        await setDoc(partnerRef, {
          id: user.uid,
          name: user.displayName || "Partner",
          email: user.email || "",
          role: 'landlord',
          isVerified: false,
          walletBalance: 0,
          createdAt: new Date().toISOString()
        });
        toast({ title: "Google Partner Sync", description: "Account initialized as Landlord node." });
      }
      router.push('/landlord');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Google Sync Failed", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0F172A] relative overflow-hidden font-body">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000" 
          className="w-full h-full object-cover opacity-10 grayscale"
          alt="background"
        />
      </div>

      <div className="w-full max-w-md relative z-10 space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <Logo size="lg" className="shadow-2xl bg-white rounded-3xl p-4" />
          <h1 className="text-4xl font-headline font-black text-white tracking-tighter">LANDLORD HUB</h1>
          <p className="text-slate-400 font-medium text-xs uppercase tracking-[0.4em]">Asset Management Synchronization 2026</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur">
            <TabsTrigger value="login" className="rounded-xl font-black text-xs uppercase tracking-widest text-white data-[state=active]:bg-primary">Login</TabsTrigger>
            <TabsTrigger value="register" className="rounded-xl font-black text-xs uppercase tracking-widest text-white data-[state=active]:bg-primary">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="border-none shadow-3xl rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Partner Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                      <Input 
                        type="email" 
                        className="h-14 pl-12 rounded-2xl bg-slate-50 border-none shadow-inner" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Access Code</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                      <Input 
                        type="password" 
                        className="h-14 pl-12 rounded-2xl bg-slate-50 border-none shadow-inner" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-16 rounded-2xl bg-[#1E3A8A] text-white font-black text-lg shadow-xl shadow-blue-100 active:scale-95 transition-all" disabled={isLoading}>
                    {isLoading ? "SYNCING..." : "INITIALIZE PARTNER"}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase font-black"><span className="bg-white px-4 text-slate-400 tracking-widest">Or Google Partner ID</span></div>
                </div>

                <Button variant="outline" onClick={handleGoogleSignIn} className="w-full h-14 rounded-2xl border-slate-100 font-black flex gap-4 hover:bg-slate-50 shadow-sm transition-all" disabled={isLoading}>
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="Google" />
                  Google Identity Sync
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card className="border-none shadow-3xl rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Full Legal Name / Company</Label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                      <Input 
                        className="h-14 pl-12 rounded-2xl bg-slate-50 border-none shadow-inner" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Partner Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                      <Input 
                        type="email" 
                        className="h-14 pl-12 rounded-2xl bg-slate-50 border-none shadow-inner" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Set Hub Access Code</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                      <Input 
                        type="password" 
                        className="h-14 pl-12 rounded-2xl bg-slate-50 border-none shadow-inner" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-16 rounded-2xl bg-amber-500 text-white font-black text-lg shadow-xl shadow-amber-100 active:scale-95 transition-all" disabled={isLoading}>
                    {isLoading ? "CREATING HUB..." : "CREATE LANDLORD ACCOUNT"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
