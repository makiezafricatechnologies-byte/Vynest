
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
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { ShieldCheck, ArrowRight, Loader2, Mail, Lock, User as UserIcon } from 'lucide-react';

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  // Redirect if already logged in to prevent auth loop
  useEffect(() => {
    if (!isUserLoading && user) {
      // Check if profile exists to decide where to send them
      const checkProfile = async () => {
        const docRef = doc(db, "students", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          router.replace('/dashboard');
        } else {
          router.replace('/profile');
        }
      };
      checkProfile();
    }
  }, [user, isUserLoading, router, db]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Welcome Back", description: "Successfully synchronized your session." });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message,
      });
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
      
      // Initialize student profile in Firestore
      await setDoc(doc(db, "students", firebaseUser.uid), {
        id: firebaseUser.uid,
        name: name,
        email: email,
        pointsBalance: 0,
        walletBalance: 0,
        verifiedStatus: 'unverified',
        level: 1,
        createdAt: new Date().toISOString()
      });

      await sendEmailVerification(firebaseUser);
      toast({
        title: "Account Created",
        description: "Verification email sent. Please synchronize your profile fields.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Registration Error",
        description: error.message,
      });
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
      
      const studentRef = doc(db, "students", user.uid);
      const studentDoc = await getDoc(studentRef);
      
      if (!studentDoc.exists()) {
        await setDoc(studentRef, {
          id: user.uid,
          name: user.displayName || "Scholar",
          email: user.email || "",
          pointsBalance: 0,
          walletBalance: 0,
          verifiedStatus: 'unverified',
          level: 1,
          createdAt: new Date().toISOString()
        });
        toast({ title: "Registration Successful", description: "Welcome to Vynesto 2026. Complete your profile sync." });
      } else {
        toast({ title: "Google Identity Synced", description: "Returning to your dashboard." });
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Google Sync Failed",
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Email required", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Reset Link Sent",
        description: "Check your email to reset your access code.",
      });
      setIsForgotPassword(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (isForgotPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden font-body">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050335391-4df6515a1b5c?q=80&w=2000" 
            className="w-full h-full object-cover opacity-10"
            alt="background"
          />
        </div>
        <Card className="w-full max-w-md relative z-10 border-none shadow-2xl rounded-[2.5rem] bg-white/90 backdrop-blur-xl">
          <CardContent className="p-10 space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-headline font-black">Reset Access</h2>
              <p className="text-sm text-slate-500">Enter your email to receive a recovery link.</p>
            </div>
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest opacity-60">Email Address</Label>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="h-14 rounded-2xl bg-slate-50 border-none" 
                  required 
                />
              </div>
              <Button type="submit" className="w-full h-14 rounded-2xl font-black bg-primary text-white" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Send Reset Link"}
              </Button>
              <Button variant="ghost" onClick={() => setIsForgotPassword(false)} className="w-full h-12 font-bold rounded-xl">
                Back to Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden font-body">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000" 
          className="w-full h-full object-cover opacity-10"
          alt="background"
        />
      </div>

      <div className="w-full max-w-md relative z-10 space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center bg-primary text-white w-20 h-20 rounded-[1.75rem] shadow-xl text-4xl font-black">
            V
          </div>
          <h1 className="text-4xl font-headline font-black text-slate-900 tracking-tighter">Vynesto Portal</h1>
          <p className="text-slate-500 font-medium">Academic Survivor Synchronization 2026</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/50 backdrop-blur rounded-2xl p-1 border shadow-sm">
            <TabsTrigger value="login" className="rounded-xl font-black text-xs uppercase tracking-widest">Login</TabsTrigger>
            <TabsTrigger value="register" className="rounded-xl font-black text-xs uppercase tracking-widest">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Scholar Email</Label>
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
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Access Code</Label>
                      <button 
                        type="button" 
                        onClick={() => setIsForgotPassword(true)}
                        className="text-[10px] font-black text-primary hover:underline"
                      >
                        Forgot Access?
                      </button>
                    </div>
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
                  <Button type="submit" className="w-full h-16 rounded-2xl bg-primary text-white font-black text-lg shadow-xl shadow-primary/20 active:scale-95 transition-all" disabled={isLoading}>
                    {isLoading ? "SYNCHRONIZING..." : "INITIALIZE SYNC"}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase font-black"><span className="bg-white px-4 text-slate-400 tracking-widest">Or Sync Identity</span></div>
                </div>

                <Button variant="outline" onClick={handleGoogleSignIn} className="w-full h-14 rounded-2xl border-slate-100 font-black flex gap-4 hover:bg-slate-50 shadow-sm transition-all" disabled={isLoading}>
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="Google" />
                  Google Scholar ID
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Full Legal Designation</Label>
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
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Email Address</Label>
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
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Set Access Code</Label>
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
                  <Button type="submit" className="w-full h-16 rounded-2xl bg-emerald-600 text-white font-black text-lg shadow-xl shadow-emerald-100 active:scale-95 transition-all" disabled={isLoading}>
                    {isLoading ? "CREATING HUB..." : "CREATE SCHOLAR ACCOUNT"}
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
