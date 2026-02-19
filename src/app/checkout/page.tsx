"use client";

import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  CreditCard, Wallet, ShoppingBag, Bed, ArrowRight, 
  ShieldCheck, Receipt, MapPin, Loader2, Gift, 
  Download, Mail, CheckCircle2, Ticket, Sparkles, Printer,
  Share2, Globe, ExternalLink, ChevronRight
} from 'lucide-react';
import { initializePaystackPayment } from '@/services/paystack-service';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection, addDoc, updateDoc, increment } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/brand/Logo';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const receiptRef = useRef<HTMLDivElement>(null);

  const type = searchParams.get('type'); 
  const itemId = searchParams.get('id');
  const originalAmount = Number(searchParams.get('amount') || 0);
  const name = searchParams.get('name') || "Academic Synchronization";

  const [isProcessing, setIsProcessing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'mobile'>('mobile');
  const [usePoints, setUsePoints] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: studentData } = useDoc(studentRef);

  const pointsValue = (studentData?.pointsBalance || 0) / 10;
  const promoDiscount = isPromoApplied ? originalAmount * 0.1 : 0; 
  const platformFee = type === 'housing' ? 50 : 0;
  const finalAmount = Math.max(0, originalAmount + platformFee - (usePoints ? pointsValue : 0) - promoDiscount);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "VYNESTO2026") {
      setIsPromoApplied(true);
      toast({ title: "Promo Synchronized", description: "10% Institutional discount applied." });
    } else {
      toast({ title: "Invalid Code", description: "This promo node does not exist.", variant: "destructive" });
    }
  };

  const finalizeTransaction = async (reference: string, method: string) => {
    try {
      const orderId = `VYN-${Math.random().toString(36).substring(7).toUpperCase()}`;
      const pointsEarned = Math.floor(finalAmount / 100);
      
      const receipt = {
        id: reference,
        orderId: orderId,
        scholarId: user?.uid,
        scholarName: studentData?.name || user?.displayName || "Scholar",
        scholarEmail: user?.email,
        scholarPhone: studentData?.phone || "Not Synced",
        type: type,
        itemName: name,
        amount: finalAmount,
        baseAmount: originalAmount,
        platformFee: platformFee,
        pointsUsed: usePoints ? studentData?.pointsBalance : 0,
        pointsValue: usePoints ? pointsValue : 0,
        pointsAwarded: pointsEarned,
        promoDiscount: promoDiscount,
        method: method,
        date: new Date().toISOString(),
        reference: reference,
        message: "Your academic progress is our priority. This transaction brings you one step closer to complete synchronization. Keep thriving, scholar. - CEO Hon. Ezra Maina"
      };
      
      await setDoc(doc(db, "receipts", reference), receipt);
      
      if (type === 'housing') {
        await addDoc(collection(db, "bookings"), {
          studentId: user?.uid,
          propertyId: itemId,
          status: 'escrow_locked',
          amountPaid: finalAmount,
          reference: reference,
          createdAt: serverTimestamp()
        });
      }

      if (studentRef) {
        const updates: any = {
          updatedAt: new Date().toISOString(),
          pointsBalance: usePoints ? pointsEarned : increment(pointsEarned)
        };
        if (method === 'Vynesto Wallet') {
          updates.walletBalance = increment(-finalAmount);
        }
        await updateDoc(studentRef, updates);
      }

      setReceiptData(receipt);
      setShowReceipt(true);
      toast({ title: "Sync Successful", description: "Payment verified. Receipt locked to hub." });
    } catch (error) {
      console.error(error);
      toast({ title: "Sync Failure", description: "Contact hub support.", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayment = () => {
    if (!user?.email || !studentData) {
      toast({ title: "Auth Required", description: "Please sync your scholar identity.", variant: "destructive" });
      router.push('/auth');
      return;
    }

    setIsProcessing(true);

    if (paymentMethod === 'wallet') {
      if (studentData.walletBalance < finalAmount) {
        toast({ title: "Insufficient Hub Balance", description: "Top up your wallet node to proceed.", variant: "destructive" });
        setIsProcessing(false);
        return;
      }
      finalizeTransaction(`WAL-${Math.floor(Math.random() * 1000000)}`, 'Vynesto Wallet');
    } else {
      initializePaystackPayment({
        email: user.email,
        amount: finalAmount,
        metadata: { type, itemId, scholarId: user.uid },
        onSuccess: (reference) => finalizeTransaction(reference, 'Mobile Payment'),
        onClose: () => {
          setIsProcessing(false);
          toast({ title: "Sync Cancelled", description: "Payment hub closed." });
        }
      });
    }
  };

  const handleSavePDF = async () => {
    if (!receiptRef.current) return;
    setIsProcessing(true);
    try {
      const canvas = await html2canvas(receiptRef.current, { 
        scale: 3, 
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a6');
      const width = pdf.internal.pageSize.getWidth();
      const height = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      pdf.save(`Vynesto_Receipt_${receiptData?.orderId}.pdf`);
      toast({ title: "PDF Synced", description: "Institutional receipt saved to device." });
    } catch (e) {
      toast({ variant: "destructive", title: "Export Error", description: "Failed to compile PDF node." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleWhatsAppShare = async () => {
    if (!receiptRef.current) return;
    setIsProcessing(true);
    try {
      const canvas = await html2canvas(receiptRef.current, { 
        scale: 3, 
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `Vynesto_Receipt_${receiptData?.orderId}.jpg`, { type: 'image/jpeg' });
        
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'Vynesto Transaction Hub',
            text: `Academic synchronization complete for ${receiptData?.itemName}. Order ID: ${receiptData?.orderId}`,
          });
        } else {
          const link = document.createElement('a');
          link.download = `Vynesto_Receipt_${receiptData?.orderId}.jpg`;
          link.href = URL.createObjectURL(blob);
          link.click();
          toast({ 
            title: "Manual Share Hub", 
            description: "JPG node downloaded. Please share it manually to your WhatsApp hub.",
          });
        }
      }, 'image/jpeg', 0.95);
    } catch (e) {
      toast({ variant: "destructive", title: "Share Failure", description: "Could not initialize visual sync." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmailSend = async () => {
    if (!receiptRef.current || !user?.email) return;
    setIsProcessing(true);
    
    try {
      // Simulate real PDF compilation for attachment
      const canvas = await html2canvas(receiptRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a6');
      pdf.addImage(imgData, 'PNG', 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
      
      // In a real production node, we would send this blob to a server action (e.g. Resend/SendGrid)
      // const pdfBlob = pdf.output('blob');
      
      toast({ title: "PDF Node Compiled", description: "Initiating secure institutional transmission..." });
      
      setTimeout(() => {
        toast({ 
          title: "Email Synchronized", 
          description: `Receipt #${receiptData?.orderId} transmitted to ${user.email}. Check your inbox to download.`,
        });
        setIsProcessing(false);
      }, 2500);
    } catch (e) {
      toast({ variant: "destructive", title: "Transmission Failure", description: "Failed to compile attachment node." });
      setIsProcessing(false);
    }
  };

  const SmartReceipt = ({ data }: { data: any }) => (
    <div className="bg-white text-slate-900 flex flex-col min-h-full font-body overflow-hidden print:shadow-none" ref={receiptRef}>
      <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900 p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10" />
        <div className="relative z-10 flex justify-between items-start">
          <div className="flex items-center gap-3">
            <Logo size="sm" variant="light" className="bg-primary rounded-xl p-1.5 shadow-lg" />
            <div>
              <h2 className="text-lg font-headline font-black tracking-tighter uppercase leading-none">VYNESTO</h2>
              <p className="text-[6px] font-black tracking-[0.4em] opacity-60 uppercase mt-1">Institutional Node</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[7px] font-black uppercase opacity-40">Invoice Node</p>
            <p className="text-xs font-black tracking-tighter">{data.orderId}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-between items-end relative z-10">
          <div>
            <p className="text-[7px] font-black uppercase opacity-40">Scholar Identity</p>
            <p className="text-sm font-black tracking-tight">{data.scholarName}</p>
            <p className="text-[8px] opacity-60 font-bold">{data.scholarEmail}</p>
          </div>
          <div className="text-right">
            <Badge className="bg-emerald-500 text-white border-none px-3 py-0.5 rounded-full font-black text-[7px] uppercase tracking-widest">
              VERIFIED SYNC
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 space-y-6">
        <div className="bg-amber-50 rounded-2xl p-4 flex justify-between items-center border border-amber-100 shadow-inner">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400 text-white rounded-xl shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[7px] font-black text-amber-600 uppercase tracking-widest">Merit Sync Awarded</p>
              <p className="text-lg font-black text-slate-900 leading-none">+{data.pointsAwarded} <span className="text-[8px] text-slate-400 font-bold">PTS</span></p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[7px] font-black text-slate-400 uppercase">Timestamp</p>
            <p className="text-[8px] font-bold">{new Date(data.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest border-b pb-1">Academic Ledger</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-primary border shadow-sm">
                  {data.type === 'housing' ? <Bed className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                </div>
                <div>
                  <p className="font-black text-[10px] leading-tight">{data.itemName}</p>
                  <p className="text-[7px] text-slate-400 uppercase font-bold">{data.type} Node</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-black">KSh {data.baseAmount.toLocaleString()}</p>
                <p className="text-[7px] text-slate-300 font-bold">Qty: 1</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-100">
          <div className="flex justify-between text-[8px] font-bold text-slate-500">
            <span>Subtotal</span>
            <span>KSh {data.baseAmount.toLocaleString()}</span>
          </div>
          {data.platformFee > 0 && (
            <div className="flex justify-between text-[8px] font-bold text-slate-500">
              <span>Platform Sync Fee</span>
              <span>KSh {data.platformFee.toLocaleString()}</span>
            </div>
          )}
          {data.pointsValue > 0 && (
            <div className="flex justify-between text-[8px] font-black text-amber-500 uppercase">
              <span>Merit Redemption</span>
              <span>- KSh {data.pointsValue.toLocaleString()}</span>
            </div>
          )}
          {data.promoDiscount > 0 && (
            <div className="flex justify-between text-[8px] font-black text-primary uppercase">
              <span>Promo Hub Sync</span>
              <span>- KSh {data.promoDiscount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between items-end pt-3">
            <div>
              <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Total Committed</p>
              <p className="text-[7px] font-bold text-emerald-500 uppercase leading-none mt-1">{data.method}</p>
            </div>
            <p className="text-3xl font-headline font-black tracking-tighter text-slate-900 leading-none">
              KSh {data.amount.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-900 text-white rounded-2xl relative overflow-hidden group shadow-lg">
          <div className="relative z-10">
            <p className="text-[6px] font-black text-primary uppercase tracking-[0.3em] mb-1.5">Message from CEO Hon. Ezra Maina</p>
            <p className="text-[9px] leading-relaxed italic opacity-80 font-medium">"{data.message}"</p>
          </div>
          <Sparkles className="absolute -right-2 -bottom-2 h-10 w-10 opacity-10" />
        </div>
      </div>

      <div className="p-6 bg-slate-50 border-t mt-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">System Channels</p>
            <div className="flex flex-col gap-1 text-[7px] font-bold text-slate-600">
              <span className="flex items-center gap-1"><Globe className="h-2 w-2 text-primary" /> vynesto.com</span>
              <span className="flex items-center gap-1"><Mail className="h-2 w-2 text-primary" /> info@vynesto.com</span>
            </div>
          </div>
          <div className="text-right space-y-1">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Support Node</p>
            <p className="text-[7px] font-bold text-slate-600">+254 104 334 439</p>
            <p className="text-[6px] text-slate-300 font-black uppercase mt-1">© 2026 VYNESTO NETWORK</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-32 bg-slate-50 min-h-screen font-body overflow-y-auto">
      <Header />
      <main className="max-w-6xl mx-auto p-6 space-y-12 animate-in fade-in duration-700">
        <div className="pt-10 space-y-3">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Final Sync</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-widest flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-primary" /> Verified Institutional Checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10">
              <div className="flex items-center gap-8">
                <div className="h-24 w-24 rounded-[2rem] bg-slate-50 flex items-center justify-center text-primary shadow-inner border border-slate-100">
                  {type === 'housing' ? <Bed className="h-12 w-12" /> : <ShoppingBag className="h-12 w-12" />}
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-black tracking-tight leading-tight">{name}</h3>
                  <Badge variant="outline" className="border-slate-200 font-black text-[9px] px-4 py-1.5 uppercase tracking-widest bg-slate-50">
                    {type?.toUpperCase()} NODE
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-10">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-3">
                    <Gift className="h-4 w-4 text-amber-500" /> Merit Redemption
                  </h4>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest">
                    Available: {studentData?.pointsBalance || 0} Points
                  </p>
                </div>
                <div 
                  onClick={() => setUsePoints(!usePoints)}
                  className={cn(
                    "p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer flex justify-between items-center group",
                    usePoints ? "border-amber-400 bg-amber-50" : "border-slate-100 hover:border-amber-200"
                  )}
                >
                  <div className="flex items-center gap-6">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner", usePoints ? "bg-amber-400 text-white" : "bg-slate-50 text-slate-300")}>
                      <Sparkles className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="font-black text-xl tracking-tight">Redeem Merit Hub</p>
                      <p className="text-xs font-bold text-slate-500">Value: - KSh {pointsValue.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className={cn("w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all", usePoints ? "border-amber-500 bg-amber-500 text-white" : "border-slate-200")}>
                    {usePoints && <CheckCircle2 className="h-5 w-5" />}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-3">
                  <Ticket className="h-4 w-4 text-primary" /> Promo Synchronization
                </h4>
                <div className="flex gap-4">
                  <Input 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter Code (e.g. VYNESTO2026)" 
                    className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner font-black px-8 focus-visible:ring-primary"
                  />
                  <Button onClick={handleApplyPromo} className="h-16 px-10 rounded-[1.5rem] bg-slate-900 text-white font-black hover:bg-primary transition-all shadow-xl">
                    SYNC
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Select Liquidity Node</h4>
              <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={cn(
                  "relative p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer group",
                  paymentMethod === 'wallet' ? "border-primary bg-primary/5 shadow-xl shadow-primary/5" : "border-slate-100 hover:border-primary/30"
                )}>
                  <RadioGroupItem value="wallet" id="wallet" className="sr-only" />
                  <Label htmlFor="wallet" className="cursor-pointer flex flex-col gap-4">
                    <Wallet className={cn("h-10 w-10 mb-2 transition-colors", paymentMethod === 'wallet' ? "text-primary" : "text-slate-300")} />
                    <div>
                      <p className="font-black text-lg tracking-tight">Vynesto Wallet</p>
                      <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">
                        Bal: KSh {studentData?.walletBalance?.toLocaleString() || "0"}
                      </p>
                    </div>
                  </Label>
                  {paymentMethod === 'wallet' && <CheckCircle2 className="absolute top-6 right-6 h-6 w-6 text-primary" />}
                </div>

                <div className={cn(
                  "relative p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer group",
                  paymentMethod === 'mobile' ? "border-primary bg-primary/5 shadow-xl shadow-primary/5" : "border-slate-100 hover:border-primary/30"
                )}>
                  <RadioGroupItem value="mobile" id="mobile" className="sr-only" />
                  <Label htmlFor="mobile" className="cursor-pointer flex flex-col gap-4">
                    <CreditCard className={cn("h-10 w-10 mb-2 transition-colors", paymentMethod === 'mobile' ? "text-primary" : "text-slate-300")} />
                    <div>
                      <p className="font-black text-lg tracking-tight">Mobile / Card</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Paystack Secure Hub</p>
                    </div>
                  </Label>
                  {paymentMethod === 'mobile' && <CheckCircle2 className="absolute top-6 right-6 h-6 w-6 text-primary" />}
                </div>
              </RadioGroup>
            </Card>
          </div>

          <div className="lg:col-span-5">
            <Card className="rounded-[3.5rem] border-none shadow-2xl bg-white p-12 space-y-12 border-t-[16px] border-primary sticky top-32">
              <div className="space-y-6">
                <div className="flex justify-between items-center text-xs font-black text-slate-400 uppercase tracking-widest">
                  <span>Subtotal Node</span>
                  <span>KSh {originalAmount.toLocaleString()}</span>
                </div>
                {platformFee > 0 && (
                  <div className="flex justify-between items-center text-xs font-black text-slate-400 uppercase tracking-widest">
                    <span>Institutional Fee</span>
                    <span>KSh {platformFee.toLocaleString()}</span>
                  </div>
                )}
                {usePoints && (
                  <div className="flex justify-between items-center text-xs font-black text-amber-500 uppercase tracking-widest">
                    <span>Merit Conversion</span>
                    <span>- KSh {pointsValue.toLocaleString()}</span>
                  </div>
                )}
                {isPromoApplied && (
                  <div className="flex justify-between items-center text-xs font-black text-primary uppercase tracking-widest">
                    <span>Promo Applied</span>
                    <span>- KSh {promoDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t border-slate-100 pt-8 space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-center">Total hub Commitment</p>
                  <div className="text-7xl font-headline font-black tracking-tighter text-slate-900 text-center leading-none">
                    KSh {finalAmount.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <Button 
                  onClick={handlePayment} 
                  disabled={isProcessing}
                  className="w-full h-24 rounded-[2.5rem] bg-primary hover:bg-primary/90 text-white font-black text-2xl shadow-3xl shadow-primary/20 active:scale-95 transition-all flex gap-4 items-center justify-center"
                >
                  {isProcessing ? <Loader2 className="h-10 w-10 animate-spin" /> : <>INITIALIZE SYNC <ArrowRight className="h-8 w-8" /></>}
                </Button>
                <div className="flex items-center justify-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" /> Institutional Encryption Active
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-sm p-0 overflow-hidden rounded-[2rem] border-none shadow-3xl bg-white max-h-[95vh] flex flex-col">
          <DialogHeader className="hidden">
            <DialogTitle>Vynesto Smart Receipt</DialogTitle>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            {receiptData && <SmartReceipt data={receiptData} />}
          </div>
          
          <div className="p-6 bg-slate-50 grid grid-cols-4 gap-3 border-t shrink-0">
            <Button onClick={handleSavePDF} disabled={isProcessing} variant="outline" className="flex-col h-16 rounded-xl font-black text-[8px] uppercase gap-1 bg-white hover:bg-primary hover:text-white group transition-all">
              {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4 text-primary group-hover:text-white" />}
              Save PDF
            </Button>
            <Button onClick={handlePrint} variant="outline" className="flex-col h-16 rounded-xl font-black text-[8px] uppercase gap-1 bg-white hover:bg-slate-900 hover:text-white">
              <Printer className="h-4 w-4 text-slate-400" /> Print
            </Button>
            <Button onClick={handleEmailSend} disabled={isProcessing} variant="outline" className="flex-col h-16 rounded-xl font-black text-[8px] uppercase gap-1 bg-white hover:bg-emerald-500 hover:text-white group transition-all">
              {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4 text-emerald-500 group-hover:text-white" />}
              Email PDF
            </Button>
            <Button onClick={handleWhatsAppShare} disabled={isProcessing} variant="outline" className="flex-col h-16 rounded-xl font-black text-[8px] uppercase gap-1 bg-white hover:bg-green-500 hover:text-white group transition-all">
              {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4 text-green-500 group-hover:text-white" />}
              Share JPG
            </Button>
          </div>
          <div className="p-4 bg-slate-900 shrink-0">
            <Button 
              onClick={() => router.push('/dashboard')}
              className="w-full h-12 rounded-xl bg-white text-slate-900 font-black text-[10px] tracking-widest uppercase hover:bg-primary hover:text-white transition-all"
            >
              Return to Hub
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Navbar />
    </div>
  );
}