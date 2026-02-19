"use client";

import { useState, useEffect } from 'react';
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
  FileText, ChevronRight
} from 'lucide-react';
import { initializePaystackPayment } from '@/services/paystack-service';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection, addDoc, updateDoc, increment } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/brand/Logo';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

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

  // Conversion: 10 Points = 1 KES
  const pointsValue = (studentData?.pointsBalance || 0) / 10;
  const promoDiscount = isPromoApplied ? originalAmount * 0.1 : 0; 
  const finalAmount = Math.max(0, originalAmount - (usePoints ? pointsValue : 0) - promoDiscount);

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
      const receipt = {
        id: reference,
        scholarId: user?.uid,
        scholarName: studentData?.name || user?.displayName || "Scholar",
        scholarEmail: user?.email,
        type: type,
        itemName: name,
        amount: finalAmount,
        baseAmount: originalAmount,
        pointsUsed: usePoints ? studentData?.pointsBalance : 0,
        pointsValue: usePoints ? pointsValue : 0,
        promoDiscount: promoDiscount,
        method: method,
        date: new Date().toISOString(),
        reference: reference,
        orderId: `VYN-${Math.random().toString(36).substring(7).toUpperCase()}`,
        message: "Your academic progress is our priority. This transaction brings you one step closer to complete synchronization. Keep thriving, scholar. - CEO Hon. Ezra Maina"
      };
      
      await setDoc(doc(db, "receipts", reference), receipt);
      
      if (type === 'housing') {
        await addDoc(collection(db, "bookings"), {
          scholarId: user?.uid,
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
          // Earn points on final amount spent (1 point per 100 KES)
          pointsBalance: usePoints ? 0 : increment(Math.floor(finalAmount / 100))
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

  const JumiaStyleReceipt = ({ data }: { data: any }) => (
    <div className="bg-white text-slate-900 p-0 rounded-[2rem] overflow-hidden flex flex-col min-h-[600px] shadow-2xl">
      {/* Header */}
      <div className="bg-slate-900 p-8 flex justify-between items-center text-white">
        <div className="flex items-center gap-4">
          <Logo size="md" variant="light" className="bg-primary rounded-xl p-2" />
          <div>
            <h2 className="text-2xl font-headline font-black tracking-tighter uppercase leading-none">VYNESTO</h2>
            <p className="text-[8px] font-black tracking-[0.4em] opacity-60 uppercase mt-1">Order Confirmation</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase opacity-40">ORDER ID</p>
          <p className="text-lg font-black tracking-tighter">{data.orderId}</p>
        </div>
      </div>

      <div className="p-10 flex-1 space-y-8">
        {/* Status Badge */}
        <div className="flex justify-center">
          <Badge className="bg-emerald-500 text-white border-none px-6 py-2 rounded-full font-black text-xs tracking-widest flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> PAYMENT SUCCESSFUL
          </Badge>
        </div>

        {/* Customer & Payment Info */}
        <div className="grid grid-cols-2 gap-8 border-b border-slate-100 pb-8">
          <div className="space-y-2">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Scholar Details</p>
            <p className="font-black text-sm">{data.scholarName}</p>
            <p className="text-xs text-slate-500">{data.scholarEmail}</p>
          </div>
          <div className="text-right space-y-2">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Payment Method</p>
            <p className="font-black text-sm">{data.method}</p>
            <p className="text-xs text-slate-500">{new Date(data.date).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Item List */}
        <div className="space-y-4">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Order Summary</p>
          <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl border flex items-center justify-center text-primary">
                  {data.type === 'housing' ? <Bed className="h-6 w-6" /> : <ShoppingBag className="h-6 w-6" />}
                </div>
                <div>
                  <p className="font-black text-sm">{data.itemName}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{data.type} Synchronization</p>
                </div>
              </div>
              <p className="font-black">KSh {data.baseAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex justify-between text-xs font-bold text-slate-500">
            <span>Subtotal</span>
            <span>KSh {data.baseAmount.toLocaleString()}</span>
          </div>
          {data.pointsValue > 0 && (
            <div className="flex justify-between text-xs font-black text-amber-500">
              <span>Merit Points Discount</span>
              <span>- KSh {data.pointsValue.toLocaleString()}</span>
            </div>
          )}
          {data.promoDiscount > 0 && (
            <div className="flex justify-between text-xs font-black text-primary">
              <span>Promo Synchronization</span>
              <span>- KSh {data.promoDiscount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between items-end pt-4">
            <p className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Total Paid</p>
            <p className="text-4xl font-headline font-black tracking-tighter text-slate-900">KSh {data.amount.toLocaleString()}</p>
          </div>
        </div>

        {/* Message */}
        <div className="p-6 bg-slate-900 text-white rounded-[1.5rem] relative overflow-hidden group">
          <p className="text-[8px] font-black text-primary uppercase tracking-[0.3em] mb-2">Message from CEO Hon. Ezra Maina</p>
          <p className="text-[11px] leading-relaxed italic opacity-80">"{data.message}"</p>
          <Sparkles className="absolute -right-4 -bottom-4 h-16 w-16 opacity-10 group-hover:scale-125 transition-transform duration-1000" />
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-8 bg-slate-50 flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          <Button variant="outline" className="h-12 rounded-xl font-black text-[10px] uppercase border-slate-200 bg-white">
            <Download className="h-4 w-4 mr-2 text-primary" /> Download
          </Button>
          <Button variant="outline" className="h-12 rounded-xl font-black text-[10px] uppercase border-slate-200 bg-white">
            <Printer className="h-4 w-4 mr-2 text-slate-400" /> Print
          </Button>
          <Button variant="outline" className="h-12 rounded-xl font-black text-[10px] uppercase border-slate-200 bg-white">
            <Mail className="h-4 w-4 mr-2 text-emerald-500" /> Email
          </Button>
        </div>
        <Button 
          onClick={() => router.push('/dashboard')}
          className="w-full h-14 rounded-xl bg-slate-900 text-white font-black text-xs tracking-widest uppercase shadow-xl hover:bg-primary transition-all"
        >
          Finish Synchronization
        </Button>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-6xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Final Sync</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-widest flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-primary" /> Verified Institutional Checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            {/* Item Card */}
            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10">
              <div className="flex items-center gap-8">
                <div className="h-24 w-24 rounded-[2rem] bg-slate-50 flex items-center justify-center text-primary shadow-inner border border-slate-100">
                  {type === 'housing' ? <Bed className="h-12 w-12" /> : <ShoppingBag className="h-12 w-12" />}
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-black tracking-tight leading-tight">{name}</h3>
                  <Badge variant="outline" className="border-slate-200 font-black text-[9px] px-4 py-1 uppercase tracking-widest bg-slate-50">
                    {type} NODE
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Loyalty & Promo */}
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

            {/* Payment Options */}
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
        <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-[2.5rem] border-none shadow-3xl">
          <DialogHeader className="hidden">
            <DialogTitle>Vynesto Smart Receipt</DialogTitle>
          </DialogHeader>
          {receiptData && <JumiaStyleReceipt data={receiptData} />}
        </DialogContent>
      </Dialog>
      <Navbar />
    </div>
  );
}
