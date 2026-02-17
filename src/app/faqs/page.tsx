
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, MessageCircle, Phone, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function FAQPage() {
  const router = useRouter();
  const faqs = [
    {
      q: "How do I redeem my merit points?",
      a: "Points can be redeemed at a ratio of 10 Points = KSh 1. You can apply these points during the checkout process for rent payments, shopping products, or academic services in the Wallet Hub."
    },
    {
      q: "Is my emergency SOS protocol secure?",
      a: "Yes. When triggered, your precise GPS coordinates are broadcast only to institution security hubs and your pre-registered emergency contacts via disturbing alarm and SMS protocols."
    },
    {
      q: "How does the escrow system work for housing?",
      a: "When booking a hostel, you pay a 20% commitment fee which is held in escrow. This amount is only released to the landlord upon your successful reporting and verification on the reporting date."
    },
    {
      q: "What are the scholar levels (Bronze to Gold)?",
      a: "Scholar levels are earned through academic and portal activity. Bronze (1-30) is free. Silver (31-50) gives zero shopping fees. Diamond (51-80) gives KSh 50 off every purchase. Gold (81-100) is a premium $50 monthly tier with ultimate benefits."
    },
    {
      q: "Can I use M-Pesa for all payments?",
      a: "Absolutely. We support M-Pesa, Bank synchronization, and Wallet-based payments for all hub activities including rent, shopping, and gigs."
    }
  ];

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        <div className="flex items-center gap-4 pt-10">
          <Button variant="ghost" onClick={() => router.back()} className="rounded-xl h-12 w-12 p-0">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-black tracking-tight">Scholar FAQ Center</h1>
            <p className="text-slate-500 font-medium">Everything you need to know about the 2026 Vynesto Ecosystem.</p>
          </div>
        </div>

        <section className="bg-white rounded-[3rem] shadow-2xl border-none p-10">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-slate-100 last:border-0">
                <AccordionTrigger className="text-xl font-bold py-8 text-slate-800 text-left hover:no-underline hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 font-medium leading-relaxed pb-8 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          <div className="bg-white p-8 rounded-[2.5rem] border-none shadow-sm flex flex-col items-center gap-4 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-lg">Call Support</h4>
              <p className="text-sm text-slate-500 font-bold">+254 104 334 439</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border-none shadow-sm flex flex-col items-center gap-4 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-lg">Email Hub</h4>
              <p className="text-sm text-slate-500 font-bold">info@vynesto.com</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border-none shadow-sm flex flex-col items-center gap-4 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-lg">Live Sync</h4>
              <p className="text-sm text-slate-500 font-bold">Available 24/7</p>
            </div>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
