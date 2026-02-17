import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Search, 
  BookOpen, 
  Briefcase, 
  Calendar,
  ChevronRight,
  Flame,
  Mail,
  PhoneCall
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';

const SPONSORS = ["Safaricom", "Equity Bank", "KCB", "Absa", "Coca-Cola", "Samsung"];
const CATEGORIES = [
  { name: "Tech Courses", icon: <Zap className="h-5 w-5" />, color: "text-purple-600" },
  { name: "Student Gigs", icon: <Briefcase className="h-5 w-5" />, color: "text-green-600" },
  { name: "Flash Sales", icon: <Flame className="h-5 w-5" />, color: "text-orange-600" },
  { name: "Hostels", icon: <MapPin className="h-5 w-5" />, color: "text-blue-600" },
  { name: "Certifications", icon: <BookOpen className="h-5 w-5" />, color: "text-amber-600" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Search Header - Jumia Style */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary text-white w-10 h-10 flex items-center justify-center rounded-lg shadow-md text-xl font-black">V</div>
              <span className="font-bold text-2xl tracking-tighter text-slate-900">VYNESTO</span>
            </Link>
          </div>

          <div className="relative flex-1 w-full max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search for courses, hostels, or gear..." 
              className="w-full h-12 pl-12 rounded-full border-slate-200 bg-slate-100/50 focus-visible:ring-primary focus-visible:bg-white transition-all"
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth">
              <Button className="rounded-full px-8 h-12 font-semibold">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-12 pb-24">
        {/* Hero Section */}
        <section className="pt-8 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Categories */}
            <div className="hidden lg:block bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Explore Nodes</h3>
              <nav className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <Link key={cat.name} href="#" className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                    <span className={cat.color}>{cat.icon}</span>
                    <span className="text-sm font-semibold text-slate-700">{cat.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Promotions Slider */}
            <div className="lg:col-span-3">
              <Carousel className="w-full group overflow-hidden rounded-2xl shadow-lg" opts={{ loop: true }}>
                <CarouselContent>
                  <CarouselItem>
                    <div className="relative h-[400px] w-full bg-indigo-600 flex flex-col justify-center p-12 text-white">
                      <div className="max-w-xl space-y-6 relative z-10">
                        <Badge className="bg-amber-400 text-slate-900 border-none font-bold">LIMITED TIME</Badge>
                        <h1 className="text-5xl font-extrabold leading-tight">Safaricom Research Bundle</h1>
                        <p className="text-lg text-indigo-100">Verified Vynesto students unlock 20GB monthly for academic exploration. Sync your node now.</p>
                        <Button className="h-14 px-10 rounded-full bg-white text-indigo-600 hover:bg-slate-100 font-bold text-lg">
                          Claim Data Bundle
                        </Button>
                      </div>
                      <img src="https://picsum.photos/seed/vyn1/1200/800" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Hero" />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative h-[400px] w-full bg-emerald-600 flex flex-col justify-center p-12 text-white">
                      <div className="max-w-xl space-y-6 relative z-10">
                        <Badge className="bg-white text-emerald-600 border-none font-bold">SHELTER SYNC</Badge>
                        <h1 className="text-5xl font-extrabold leading-tight">Vynesto Heights Flash Sale</h1>
                        <p className="text-lg text-emerald-100">Premium studio apartments starting from KSh 12,000. GPS verified and secure.</p>
                        <Button className="h-14 px-10 rounded-full bg-white text-emerald-600 hover:bg-slate-100 font-bold text-lg">
                          Book Viewing
                        </Button>
                      </div>
                      <img src="https://picsum.photos/seed/vyn2/1200/800" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Hero" />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* Sponsor Marquee */}
        <div className="py-8 bg-white border-y">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...SPONSORS, ...SPONSORS].map((sponsor, i) => (
              <span key={i} className="mx-16 text-slate-300 text-4xl font-black uppercase tracking-[0.2em]">
                {sponsor}
              </span>
            ))}
          </div>
        </div>

        {/* Marketplace Section */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold text-slate-900">Marketplace Deals</h2>
              <p className="text-slate-500 font-medium">Smart gear for smart students</p>
            </div>
            <Link href="/shopping" className="text-primary font-bold flex items-center gap-1 hover:underline">
              Browse All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100">
                <div className="aspect-square relative overflow-hidden bg-slate-100">
                  <img 
                    src={`https://picsum.photos/seed/item${i}/600/600`} 
                    alt="Product" 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-red-500 text-white border-none text-[10px] font-bold">-{i*5}%</Badge>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <h4 className="font-semibold text-slate-800 truncate">Vynesto Elite Pack {i}</h4>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg text-primary">KSh {(i * 1250).toLocaleString()}</span>
                    <Button size="icon" variant="secondary" className="h-9 w-9 rounded-full">
                      <Zap className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Housing Section */}
        <section className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold text-slate-900">Shelter Grid</h2>
              <p className="text-slate-500 font-medium">GPS verified student residences</p>
            </div>
            <Link href="/housing" className="text-primary font-bold flex items-center gap-1 hover:underline">
              View Map <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100">
                <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                  <img 
                    src={`https://picsum.photos/seed/hostel${i}/600/450`} 
                    alt="Hostel" 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-white/90 backdrop-blur-sm text-emerald-600 border-none font-bold text-[10px] flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="h-3 w-3" /> VERIFIED
                    </Badge>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="font-bold text-slate-800 truncate">Academic Node {i*101}</h4>
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> 500m to Library
                  </p>
                  <div className="pt-2 flex justify-between items-center">
                    <span className="text-primary font-extrabold">KSh {(8500 + i * 200).toLocaleString()}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold">4.{i%5}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Events & Gigs - Slider Sections */}
        <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 py-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Calendar className="h-7 w-7 text-indigo-600" /> Campus Events
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-72 rounded-3xl overflow-hidden shadow-md group cursor-pointer bg-slate-900">
                      <img src={`https://picsum.photos/seed/ev${i}/800/600`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" alt="event" />
                      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white bg-gradient-to-t from-slate-900 via-transparent">
                        <Badge className="w-fit bg-indigo-500 border-none mb-3">WORKSHOP</Badge>
                        <h4 className="text-3xl font-extrabold mb-2">Vynesto Summit 2024</h4>
                        <div className="flex items-center gap-4 text-sm font-medium opacity-90">
                          <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> NOV 15</span>
                          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> TECH HUB</span>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Briefcase className="h-7 w-7 text-emerald-600" /> Hot Gigs
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="h-72 rounded-3xl overflow-hidden shadow-md bg-white border border-slate-100 p-8 flex flex-col justify-between group cursor-pointer hover:border-emerald-200 transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="bg-emerald-50 p-4 rounded-2xl">
                          <Briefcase className="h-10 w-10 text-emerald-600" />
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold">KSh {2500 + i * 500}</Badge>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-2xl font-bold">Student Node Tutor {i}</h4>
                        <p className="text-slate-500 text-sm font-medium">Guide freshmen through data structure protocols and earn merit points.</p>
                        <div className="pt-6 flex items-center justify-between border-t border-slate-50">
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">ACTIVE PROTOCOL</span>
                          <Button size="sm" className="rounded-full px-6 font-bold">Apply Now</Button>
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

      {/* Smart Footer - CEO & Branding */}
      <footer className="relative bg-slate-900 pt-24 pb-12 px-6 overflow-hidden">
        <img src="https://picsum.photos/seed/vynfooter/1920/1080" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" alt="Footer BG" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 border-b border-white/10 pb-20">
            {/* CEO Message Node */}
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full border-4 border-primary p-1">
                  <img src="https://picsum.photos/seed/ezra/200/200" className="w-full h-full rounded-full object-cover" alt="CEO Ezra Maina" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl leading-none">Hon. Ezra Maina</h4>
                  <p className="text-primary font-bold text-sm mt-1 uppercase tracking-widest">CEO, Vynesto Network</p>
                </div>
              </div>
              <blockquote className="text-2xl text-slate-300 font-medium leading-relaxed italic">
                "Our mission at Vynesto is to synchronize every student's academic journey with opportunities that build real-world resilience. We aren't just an app; we're your survival node."
              </blockquote>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-6">
              <h5 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Ecosystem</h5>
              <ul className="space-y-4 text-sm font-medium text-slate-400">
                <li><Link href="/housing" className="hover:text-primary transition-colors">Shelter Hub</Link></li>
                <li><Link href="/shopping" className="hover:text-primary transition-colors">Marketplace</Link></li>
                <li><Link href="/gigs" className="hover:text-primary transition-colors">Gig Network</Link></li>
                <li><Link href="/wellness" className="hover:text-primary transition-colors">Wellness Sync</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <h5 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Governance</h5>
              <ul className="space-y-4 text-sm font-medium text-slate-400">
                <li><Link href="#" className="hover:text-primary transition-colors">Verification</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Security Rules</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Partner Portal</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
              </ul>
            </div>

            {/* Contacts Node */}
            <div className="lg:col-span-3 space-y-8">
              <h5 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Command Center</h5>
              <div className="space-y-4">
                <a href="tel:+254104334439" className="flex items-center gap-3 text-slate-300 hover:text-primary transition-colors">
                  <PhoneCall className="h-5 w-5" /> +254 104 334 439
                </a>
                <a href="tel:+254793408244" className="flex items-center gap-3 text-slate-300 hover:text-primary transition-colors">
                  <PhoneCall className="h-5 w-5" /> +254 793 408 244
                </a>
                <a href="mailto:info@vynesto.com" className="flex items-center gap-3 text-slate-300 hover:text-primary transition-colors">
                  <Mail className="h-5 w-5" /> info@vynesto.com
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-white w-8 h-8 flex items-center justify-center rounded-lg text-sm font-black">V</div>
              <span className="font-bold text-slate-100 text-lg tracking-tighter">VYNESTO</span>
            </div>
            <p className="text-[10px] font-bold uppercase text-slate-500 tracking-[0.3em]">
              © 2024 VYNESTO ACADEMIC NETWORK • PROTOCOL V2.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}