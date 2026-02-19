
"use client";

import { Bell, Search, User, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export function Topbar() {
  const { user } = useUser();
  const db = useFirestore();

  const landlordRef = useMemoFirebase(() => 
    (db && user) ? doc(db, "students", user.uid) : null, 
    [db, user]
  );
  const { data: landlordData } = useDoc(landlordRef);

  return (
    <header className="h-20 bg-white border-b border-slate-100 flex items-center px-10 sticky top-0 z-40">
      <div className="flex-1 flex items-center gap-6">
        <div className="relative w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search bookings, tenants, or properties..." 
            className="pl-12 h-11 bg-slate-50 border-none rounded-xl font-medium focus-visible:ring-primary/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Verified Partner</span>
        </div>

        <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
        </button>

        <div className="flex items-center gap-4 border-l pl-8 border-slate-100">
          <div className="text-right">
            <p className="text-sm font-black text-slate-900 leading-none">{landlordData?.name || "Premium Landlord"}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">ID: {user?.uid.substring(0, 8)}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black shadow-lg">
            {landlordData?.name?.[0] || <User className="h-5 w-5" />}
          </div>
        </div>
      </div>
    </header>
  );
}
