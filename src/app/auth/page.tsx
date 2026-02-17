
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useAuth, useFirestore } from '@/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { LogIn, UserPlus, Github, Mail, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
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
      await updateProfile(userCredential.user, { displayName: name });
      
      // Initialize student profile in Firestore
      await setDoc(doc(db, "students", userCredential.user.uid), {
        id: userCredential.user.uid,
        name,
        email,
        pointsBalance: 0,
        walletBalance: 0,
        verifiedStatus: 'unverified',
        createdAt: serverTimestamp(),
        level: 1
      });

      await sendEmailVerification(userCredential.user);
      toast({
        title: "Registration Successful",
        description: "A verification email has been sent. Please check your inbox.",
      });
      router.push('/profile');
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
      
      // Check if student profile exists, if not create it
      await setDoc(doc(db, "students", user.uid), {
        id: user.uid,
        name: user.displayName,
        email: user.email,
        pointsBalance: 0,
        walletBalance: 0,
        verifiedStatus: 'unverified',
        createdAt: serverTimestamp(),
        level: 1
      }, { merge: true });

      router.push('/dashboard');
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

  if (isForgotPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden">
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
              <h2 className="text-3xl font-headline font-bold">Reset Access</h2>
              <p className="text-sm text-slate-500">Enter your email to receive a recovery link.</p>
            </div>
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest opacity-60">Email Address</Label>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="h-12 rounded-xl" 
                  required 
                />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl font-bold bg-primary" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send Reset Link"}
              </Button>
              <Button variant="ghost" onClick={() => setIsForgotPassword(false)} className="w-full font-bold">
                Back to Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden">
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
          <h1 className="text-4xl font-headline font-bold text-slate-900">Vynesto Portal</h1>
          <p className="text-slate-500 font-medium">Synchronize your academic journey for 2026.</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/50 backdrop-blur rounded-2xl p-1 border">
            <TabsTrigger value="login" className="rounded-xl font-bold">Login</TabsTrigger>
            <TabsTrigger value="register" className="rounded-xl font-bold">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</Label>
                    <Input 
                      type="email" 
                      className="h-12 rounded-xl bg-slate-50 border-none shadow-inner" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Access Code</Label>
                      <button 
                        type="button" 
                        onClick={() => setIsForgotPassword(true)}
                        className="text-[10px] font-bold text-primary hover:underline"
                      >
                        Forgot Access?
                      </button>
                    </div>
                    <Input 
                      type="password" 
                      className="h-12 rounded-xl bg-slate-50 border-none shadow-inner" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl bg-primary text-white font-bold text-lg shadow-xl shadow-primary/20 active:scale-95 transition-all" disabled={isLoading}>
                    {isLoading ? "Synchronizing..." : "Initialize Sync"}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                  <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-slate-400 font-bold">Or sync with</span></div>
                </div>

                <Button variant="outline" onClick={handleGoogleSignIn} className="w-full h-12 rounded-xl border-slate-100 font-bold flex gap-3 hover:bg-slate-50" disabled={isLoading}>
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                  Google Identity
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Legal Name</Label>
                    <Input 
                      className="h-12 rounded-xl bg-slate-50 border-none shadow-inner" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</Label>
                    <Input 
                      type="email" 
                      className="h-12 rounded-xl bg-slate-50 border-none shadow-inner" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Set Access Code</Label>
                    <Input 
                      type="password" 
                      className="h-12 rounded-xl bg-slate-50 border-none shadow-inner" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl bg-emerald-600 text-white font-bold text-lg shadow-xl shadow-emerald-200 active:scale-95 transition-all" disabled={isLoading}>
                    {isLoading ? "Creating..." : "Create Account"}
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
