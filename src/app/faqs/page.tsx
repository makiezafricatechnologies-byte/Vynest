
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageCircle, Phone, Mail, ArrowLeft, ShieldCheck, CreditCard, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function FAQPage() {
  const router = useRouter();
  const faqs = [
    {
      q: "How do I redeem my merit points?",
      icon: <CreditCard className="h-5 w-5" />,
      a: "Points are redeemed at a 10:1 ratio (10 Points = KSh 1). You can apply them during checkout for rent or products in your Wallet."
    },
    {
      q: "Is the SOS protocol secure?",
      icon: <ShieldCheck className="h-5 w-5" />,
      a: "Yes. Triggering SOS broadcasts your GPS location to institution security and emergency contacts via encrypted alert nodes."
    },
    {
      q: "How does housing escrow work?",
      icon: <Home className="h-5 w-5" />,
      a: "Bookings require a 20% commitment fee held in escrow. This is only released to the landlord once you report to the residence."
    },
    {
      q: "What are the Scholar Levels?",
      icon: <ShieldCheck className="h-5 w-5" />,
      a: "Levels range from Bronze to Gold based on portal activity. Higher levels unlock zero shopping fees and exclusive high-value gigs."
    },
    {
      q: "Which payment methods are supported?",
      icon: <CreditCard className="h-5 w-5" />,
      a: "We support M-Pesa, card payments via Paystack, and internal Vynesto wallet balances."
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
            <h1 className="text-4xl font-headline font-black tracking-tight">Portal FAQs</h1>
            <p className="text-slate-500 font-medium">Everything you need to know about the 2026 Vynesto Ecosystem.</p>
          </div>
        </div>

        <section className="bg-white rounded-[2.5rem] shadow-2xl border-none p-8 md:p-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-slate-100 last:border-0">
                <AccordionTrigger className="text-xl font-bold py-8 text-slate-800 text-left hover:no-underline hover:text-primary transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-50 rounded-lg text-primary">{faq.icon}</div>
                    {faq.q}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 font-medium leading-relaxed pb-8 text-base pl-14">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          <div className="bg-white p-8 rounded-[2rem] border-none shadow-sm flex flex-col items-center gap-4 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-lg">Call Support</h4>
              <p className="text-sm text-slate-500 font-bold">+254 104 334 439</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border-none shadow-sm flex flex-col items-center gap-4 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-lg">Email Hub</h4>
              <p className="text-sm text-slate-500 font-bold">info@vynesto.com</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border-none shadow-sm flex flex-col items-center gap-4 text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-lg">Live Chat</h4>
              <p className="text-sm text-slate-500 font-bold">Available 24/7</p>
            </div>
          </div>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
