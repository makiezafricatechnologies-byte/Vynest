
"use client";

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, ShoppingBag, Bed, ArrowRight, ShieldCheck, CheckCircle2, Receipt, MapPin } from 'lucide-react';
import { initializePaystackPayment } from '@/services/paystack-service';
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection, addDoc } from 'firebase/firestore';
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
  const name = searchParams.get('name') || "Item Sync";

  const [isProcessing, setIsProcessing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const handlePayment = () => {
    if (!user?.email) {
      toast({ title: "Authentication Required", description: "Please sign in to complete checkout.", variant: "destructive" });
      router.push('/auth');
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
            message: "Your academic progress is our priority. This transaction brings you one step closer to synchronization. Keep thriving, scholar. - CEO Hon. Ezra Maina"
          };
          
          await setDoc(doc(db, "receipts", reference), receipt);
          
          // If it's a booking, update the bookings collection too
          if (type === 'housing') {
            await addDoc(collection(db, "bookings"), {
              scholarId: user.uid,
              propertyId: itemId,
              status: 'pending_verification',
              amountPaid: amount,
              reference: reference,
              createdAt: serverTimestamp()
            });
          }

          setReceiptData(receipt);
          setShowReceipt(true);
          toast({ title: "Payment Successful", description: "Your receipt has been generated." });
        } catch (error) {
          console.error(error);
          toast({ title: "Sync Error", description: "Payment recorded but receipt failed to save.", variant: "destructive" });
        } finally {
          setIsProcessing(false);
        }
      },
      onClose: () => {
        setIsProcessing(false);
        toast({ title: "Payment Cancelled", description: "You closed the payment hub." });
      }
    });
  };

  const SmartReceipt = ({ data }: { data: any }) => (
    <div className="p-8 space-y-8 bg-white font-body relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 bg-primary h-full" />
      <div className="flex justify-between items-start border-b pb-6">
        <div className="space-y-1">
          <h3 className="font-headline font-black text-primary text-3xl tracking-tighter">VYNESTO</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Smart Receipt v2.6</p>
        </div>
        <div className="text-right space-y-1">
          <p className="text-xs font-black text-slate-900">REF: {data.reference}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(data.date).toLocaleDateString()}</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Synchronization For</p>
            <h4 className="text-xl font-black text-slate-800">{data.itemName}</h4>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 border-none font-black text-[10px] h-6 px-4">STATUS: SECURE</Badge>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-medium">Base Amount</span>
            <span className="font-bold">KSh {data.amount.toLocaleString()}.00</span>
          </div>
          <div className="flex justify-between border-t pt-4 text-2xl font-headline font-black text-slate-900">
            <span>Total Sync</span>
            <span>KSh {data.amount.toLocaleString()}.00</span>
          </div>
        </div>

        <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 space-y-3">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Message from CEO Hon. Ezra Maina</p>
          <p className="text-xs text-slate-600 leading-relaxed italic font-medium">
            "{data.message}"
          </p>
        </div>
      </div>
      
      <div className="flex flex-col items-center gap-4 pt-8 text-center">
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
          <ShieldCheck className="h-4 w-4 text-emerald-500" /> Authorized Vynesto Security Core
        </div>
        <Button onClick={() => router.push('/dashboard')} className="w-full h-12 rounded-xl bg-slate-900 font-bold">
          Return to Hub
        </Button>
      </div>
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-3xl mx-auto p-6 space-y-8">
        <div className="pt-6 space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tight">Sync Checkout</h1>
          <p className="text-slate-500 font-medium">Review your synchronization details before finalizing payment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="rounded-[2rem] border-none shadow-sm bg-white p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  {type === 'housing' ? <Bed className="h-7 w-7" /> : <ShoppingBag className="h-7 w-7" />}
                </div>
                <div>
                  <h3 className="text-xl font-black">{name}</h3>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{type} Sync</p>
                </div>
              </div>
              <div className="space-y-4 border-t pt-6">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Scholar ID</span>
                  <span className="font-mono text-sm font-bold">{user?.uid.substring(0, 12)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Processing Fee</span>
                  <span className="font-bold text-emerald-500">FREE</span>
                </div>
              </div>
            </Card>

            <Card className="rounded-[2rem] border-none shadow-sm bg-slate-900 text-white p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="space-y-1">
                  <h4 className="font-black uppercase text-[10px] tracking-widest opacity-60">Payment Protocol</h4>
                  <p className="text-lg font-bold">M-Pesa / Card Integration</p>
                </div>
                <CreditCard className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm opacity-60 font-medium leading-relaxed">Payments are processed securely via Paystack. Your 20% commitment for housing or full product amount will be synchronized immediately.</p>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white p-8 space-y-8 border-t-8 border-primary">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Amount Due</p>
                <div className="text-4xl font-black tracking-tighter text-slate-900">KSh {amount.toLocaleString()}</div>
              </div>
              <div className="space-y-4">
                <Button 
                  onClick={handlePayment} 
                  disabled={isProcessing}
                  className="w-full h-16 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black text-lg shadow-xl shadow-primary/20 active:scale-95 transition-all"
                >
                  {isProcessing ? "Processing..." : "Pay Now"} <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
                <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase">
                  <ShieldCheck className="h-4 w-4" /> 256-bit Secure Sync
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-[2.5rem] border-none">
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
