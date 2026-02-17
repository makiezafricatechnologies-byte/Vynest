
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Search } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-border px-4 py-3">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="bg-primary text-white p-2 rounded-xl font-headline font-bold text-xl">V</div>
          <span className="font-headline font-bold text-xl tracking-tight text-primary">Vynesto</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <button className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-white"></span>
          </button>
          <Link href="/profile">
            <Avatar className="h-9 w-9 border-2 border-primary/20">
              <AvatarImage src="https://picsum.photos/seed/user1/100/100" />
              <AvatarFallback>JS</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  );
}
