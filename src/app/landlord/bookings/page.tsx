
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CalendarCheck, 
  Search, 
  SlidersHorizontal, 
  CheckCircle2, 
  XCircle,
  MessageSquare,
  ChevronRight,
  Loader2,
  Clock,
  User
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";

export default function LandlordBookings() {
  const { user } = useUser();
  const db = useFirestore();

  const bookingsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "bookings"), 
      where("landlordId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
  }, [db, user]);

  const { data: bookings, isLoading } = useCollection(bookingsQuery);

  return (
    <div className="p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-black tracking-tighter">Booking Ledger</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">Scholar Synchronization History 2026</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="h-14 px-8 rounded-2xl border-slate-100 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 shadow-sm">
            Export Nodes
          </Button>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-primary transition-colors" />
          <Input placeholder="Filter scholar syncs by ID or property..." className="pl-14 h-16 bg-white border-none rounded-2xl shadow-sm text-lg font-bold" />
        </div>
        <Button variant="outline" className="h-16 w-16 rounded-2xl bg-white border-none shadow-sm">
          <SlidersHorizontal className="h-6 w-6" />
        </Button>
      </div>

      <Card className="rounded-[3.5rem] border-none shadow-sm bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow className="border-none hover:bg-transparent">
              <TableHead className="px-10 h-16 font-black text-[9px] uppercase tracking-widest text-slate-400">Scholar ID Node</TableHead>
              <TableHead className="h-16 font-black text-[9px] uppercase tracking-widest text-slate-400">Property Hub</TableHead>
              <TableHead className="h-16 font-black text-[9px] uppercase tracking-widest text-slate-400">Financial Node</TableHead>
              <TableHead className="h-16 font-black text-[9px] uppercase tracking-widest text-slate-400">Sync Status</TableHead>
              <TableHead className="h-16 font-black text-[9px] uppercase tracking-widest text-slate-400 text-right pr-10">Actions Hub</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-64 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-10 w-10 animate-spin text-primary opacity-20" />
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Decrypting Ledger...</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : bookings?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-64 text-center">
                  <p className="text-slate-300 font-black text-[10px] uppercase tracking-[0.4em]">No active reservations synchronized</p>
                </TableCell>
              </TableRow>
            ) : (
              bookings?.map((b) => (
                <TableRow key={b.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors h-28">
                  <TableCell className="px-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 shadow-inner">
                        <User className="h-5 w-5" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm font-black text-slate-900 leading-none">Scholar #{b.studentId.substring(0, 6).toUpperCase()}</p>
                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Applied: {new Date(b.createdAt?.toDate?.() || Date.now()).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-xs font-black text-slate-700 uppercase leading-none">Vynesto suites</p>
                    <p className="text-[8px] text-slate-400 font-bold uppercase mt-1 tracking-widest">Premium Node</p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-black text-slate-900">KSh {b.amountPaid?.toLocaleString() || "0"}</p>
                    <p className="text-[8px] text-emerald-500 font-black uppercase tracking-widest">Escrow Locked</p>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'} border-none font-black text-[8px] uppercase tracking-widest px-4 py-1.5`}>
                      {b.status === 'escrow_locked' ? 'PENDING SYNC' : b.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-10">
                    <div className="flex justify-end gap-3">
                      <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl bg-slate-50 text-slate-400 hover:text-primary transition-all">
                        <MessageSquare className="h-5 w-5" />
                      </Button>
                      <Button className="h-11 px-6 rounded-xl bg-slate-900 font-black text-[10px] uppercase tracking-widest shadow-lg">
                        FINALIZE
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
