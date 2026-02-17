import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  MapPin, 
  Clock, 
  Search, 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  Calendar,
  ChevronRight,
  TrendingUp,
  Flame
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
import { CardContent } from '@/components/ui/card';

const SPONSORS = ["Safaricom", "Equity Bank", "KCB", "Absa", "Coca-Cola", "Samsung"];
const CATEGORIES = [
  { name: "Tech Courses", icon: <Zap className="h-5 w-5" />, color: "bg-purple-100 text-purple-700" },
  { name: "Student Gigs", icon: <Briefcase className="h-5 w-5" />, color: "bg-green-100 text-green-700" },
  { name: "Flash Sales", icon: <Flame className="h-5 w-5" />, color: "bg-orange-100 text-orange-700" },
  { name: "Hostels", icon: <MapPin className="h-5 w-5" />, color: "bg-blue-100 text-blue-700" },
  { name: "Events", icon: <Calendar className="h-5 w-5" />, color: "bg-pink-100 text-pink-700" },
  { name: "Certifications", icon: <GraduationCap className="h-5 w-5" />, color: "bg-amber-100 text-amber-700" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F1F2] selection:bg-primary selection:text-white">
      {/* Top Bar - Micro Navigation */}
      <div className="bg-black text-white py-2 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-accent" /> Verified Network</span>
            <span className="flex items-center gap-1"><Zap className="h-3 w-3 text-warning" /> Instant Sync</span>
          </div>
          <div className="flex gap-6">
            <Link href="/help" className="hover:text-primary transition-colors">Help Center</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Protocol Terms</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white border-b-4 border-black px-4 py-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary text-white w-10 h-10 border-2 border-black flex items-center justify-center rounded-xl brutal-shadow text-xl font-black">V</div>
              <span className="font-headline font-black text-2xl tracking-tighter text-black">VYNESTO</span>
            </Link>
            <div className="md:hidden">
              <Link href="/auth">
                <Button size="sm" className="brutal-btn bg-white text-black h-10 px-4">PORTAL</Button>
              </Link>
            </div>
          </div>

          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search for courses, hostels, or student gear..." 
              className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus-visible:ring-primary"
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth">
              <Button className="brutal-btn bg-primary text-white h-12 px-8 text-sm">
                PORTAL ACCESS
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-8 pb-24 pt-6">
        {/* Hero Promotion Section */}
        <section className="px-4 md:px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Sidebar Categories - Desktop only */}
            <div className="hidden lg:block bg-white border-2 border-black rounded-2xl p-4 brutal-shadow h-full">
              <h3 className="font-black text-xs uppercase mb-4 text-muted-foreground tracking-widest">Protocol Nodes</h3>
              <nav className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <Link key={cat.name} href="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors group">
                    <div className={`p-2 rounded-lg ${cat.color} border-2 border-black group-hover:scale-110 transition-transform`}>
                      {cat.icon}
                    </div>
                    <span className="font-black text-[11px] uppercase tracking-tight">{cat.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Main Carousel Slider */}
            <div className="lg:col-span-2">
              <Carousel className="w-full group" opts={{ loop: true }}>
                <CarouselContent>
                  <CarouselItem>
                    <div className="relative h-[300px] md:h-[450px] w-full bg-primary border-4 border-black rounded-[2.5rem] overflow-hidden flex flex-col justify-center p-8 md:p-12 text-white brutal-shadow">
                      <div className="max-w-lg space-y-4 md:space-y-6 relative z-10">
                        <Badge className="bg-warning text-black font-black text-[10px] px-3 py-0.5 border-2 border-black">SYNC EXCLUSIVE</Badge>
                        <h1 className="text-4xl md:text-6xl leading-none font-black">SAFARICOM DATA DROP</h1>
                        <p className="text-sm md:text-lg font-bold text-white/90">Verified students get 20GB monthly for research protocols. Initializing now.</p>
                        <Button className="h-12 md:h-14 px-8 rounded-xl bg-white text-primary border-2 md:border-4 border-black brutal-shadow font-black text-sm md:text-lg hover:translate-x-1 hover:translate-y-1 transition-all">
                          SYNC DATA
                        </Button>
                      </div>
                      <div className="absolute right-[-10%] bottom-[-10%] w-[50%] h-[50%] bg-white/10 rounded-full blur-3xl" />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="relative h-[300px] md:h-[450px] w-full bg-accent border-4 border-black rounded-[2.5rem] overflow-hidden flex flex-col justify-center p-8 md:p-12 text-white brutal-shadow">
                      <div className="max-w-lg space-y-4 md:space-y-6 relative z-10">
                        <Badge className="bg-black text-white font-black text-[10px] px-3 py-0.5 border-2 border-white">SHELTER NODE</Badge>
                        <h1 className="text-4xl md:text-6xl leading-none font-black">LUXURY HOSTEL FLASH</h1>
                        <p className="text-sm md:text-lg font-bold text-white/90">Reserve your spot at Vynesto Heights for 30% off. First 50 students only.</p>
                        <Button className="h-12 md:h-14 px-8 rounded-xl bg-black text-white border-2 md:border-4 border-white brutal-shadow font-black text-sm md:text-lg">
                          BOOK NOW
                        </Button>
                      </div>
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <div className="hidden md:block">
                  <CarouselPrevious className="left-4 border-2 border-black bg-white/80 backdrop-blur" />
                  <CarouselNext className="right-4 border-2 border-black bg-white/80 backdrop-blur" />
                </div>
              </Carousel>
            </div>

            {/* Side Ads/Banners - Desktop only */}
            <div className="hidden lg:flex flex-col gap-4">
              <div className="flex-1 bg-warning border-2 border-black rounded-2xl p-6 brutal-shadow flex flex-col justify-between overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="font-black text-xl leading-tight mb-2">EARN AS YOU LEARN</h4>
                  <p className="text-xs font-bold opacity-80">New Gigs added daily. Start your side hustle.</p>
                </div>
                <Button variant="outline" className="w-fit border-2 border-black bg-white font-black text-[10px] rounded-lg h-8 relative z-10">VIEW GIGS</Button>
                <Briefcase className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10 rotate-12" />
              </div>
              <div className="flex-1 bg-white border-2 border-black rounded-2xl p-6 brutal-shadow flex flex-col justify-between overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="font-black text-xl leading-tight mb-2">SMART SKILLS</h4>
                  <p className="text-xs font-bold text-muted-foreground">Certified courses for modern survivors.</p>
                </div>
                <Button className="w-fit border-2 border-black bg-black text-white font-black text-[10px] rounded-lg h-8 relative z-10">EXPLORE</Button>
                <BookOpen className="absolute -right-4 -bottom-4 w-24 h-24 text-primary opacity-10 -rotate-12" />
              </div>
            </div>
          </div>
        </section>

        {/* Sponsor Marquee */}
        <div className="py-6 bg-white border-y-4 border-black overflow-hidden relative">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...SPONSORS, ...SPONSORS].map((sponsor, i) => (
              <span key={i} className="mx-12 text-black/20 text-3xl font-black uppercase tracking-widest flex items-center gap-4">
                {sponsor} <div className="w-2 h-2 bg-primary rounded-full" />
              </span>
            ))}
          </div>
        </div>

        {/* Market Flash Sales */}
        <section className="px-4 md:px-6 max-w-7xl mx-auto space-y-6">
          <div className="flex justify-between items-end bg-white border-2 border-black p-6 rounded-2xl brutal-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-destructive text-white p-2 rounded-lg border-2 border-black">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl">Flash Marketplace</h2>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Limited Time Protocol Drops</p>
              </div>
            </div>
            <Link href="/shopping" className="flex items-center gap-2 font-black text-xs uppercase text-primary hover:underline">
              See All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group bg-white border-2 border-black rounded-2xl overflow-hidden brutal-shadow transition-all hover:-translate-y-1">
                <div className="aspect-square bg-muted relative overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/market${i}/600/600`} 
                    alt="Product" 
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint="student gadgets"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-accent text-white border-2 border-black text-[9px] font-black">-{i*7}%</Badge>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="text-[10px] font-black truncate uppercase tracking-tight">Vynesto Core Gear {i}</h4>
                  <div className="flex justify-between items-center">
                    <span className="font-black text-sm">KSh {(i * 950).toLocaleString()}</span>
                    <Button size="icon" className="h-7 w-7 bg-black text-white rounded-lg border-2 border-white hover:bg-primary transition-colors">
                      <Zap className="h-3 w-3 fill-warning" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shelter Hub Node */}
        <section className="px-4 md:px-6 max-w-7xl mx-auto space-y-6">
          <div className="flex justify-between items-end bg-white border-2 border-black p-6 rounded-2xl brutal-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-primary text-white p-2 rounded-lg border-2 border-black">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl">Shelter Grid</h2>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">GPS Verified Student Housing</p>
              </div>
            </div>
            <Link href="/housing" className="flex items-center gap-2 font-black text-xs uppercase text-primary hover:underline">
              Search Hostels <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group bg-white border-2 border-black rounded-2xl overflow-hidden brutal-shadow transition-all hover:-translate-y-1">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/shelter${i}/600/450`} 
                    alt="Hostel" 
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint="modern apartment"
                  />
                  <div className="absolute bottom-2 left-2">
                    <Badge className="bg-white text-black border-2 border-black font-black text-[8px] flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="h-2 w-2 text-accent" /> GPS VERIFIED
                    </Badge>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <h4 className="text-[10px] font-black truncate uppercase tracking-tight">Hostel Node {i*101}</h4>
                  <p className="text-[9px] text-muted-foreground font-bold flex items-center gap-1">
                    <MapPin className="h-2 w-2" /> 400m from Main Gate
                  </p>
                  <div className="pt-2 flex justify-between items-center">
                    <span className="text-xs font-black text-primary">KSh {(7000 + i * 450).toLocaleString()}/mo</span>
                    <div className="flex items-center gap-0.5 text-warning">
                      <Star className="h-2 w-2 fill-current" />
                      <span className="text-[9px] font-black text-black">4.{i%5}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Events & Gigs Slider */}
        <section className="px-4 md:px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
          {/* Beautiful Events Slide */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black uppercase flex items-center gap-2">
              <Calendar className="h-6 w-6 text-pink-500" /> Featured Events
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <CardContent className="p-0 border-4 border-black rounded-[2.5rem] overflow-hidden brutal-shadow bg-white relative group cursor-pointer h-64">
                      <img src={`https://picsum.photos/seed/event${i}/800/600`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" alt="event" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end text-white">
                        <Badge className="w-fit bg-pink-500 border-2 border-black mb-2">CONVERGENCE</Badge>
                        <h4 className="text-3xl font-black leading-none mb-2">CAMPUS SUMMIT {2024 + i}</h4>
                        <div className="flex items-center gap-4 text-xs font-bold opacity-80">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> OCT 12-14</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> MAIN HALL</span>
                        </div>
                      </div>
                    </CardContent>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Beautiful Gigs Slide */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black uppercase flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-green-500" /> Hot Gigs
            </h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <CardContent className="p-0 border-4 border-black rounded-[2.5rem] overflow-hidden brutal-shadow bg-white relative group cursor-pointer h-64">
                      <div className="absolute inset-0 bg-green-50 p-8 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="bg-white border-2 border-black p-3 rounded-xl shadow-sm">
                            <Briefcase className="h-8 w-8 text-green-600" />
                          </div>
                          <Badge className="bg-black text-white border-none font-black">KSh {2000 + i * 500}</Badge>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-2xl font-black leading-tight">TECH TUTORING NODE {i}</h4>
                          <p className="text-sm font-medium text-muted-foreground">Assist first-year students with Python protocols and data structures.</p>
                          <div className="pt-4 flex items-center justify-between border-t border-black/10">
                            <span className="text-[10px] font-black text-green-700 uppercase tracking-widest">3 SPOTS OPEN</span>
                            <Button size="sm" className="bg-black text-white h-8 rounded-lg font-black text-[10px]">APPLY</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </section>
      </main>

      {/* Smart Footer Design */}
      <footer className="bg-white border-t-8 border-black pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1 space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary text-white w-10 h-10 border-2 border-black flex items-center justify-center rounded-xl brutal-shadow text-xl font-black">V</div>
                <span className="font-headline font-black text-2xl tracking-tighter text-black">VYNESTO</span>
              </div>
              <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                The ultimate synchronization portal for modern academic survivors. One node to rule your campus life.
              </p>
              <div className="flex gap-4 pt-2">
                {['TW', 'IG', 'FB', 'YT'].map((sm) => (
                  <div key={sm} className="w-10 h-10 border-2 border-black rounded-lg flex items-center justify-center font-black text-xs brutal-shadow hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    {sm}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Core Modules</h4>
              <ul className="space-y-3 text-sm font-bold text-muted-foreground">
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Housing Node</li>
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Marketplace</li>
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Gig Protocols</li>
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Wellness Sync</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Governance</h4>
              <ul className="space-y-3 text-sm font-bold text-muted-foreground">
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Verification Process</li>
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Escrow Security</li>
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Terms of Service</li>
                <li className="hover:text-black cursor-pointer flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Partner Portal</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Newsletter</h4>
              <div className="space-y-4">
                <p className="text-xs font-bold text-muted-foreground">Stay synchronized with the latest drops and signals.</p>
                <div className="flex flex-col gap-2">
                  <Input placeholder="student@university.edu" className="border-2 border-black rounded-xl h-12 brutal-shadow" />
                  <Button className="w-full bg-black text-white font-black brutal-shadow rounded-xl h-12">INITIALIZE SYNC</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t-2 border-black/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">
              © 2024 VYNESTO ACADEMIC NETWORK • PROTOCOL V1.4.2
            </p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-accent" /> SECURE ESCROW</span>
              <span className="flex items-center gap-1 font-black text-black"><TrendingUp className="h-3 w-3 text-primary" /> 240K+ NODES SYNCED</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
