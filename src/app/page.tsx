import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, ShieldCheck, CheckCircle2, Star, MapPin, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';

const SPONSORS = ["Safaricom", "Equity Bank", "KCB", "Absa", "Coca-Cola", "Samsung", "Safaricom", "Equity Bank"];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary selection:text-white">
      {/* Navigation */}
      <header className="px-6 py-8 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white w-14 h-14 border-4 border-black flex items-center justify-center rounded-2xl brutal-shadow text-3xl font-black">V</div>
          <span className="font-headline font-black text-4xl tracking-tighter text-black">VYNESTO</span>
        </div>
        <Link href="/auth">
          <Button size="lg" className="rounded-full h-14 px-8 border-4 border-black brutal-shadow font-black text-lg bg-white text-black hover:bg-muted">
            PORTAL ACCESS
          </Button>
        </Link>
      </header>

      <main className="flex-1 space-y-24 pb-24">
        {/* Hero Node: Ecosystem Carousel */}
        <section className="px-6">
          <div className="max-w-7xl mx-auto">
            <Carousel className="w-full" opts={{ loop: true }}>
              <CarouselContent>
                {/* Sponsor Hook */}
                <CarouselItem>
                  <div className="relative h-[500px] md:h-[600px] w-full bg-primary border-4 border-black rounded-[3.5rem] overflow-hidden flex flex-col justify-center p-12 text-white brutal-shadow">
                    <div className="max-w-2xl space-y-6 relative z-10">
                      <Badge className="bg-warning text-black font-black text-sm px-4 py-1 border-2 border-black">PARTNER SPOTLIGHT</Badge>
                      <h1 className="text-5xl md:text-8xl leading-none">Power Up With Safaricom</h1>
                      <p className="text-xl font-medium text-white/90">Exclusive data bundles and devices for verified Vynesto students. Level up your research today.</p>
                      <Button className="h-16 px-10 rounded-full bg-white text-primary border-4 border-black brutal-shadow font-black text-xl hover:scale-105 transition-transform">
                        CLAIM BUNDLE
                      </Button>
                    </div>
                    <div className="absolute right-[-10%] top-[-10%] w-[60%] h-[120%] bg-white/10 rounded-full blur-3xl" />
                  </div>
                </CarouselItem>
                {/* Market Flash Sale */}
                <CarouselItem>
                  <div className="relative h-[500px] md:h-[600px] w-full bg-accent border-4 border-black rounded-[3.5rem] overflow-hidden flex flex-col justify-center p-12 text-white brutal-shadow">
                    <div className="max-w-2xl space-y-6 relative z-10">
                      <Badge className="bg-black text-white font-black text-sm px-4 py-1 border-2 border-white">FLASH NODE</Badge>
                      <h1 className="text-5xl md:text-8xl leading-none">Midnight Tech Drops</h1>
                      <p className="text-xl font-medium text-white/90">Laptops, tablets, and headphones at up to 60% off. Every Wednesday. Be synchronized.</p>
                      <Button className="h-16 px-10 rounded-full bg-black text-white border-4 border-white brutal-shadow font-black text-xl">
                        VIEW DROPS
                      </Button>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="left-8 border-4 border-black bg-white" />
                <CarouselNext className="right-8 border-4 border-black bg-white" />
              </div>
            </Carousel>
          </div>
        </section>

        {/* Sponsor Node: Grayscale Marquee */}
        <div className="relative py-12 bg-black overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...SPONSORS, ...SPONSORS].map((sponsor, i) => (
              <span key={i} className="mx-12 text-white/30 text-5xl font-black uppercase tracking-widest flex items-center gap-4">
                {sponsor} <div className="w-3 h-3 bg-white/20 rounded-full" />
              </span>
            ))}
          </div>
        </div>

        {/* Verified Grids Section */}
        <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Signal Stream Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl">Signal Stream</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-6 bg-white border-4 border-black rounded-[2rem] brutal-shadow space-y-2">
                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className="border-2 border-black font-black uppercase text-[10px]">CAMPUS BUZZ</Badge>
                    <span className="text-xs font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> 2h ago</span>
                  </div>
                  <h4 className="font-black text-sm uppercase">Main Campus Library extends hours to 24/7 for exam period.</h4>
                </div>
              ))}
            </div>
            <Button className="w-full h-14 rounded-2xl border-4 border-black font-black brutal-shadow bg-warning text-black">MORE SIGNALS</Button>
          </div>

          {/* Main Grids */}
          <div className="lg:col-span-3 space-y-16">
            {/* Market Grid: 2x4 */}
            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <h2 className="text-4xl">Market Grid</h2>
                <Link href="/shopping" className="font-black text-primary underline underline-offset-4">VIEW MARKETPLACE</Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="group relative bg-white border-4 border-black rounded-[2.5rem] overflow-hidden brutal-shadow transition-transform hover:-translate-y-2">
                    <div className="aspect-square bg-muted relative">
                      <img src={`https://picsum.photos/seed/market${i}/400/400`} alt="Product" className="object-cover w-full h-full" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-accent text-white border-2 border-black">-{i*5}%</Badge>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <h4 className="text-xs font-black truncate">STUDENT PRO DEVICE {i}</h4>
                      <div className="flex justify-between items-center">
                        <span className="font-black text-sm">KSh {(i * 1200).toLocaleString()}</span>
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
                          <Zap className="w-4 h-4 fill-warning text-warning" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shelter Grid: 2x4 */}
            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <h2 className="text-4xl">Shelter Grid</h2>
                <Link href="/housing" className="font-black text-primary underline underline-offset-4">SEARCH HOSTELS</Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="group bg-white border-4 border-black rounded-[2.5rem] overflow-hidden brutal-shadow hover:-translate-y-2 transition-transform">
                    <div className="aspect-[4/3] relative">
                      <img src={`https://picsum.photos/seed/shelter${i}/400/300`} alt="Hostel" className="object-cover w-full h-full" />
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        <Badge className="bg-white text-black border-2 border-black font-black flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-accent" /> GPS VERIFIED
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4 space-y-1">
                      <h4 className="text-xs font-black truncate">VYNESTO HEIGHTS {i}</h4>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1 font-bold">
                        <MapPin className="w-3 h-3" /> 500m FROM GATE
                      </p>
                      <div className="pt-2">
                        <span className="text-sm font-black text-primary">KSh {(8000 + i * 500).toLocaleString()}/mo</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="p-12 bg-black text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl">VYNESTO</h2>
            <p className="text-white/60 font-medium">The ultimate node synchronization portal for the modern academic survivor.</p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-black uppercase text-sm">Protocols</h4>
              <ul className="space-y-2 text-white/50 font-bold text-sm">
                <li>Verification</li>
                <li>Escrow Terms</li>
                <li>Campus Safety</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-black uppercase text-sm">Nodes</h4>
              <ul className="space-y-2 text-white/50 font-bold text-sm">
                <li>Housing</li>
                <li>Market</li>
                <li>AI Study</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-black uppercase text-sm">Newsletter</h4>
            <div className="flex gap-2">
              <input className="bg-white/10 border-2 border-white/20 rounded-xl px-4 flex-1 text-sm outline-none focus:border-white transition-colors" placeholder="student@edu.ke" />
              <Button className="bg-white text-black font-black rounded-xl">JOIN</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}