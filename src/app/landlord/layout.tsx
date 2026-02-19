
"use client";

import { Topbar } from "@/components/landlord/Topbar";
import { LandlordNavbar } from "@/components/landlord/Navbar";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ShieldAlert, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const pathname = usePathname();

  const userRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: userData, isLoading: isDataLoading } = useDoc(userRef);

  useEffect(() => {
    // 1. If auth is done loading and no user, only redirect to auth if NOT already on auth page
    if (!isUserLoading && !user && !pathname.includes('/auth')) {
      router.replace("/landlord/auth");
      return;
    }

    // 2. If data is done loading and user is NOT a landlord, kick back to student dashboard
    if (!isUserLoading && !isDataLoading && userData && userData.role !== 'landlord' && !pathname.includes('/auth')) {
      router.replace("/dashboard");
    }
  }, [user, isUserLoading, userData, isDataLoading, router, pathname]);

  // Don't show the layout (navbar/topbar) on the auth page
  if (pathname.includes('/auth')) {
    return <>{children}</>;
  }

  // Handle loading states for the main dashboard
  if (isUserLoading || isDataLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#0F172A] gap-6">
        <div className="relative">
          <Logo size="lg" variant="light" className="bg-[#1E3A8A] rounded-[2rem] p-4 shadow-2xl animate-pulse" />
          <div className="absolute inset-0 bg-[#FBBF24]/20 blur-3xl rounded-full -z-10" />
        </div>
        <div className="space-y-2 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#FBBF24] mx-auto" />
          <p className="font-black text-[10px] uppercase tracking-[0.5em] text-slate-400">Synchronizing Partner Hub 2026...</p>
        </div>
      </div>
    );
  }

  // Verification Wall: Block access if the landlord isn't verified by Vynesto Admin
  if (userData && userData.role === 'landlord' && !userData.isVerified) {
    return (
      <div className="min-h-screen bg-slate-50 font-body flex flex-col pb-24">
        <Topbar />
        <main className="flex-1 p-10 flex flex-col items-center justify-center text-center space-y-10">
          <div className="relative">
            <div className="w-32 h-32 bg-amber-50 text-[#FBBF24] rounded-[3rem] flex items-center justify-center shadow-inner animate-pulse border-4 border-white">
              <ShieldAlert className="h-16 w-16" />
            </div>
            <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-[#FBBF24] animate-bounce" />
          </div>
          <div className="space-y-4 max-w-xl">
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-tight">Institutional Verification Node Pending</h2>
            <p className="text-slate-400 font-medium text-lg leading-relaxed px-6">Your partner hub is currently locked. A Vynesto admin must verify your credentials and initialize your first asset listing (KES 1,000 node) before the ledger unlocks.</p>
          </div>
          <div className="flex gap-4">
            <Button className="h-16 px-10 rounded-2xl bg-slate-900 text-white font-black uppercase text-xs tracking-widest shadow-xl hover:bg-[#1E3A8A] transition-all">
              INITIALIZE FIRST LISTING
            </Button>
            <Button variant="outline" className="h-16 px-10 rounded-2xl border-slate-200 font-black uppercase text-xs tracking-widest bg-white">
              SUPPORT HUB
            </Button>
          </div>
        </main>
        <LandlordNavbar />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-body flex flex-col pb-24">
      <Topbar />
      <main className="flex-1">
        {children}
      </main>
      <LandlordNavbar />
    </div>
  );
}
