
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { 
  Zap, MapPin, BookOpen, Briefcase, Flame, Star, 
  ChevronRight, Calendar, Phone, Mail, Globe, Sparkles,
  ShoppingBag, Clock, ShieldCheck, ArrowUpRight, GraduationCap
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi
} from '@/components/ui/carousel';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const PROMOS = [
  { id: 1, title: "Safaricom Student Sync", desc: "Get 20GB for KSh 500. Valid for 30 days.", image: "https://picsum.photos/seed/safaricom2026/1200/600", color: "bg-green-600" },
  { id: 2, title: "Housing Flash Sale", desc: "Book now and get 15% off your first month's rent.", image: "https://picsum.photos/seed/bedsitter1/1200/600", color: "bg-primary" },
  { id: 3, title: "Marketplace Drops", desc: "Electronics and Stationery up to 40% off.", image: "https://picsum.photos/seed/shoppromo/1200/600", color: "bg-accent" }
];

const COURSES = [
  { id: 1, title: "Modern Software Architecture", instructor: "Dr. Elena Vance", category: "Tech", img: "https://picsum.photos/seed/c1/400/250" },
  { id: 2, title: "Financial Literacy for Scholars", instructor: "Mark Mwangi", category: "Finance", img: "https://picsum.photos/seed/c2/400/250" },
  { id: 3, title: "Visual Branding 101", instructor: "Sarah Art", category: "Design", img: "https://picsum.photos/seed/c3/400/250" },
  { id: 4, title: "Introduction to AI & Ethics", instructor: "Dr. James Bond", category: "AI", img: "https://picsum.photos/seed/c4/400/250" },
  { id: 5, title: "Public Speaking Mastery", instructor: "Alice Speak", category: "Soft Skills", img: "https://picsum.photos/seed/c5/400/250" },
  { id: 6, title: "Data Structures & Algorithms", instructor: "Code Master", category: "Computer Science", img: "https://picsum.photos/seed/c6/400/250" },
  { id: 7, title: "Creative Writing Workshop", instructor: "Poet J", category: "Arts", img: "https://picsum.photos/seed/c7/400/250" },
  { id: 8, title: "Entrepreneurship Hub", instructor: "Biz Guru", category: "Business", img: "https://picsum.photos/seed/c8/400/250" },
  { id: 9, title: "Digital Marketing Strategy", instructor: "Ad Ninja", category: "Marketing", img: "https://picsum.photos/seed/c9/400/250" },
  { id: 10, title: "Sustainable Engineering", instructor: "Eng. Green", category: "Science", img: "https://picsum.photos/seed/c10/400/250" },
];

