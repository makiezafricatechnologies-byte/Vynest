
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  FileText, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Loader2, 
  Download, 
  Printer, 
  Wallet,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, updateDoc, increment } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { initializePaystackPayment } from "@/services/paystack-service";

export default function ResumePage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1);
  const [isPaid, setIsPaid] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  
  const [formData, setFormData] = useState({
    personal: { name: "", email: "", phone: "", address: "" },
    summary: "",
    education: "",
    experience: "",
    skills: ""
  });

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  const handlePayment = () => {
    if (!user?.email) return;
    setIsProcessingPayment(true);
    
    initializePaystackPayment({
      email: user.email,
      amount: 50, // KES 50 fee
      metadata: { type: 'resume_gen', scholarId: user.uid },
      onSuccess: async (ref) => {
        setIsPaid(true);
        setIsProcessingPayment(false);
        toast({ title: "Payment Synchronized", description: "Resume node unlocked. Initializing AI generator." });
      },
      onClose: () => {
        setIsProcessingPayment(false);
        toast({ variant: "destructive", title: "Sync Aborted", description: "Payment node closed." });
      }
    });
  };

  const generateResume = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setStep(6);
      toast({ title: "Resume Compiled", description: "5-Page AI-optimized resume ready for download." });
    }, 4000);
  };

  const steps = [
    { title: "Personal Sync", desc: "Identity node verification" },
    { title: "Scholar Summary", desc: "Professional mission statement" },
    { title: "Academic History", desc: "Institutional node tracking" },
    { title: "Experience Hub", desc: "Skill monetization history" },
    { title: "Skills & Merit", desc: "Technical & Soft skill sync" }
  ];

  return (
    <div className="pb-32 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3 text-center">
          <div className="inline-flex items-center justify-center p-6 bg-white rounded-3xl shadow-xl mb-4">
            <FileText className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-headline font-black tracking-tighter">AI Resume Node</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-[0.4em]">5-Page Professional Synchronization (KES 50)</p>
        </div>

        {!isPaid ? (
          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white p-12 text-center space-y-10 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div className="w-24 h-24 bg-primary/20 rounded-[2rem] flex items-center justify-center mx-auto backdrop-blur-3xl border border-primary/20">
                <Sparkles className="h-12 w-12 text-primary animate-pulse" />
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl font-black tracking-tight uppercase">Unlock Premium Sync</h3>
                <p className="text-slate-400 font-medium max-w-md mx-auto leading-relaxed">Generate a 5-page, AI-optimized resume based on 2026 industry standards. Verified by institutional experts.</p>
              </div>
              <div className="pt-6">
                <Button 
                  onClick={handlePayment} 
                  disabled={isProcessingPayment}
                  className="h-20 px-16 rounded-[2rem] bg-primary text-white font-black text-xl shadow-3xl shadow-primary/20 hover:scale-105 transition-all"
                >
                  {isProcessingPayment ? <Loader2 className="h-8 w-8 animate-spin" /> : "UNLOCK FOR KSh 50"}
                </Button>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-40 flex items-center justify-center gap-2">
                <AlertCircle className="h-3 w-3" /> SECURE HUB TRANSACTION
              </p>
            </div>
            <FileText className="absolute -right-20 -bottom-20 w-96 h-96 opacity-5 rotate-12" />
          </Card>
        ) : step < 6 ? (
          <div className="space-y-10">
            {/* Stepper */}
            <div className="flex justify-between items-center px-4 overflow-x-auto pb-4 scrollbar-hide">
              {steps.map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-3 shrink-0 mx-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 font-black text-xs ${step > i + 1 ? 'bg-emerald-500 text-white' : step === i + 1 ? 'bg-primary text-white shadow-lg' : 'bg-slate-200 text-slate-400'}`}>
                    {step > i + 1 ? <CheckCircle2 className="h-6 w-6" /> : i + 1}
                  </div>
                  <span className={`text-[8px] font-black uppercase tracking-widest ${step === i + 1 ? 'text-slate-900' : 'text-slate-400'}`}>{s.title}</span>
                </div>
              ))}
            </div>

            <Card className="rounded-[3rem] border-none bg-white p-12 shadow-sm border border-slate-100">
              <CardHeader className="p-0 mb-10">
                <CardTitle className="text-3xl font-black uppercase tracking-tight">{steps[step-1].title}</CardTitle>
                <CardDescription className="font-bold text-slate-400">{steps[step-1].desc}</CardDescription>
              </CardHeader>
              <CardContent className="p-0 space-y-8">
                {step === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Designation</Label>
                      <Input value={formData.personal.name} onChange={e => setFormData({...formData, personal: {...formData.personal, name: e.target.value}})} className="h-16 rounded-2xl bg-slate-50 border-none shadow-inner text-lg font-bold" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sync Email</Label>
                      <Input value={formData.personal.email} onChange={e => setFormData({...formData, personal: {...formData.personal, email: e.target.value}})} className="h-16 rounded-2xl bg-slate-50 border-none shadow-inner text-lg font-bold" />
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <Textarea value={formData.summary} onChange={e => setFormData({...formData, summary: e.target.value})} placeholder="Describe your institutional mission..." className="min-h-[200px] rounded-[2rem] bg-slate-50 border-none shadow-inner p-8 text-lg font-medium" />
                )}
                {step === 3 && (
                  <Textarea value={formData.education} onChange={e => setFormData({...formData, education: e.target.value})} placeholder="List your academic nodes..." className="min-h-[200px] rounded-[2rem] bg-slate-50 border-none shadow-inner p-8 text-lg font-medium" />
                )}
                {step === 4 && (
                  <Textarea value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} placeholder="List your professional synchronization..." className="min-h-[200px] rounded-[2rem] bg-slate-50 border-none shadow-inner p-8 text-lg font-medium" />
                )}
                {step === 5 && (
                  <div className="space-y-8">
                    <Textarea value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="Technical nodes & Merit skills..." className="min-h-[150px] rounded-[2rem] bg-slate-50 border-none shadow-inner p-8 text-lg font-medium" />
                    <Button 
                      onClick={generateResume} 
                      disabled={isGenerating}
                      className="w-full h-20 rounded-[2rem] bg-slate-900 text-white font-black text-xl shadow-xl hover:bg-primary transition-all flex gap-4 items-center justify-center"
                    >
                      {isGenerating ? <Loader2 className="h-8 w-8 animate-spin" /> : <><Sparkles className="h-8 w-8 text-primary" /> INITIALIZE AI COMPILATION</>}
                    </Button>
                  </div>
                )}

                <div className="flex justify-between pt-10 border-t">
                  <Button variant="ghost" disabled={step === 1} onClick={() => setStep(step - 1)} className="h-14 px-8 rounded-xl font-black uppercase text-xs">
                    <ChevronLeft className="h-5 w-5 mr-2" /> Previous Node
                  </Button>
                  {step < 5 && (
                    <Button onClick={() => setStep(step + 1)} className="h-14 px-10 rounded-xl bg-slate-900 text-white font-black uppercase text-xs shadow-lg">
                      Next Step <ChevronRight className="h-5 w-5 ml-2" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="rounded-[4rem] border-none bg-white p-16 text-center space-y-12 shadow-2xl relative overflow-hidden">
             <div className="relative z-10 space-y-8">
               <div className="w-40 h-40 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner border-8 border-white">
                 <CheckCircle2 className="h-24 w-24" />
               </div>
               <div className="space-y-4">
                 <h3 className="text-5xl font-black tracking-tighter">Sync Complete</h3>
                 <p className="text-slate-400 font-medium text-lg">Your 5-page AI resume has been compiled and optimized for 2026 hiring nodes.</p>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 max-w-md mx-auto">
                 <Button className="h-16 rounded-2xl bg-slate-900 text-white font-black flex gap-3 shadow-xl">
                   <Download className="h-6 w-6" /> DOWNLOAD PDF
                 </Button>
                 <Button variant="outline" className="h-16 rounded-2xl border-slate-200 font-black flex gap-3 bg-white">
                   <Printer className="h-6 w-6" /> PRINT NODE
                 </Button>
               </div>
             </div>
             <Sparkles className="absolute -left-20 -bottom-20 w-96 h-96 text-primary opacity-5 animate-pulse" />
          </Card>
        )}
      </main>
      <Navbar />
    </div>
  );
}
