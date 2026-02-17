
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, MessageCircle, Phone, Mail } from "lucide-react";

export default function FAQPage() {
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
        <div className="text-center space-y-4 pt-10">
          <div className="inline-flex items-center justify-center p-6 bg-primary/10 text-primary rounded-[2rem] shadow-sm">
            <HelpCircle className="h-12 w-12" />
          </div>
          <h1 className="text-4xl font-headline font-black">Scholar FAQ Center</h1>
          <p className="text-slate-500 font-medium">Everything you need to know about the 2026 Vynesto Ecosystem.</p>
        </div>

        <section className="bg-white rounded-[2.5rem] shadow-sm border p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-slate-100">
                <AccordionTrigger className="text-lg font-bold py-6 text-slate-800 text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 font-medium leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border shadow-sm flex flex-col items-center gap-3 text-center">
            <Phone className="h-6 w-6 text-primary" />
            <h4 className="font-bold">Call Support</h4>
            <p className="text-xs text-slate-500 font-medium">+254 104 334 439</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border shadow-sm flex flex-col items-center gap-3 text-center">
            <Mail className="h-6 w-6 text-accent" />
            <h4 className="font-bold">Email Hub</h4>
            <p className="text-xs text-slate-500 font-medium">info@vynesto.com</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border shadow-sm flex flex-col items-center gap-3 text-center">
            <MessageCircle className="h-6 w-6 text-emerald-500" />
            <h4 className="font-bold">Live Sync</h4>
            <p className="text-xs text-slate-500 font-medium">Available 24/7 in Hub</p>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
