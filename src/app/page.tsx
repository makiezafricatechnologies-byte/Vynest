
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Search, Zap, MapPin, BookOpen, Briefcase, Flame, Star, 
  ChevronRight, Calendar, Phone, Mail, Globe, Sparkles 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious 
} from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';

const SPONSORS = ["Safaricom", "Equity Bank", "KCB", "Absa", "Coca-Cola", "Samsung"];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      {/* Jumia-Style Search Header */}
      <header className="sticky top-0 z-50 bg-white border-b modern-shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-primary text-white w-12 h-12 flex items-center justify-center rounded-2xl shadow-lg text-2xl font-black">V</div>
            <span className="font-headline font-bold text-2xl tracking-tighter">VYNESTO</span>
          </Link>

          <div className="relative flex-1 w-full max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search courses, hostels, or student gear..." 
              className="w-full h-14 pl-12 rounded-2xl bg-slate-100/50 border-none focus-visible:ring-primary focus-visible:bg-white transition-all shadow-inner"
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth">
              <Button className="rounded-2xl px-8 h-12 font-bold shadow-lg shadow-primary/20">Sign In</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-16 pb-24">
        {/* Ecosystem Hero Section */}
        <section className="pt-8 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="hidden lg:block glass-card rounded-3xl p-8 space-y-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Explore Nodes</h3>
              <nav className="space-y-4">
                {[
                  { name: "Academy", icon: <BookOpen />, color: "text-violet-600" },
                  { name: "Shelter Hub", icon: <MapPin />, color: "text-blue-600" },
                  { name: "Gig Network", icon: <Briefcase />, color: "text-emerald-600" },
                  { name: "Marketplace", icon: <Zap />, color: "text-amber-600" },
                  { name: "Flash Deals", icon: <Flame />, color: "text-rose-600" }
                ].map((cat) => (
                  <Link key={cat.name} href="#" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white transition-all group">
                    <span className={`${cat.color} group-hover:scale-110 transition-transform`}>{cat.icon}</span>
                    <span className="text-sm font-bold text-slate-700">{cat.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-3">
              <Carousel className="w-full rounded-[2.5rem] overflow-hidden shadow-2xl" opts={{ loop: true }}>
                <CarouselContent>
                  <CarouselItem>
                    <div className="relative h-[450px] bg-primary flex flex-col justify-center p-16 text-white overflow-hidden">
                      <div className="max-w-xl space-y-6 relative z-10">
                        <Badge className="bg-accent text-white border-none font-bold px-4 py-1">PROMOTION</Badge>
                        <h1 className="text-6xl font-headline font-bold leading-none">Safaricom Node Sync</h1>
                        <p className="text-xl opacity-90 font-medium">Verified students get 20GB monthly for academic research and campus life stories.</p>
                        <Button className="h-16 px-12 rounded-2xl bg-white text-primary hover:bg-slate-100 font-bold text-xl shadow-xl">Get Bundle Now</Button>
                      </div>
                      <img src="https://picsum.photos/seed/vynhero1/1200/800" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Hero" />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="left-6" />
                <CarouselNext className="right-6" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* Grids with Jumia 2x4 layout */}
        <section className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-headline font-bold flex items-center gap-3">
              <Flame className="text-rose-600 h-8 w-8" /> Flash Marketplace Deals
            </h2>
            <Link href="/shopping" className="text-primary font-bold hover:underline">See All Deals</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group glass-card rounded-3xl overflow-hidden hover:-translate-y-2 transition-all">
                <div className="aspect-square relative overflow-hidden bg-slate-100">
                  <img src={`https://picsum.photos/seed/p${i}/600/600`} alt="Product" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                  <Badge className="absolute top-4 right-4 bg-rose-600 border-none">-{i*5}%</Badge>
                </div>
                <div className="p-6 space-y-3">
                  <h4 className="font-bold text-slate-800 truncate">Vynesto Smart Node {i}</h4>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-primary font-black text-lg">KSh {(i * 950).toLocaleString()}</span>
                    <Button size="icon" className="rounded-xl h-10 w-10"><Zap className="h-5 w-5" /></Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Housing Grid */}
        <section className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-headline font-bold">Verified Shelter Hub</h2>
            <Link href="/housing" className="text-primary font-bold">View Map</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group glass-card rounded-3xl overflow-hidden hover:-translate-y-2 transition-all">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={`https://picsum.photos/seed/h${i}/600/450`} alt="Hostel" className="object-cover w-full h-full" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-emerald-600 border-none flex items-center gap-1 font-bold">
                      <Star className="h-3 w-3 fill-white" /> 4.{i%5+5}
                    </Badge>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h4 className="font-bold text-slate-900 truncate">Residence Node {100+i}</h4>
                  <p className="text-xs text-slate-500 font-bold flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> 500m to Main Gate
                  </p>
                  <div className="pt-4 flex justify-between items-center border-t">
                    <span className="text-emerald-600 font-black">KSh {(12000 + i * 500).toLocaleString()}/mo</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Beautiful Slides for Gigs & Events */}
        <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-3xl font-headline font-bold">Active Campus Gigs</h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="glass-card rounded-[2.5rem] p-10 h-72 flex flex-col justify-between group cursor-pointer hover:border-emerald-500/50">
                      <div className="flex justify-between items-start">
                        <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600"><Briefcase className="h-8 w-8" /></div>
                        <Badge variant="outline" className="border-emerald-200 text-emerald-600 font-bold px-4 py-1">KSh 3,500</Badge>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-2xl font-bold">Technical Peer Tutor {i}</h4>
                        <p className="text-slate-500 text-sm">Help 1st year students synchronize with Python protocols.</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl font-headline font-bold">Upcoming Events</h3>
            <Carousel className="w-full">
              <CarouselContent>
                {[1, 2, 3].map((i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-72 rounded-[2.5rem] overflow-hidden shadow-xl group">
                      <img src={`https://picsum.photos/seed/ev${i}/800/600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="event" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end text-white">
                        <Badge className="w-fit bg-primary mb-3">WORKSHOP</Badge>
                        <h4 className="text-2xl font-bold">Vynesto Innovation Summit</h4>
                        <div className="flex items-center gap-4 text-sm font-medium mt-2 opacity-80">
                          <Calendar className="h-4 w-4" /> NOV 24 • MAIN HALL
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
      <footer className="bg-slate-900 pt-24 pb-12 px-6 relative overflow-hidden">
        <img src="https://picsum.photos/seed/vynfooter/1920/600" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" alt="BG" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-6">
              <img src="https://picsum.photos/seed/ezra/200/200" className="w-24 h-24 rounded-full border-4 border-primary shadow-2xl" alt="CEO" />
              <div>
                <h4 className="text-white font-bold text-xl leading-none">Hon. Ezra Maina</h4>
                <p className="text-primary font-bold text-xs uppercase tracking-widest mt-1">CEO, Vynesto Network</p>
              </div>
            </div>
            <blockquote className="text-2xl text-slate-300 font-medium leading-relaxed italic">
              "We aren't just an app; we are your survival node. Vynesto synchronizes every student's academic journey with real-world opportunities."
            </blockquote>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <h5 className="text-white font-bold uppercase tracking-widest text-xs opacity-60">Command Center</h5>
            <div className="space-y-4 text-slate-400 font-medium">
              <a href="tel:+254104334439" className="flex items-center gap-4 hover:text-white transition-colors">
                <div className="p-3 rounded-xl bg-white/5"><Phone className="h-5 w-5" /></div> +254 104 334 439
              </a>
              <a href="tel:+254793408244" className="flex items-center gap-4 hover:text-white transition-colors">
                <div className="p-3 rounded-xl bg-white/5"><Phone className="h-5 w-5" /></div> +254 793 408 244
              </a>
              <a href="mailto:info@vynesto.com" className="flex items-center gap-4 hover:text-white transition-colors">
                <div className="p-3 rounded-xl bg-white/5"><Mail className="h-5 w-5" /></div> info@vynesto.com
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <h5 className="text-white font-bold uppercase tracking-widest text-xs opacity-60">Governance</h5>
            <ul className="space-y-3 text-sm text-slate-400 font-medium">
              <li><Link href="#" className="hover:text-primary">Verification Protocol</Link></li>
              <li><Link href="#" className="hover:text-primary">Security Rules</Link></li>
              <li><Link href="#" className="hover:text-primary">Scholarship Governance</Link></li>
              <li><Link href="#" className="hover:text-primary">Partner Portals</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-white w-8 h-8 flex items-center justify-center rounded-lg font-black">V</div>
            <span className="text-white font-bold text-lg tracking-tighter uppercase">Vynesto Protocol 2.4</span>
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.5em]">
            © 2024 VYNESTO ACADEMIC NETWORK • ALL SYSTEMS NOMINAL
          </p>
        </div>
      </footer>
    </div>
  );
}
