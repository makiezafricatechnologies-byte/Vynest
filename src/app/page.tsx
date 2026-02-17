"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { 
  Zap, MapPin, Briefcase, Flame, Star, 
  ArrowRight, Clock, ShieldCheck, ArrowUpRight,
  Phone, Mail, CheckCircle2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, CarouselContent, CarouselItem, type CarouselApi
} from '@/components/ui/carousel';
import { useUser } from '@/firebase';

const COURSES = [
  { id: 1, title: "Modern Software Architecture", instructor: "Dr. Elena Vance", category: "Tech", img: "https://picsum.photos/seed/c1/1200/400" },
  { id: 2, title: "Financial Literacy 2026", instructor: "Mark Mwangi", category: "Finance", img: "https://picsum.photos/seed/c2/1200/400" },
  { id: 3, title: "Visual Branding Hub", instructor: "Sarah Art", category: "Design", img: "https://picsum.photos/seed/c3/1200/400" },
  { id: 4, title: "AI & Ethics Masterclass", instructor: "Dr. James Bond", category: "AI", img: "https://picsum.photos/seed/c4/1200/400" },
  { id: 5, title: "Public Speaking Mastery", instructor: "Alice Speak", category: "Soft Skills", img: "https://picsum.photos/seed/c5/1200/400" },
  { id: 6, title: "Data Structures Sync", instructor: "Code Master", category: "CompSci", img: "https://picsum.photos/seed/c6/1200/400" },
  { id: 7, title: "Creative Writing Lab", instructor: "Poet J", category: "Arts", img: "https://picsum.photos/seed/c7/1200/400" },
  { id: 8, title: "Entrepreneurship Hub", instructor: "Biz Guru", category: "Business", img: "https://picsum.photos/seed/c8/1200/400" },
  { id: 9, title: "Digital Marketing Node", instructor: "Ad Ninja", category: "Marketing", img: "https://picsum.photos/seed/c9/1200/400" },
  { id: 10, title: "Sustainable Engineering", instructor: "Eng. Green", category: "Science", img: "https://picsum.photos/seed/c10/1200/400" },
];

