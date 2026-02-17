
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-white p-2 rounded-xl font-headline font-bold text-xl">V</div>
          <span className="font-headline font-bold text-2xl tracking-tight text-primary">Vynesto</span>
        </div>
        <Link href="/auth">
          <Button variant="outline" className="rounded-full">Log In</Button>
        </Link>
      </header>

      <main className="flex-1">
        <section className="px-6 py-12 text-center md:py-24">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
              The Ultimate <span className="text-primary">Super-App</span> for the Modern Student.
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Housing, shopping, AI study tools, and emergency support—all in one place. Built for students, by innovators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/auth">
                <Button size="lg" className="rounded-full h-14 px-8 w-full sm:w-auto font-semibold">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="secondary" className="rounded-full h-14 px-8 w-full sm:w-auto font-semibold">
                View Features
              </Button>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 bg-white border-y border-border">
          <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-background border border-border space-y-4">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-2xl text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-headline font-bold">Fast Payments</h3>
              <p className="text-muted-foreground">Seamless M-Pesa integration for rent and shopping. No more waiting, just click and go.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background border border-border space-y-4">
              <div className="w-12 h-12 bg-accent/10 flex items-center justify-center rounded-2xl text-accent">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-headline font-bold">Safe Housing</h3>
              <p className="text-muted-foreground">Verified listings with secure escrow payments. Your peace of mind is our priority.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background border border-border space-y-4">
              <div className="w-12 h-12 bg-secondary flex items-center justify-center rounded-2xl text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-headline font-bold">Earn Rewards</h3>
              <p className="text-muted-foreground">Get points for every booking and purchase. Redeem them for campus discounts and perks.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="p-8 text-center text-sm text-muted-foreground">
        © 2024 Vynesto Student Portal. All rights reserved.
      </footer>
    </div>
  );
}
