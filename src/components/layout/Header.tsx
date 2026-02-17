"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Search, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase";

export function Header() {
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b px-4 py-3">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="bg-primary text-white p-2 rounded-lg font-bold text-lg shadow-sm">V</div>
          <span className="font-bold text-xl tracking-tight text-slate-900">Vynesto</span>
        </Link>
        
        <div className="flex items-center gap-3">
          <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
            <MessageSquare className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <Link href="/profile">
            <Avatar className="h-10 w-10 border-2 border-slate-100 shadow-sm">
              <AvatarImage src={user?.photoURL || ""} />
              <AvatarFallback className="bg-slate-100 text-primary font-bold">{user?.displayName?.[0] || "U"}</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  );
}