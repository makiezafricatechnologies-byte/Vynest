
"use client";

import { Sidebar } from "@/components/landlord/Sidebar";
import { Topbar } from "@/components/landlord/Topbar";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    // CRITICAL: We skip this check if we are on the auth page to allow logout/role switching
    if (!isUserLoading && !isDataLoading && userData && userData.role !== 'landlord' && !pathname.includes('/auth')) {
      router.replace("/dashboard");
    }
  }, [user, isUserLoading, userData, isDataLoading, router, pathname]);

  // Don't show the layout (sidebar/topbar) on the auth page
  if (pathname.includes('/auth')) {
    return <>{children}</>;
  }

  // Handle loading states for the main dashboard
  if (isUserLoading || isDataLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="font-black text-xs uppercase tracking-[0.4em] text-slate-400">Synchronizing Landlord Hub...</p>
      </div>
    );
  }

  // Verification Wall: Block access if the landlord isn't verified by Vynesto Admin
  if (userData && userData.role === 'landlord' && !userData.isVerified) {
    return (
      <div className="min-h-screen bg-slate-50 font-body flex">
        <Sidebar />
        <div className="flex-1 ml-72 flex flex-col">
          <Topbar />
          <main className="flex-1 p-10 flex flex-col items-center justify-center text-center space-y-8">
            <div className="w-24 h-24 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center shadow-inner animate-pulse">
              <ShieldAlert className="h-12 w-12" />
            </div>
            <div className="space-y-3 max-w-lg">
              <h2 className="text-4xl font-black uppercase tracking-tight">Institutional Verification Pending</h2>
              <p className="text-slate-400 font-medium leading-relaxed">Your partner hub is locked. A Vynesto admin must verify your documents and initialize your first listing (KES 1,000 fee node) before you can access the asset ledger.</p>
            </div>
            <Button variant="outline" className="h-14 px-8 rounded-xl font-black uppercase text-xs tracking-widest border-slate-200">
              CONTACT SUPPORT HUB
            </Button>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-body flex">
      <Sidebar />
      <div className="flex-1 ml-72 flex flex-col">
        <Topbar />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