export default function LandingPage() {
  const [courseApi, setCourseApi] = useState<CarouselApi>();
  const [timeLeft, setTimeLeft] = useState({ d: 1, h: 4, m: 22, s: 15 });
  const { user } = useUser();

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

  useEffect(() => {
    if (!courseApi) return;
    const interval = setInterval(() => {
      courseApi.scrollNext();
    }, 2000); 
    return () => clearInterval(interval);
  }, [courseApi]);

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFD] font-body">
      <Header />

      <main className="flex-1 space-y-16 pb-24">
        {/* Full-width Rectangular Course Slider */}
        <section className="w-full">
          <Carousel setApi={setCourseApi} className="w-full" opts={{ loop: true }}>
            <CarouselContent className="ml-0">
              {COURSES.map((course) => (
                <CarouselItem key={course.id} className="pl-0">
                  <div className="relative h-[350px] md:h-[500px] bg-slate-900 group">
                    <img 
                      src={course.img} 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-[2000ms] group-hover:scale-105" 
                      alt={course.title}
                      data-ai-hint="academic course"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-12 flex flex-col justify-end text-white">
                      <div className="max-w-5xl mx-auto w-full space-y-4">
                        <Badge className="bg-primary text-white border-none px-4 py-1.5 font-black text-[10px] uppercase tracking-[0.2em]">VYNESTO ACADEMY</Badge>
                        <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter leading-tight">{course.title}</h2>
                        <div className="flex items-center gap-6 pt-4">
                          <span className="text-sm font-bold opacity-70 uppercase tracking-widest flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {course.instructor}
                          </span>
                          <Link href={user ? "/wellness" : "/auth"}>
                            <Button className="h-14 px-10 rounded-2xl bg-white text-slate-900 font-black hover:bg-primary hover:text-white transition-all shadow-2xl">Start Synchronization</Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>

        {/* 1. Shopping First (Smart Marketplace) */}
        <section className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-black tracking-tighter flex items-center gap-4 uppercase">
                <Flame className="text-orange-500 h-10 w-10 animate-pulse" /> FLASH DEALS
              </h2>
              <div className="flex items-center gap-4 bg-slate-900 text-white px-6 py-2.5 rounded-2xl shadow-xl">
                <Clock className="h-5 w-5 text-amber-400" /> 
                <span className="font-mono font-black text-xs tracking-[0.2em]">EXPIRES: {timeLeft.d}d {timeLeft.h}h {timeLeft.m}m {timeLeft.s}s</span>
              </div>
            </div>
            <Link href="/shopping">
              <Button variant="link" className="text-primary font-black flex items-center gap-2 p-0 text-lg hover:gap-4 transition-all">
                View All Synchronization Hubs <ArrowUpRight className="h-6 w-6" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600", category: "Essentials" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600", category: "Wellness" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600", category: "Tech" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600", category: "Study" }
            ].map((prod, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-50 hover:shadow-2xl transition-all duration-500 group">
                <div className="aspect-square relative rounded-[2rem] overflow-hidden bg-slate-50 mb-6">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" data-ai-hint="product image" />
                  <Badge className="absolute top-4 left-4 bg-rose-500 border-none px-4 py-1.5 font-black shadow-lg">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{prod.category}</p>
                    <h4 className="font-black text-slate-800 text-lg line-clamp-1">{prod.name}</h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-primary font-black text-2xl tracking-tighter">KSh {prod.price}</span>
                      <span className="text-slate-300 text-[10px] line-through font-bold">KSh {prod.old}</span>
                    </div>
                    <Link href="/shopping">
                      <Button size="icon" className="rounded-2xl h-12 w-12 bg-slate-900 text-white hover:bg-primary transition-all shadow-lg">
                        <ArrowRight className="h-6 w-6" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Houses Second (Verified Hubs) */}
        <section className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-black tracking-tighter uppercase">VERIFIED HOUSING</h2>
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.3em]">Institutional Secure Hubs 2026</p>
            </div>
            <Link href="/housing" className="text-primary font-black flex items-center gap-2 hover:gap-4 transition-all text-lg">
              Explore All Residence <ArrowUpRight className="h-6 w-6" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { type: "Bedsitter Luxury", price: 7500, loc: "Near Main Gate", img: "https://picsum.photos/seed/bed1/800/600", status: "Available" },
              { type: "Single Room", price: 3500, loc: "East Side Hub", img: "https://picsum.photos/seed/single1/800/600", status: "Last Few" },
              { type: "Shared Hostel", price: 4200, loc: "Central Hub", img: "https://picsum.photos/seed/shared1/800/600", status: "Verified" },
              { type: "Studio Suite", price: 8000, loc: "West Hub Range", img: "https://picsum.photos/seed/bed2/800/600", status: "New" }
            ].map((house, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={house.img} alt={house.type} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000" data-ai-hint="student room" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/95 text-primary backdrop-blur-md font-black flex items-center gap-2 px-4 py-1.5 shadow-xl rounded-2xl">
                      <ShieldCheck className="h-4 w-4" /> {house.status}
                    </Badge>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div>
                    <h4 className="font-black text-slate-900 text-2xl leading-tight tracking-tight">{house.type}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> {house.loc}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                    <div className="flex flex-col">
                      <span className="text-primary font-black text-3xl tracking-tighter">KSh {house.price}</span>
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Monthly Sync</span>
                    </div>
                    <Link href="/housing">
                      <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-slate-200 group-hover:bg-primary group-hover:text-white transition-all shadow-md">
                        <ArrowRight className="h-6 w-6" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Gigs Third (Live Opportunities) */}
        <section className="max-w-7xl mx-auto px-6 space-y-10 pb-20">
          <div className="space-y-2">
            <h3 className="text-4xl font-headline font-black tracking-tighter flex items-center gap-4 uppercase">
              <Briefcase className="text-primary h-10 w-10" /> GIG HUB
            </h3>
            <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.3em]">Monetize Your Skills Through Professional Sync</p>
          </div>
          <Carousel className="w-full">
            <CarouselContent>
              {[
                { title: "Technical Transcription", company: "UoN Tech Hub", type: "Attachment", amount: "12,500", desc: "Support synchronization for the 2026 academic cycle." },
                { title: "Digital Brand Intern", company: "Vynesto Marketing", type: "Internship", amount: "15,000", desc: "Sync social strategies for ecosystem visibility." },
                { title: "Algorithm Tutor", company: "Academy Central", type: "Part-time", amount: "5,000", desc: "Assist peers with academic protocol mastery." }
              ].map((gig, i) => (
                <CarouselItem key={i} className="basis-full md:basis-1/2 lg:basis-1/3 pl-8">
                  <div className="bg-slate-900 rounded-[3rem] p-12 h-[420px] border border-slate-800 shadow-2xl flex flex-col justify-between group relative overflow-hidden text-white hover:border-primary transition-all duration-500">
                    <div className="relative z-10 flex justify-between items-start">
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">{gig.company}</p>
                        <Badge className="bg-primary/20 text-primary border-none px-6 py-2 font-black uppercase text-[10px] tracking-widest">{gig.type}</Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Sync Reward</p>
                        <p className="text-3xl font-black text-primary tracking-tighter">KSh {gig.amount}</p>
                      </div>
                    </div>
                    <div className="space-y-4 relative z-10">
                      <h4 className="text-3xl font-black tracking-tighter leading-none">{gig.title}</h4>
                      <p className="text-slate-400 text-sm font-medium leading-relaxed">{gig.desc}</p>
                    </div>
                    <Link href={user ? "/dashboard" : "/auth"}>
                      <Button className="w-full h-16 rounded-[1.5rem] bg-white text-slate-900 font-black hover:bg-primary hover:text-white transition-all shadow-2xl uppercase tracking-widest text-xs">
                        {user ? "Enter Dashboard" : "Sync Account to Apply"}
                      </Button>
                    </Link>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>
      </main>

      {/* Smart Brand Footer 2026 */}
      <footer className="bg-[#0A0C10] text-white pt-24 pb-12 px-8 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="footer-bg"
            data-ai-hint="modern architecture"
          />
        </div>
        
        <div className="max-w-7xl mx-auto space-y-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-10">
              <div className="flex items-center gap-8">
                <img 
                  src="https://picsum.photos/seed/ezra-maina/400/400" 
                  className="w-28 h-28 rounded-[2.5rem] border-4 border-white shadow-2xl object-cover" 
                  alt="CEO"
                  data-ai-hint="ceo portrait"
                />
                <div>
                  <h4 className="text-white font-black text-3xl tracking-tighter font-headline">Hon. Ezra Maina</h4>
                  <p className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mt-3 leading-none">CEO, Vynesto Ecosystem</p>
                </div>
              </div>
              <blockquote className="text-3xl text-slate-100 font-bold leading-tight tracking-tighter italic max-w-xl">
                "Vynesto is the bridge between academic struggle and professional triumph. We ensure you thrive in the 2026 cycle."
              </blockquote>
            </div>

            <div className="lg:col-span-3 space-y-10">
              <h5 className="text-white font-black uppercase tracking-[0.5em] text-[10px] opacity-40">System Core</h5>
              <div className="flex flex-col gap-8">
                <Link href="/faqs" className="text-2xl font-black hover:text-primary transition-colors flex items-center justify-between group">
                  Scholar FAQs <ArrowUpRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link href="https://about.vynesto.com" target="_blank" className="text-2xl font-black hover:text-primary transition-colors flex items-center justify-between group">
                  Support Vynesto <ArrowUpRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-10">
              <h5 className="text-white font-black uppercase tracking-[0.5em] text-[10px] opacity-40">Direct Channels</h5>
              <div className="space-y-8 text-slate-300 font-black text-sm uppercase tracking-widest">
                <a href="tel:+254104334439" className="flex items-center gap-6 hover:text-primary transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors shadow-sm"><Phone className="h-6 w-6" /></div>
                  +254 104 334 439
                </a>
                <a href="tel:+254793408244" className="flex items-center gap-6 hover:text-primary transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors shadow-sm"><Phone className="h-6 w-6" /></div>
                  +254 793 408 244
                </a>
                <a href="mailto:info@vynesto.com" className="flex items-center gap-6 hover:text-primary transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors shadow-sm"><Mail className="h-6 w-6" /></div>
                  info@vynesto.com
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-16 border-t border-white/5">
            <div className="flex items-center gap-6">
              <div className="bg-primary text-white w-12 h-12 flex items-center justify-center rounded-2xl font-black text-3xl shadow-2xl">V</div>
              <span className="text-white font-black tracking-tighter text-2xl uppercase font-headline">VYNESTO 2026</span>
            </div>
            <div className="flex items-center gap-4 text-[9px] font-black text-slate-600 uppercase tracking-[0.6em]">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> SECURE SCHOLAR NETWORK
            </div>
            <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.5em]">
              © 2026 VYNESTO ACADEMIC NETWORK
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
