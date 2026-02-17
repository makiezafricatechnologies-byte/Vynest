
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const router = useRouter();
  const auth = useAuth();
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
        title: "AUTH ERROR",
        description: error.message || "Initialization failed.",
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
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "REGISTRATION ERROR",
        description: error.message || "Failed to create node.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center bg-primary text-white w-24 h-24 border-4 border-black brutal-shadow rounded-[2rem] text-5xl font-black">
            V
          </div>
          <h2 className="text-5xl font-headline font-black uppercase leading-none">Initialize Access</h2>
          <p className="font-bold text-muted-foreground uppercase tracking-widest text-xs">Vynesto Protocol 1.4.2</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12 h-16 bg-white border-4 border-black rounded-2xl p-2 brutal-shadow-sm">
            <TabsTrigger value="login" className="font-black uppercase data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg transition-all">Login</TabsTrigger>
            <TabsTrigger value="register" className="font-black uppercase data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg transition-all">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="border-4 border-black rounded-[3.5rem] brutal-shadow bg-white overflow-hidden">
              <CardContent className="p-10">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Sync Channel (Email)</Label>
                    <Input 
                      type="email" 
                      placeholder="scholar@vynesto.edu" 
                      className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Access Code (Password)</Label>
                    <Input 
                      type="password" 
                      className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full h-16 rounded-[2rem] border-4 border-black brutal-shadow bg-primary text-white font-black text-xl active:scale-95 transition-all mt-4" disabled={isLoading}>
                    {isLoading ? "SYNCHRONIZING..." : "INITIALIZE SYNC"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card className="border-4 border-black rounded-[3.5rem] brutal-shadow bg-white overflow-hidden">
              <CardContent className="p-10">
                <form onSubmit={handleRegister} className="space-y-6">
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Full Designation (Name)</Label>
                    <Input 
                      placeholder="Scholar Name" 
                      className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Sync Channel (Email)</Label>
                    <Input 
                      type="email" 
                      placeholder="scholar@vynesto.edu" 
                      className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black uppercase tracking-widest text-xs">Set Access Code (Password)</Label>
                    <Input 
                      type="password" 
                      className="h-14 border-4 border-black rounded-2xl brutal-shadow-sm font-bold" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full h-16 rounded-[2rem] border-4 border-black brutal-shadow bg-accent text-white font-black text-xl active:scale-95 transition-all mt-4" disabled={isLoading}>
                    {isLoading ? "CREATING NODE..." : "REGISTER NODE"}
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
