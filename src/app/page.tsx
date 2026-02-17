
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Search, Zap, MapPin, BookOpen, Briefcase, Flame, Star, 
  ChevronRight, Calendar, Phone, Mail, Globe, Sparkles,
  ShoppingBag, Clock, ShieldCheck, HelpCircle, ArrowUpRight
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi
} from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const PROMOS = [
  { id: 1, title: "Safaricom Student Sync", desc: "Get 20GB for KSh 500. Valid for 30 days.", image: "https://picsum.photos/seed/safaricom/1200/600", color: "bg-green-600" },
  { id: 2, title: "Housing Flash Sale", desc: "Book now and get 15% off your first month's rent.", image: "https://picsum.photos/seed/housepromo/1200/600", color: "bg-primary" },
  { id: 3, title: "Marketplace Drops", desc: "Electronics and Stationery up to 40% off.", image: "https://picsum.photos/seed/shoppromo/1200/600", color: "bg-accent" }
];

export default function LandingPage() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 3000);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
    return () => clearInterval(interval);
  }, [api]);

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      {/* Smart Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="bg-primary text-white w-10 h-10 flex items-center justify-center rounded-xl shadow-md text-xl font-black">V</div>
            <span className="font-headline font-bold text-2xl tracking-tighter hidden sm:block">VYNESTO</span>
          </Link>

          <div className="relative flex-1 max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input 
              placeholder="Search courses, hostels, or products..." 
              className="w-full h-12 pl-12 rounded-full bg-slate-100 border-none focus-visible:ring-primary focus-visible:bg-white transition-all"
            />
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link href="/auth" className="hidden md:block">
              <Button variant="ghost" className="font-bold text-slate-600">Sign In</Button>
            </Link>
            <Link href="/auth">
              <Button className="rounded-full px-6 h-11 font-bold shadow-lg shadow-primary/20">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-16 pb-24">
        {/* Main Smart Carousel */}
        <section className="pt-6 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="hidden lg:block bg-white rounded-3xl p-6 shadow-sm border">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Categories</h3>
              <nav className="space-y-1">
                {[
                  { name: "Academic Hub", icon: <BookOpen />, href: "/wellness" },
                  { name: "Verified Housing", icon: <MapPin />, href: "/housing" },
                  { name: "Gig Network", icon: <Briefcase />, href: "/gigs" },
                  { name: "Marketplace", icon: <ShoppingBag />, href: "/shopping" },
                  { name: "Wellness Center", icon: <Sparkles />, href: "/wellness" }
                ].map((item) => (
                  <Link key={item.name} href={item.href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                    <span className="text-primary group-hover:scale-110 transition-transform">{item.icon}</span>
                    <span className="text-sm font-semibold text-slate-700">{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-3">
              <Carousel setApi={setApi} className="w-full rounded-[2rem] overflow-hidden shadow-xl" opts={{ loop: true }}>
                <CarouselContent>
                  {PROMOS.map((promo) => (
                    <CarouselItem key={promo.id}>
                      <div className={`relative h-[400px] ${promo.color} flex flex-col justify-center p-12 text-white overflow-hidden`}>
                        <div className="max-w-md space-y-4 relative z-10">
                          <Badge className="bg-white/20 text-white border-none backdrop-blur-md">PROMOTED</Badge>
                          <h1 className="text-5xl font-headline font-bold leading-tight">{promo.title}</h1>
                          <p className="text-lg opacity-90 font-medium">{promo.desc}</p>
                          <Button className="h-12 px-8 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-bold">Sync Now</Button>
                        </div>
                        <img src={promo.image} className="absolute inset-0 w-full h-full object-cover opacity-30" alt={promo.title} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </section>

        {/* Market Flash Deals */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
                <Flame className="text-orange-500 h-6 w-6" /> Flash Deals
              </h2>
              <p className="text-slate-500 text-sm font-medium">Limited time offers on campus essentials.</p>
            </div>
            <div className="flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-bold">
              <Clock className="h-4 w-4" /> 04:22:15
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600" }
            ].map((prod, i) => (
              <div key={i} className="bg-white rounded-[2rem] p-4 shadow-sm border hover:shadow-md transition-shadow group">
                <div className="aspect-square relative rounded-2xl overflow-hidden bg-slate-50 mb-4">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
                  <Badge className="absolute top-3 left-3 bg-orange-500 border-none">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{prod.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold text-lg">KSh {prod.price.toLocaleString()}</span>
                    <span className="text-slate-400 text-xs line-through">KSh {prod.old.toLocaleString()}</span>
                  </div>
                  <Button className="w-full rounded-xl h-10 font-bold bg-slate-50 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all">Add to Cart</Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Housing */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-2xl font-headline font-bold">Verified Student Housing</h2>
              <p className="text-slate-500 text-sm font-medium">Safe and vetted accommodation within campus ranges.</p>
            </div>
            <Link href="/housing" className="text-primary font-bold flex items-center gap-1 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { type: "Bedsitter", price: 6500, loc: "500m to Gate", img: "https://picsum.photos/seed/bed1/800/600" },
              { type: "Single Room", price: 3200, loc: "800m to Gate", img: "https://picsum.photos/seed/single1/800/600" },
              { type: "Shared Hostel", price: 4500, loc: "On-Campus", img: "https://picsum.photos/seed/shared1/800/600" },
              { type: "Bedsitter Luxury", price: 7800, loc: "Near Hub", img: "https://picsum.photos/seed/bed2/800/600" }
            ].map((house, i) => (
              <div key={i} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border group cursor-pointer hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={house.img} alt={house.type} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/90 text-primary backdrop-blur-md font-bold flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> VERIFIED
                    </Badge>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="font-bold text-slate-900">{house.type}</h4>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    <MapPin className="h-3 w-3" /> {house.loc}
                  </div>
                  <div className="pt-3 flex justify-between items-center border-t">
                    <span className="text-primary font-black text-lg">KSh {house.price.toLocaleString()}</span>
                    <span className="text-[10px] font-bold text-slate-400">/ MONTH</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Events & Gigs Beautiful Slides */}
        <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-headline font-bold flex items-center gap-2">
              <Zap className="text-primary h-5 w-5" /> Active Student Gigs
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="bg-white rounded-[2.5rem] p-8 h-64 border shadow-sm flex flex-col justify-between group hover:border-primary transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="bg-primary/10 p-3 rounded-2xl text-primary"><Briefcase className="h-6 w-6" /></div>
                        <Badge variant="outline" className="border-primary/20 text-primary font-bold">KSh {2000 + i*500}</Badge>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-lg font-bold">Academic Transcription Support</h4>
                        <p className="text-slate-500 text-sm">Help synthesize lecture notes for the current semester cycle.</p>
                      </div>
                      <Button variant="link" className="p-0 h-auto text-primary font-bold w-fit">Apply Now <ArrowUpRight className="ml-1 h-4 w-4" /></Button>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-headline font-bold flex items-center gap-2">
              <Calendar className="text-accent h-5 w-5" /> Upcoming Events
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-64 rounded-[2.5rem] overflow-hidden shadow-lg group">
                      <img src={`https://picsum.photos/seed/event${i}/800/600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="event" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent p-8 flex flex-col justify-end text-white">
                        <Badge className="w-fit bg-accent mb-2">CAMPUS SUMMIT</Badge>
                        <h4 className="text-xl font-bold">Tech Convergence 2026</h4>
                        <div className="flex items-center gap-3 text-xs font-medium mt-1 opacity-80">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> NOV 24</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> MAIN AUDITORIUM</span>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </section>
      </main>

      {/* Smart Brand Footer */}
      <footer className="bg-white border-t pt-20 pb-12 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/ezra-maina/200/200" className="w-20 h-20 rounded-full border-4 border-slate-50 shadow-lg" alt="CEO" />
                <div>
                  <h4 className="text-slate-900 font-bold text-lg leading-none">Hon. Ezra Maina</h4>
                  <p className="text-primary font-bold text-xs uppercase tracking-widest mt-1">CEO, Vynesto Portal</p>
                </div>
              </div>
              <blockquote className="text-2xl text-slate-600 font-medium leading-relaxed italic">
                "Vynesto is the bridge between your academic struggle and professional triumph. We track every point of your progress to ensure you thrive, not just survive."
              </blockquote>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <h5 className="text-slate-900 font-bold uppercase tracking-widest text-xs">FAQs</h5>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-sm font-bold">How do I redeem my points?</AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-500">
                    Points can be redeemed at a ratio of 10 Points = KSh 1. You can use them for rent payments or shopping checkout.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-sm font-bold">Is my SOS location private?</AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-500">
                    Your location is only broadcast when you trigger an SOS alert to ensure your privacy during normal operations.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="lg:col-span-3 space-y-8">
              <h5 className="text-slate-900 font-bold uppercase tracking-widest text-xs">Connect</h5>
              <div className="space-y-4 text-slate-600 font-medium text-sm">
                <a href="tel:+254104334439" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" /> +254 104 334 439
                </a>
                <a href="tel:+254793408244" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" /> +254 793 408 244
                </a>
                <a href="mailto:info@vynesto.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Mail className="h-4 w-4" /> info@vynesto.com
                </a>
                <Link href="https://about.vynesto.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Globe className="h-4 w-4" /> about.vynesto.com
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-white w-8 h-8 flex items-center justify-center rounded-lg font-black">V</div>
              <span className="text-slate-900 font-bold tracking-tighter uppercase text-sm underline decoration-primary decoration-4">VYNESTO PORTAL 2026</span>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              © 2026 VYNESTO ACADEMIC NETWORK • EMPOWERING SCHOLARS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
