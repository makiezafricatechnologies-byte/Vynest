
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Filter, Heart, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/hooks/use-toast";

const PRODUCTS = [
  { id: "1", name: "Modern Laptop Backpack", price: 3500, category: "Accessories", image: "https://picsum.photos/seed/p1/400/400", rating: 4.5 },
  { id: "2", name: "Ergonomic Study Chair", price: 8200, category: "Furniture", image: "https://picsum.photos/seed/p2/400/400", rating: 4.8 },
  { id: "3", name: "Noise Cancelling Headphones", price: 5400, category: "Electronics", image: "https://picsum.photos/seed/p3/400/400", rating: 4.2 },
  { id: "4", name: "Smart Table Lamp", price: 2100, category: "Electronics", image: "https://picsum.photos/seed/p4/400/400", rating: 4.6 },
  { id: "5", name: "Reusable Water Bottle", price: 950, category: "Essentials", image: "https://picsum.photos/seed/p5/400/400", rating: 4.9 },
  { id: "6", name: "Sticky Note Set (10pk)", price: 450, category: "Stationery", image: "https://picsum.photos/seed/p6/400/400", rating: 4.3 },
];

export default function ShoppingPage() {
  const [cart, setCart] = useState<{product: typeof PRODUCTS[0], qty: number}[]>([]);

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { product, qty: 1 }];
    });
    toast({ title: "Added to Cart", description: `${product.name} synchronized with your basket.` });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.product.id !== id));
  };

  const total = cart.reduce((acc, curr) => acc + (curr.product.price * curr.qty), 0);

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-headline font-black">Vynesto Marketplace</h2>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative h-12 w-12 rounded-2xl shadow-sm bg-white border-2">
                <ShoppingCart className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white">
                    {cart.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md bg-white rounded-l-[2.5rem]">
              <SheetHeader>
                <SheetTitle className="text-2xl font-headline font-black">Scholar Basket</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-6 overflow-y-auto max-h-[60vh] pr-2">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-4">
                    <ShoppingCart className="h-16 w-16 mx-auto text-slate-200" />
                    <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">Basket is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border">
                      <img src={item.product.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm leading-tight">{item.product.name}</h4>
                        <p className="text-xs text-slate-500 font-bold">KSh {item.product.price.toLocaleString()} x {item.qty}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)} className="text-slate-400 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="absolute bottom-10 left-6 right-6 space-y-4">
                  <div className="flex justify-between items-end border-t pt-4">
                    <span className="text-slate-500 font-black uppercase text-[10px] tracking-widest">Total Sync Amount</span>
                    <span className="text-2xl font-black">KSh {total.toLocaleString()}</span>
                  </div>
                  <Button className="w-full h-14 rounded-2xl font-black text-lg bg-primary shadow-lg shadow-primary/20">
                    INITIALIZE CHECKOUT
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search products..." className="pl-10 h-12 rounded-2xl bg-white border-2" />
          </div>
          <Button variant="outline" className="rounded-2xl h-12 px-6 border-2 font-bold">
            <Filter className="h-4 w-4 mr-2" /> Categories
          </Button>
        </div>

        {/* Promo Banner */}
        <div className="bg-primary rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 space-y-2">
            <Badge className="bg-white/20 text-white border-none">FLASH SALE 2026</Badge>
            <h3 className="text-4xl font-headline font-black leading-tight">Sync & Save</h3>
            <p className="text-sm text-primary-foreground/80 max-w-[250px] font-medium leading-relaxed">Get up to 40% off on all academic essentials this week.</p>
            <Button variant="secondary" className="bg-white text-primary rounded-xl mt-4 font-black px-8 h-12 hover:scale-105 transition-transform">Shop Hub</Button>
          </div>
          <ShoppingCart className="absolute -right-8 top-1/2 -translate-y-1/2 w-64 h-64 opacity-10" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <Card key={product.id} className="border-none shadow-sm group bg-white rounded-[2rem] overflow-hidden hover:shadow-xl transition-all">
              <div className="relative aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-10 w-10 rounded-xl bg-white/80 backdrop-blur hover:bg-white shadow-sm">
                  <Heart className="h-5 w-5 text-slate-400 hover:text-rose-500 transition-colors" />
                </Button>
              </div>
              <CardContent className="p-5 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{product.category}</span>
                  <h4 className="font-bold text-slate-900 leading-tight h-10 line-clamp-2">{product.name}</h4>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-headline font-black text-primary">KSh {product.price.toLocaleString()}</span>
                  <Button 
                    size="icon" 
                    className="h-10 w-10 rounded-xl bg-slate-900 text-white shadow-md hover:bg-primary transition-colors"
                    onClick={() => addToCart(product)}
                  >
                    <Plus className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
