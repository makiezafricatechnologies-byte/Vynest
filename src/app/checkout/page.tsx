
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
  Download, Mail, CheckCircle2, Ticket, Sparkles
} from 'lucide-react';
import { initializePaystackPayment } from '@/services/paystack-service';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection, addDoc, updateDoc, increment } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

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

  const pointsValue = (studentData?.pointsBalance || 0) / 10;
  const promoDiscount = isPromoApplied ? originalAmount * 0.1 : 0; // 10% discount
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
        type: type,
        itemName: name,
        amount: finalAmount,
        pointsUsed: usePoints ? studentData?.pointsBalance : 0,
        method: method,
        date: new Date().toISOString(),
        reference: reference,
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

      // Update balances
      if (studentRef) {
        const updates: any = {
          updatedAt: new Date().toISOString(),
          pointsBalance: usePoints ? 0 : increment(Math.floor(finalAmount / 100))
        };
        if (method === 'Vynesto Wallet') {
          updates.walletBalance = increment(-finalAmount);
        }
        await updateDoc(studentRef, updates);
      }

      setReceiptData(receipt);
      setShowReceipt(true);
      toast({ title: "Sync Successful", description: "Payment verified. Emailing receipt to " + user?.email });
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

    if (finalAmount < 0) return;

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

  const SmartReceipt = ({ data }: { data: any }) => (
    <div className="p-10 space-y-10 bg-white font-body relative overflow-hidden">
      <div className="absolute top-0 left-0 w-3 bg-primary h-full" />
      <div className="flex justify-between items-start border-b border-slate-100 pb-8">
        <div className="space-y-4">
          <div className="bg-primary text-white w-14 h-14 flex items-center justify-center rounded-2xl shadow-xl text-3xl font-black font-headline">V</div>
          <div>
            <h3 className="font-headline font-black text-slate-900 text-3xl tracking-tighter uppercase">VYNESTO</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Smart Receipt v2.6</p>
          </div>
        </div>
        <div className="text-right space-y-2">
          <Badge className="bg-emerald-100 text-emerald-700 border-none font-black text-[10px] h-8 px-6 mb-4 uppercase tracking-widest">SUCCESSFUL SYNC</Badge>
          <p className="text-xs font-black text-slate-900 uppercase tracking-widest">REF: {data.reference}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(data.date).toLocaleDateString()}</p>
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Authorized Scholar</p>
          <h4 className="text-xl font-black text-slate-900 tracking-tight">{data.scholarName}</h4>
        </div>

        <div className="bg-slate-50 p-8 rounded-[2.5rem] space-y-6 shadow-inner">
          <div className="flex justify-between text-sm font-bold text-slate-600">
            <span>Item: {data.itemName}</span>
            <span>KSh {originalAmount.toLocaleString()}</span>
          </div>
          {data.pointsUsed > 0 && (
            <div className="flex justify-between text-sm font-bold text-rose-500">
              <span>Merit Points Applied ({data.pointsUsed})</span>
              <span>- KSh {(data.pointsUsed/10).toLocaleString()}</span>
          </div>
          )}
          {isPromoApplied && (
            <div className="flex justify-between text-sm font-bold text-primary">
              <span>Promo Synchronization</span>
              <span>- KSh {promoDiscount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-slate-200 pt-6 text-4xl font-headline font-black text-slate-900">
            <span>TOTAL</span>
            <span>KSh {data.amount.toLocaleString()}</span>
          </div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center pt-2">
            METHOD: {data.method}
          </div>
        </div>

        <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 space-y-4 shadow-sm">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Message from CEO Hon. Ezra Maina</p>
          <p className="text-sm text-slate-700 leading-relaxed italic font-medium">
            "{data.message}"
          </p>
        </div>
      </div>
      
      <div className="flex flex-col gap-4 pt-10">
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1 h-14 rounded-2xl border-slate-200 font-black flex gap-3">
            <Download className="h-5 w-5" /> DOWNLOAD
          </Button>
          <Button variant="outline" className="flex-1 h-14 rounded-2xl border-slate-200 font-black flex gap-3">
            <Mail className="h-5 w-5" /> EMAIL ME
          </Button>
        </div>
        <Button onClick={() => router.push('/dashboard')} className="w-full h-16 rounded-2xl bg-slate-900 text-white font-black tracking-widest uppercase text-xs shadow-xl">
          Return to Hub
        </Button>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-6xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3">
          <h1 className="text-6xl font-headline font-black tracking-tighter">Final Synchronization</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Verify your asset node before locking the transaction.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Item Card */}
            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8">
              <div className="flex items-center gap-8">
                <div className="h-24 w-24 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  {type === 'housing' ? <Bed className="h-12 w-12" /> : <ShoppingBag className="h-12 w-12" />}
                </div>
                <div>
                  <h3 className="text-3xl font-black tracking-tight leading-tight">{name}</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mt-2">{type} synchronization</p>
                </div>
              </div>
            </Card>

            {/* 2. Merit Points & Promo */}
            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-10">
              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-3">
                  <Gift className="h-4 w-4 text-amber-500" /> Merit Synchronization
                </h4>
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
                      <p className="font-black text-xl tracking-tight">Apply {studentData?.pointsBalance || 0} Points</p>
                      <p className="text-xs font-bold text-slate-500">Value: KSh {pointsValue.toLocaleString()}</p>
                    </div>
                  </div>
                  {usePoints && <CheckCircle2 className="h-8 w-8 text-amber-500" />}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-3">
                  <Ticket className="h-4 w-4 text-primary" /> Promo Node
                </h4>
                <div className="flex gap-4">
                  <Input 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter Institutional Code (e.g. VYNESTO2026)" 
                    className="h-16 rounded-[1.5rem] bg-slate-50 border-none shadow-inner font-black px-8"
                  />
                  <Button onClick={handleApplyPromo} className="h-16 px-10 rounded-[1.5rem] bg-slate-900 text-white font-black hover:bg-primary transition-all">
                    APPLY
                  </Button>
                </div>
              </div>
            </Card>

            {/* 3. Payment Method */}
            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Payment Protocol</h4>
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
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Bal: KSh {studentData?.walletBalance?.toLocaleString() || "0"}</p>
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
                      <p className="font-black text-lg tracking-tight">Mobile Payment</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">M-Pesa / Card / Paystack</p>
                    </div>
                  </Label>
                  {paymentMethod === 'mobile' && <CheckCircle2 className="absolute top-6 right-6 h-6 w-6 text-primary" />}
                </div>
              </RadioGroup>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <Card className="rounded-[3.5rem] border-none shadow-2xl bg-white p-12 space-y-12 border-t-[16px] border-primary sticky top-32">
              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm font-bold text-slate-400 uppercase tracking-widest">
                  <span>Base Synchronization</span>
                  <span>KSh {originalAmount.toLocaleString()}</span>
                </div>
                {usePoints && (
                  <div className="flex justify-between items-center text-sm font-black text-amber-500 uppercase tracking-widest">
                    <span>Merit Discount</span>
                    <span>- KSh {pointsValue.toLocaleString()}</span>
                  </div>
                )}
                {isPromoApplied && (
                  <div className="flex justify-between items-center text-sm font-black text-primary uppercase tracking-widest">
                    <span>Promo Applied</span>
                    <span>- KSh {promoDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t pt-8 space-y-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-center">Final Hub Amount</p>
                  <div className="text-6xl font-black tracking-tighter text-slate-900 text-center">KSh {finalAmount.toLocaleString()}</div>
                </div>
              </div>

              <div className="space-y-6">
                <Button 
                  onClick={handlePayment} 
                  disabled={isProcessing}
                  className="w-full h-24 rounded-[2.5rem] bg-primary hover:bg-primary/90 text-white font-black text-2xl shadow-3xl shadow-primary/20 active:scale-95 transition-all flex gap-4 items-center justify-center"
                >
                  {isProcessing ? <Loader2 className="h-10 w-10 animate-spin" /> : <>FINALIZE SYNC <ArrowRight className="h-8 w-8" /></>}
                </Button>
                <div className="flex items-center justify-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" /> Institutional Security Locked
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-[4rem] border-none shadow-3xl">
          <DialogHeader className="hidden">
            <DialogTitle>Smart Receipt</DialogTitle>
          </DialogHeader>
          {receiptData && <SmartReceipt data={receiptData} />}
        </DialogContent>
      </Dialog>
      <Navbar />
    </div>
  );
}

