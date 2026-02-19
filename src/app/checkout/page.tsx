
"use client";

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, ShoppingBag, Bed, ArrowRight, ShieldCheck, Receipt, MapPin, Loader2 } from 'lucide-react';
import { initializePaystackPayment } from '@/services/paystack-service';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection, addDoc, updateDoc, increment } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const type = searchParams.get('type'); // 'housing' or 'shopping'
  const itemId = searchParams.get('id');
  const amount = Number(searchParams.get('amount') || 0);
  const name = searchParams.get('name') || "Academic Synchronization";

  const [isProcessing, setIsProcessing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const studentRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );

  const handlePayment = () => {
    if (!user?.email) {
      toast({ title: "Auth Required", description: "Please sync your scholar identity.", variant: "destructive" });
      router.push('/auth');
      return;
    }

    if (amount <= 0) {
      toast({ title: "Invalid Amount", description: "Synchronization hub requires a valid value.", variant: "destructive" });
      return;
    }

    setIsProcessing(true);
    initializePaystackPayment({
      email: user.email,
      amount: amount,
      metadata: { type, itemId, scholarId: user.uid },
      onSuccess: async (reference) => {
        try {
          const receipt = {
            id: reference,
            scholarId: user.uid,
            scholarName: user.displayName || "Scholar",
            type: type,
            itemName: name,
            amount: amount,
            date: new Date().toISOString(),
            reference: reference,
            message: "Your academic progress is our priority. This transaction brings you one step closer to complete synchronization. Keep thriving, scholar. - CEO Hon. Ezra Maina"
          };
          
          await setDoc(doc(db, "receipts", reference), receipt);
          
          if (type === 'housing') {
            await addDoc(collection(db, "bookings"), {
              scholarId: user.uid,
              propertyId: itemId,
              status: 'escrow_locked',
              amountPaid: amount,
              reference: reference,
              createdAt: serverTimestamp()
            });
          }

          // Reward scholar with merit points for transactions (1 point per 100 KES)
          if (studentRef) {
            await updateDoc(studentRef, {
              pointsBalance: increment(Math.floor(amount / 100)),
              updatedAt: new Date().toISOString()
            });
          }

          setReceiptData(receipt);
          setShowReceipt(true);
          toast({ title: "Sync Successful", description: "Payment verified. Receipt generated." });
        } catch (error) {
          console.error(error);
          toast({ title: "Sync Failure", description: "Payment recorded but receipt failed. Contact hub support.", variant: "destructive" });
        } finally {
          setIsProcessing(false);
        }
      },
      onClose: () => {
        setIsProcessing(false);
        toast({ title: "Sync Cancelled", description: "The payment hub was closed." });
      }
    });
  };

  const SmartReceipt = ({ data }: { data: any }) => (
    <div className="p-10 space-y-10 bg-white font-body relative overflow-hidden">
      <div className="absolute top-0 left-0 w-3 bg-primary h-full" />
      <div className="flex justify-between items-start border-b border-slate-100 pb-8">
        <div className="space-y-2">
          <h3 className="font-headline font-black text-primary text-4xl tracking-tighter">VYNESTO</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Official Smart Receipt v2.6</p>
        </div>
        <div className="text-right space-y-2">
          <p className="text-xs font-black text-slate-900 uppercase tracking-widest">REF: {data.reference}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(data.date).toLocaleDateString()}</p>
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Synchronization Item</p>
            <h4 className="text-2xl font-black text-slate-900 tracking-tight">{data.itemName}</h4>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 border-none font-black text-[10px] h-8 px-6 uppercase tracking-widest">SECURE SYNC</Badge>
        </div>

        <div className="bg-slate-50 p-8 rounded-[2rem] space-y-6 shadow-inner">
          <div className="flex justify-between text-sm font-bold text-slate-600">
            <span>Base Synchronization Fee</span>
            <span>KSh {data.amount.toLocaleString()}.00</span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-6 text-3xl font-headline font-black text-slate-900">
            <span>Total Value</span>
            <span>KSh {data.amount.toLocaleString()}.00</span>
          </div>
        </div>

        <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 space-y-4 shadow-sm">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Message from CEO Hon. Ezra Maina</p>
          <p className="text-sm text-slate-700 leading-relaxed italic font-medium">
            "{data.message}"
          </p>
        </div>
      </div>
      
      <div className="flex flex-col items-center gap-6 pt-10 text-center">
        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
          <ShieldCheck className="h-5 w-5 text-emerald-500" /> Authorized Vynesto Global Security Core
        </div>
        <Button onClick={() => router.push('/dashboard')} className="w-full h-16 rounded-2xl bg-slate-900 text-white font-black tracking-widest uppercase text-xs shadow-xl">
          Return to Scholar Dashboard
        </Button>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-10">
        <div className="pt-10 space-y-3">
          <h1 className="text-5xl font-headline font-black tracking-tighter">Final Synchronization</h1>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Confirm your session details before initializing payment protocol.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <Card className="rounded-[3rem] border-none shadow-sm bg-white p-10 space-y-8">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 rounded-[1.5rem] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  {type === 'housing' ? <Bed className="h-10 w-10" /> : <ShoppingBag className="h-10 w-10" />}
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">{name}</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mt-1">{type} synchronization</p>
                </div>
              </div>
              <div className="space-y-6 border-t border-slate-100 pt-8">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Scholar ID</span>
                  <span className="font-mono text-sm font-black bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">{user?.uid.substring(0, 16).toUpperCase()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Portal Fee</span>
                  <span className="font-black text-emerald-500 bg-emerald-50 px-4 py-1.5 rounded-xl uppercase text-[10px] tracking-widest">WAIVED</span>
                </div>
              </div>
            </Card>

            <Card className="rounded-[3rem] border-none shadow-2xl bg-slate-900 text-white p-10 relative overflow-hidden group">
              <div className="relative z-10 flex justify-between items-center mb-8">
                <div className="space-y-2">
                  <h4 className="font-black uppercase text-[10px] tracking-[0.4em] opacity-60">Payment Protocol</h4>
                  <p className="text-2xl font-bold tracking-tight">Secure Payment Integration</p>
                </div>
                <CreditCard className="h-10 w-10 text-primary animate-pulse" />
              </div>
              <p className="text-sm opacity-60 font-bold leading-relaxed tracking-tight">Payments are synchronized via Paystack. Your housing commitment or product total will be processed immediately through encrypted channels.</p>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <Card className="rounded-[3.5rem] border-none shadow-2xl bg-white p-10 space-y-10 border-t-[12px] border-primary flex flex-col items-center">
              <div className="space-y-3 text-center w-full">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Total Amount Due</p>
                <div className="text-5xl font-black tracking-tighter text-slate-900">KSh {amount.toLocaleString()}</div>
              </div>
              <div className="space-y-6 w-full">
                <Button 
                  onClick={handlePayment} 
                  disabled={isProcessing}
                  className="w-full h-20 rounded-[2rem] bg-primary hover:bg-primary/90 text-white font-black text-xl shadow-2xl shadow-primary/20 active:scale-95 transition-all flex gap-4 items-center justify-center"
                >
                  {isProcessing ? <Loader2 className="h-8 w-8 animate-spin" /> : "PAY NOW"} <ArrowRight className="h-8 w-8" />
                </Button>
                <div className="flex items-center justify-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" /> 256-bit Secure Sync
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-xl p-0 overflow-hidden rounded-[3rem] border-none">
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
