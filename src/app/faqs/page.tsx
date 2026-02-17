"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageCircle, Phone, Mail, ArrowLeft, ShieldCheck, CreditCard, Home, Zap, HeartPulse, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function FAQPage() {
  const router = useRouter();
  const faqs = [
    {
      q: "How do I redeem my merit points?",
      icon: <CreditCard className="h-5 w-5" />,
      a: "Points are redeemed at a 10:1 ratio (10 Points = KSh 1). You can apply them during checkout for rent or marketplace products in your Wallet synchronization."
    },
    {
      q: "Is the SOS protocol secure?",
      icon: <ShieldCheck className="h-5 w-5" />,
      a: "Yes. Triggering SOS broadcasts your GPS location to institution security and emergency contacts via encrypted high-priority audio alert nodes."
    },
    {
      q: "How does housing escrow work?",
      icon: <Home className="h-5 w-5" />,
      a: "Bookings require a 20% commitment fee held in escrow. This is only released to the landlord once you report to the residence and synchronize your arrival."
    },
    {
      q: "What are the Scholar Levels?",
      icon: <GraduationCap className="h-5 w-5" />,
      a: "Levels range from Bronze to Gold based on portal activity. Higher levels unlock zero shopping fees and exclusive high-value gigs for verified scholars."
    },
    {
      q: "Which payment methods are supported?",
      icon: <Zap className="h-5 w-5" />,
      a: "We support M-Pesa, card payments via Paystack, and internal Vynesto scholar wallet balances for all ecosystem synchronization."
    },
    {
      q: "How do I access telemedicine services?",
      icon: <HeartPulse className="h-5 w-5" />,
      a: "Verified scholars can access the Wellness Hub to talk to doctors or mental health professionals directly via synchronized chat nodes."
    }
  ];

  return (
    <div className="pb-24 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-5xl mx-auto p-6 space-y-16">
        <div className="flex items-center gap-6 pt-12">
          <Button variant="ghost" onClick={() => router.back()} className="rounded-2xl h-14 w-14 p-0 bg-white shadow-sm border border-slate-100 hover:bg-primary hover:text-white transition-all">
            <ArrowLeft className="h-7 w-7" />
          </Button>
          <div className="space-y-1">
            <h1 className="text-5xl font-headline font-black tracking-tighter">Scholar FAQs</h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Everything you need to know about the 2026 Ecosystem.</p>
          </div>
        </div>

        <section className="bg-white rounded-[3.5rem] shadow-2xl border-none p-10 md:p-16">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-slate-100 last:border-0">
                <AccordionTrigger className="text-2xl font-black py-10 text-slate-800 text-left hover:no-underline hover:text-primary transition-colors tracking-tight">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-slate-50 rounded-2xl text-primary shadow-inner">{faq.icon}</div>
                    {faq.q}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 font-bold leading-relaxed pb-10 text-lg pl-24">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-20">
          <div className="bg-white p-10 rounded-[2.5rem] border-none shadow-sm flex flex-col items-center gap-6 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-20 h-20 bg-primary/5 text-primary rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <Phone className="h-10 w-10" />
            </div>
            <div className="space-y-2">
              <h4 className="font-black text-xl tracking-tight">Call Support</h4>
              <p className="text-sm text-slate-400 font-black uppercase tracking-widest">+254 104 334 439</p>
            </div>
          </div>
          <div className="bg-white p-10 rounded-[2.5rem] border-none shadow-sm flex flex-col items-center gap-6 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <Mail className="h-10 w-10" />
            </div>
            <div className="space-y-2">
              <h4 className="font-black text-xl tracking-tight">Email Hub</h4>
              <p className="text-sm text-slate-400 font-black uppercase tracking-widest">info@vynesto.com</p>
            </div>
          </div>
          <div className="bg-white p-10 rounded-[2.5rem] border-none shadow-sm flex flex-col items-center gap-6 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <MessageCircle className="h-10 w-10" />
            </div>
            <div className="space-y-2">
              <h4 className="font-black text-xl tracking-tight">Live Chat Hub</h4>
              <p className="text-sm text-slate-400 font-black uppercase tracking-widest">Available 24/7</p>
            </div>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
