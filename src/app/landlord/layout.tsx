
"use client";

import { Topbar } from "@/components/landlord/Topbar";
import { LandlordNavbar } from "@/components/landlord/Navbar";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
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
    // Development Mode: Only redirect to auth if totally unauthenticated
    if (!isUserLoading && !user && !pathname.includes('/auth')) {
      router.replace("/landlord/auth");
    }
  }, [user, isUserLoading, router, pathname]);

  if (pathname.includes('/auth')) {
    return <>{children}</>;
  }

  if (isUserLoading || isDataLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#0F172A] gap-6">
        <Logo size="lg" variant="light" className="bg-[#1E3A8A] rounded-[2rem] p-4 shadow-2xl animate-pulse" />
        <Loader2 className="h-8 w-8 animate-spin text-[#FBBF24]" />
      </div>
    );
  }

  // Development Mode: Verification Wall Removed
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