export default function LandingPage() {
  const [promoApi, setPromoApi] = useState<CarouselApi>();
  const [courseApi, setCourseApi] = useState<CarouselApi>();
  const [timeLeft, setTimeLeft] = useState({ d: 1, h: 4, m: 22, s: 15 });

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        if (prev.d > 0) return { ...prev, d: prev.d - 1, h: 23, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-slide logic for promos
  useEffect(() => {
    if (!promoApi) return;
    const interval = setInterval(() => {
      promoApi.scrollNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [promoApi]);

  // Auto-slide logic for courses
  useEffect(() => {
    if (!courseApi) return;
    const interval = setInterval(() => {
      courseApi.scrollNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [courseApi]);

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Header />

      <main className="flex-1 space-y-16 pb-24">
        {/* Main Smart Carousel */}
        <section className="pt-6 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="hidden lg:block bg-white rounded-3xl p-6 shadow-sm border">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Navigation</h3>
              <nav className="space-y-1">
                {[
                  { name: "Vynesto Academy", icon: <GraduationCap />, href: "/wellness" },
                  { name: "Verified Housing", icon: <MapPin />, href: "/housing" },
                  { name: "Scholar Gigs", icon: <Briefcase />, href: "/gigs" },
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
              <Carousel setApi={setPromoApi} className="w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white" opts={{ loop: true }}>
                <CarouselContent>
                  {PROMOS.map((promo) => (
                    <CarouselItem key={promo.id}>
                      <div className={`relative h-[450px] ${promo.color} flex flex-col justify-center p-12 text-white overflow-hidden group`}>
                        <div className="max-w-md space-y-4 relative z-10 transition-transform duration-500 group-hover:translate-x-2">
                          <Badge className="bg-white/20 text-white border-none backdrop-blur-md px-4 py-1">OFFICIAL 2026 PROMO</Badge>
                          <h1 className="text-5xl font-headline font-black leading-tight">{promo.title}</h1>
                          <p className="text-lg opacity-90 font-medium">{promo.desc}</p>
                          <Button className="h-14 px-10 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-black shadow-xl">CLAIM NOW</Button>
                        </div>
                        <img src={promo.image} className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105 group-hover:scale-100 transition-transform duration-700" alt={promo.title} />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 to-transparent" />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </section>

        {/* Sliding Courses - 10 Courses */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-3xl font-headline font-black">Featured Academy Courses</h2>
              <p className="text-slate-500 text-sm font-medium">Learn from the best. Earn certificates. Sync your future.</p>
            </div>
          </div>
          <Carousel setApi={setCourseApi} className="w-full" opts={{ loop: true, align: 'start' }}>
            <CarouselContent className="-ml-4">
              {COURSES.map((course) => (
                <CarouselItem key={course.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4">
                  <div className="bg-white rounded-[2rem] overflow-hidden shadow-md border group cursor-pointer hover:shadow-xl transition-all">
                    <img src={course.img} alt={course.title} className="w-full aspect-video object-cover group-hover:scale-105 transition-transform" />
                    <div className="p-5 space-y-2">
                      <Badge variant="outline" className="text-[10px] uppercase">{course.category}</Badge>
                      <h4 className="font-bold text-slate-900 leading-tight h-10 line-clamp-2">{course.title}</h4>
                      <p className="text-xs text-slate-500">By {course.instructor}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-6" />
            <CarouselNext className="hidden md:flex -right-6" />
          </Carousel>
        </section>

        {/* Market Flash Deals */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-3xl font-headline font-black flex items-center gap-3">
                <Flame className="text-orange-500 h-8 w-8 animate-bounce" /> Flash Deals
              </h2>
              <p className="text-slate-500 text-sm font-medium">Limited time offers on campus essentials.</p>
            </div>
            <div className="flex items-center gap-3 bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-mono font-black shadow-lg">
              <Clock className="h-5 w-5 text-accent" /> 
              <span>{timeLeft.d}d {timeLeft.h}h {timeLeft.m}m {timeLeft.s}s</span>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600" }
            ].map((prod, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-5 shadow-lg border border-slate-100 hover:shadow-2xl transition-all group hover:-translate-y-2">
                <div className="aspect-square relative rounded-3xl overflow-hidden bg-slate-50 mb-4">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <Badge className="absolute top-4 left-4 bg-orange-500 border-none px-3 font-black">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <div className="space-y-3">
                  <h4 className="font-black text-slate-800 text-sm line-clamp-1">{prod.name}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-primary font-black text-xl">KSh {prod.price.toLocaleString()}</span>
                    <span className="text-slate-400 text-xs line-through font-bold">KSh {prod.old.toLocaleString()}</span>
                  </div>
                  <Link href="/shopping">
                    <Button className="w-full rounded-2xl h-12 font-black bg-slate-900 text-white hover:bg-primary transition-all shadow-md">VIEW DEAL</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Housing */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-3xl font-headline font-black">Verified Student Housing</h2>
              <p className="text-slate-500 text-sm font-medium">Safe and vetted accommodation within campus ranges.</p>
            </div>
            <Link href="/housing" className="text-primary font-black flex items-center gap-1 hover:underline group">
              Explore All <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { type: "Bedsitter", price: 6500, loc: "500m to Gate", img: "https://picsum.photos/seed/bed1/800/600" },
              { type: "Single Room", price: 3200, loc: "800m to Gate", img: "https://picsum.photos/seed/single1/800/600" },
              { type: "Shared Hostel", price: 4500, loc: "On-Campus", img: "https://picsum.photos/seed/shared1/800/600" },
              { type: "Bedsitter Luxury", price: 7800, loc: "Near Hub", img: "https://picsum.photos/seed/bed2/800/600" }
            ].map((house, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-100 group cursor-pointer hover:shadow-2xl transition-all">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={house.img} alt={house.type} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/95 text-primary backdrop-blur-md font-black flex items-center gap-1 px-3 py-1 shadow-sm">
                      <ShieldCheck className="h-3.5 w-3.5" /> VERIFIED
                    </Badge>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <h4 className="font-black text-slate-900 text-lg leading-tight">{house.type}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 font-black uppercase tracking-widest">
                    <MapPin className="h-3.5 w-3.5 text-primary" /> {house.loc}
                  </div>
                  <div className="pt-4 flex justify-between items-center border-t border-slate-50">
                    <span className="text-primary font-black text-2xl tracking-tighter">KSh {house.price.toLocaleString()}</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase">/ Month</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Scholar Gigs Beautiful Slides */}
        <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-headline font-black flex items-center gap-3">
              <Zap className="text-primary h-6 w-6" /> Live Scholar Gigs
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[
                  { title: "Transcription Support", company: "UoN Digital Hub", type: "Attachment", amount: "12,000", desc: "Support transcription for 2026 lecture cycles." },
                  { title: "Social Media Intern", company: "Market Sync", type: "Internship", amount: "15,000", desc: "Manage synchronization of social accounts." },
                  { title: "Technical Tutor", company: "Vynesto Academy", type: "GIG", amount: "5,000", desc: "Tutor students on algorithm synchronization." }
                ].map((gig, i) => (
                  <CarouselItem key={i}>
                    <div className="bg-white rounded-[3rem] p-10 h-80 border-2 border-slate-50 shadow-xl flex flex-col justify-between group hover:border-primary transition-colors relative overflow-hidden">
                      <div className="flex justify-between items-start relative z-10">
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-primary uppercase tracking-widest">{gig.company}</p>
                          <Badge className="bg-primary/10 text-primary border-none px-3">{gig.type}</Badge>
                        </div>
                        <Badge className="bg-slate-900 text-white font-black px-4 py-1.5 rounded-xl">KSh {gig.amount}</Badge>
                      </div>
                      <div className="space-y-2 relative z-10">
                        <h4 className="text-xl font-black text-slate-900 leading-tight">{gig.title}</h4>
                        <p className="text-slate-500 text-sm font-medium">{gig.desc}</p>
                      </div>
                      <Link href="/gigs" className="relative z-10">
                        <Button variant="outline" className="rounded-xl font-bold hover:bg-primary hover:text-white transition-all">APPLY FOR SYNC</Button>
                      </Link>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-16 translate-x-16" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-headline font-black flex items-center gap-3">
              <Calendar className="text-accent h-6 w-6" /> Campus Events 2026
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-80 rounded-[3rem] overflow-hidden shadow-2xl group border-4 border-white">
                      <img src={`https://picsum.photos/seed/event2026_${i}/800/600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="event" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/40 to-transparent p-10 flex flex-col justify-end text-white">
                        <Badge className="w-fit bg-accent text-slate-900 font-black px-4 py-1.5 mb-3">CAMPUS SUMMIT</Badge>
                        <h4 className="text-2xl font-black tracking-tight leading-none">Vynesto Academic Convergence</h4>
                        <div className="flex items-center gap-4 text-xs font-black mt-3 opacity-90 tracking-widest uppercase">
                          <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> NOV 24</span>
                          <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> AUDITORIUM</span>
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
      <footer className="bg-slate-900 text-white pt-24 pb-12 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <img src="https://picsum.photos/seed/cityfooter/1920/1080" className="w-full h-full object-cover grayscale" alt="footer-bg" />
        </div>
        
        <div className="max-w-7xl mx-auto space-y-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-10">
              <div className="flex items-center gap-5">
                <img src="https://picsum.photos/seed/ezra-maina/200/200" className="w-24 h-24 rounded-3xl border-4 border-white shadow-2xl object-cover" alt="CEO" />
                <div>
                  <h4 className="text-white font-black text-2xl leading-none">Hon. Ezra Maina</h4>
                  <p className="text-primary font-black text-xs uppercase tracking-[0.2em] mt-2">CEO, Vynesto Portal</p>
                </div>
              </div>
              <blockquote className="text-3xl text-slate-100 font-bold leading-tight tracking-tight italic">
                "Vynesto is the bridge between your academic struggle and professional triumph. We track every aspect of your progress to ensure you thrive in 2026."
              </blockquote>
            </div>

            <div className="lg:col-span-4 space-y-10">
              <h5 className="text-white font-black uppercase tracking-[0.3em] text-[10px] opacity-60">Scholar Intelligence</h5>
              <div className="flex flex-col gap-6">
                <Link href="/faqs" className="text-xl font-black hover:text-primary transition-colors flex items-center justify-between group">
                  Common Questions <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
                <Link href="https://about.vynesto.com" target="_blank" className="text-xl font-black hover:text-primary transition-colors flex items-center justify-between group">
                  Support Vynesto <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-10">
              <h5 className="text-white font-black uppercase tracking-[0.3em] text-[10px] opacity-60">Connect With Hub</h5>
              <div className="space-y-6 text-slate-300 font-black text-sm">
                <a href="tel:+254104334439" className="flex items-center gap-4 hover:text-primary transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors"><Phone className="h-5 w-5" /></div>
                  +254 104 334 439
                </a>
                <a href="tel:+254793408244" className="flex items-center gap-4 hover:text-primary transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors"><Phone className="h-5 w-5" /></div>
                  +254 793 408 244
                </a>
                <a href="mailto:info@vynesto.com" className="flex items-center gap-4 hover:text-primary transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors"><Mail className="h-5 w-5" /></div>
                  info@vynesto.com
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-16 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="bg-primary text-white w-10 h-10 flex items-center justify-center rounded-xl font-black text-xl shadow-lg">V</div>
              <span className="text-white font-black tracking-tighter uppercase text-lg underline decoration-primary decoration-4 underline-offset-8">VYNESTO PORTAL 2026</span>
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">
              © 2026 VYNESTO ACADEMIC NETWORK • SCHOLAR SYNCHRONIZATION
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
