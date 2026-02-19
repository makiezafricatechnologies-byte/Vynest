
"use client";

import { Sidebar } from "@/components/landlord/Sidebar";
import { Topbar } from "@/components/landlord/Topbar";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();

  const userRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: userData, isLoading: isDataLoading } = useDoc(userRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace("/auth");
    }
    // Only allow landlords to see this portal
    if (!isUserLoading && !isDataLoading && userData && userData.role !== 'landlord') {
      router.replace("/dashboard");
    }
  }, [user, isUserLoading, userData, isDataLoading, router]);

  if (isUserLoading || isDataLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="font-black text-xs uppercase tracking-[0.4em] text-slate-400">Synchronizing Landlord Hub...</p>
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
