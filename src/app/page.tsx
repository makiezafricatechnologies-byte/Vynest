
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { 
  Zap, MapPin, BookOpen, Briefcase, Flame, Star, 
  ChevronRight, Calendar, Phone, Mail, Globe, Sparkles,
  ShoppingBag, Clock, ShieldCheck, ArrowUpRight, GraduationCap,
  LayoutDashboard
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi
} from '@/components/ui/carousel';
import { useUser } from '@/firebase';

const PROMOS = [
  { id: 1, title: "Safaricom Scholar Sync", desc: "Get 20GB for KSh 500. Valid for 30 days.", image: "https://picsum.photos/seed/safaricom2026/1200/600", color: "bg-green-600" },
  { id: 2, title: "Housing Flash Sale", desc: "Book now and get 15% off your first month's rent.", image: "https://picsum.photos/seed/bedsitter1/1200/600", color: "bg-primary" },
  { id: 3, title: "Marketplace Drops", desc: "Electronics and Stationery up to 40% off.", image: "https://picsum.photos/seed/shoppromo/1200/600", color: "bg-amber-500" }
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
    if (!promoApi) return;
    const interval = setInterval(() => {
      promoApi.scrollNext();
    }, 3500);
    return () => clearInterval(interval);
  }, [promoApi]);

  useEffect(() => {
    if (!courseApi) return;
    const interval = setInterval(() => {
      courseApi.scrollNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [courseApi]);

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFD]">
      <Header />

      <main className="flex-1 space-y-20 pb-24">
        {/* Main Smart Ecosystem Carousel */}
        <section className="pt-8 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="hidden lg:block bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Synchronization Hubs</h3>
              <nav className="space-y-2">
                {[
                  { name: "Scholar Academy", icon: <GraduationCap />, href: "/wellness", color: "text-primary" },
                  { name: "Verified Housing", icon: <MapPin />, href: "/housing", color: "text-emerald-500" },
                  { name: "Skill Gigs", icon: <Briefcase />, href: "/gigs", color: "text-amber-500" },
                  { name: "Vynesto Market", icon: <ShoppingBag />, href: "/shopping", color: "text-blue-500" },
                  { name: "Survivor Wellness", icon: <Sparkles />, href: "/wellness", color: "text-rose-500" }
                ].map((item) => (
                  <Link key={item.name} href={item.href} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100">
                    <span className={`${item.color} group-hover:scale-125 transition-transform`}>{item.icon}</span>
                    <span className="text-sm font-bold text-slate-700">{item.name}</span>
                  </Link>
                ))}
              </nav>
              <div className="mt-10 p-6 bg-slate-900 rounded-[2rem] text-white space-y-4">
                <p className="text-[10px] font-black uppercase opacity-60">Scholar Status</p>
                <p className="text-xs font-medium leading-relaxed">Join 50,000+ academics synchronizing their future with Vynesto 2026.</p>
                <Link href={user ? "/profile" : "/auth"}>
                  <Button className="w-full bg-primary text-white font-bold h-10 rounded-xl">
                    {user ? "View Profile" : "Sync Now"}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3">
              <Carousel setApi={setPromoApi} className="w-full rounded-[3rem] overflow-hidden shadow-2xl" opts={{ loop: true }}>
                <CarouselContent>
                  {PROMOS.map((promo) => (
                    <CarouselItem key={promo.id}>
                      <div className={`relative h-[500px] ${promo.color} flex flex-col justify-center p-12 text-white overflow-hidden group`}>
                        <div className="max-w-md space-y-6 relative z-10 transition-transform duration-500 group-hover:translate-x-2">
                          <Badge className="bg-white/20 text-white border-none backdrop-blur-xl px-4 py-1 font-bold text-[10px] uppercase tracking-widest">Official 2026 Release</Badge>
                          <h1 className="text-6xl font-headline font-black leading-tight tracking-tighter">{promo.title}</h1>
                          <p className="text-xl opacity-90 font-medium leading-relaxed">{promo.desc}</p>
                          <Link href={user ? "/profile" : "/auth"}>
                            <Button className="h-16 px-12 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black shadow-2xl text-lg active:scale-95 transition-all">INITIALIZE SYNC</Button>
                          </Link>
                        </div>
                        <img src={promo.image} className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105 group-hover:scale-100 transition-transform duration-1000" alt={promo.title} />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-transparent" />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </section>

        {/* 10 Professional Courses Slider */}
        <section className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-black tracking-tighter">Academic Hub: Featured Courses</h2>
              <p className="text-slate-500 font-medium max-w-xl">Verified certification paths for the modern academic survivor. Learn, Sync, Succeed.</p>
            </div>
          </div>
          <Carousel setApi={setCourseApi} className="w-full" opts={{ loop: true, align: 'start' }}>
            <CarouselContent className="-ml-6">
              {COURSES.map((course) => (
                <CarouselItem key={course.id} className="pl-6 basis-full sm:basis-1/2 lg:basis-1/4">
                  <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    <div className="relative aspect-video overflow-hidden">
                      <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <Badge className="absolute top-4 left-4 bg-primary text-white border-none font-black text-[9px] h-6">BEST SELLER</Badge>
                    </div>
                    <div className="p-7 space-y-4">
                      <Badge variant="outline" className="text-[9px] uppercase font-black tracking-widest text-slate-400 border-slate-200">{course.category}</Badge>
                      <h4 className="font-black text-slate-900 leading-tight h-12 line-clamp-2 text-lg">{course.title}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Instructor: {course.instructor}</p>
                      <Link href={user ? "/profile" : "/auth"}>
                        <Button variant="ghost" className="w-full justify-between px-0 font-black text-primary hover:bg-transparent group/btn">
                          View Protocol <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-2 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>

        {/* Smart Flash Deals */}
        <section className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
            <div className="space-y-3">
              <h2 className="text-4xl font-headline font-black flex items-center gap-4 tracking-tighter">
                <Flame className="text-orange-500 h-10 w-10 animate-pulse" /> FLASH SYNC DEALS
              </h2>
              <p className="text-slate-500 font-medium">Limited synchronization windows for campus essentials.</p>
            </div>
            <div className="flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-[2rem] shadow-2xl">
              <Clock className="h-6 w-6 text-amber-400" /> 
              <span className="font-mono font-black text-xl tracking-widest">{timeLeft.d}d {timeLeft.h}h {timeLeft.m}m {timeLeft.s}s</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Premium Maize Flour 2kg", price: 180, old: 210, img: "https://picsum.photos/seed/flour/600/600", category: "Essentials" },
              { name: "Radiance Beauty Set", price: 1250, old: 1500, img: "https://picsum.photos/seed/beauty/600/600", category: "Wellness" },
              { name: "Wireless Study Pods", price: 2400, old: 3500, img: "https://picsum.photos/seed/pods/600/600", category: "Tech" },
              { name: "Smart LED Table Lamp", price: 1100, old: 1800, img: "https://picsum.photos/seed/lamp/600/600", category: "Study" }
            ].map((prod, i) => (
              <div key={i} className="bg-white rounded-[3rem] p-6 shadow-sm border border-slate-50 hover:shadow-2xl transition-all duration-500 group">
                <div className="aspect-square relative rounded-[2.5rem] overflow-hidden bg-slate-50 mb-6">
                  <img src={prod.img} alt={prod.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <Badge className="absolute top-5 left-5 bg-rose-500 border-none px-4 py-1.5 font-black shadow-xl">-{Math.round((1 - prod.price/prod.old) * 100)}%</Badge>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{prod.category}</p>
                    <h4 className="font-black text-slate-800 text-base line-clamp-1">{prod.name}</h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-primary font-black text-2xl tracking-tighter">KSh {prod.price.toLocaleString()}</span>
                    <span className="text-slate-300 text-xs line-through font-bold">KSh {prod.old.toLocaleString()}</span>
                  </div>
                  <Link href="/shopping">
                    <Button className="w-full rounded-2xl h-14 font-black bg-slate-900 text-white hover:bg-primary transition-all shadow-xl active:scale-95">VIEW DEAL</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Housing Hubs */}
        <section className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-black tracking-tighter">Verified Shelter Hubs</h2>
              <p className="text-slate-500 font-medium">Safe, vetted student residences synchronized for 2026.</p>
            </div>
            <Link href="/housing" className="text-primary font-black flex items-center gap-2 hover:gap-4 transition-all group">
              Explore All Hubs <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { type: "Bedsitter Luxury", price: 7500, loc: "Near Main Hub", img: "https://picsum.photos/seed/bed1/800/600", status: "Available" },
              { type: "Single Room", price: 3500, loc: "East Side Hub", img: "https://picsum.photos/seed/single1/800/600", status: "Last Few" },
              { type: "Shared Hostel", price: 4200, loc: "Central Campus", img: "https://picsum.photos/seed/shared1/800/600", status: "Verified" },
              { type: "Studio Suite", price: 8000, loc: "West Hub Range", img: "https://picsum.photos/seed/bed2/800/600", status: "New Sync" }
            ].map((house, i) => (
              <div key={i} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={house.img} alt={house.type} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute top-5 left-5">
                    <Badge className="bg-white/95 text-primary backdrop-blur-md font-black flex items-center gap-2 px-4 py-2 shadow-xl rounded-xl">
                      <ShieldCheck className="h-4 w-4" /> {house.status}
                    </Badge>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-black text-slate-900 text-xl leading-tight">{house.type}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> {house.loc}
                    </div>
                  </div>
                  <div className="pt-6 flex justify-between items-center border-t border-slate-50">
                    <div className="flex flex-col">
                      <span className="text-primary font-black text-2xl tracking-tighter">KSh {house.price.toLocaleString()}</span>
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Per Month</span>
                    </div>
                    <Link href="/housing">
                      <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl border-2 border-slate-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Gigs & Events Beautiful Slides */}
        <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <h3 className="text-3xl font-headline font-black flex items-center gap-4 tracking-tighter">
              <Briefcase className="text-primary h-8 w-8" /> Live Scholar Gigs
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[
                  { title: "Technical Transcription", company: "UoN Tech Hub", type: "Attachment", amount: "12,500", desc: "Support synchronization for the 2026 academic cycle." },
                  { title: "Digital Brand Intern", company: "Vynesto Marketing", type: "Internship", amount: "15,000", desc: "Sync social strategies for ecosystem visibility." },
                  { title: "Algorithm Tutor", company: "Academy Central", type: "Part-time", amount: "5,000", desc: "Assist peers with academic protocol mastery." }
                ].map((gig, i) => (
                  <CarouselItem key={i}>
                    <div className="bg-slate-900 rounded-[3.5rem] p-12 h-[400px] border border-slate-800 shadow-2xl flex flex-col justify-between group relative overflow-hidden text-white">
                      <div className="relative z-10 flex justify-between items-start">
                        <div className="space-y-2">
                          <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">{gig.company}</p>
                          <Badge className="bg-primary/20 text-primary border-none px-4 py-1 font-bold">{gig.type}</Badge>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Sync Reward</p>
                          <p className="text-3xl font-black text-primary tracking-tighter">KSh {gig.amount}</p>
                        </div>
                      </div>
                      <div className="space-y-4 relative z-10">
                        <h4 className="text-3xl font-black leading-tight tracking-tight">{gig.title}</h4>
                        <p className="text-slate-400 text-base font-medium leading-relaxed">{gig.desc}</p>
                      </div>
                      <Link href={user ? "/profile" : "/auth"}>
                        <Button className="w-fit h-14 px-10 rounded-2xl bg-white text-slate-900 font-black hover:bg-primary hover:text-white transition-all shadow-xl active:scale-95">
                          APPLY FOR PROTOCOL
                        </Button>
                      </Link>
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="space-y-10">
            <h3 className="text-3xl font-headline font-black flex items-center gap-4 tracking-tighter">
              <Calendar className="text-rose-500 h-8 w-8" /> Campus Events 2026
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-[400px] rounded-[3.5rem] overflow-hidden shadow-2xl group border-4 border-white">
                      <img src={`https://picsum.photos/seed/event2026_${i}/1200/800`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="event" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent p-12 flex flex-col justify-end text-white">
                        <Badge className="w-fit bg-primary text-white font-black px-5 py-2 mb-4 rounded-xl shadow-xl">OFFICIAL SUMMIT</Badge>
                        <h4 className="text-4xl font-black tracking-tighter leading-none mb-4">Academic Convergence 2026</h4>
                        <div className="flex items-center gap-8 text-xs font-black opacity-80 tracking-widest uppercase">
                          <span className="flex items-center gap-3"><Clock className="h-5 w-5 text-primary" /> NOV 24</span>
                          <span className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /> MAIN AUDITORIUM</span>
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

      {/* Smart Brand Footer 2026 */}
      <footer className="bg-[#0A0C10] text-white pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 grayscale pointer-events-none">
          <img src="https://picsum.photos/seed/cityfooter/1920/1080" className="w-full h-full object-cover" alt="footer-bg" />
        </div>
        
        <div className="max-w-7xl mx-auto space-y-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-12">
              <div className="flex items-center gap-6">
                <img src="https://picsum.photos/seed/ezra-maina/200/200" className="w-28 h-28 rounded-[2.5rem] border-4 border-white shadow-2xl object-cover" alt="CEO" />
                <div>
                  <h4 className="text-white font-black text-3xl leading-none tracking-tighter">Hon. Ezra Maina</h4>
                  <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mt-3">CEO, Vynesto Portal</p>
                </div>
              </div>
              <blockquote className="text-4xl text-slate-100 font-bold leading-tight tracking-tighter italic max-w-lg">
                "Vynesto is the bridge between your academic struggle and professional triumph. We track your progress to ensure you thrive in 2026."
              </blockquote>
            </div>

            <div className="lg:col-span-3 space-y-12">
              <h5 className="text-white font-black uppercase tracking-[0.4em] text-[10px] opacity-40">Scholar Support</h5>
              <div className="flex flex-col gap-8">
                <Link href="/faqs" className="text-2xl font-black hover:text-primary transition-colors flex items-center justify-between group">
                  Common FAQs <ArrowUpRight className="h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
                <Link href="https://about.vynesto.com" target="_blank" className="text-2xl font-black hover:text-primary transition-colors flex items-center justify-between group">
                  Support Vynesto <ArrowUpRight className="h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-12">
              <h5 className="text-white font-black uppercase tracking-[0.4em] text-[10px] opacity-40">Sync Channels</h5>
              <div className="space-y-8 text-slate-300 font-black text-base">
                <a href="tel:+254104334439" className="flex items-center gap-6 hover:text-primary transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors shadow-inner"><Phone className="h-6 w-6" /></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] opacity-40 uppercase">Primary Sync</span>
                    +254 104 334 439
                  </div>
                </a>
                <a href="tel:+254793408244" className="flex items-center gap-6 hover:text-primary transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors shadow-inner"><Phone className="h-6 w-6" /></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] opacity-40 uppercase">Backup Sync</span>
                    +254 793 408 244
                  </div>
                </a>
                <a href="mailto:info@vynesto.com" className="flex items-center gap-6 hover:text-primary transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors shadow-inner"><Mail className="h-6 w-6" /></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] opacity-40 uppercase">Email Hub</span>
                    info@vynesto.com
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-12 pt-20 border-t border-white/5">
            <div className="flex items-center gap-5">
              <div className="bg-primary text-white w-14 h-14 flex items-center justify-center rounded-[1.25rem] font-black text-3xl shadow-2xl">V</div>
              <div className="flex flex-col">
                <span className="text-white font-black tracking-tighter text-2xl uppercase">VYNESTO 2026</span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em]">Authorized Scholar Synchronization</span>
              </div>
            </div>
            <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.5em] text-center md:text-right">
              © 2026 VYNESTO ACADEMIC NETWORK • ALL PROTOCOLS ENCRYPTED
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
