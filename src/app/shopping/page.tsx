
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Filter, Heart, Plus, Trash2, X, ShoppingBag } from "lucide-react";
import { useState, useMemo } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { useRouter, useSearchParams } from "next/navigation";

const PRODUCTS = [
  { id: "p1", name: "Premium Maize Flour 2kg", price: 180, category: "Essentials", image: "https://picsum.photos/seed/flour/600/600", rating: 4.9 },
  { id: "p2", name: "Modern Laptop Backpack", price: 3500, category: "Accessories", image: "https://picsum.photos/seed/p1/400/400", rating: 4.5 },
  { id: "p3", name: "Ergonomic Study Chair", price: 8200, category: "Furniture", image: "https://picsum.photos/seed/p2/400/400", rating: 4.8 },
  { id: "p4", name: "Noise Cancelling Headphones", price: 5400, category: "Electronics", image: "https://picsum.photos/seed/p3/400/400", rating: 4.2 },
  { id: "p5", name: "Smart Table Lamp", price: 2100, category: "Electronics", image: "https://picsum.photos/seed/p4/400/400", rating: 4.6 },
  { id: "p6", name: "Radiance Beauty Set", price: 1250, category: "Wellness", image: "https://picsum.photos/seed/beauty/600/600", rating: 4.7 },
];

export default function ShoppingPage() {
  const [cart, setCart] = useState<{product: typeof PRODUCTS[0], qty: number}[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const searchQuery = searchParams.get('search')?.toLowerCase() || "";

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return PRODUCTS;
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery) || 
      p.category.toLowerCase().includes(searchQuery)
    );
  }, [searchQuery]);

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

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const checkoutName = cart.length === 1 ? cart[0].product.name : `${cart[0].product.name} & ${cart.length - 1} more`;
    router.push(`/checkout?type=shopping&amount=${total}&name=${encodeURIComponent(checkoutName)}`);
  };

  const clearSearch = () => {
    router.push('/shopping');
  };

  return (
    <div className="pb-32 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-10 md:space-y-16">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end py-10 gap-10 px-2">
          <div className="space-y-4">
            <div className="flex items-center gap-6">
              <div className="p-5 bg-slate-900 text-white rounded-3xl shadow-2xl">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-none">Market Hub</h2>
            </div>
            <p className="text-slate-400 font-black uppercase text-[10px] md:text-xs tracking-[0.4em] ml-2">Essential Scholar Marketplace 2026</p>
            {searchQuery && (
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none flex items-center gap-3 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-sm">
                SYNCHRONIZING: "{searchQuery}"
                <X className="h-4 w-4 cursor-pointer hover:text-rose-500 transition-colors" onClick={clearSearch} />
              </Badge>
            )}
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative h-16 w-16 md:h-20 md:w-20 rounded-3xl shadow-2xl bg-white border-none hover:bg-slate-50">
                <ShoppingCart className="h-8 w-8 md:h-10 md:w-10 text-slate-900" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-7 h-7 rounded-full flex items-center justify-center font-black border-4 border-white shadow-xl">
                    {cart.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md bg-white rounded-l-[3rem] border-none shadow-2xl p-10">
              <SheetHeader>
                <SheetTitle className="text-3xl font-headline font-black">Scholar Basket</SheetTitle>
              </SheetHeader>
              <div className="mt-10 space-y-8 overflow-y-auto max-h-[60vh] pr-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-6">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto shadow-inner">
                      <ShoppingCart className="h-12 w-12 text-slate-200" />
                    </div>
                    <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Your basket is currently empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-6 items-center bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                      <img src={item.product.image} className="w-20 h-20 rounded-[1.5rem] object-cover shadow-md" alt="" />
                      <div className="flex-1">
                        <h4 className="font-black text-base leading-tight line-clamp-1">{item.product.name}</h4>
                        <p className="text-sm text-slate-500 font-bold mt-1">KSh {item.product.price.toLocaleString()} x {item.qty}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)} className="h-12 w-12 rounded-xl text-slate-300 hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="absolute bottom-10 left-10 right-10 space-y-8">
                  <div className="flex justify-between items-end border-t pt-8">
                    <div className="space-y-2">
                      <span className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em]">Total Hub Commitment</span>
                      <p className="text-4xl font-black text-slate-900 tracking-tighter leading-none">KSh {total.toLocaleString()}</p>
                    </div>
                  </div>
                  <Button onClick={handleCheckout} className="w-full h-20 rounded-[2rem] font-black text-xl bg-primary shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform">
                    INITIALIZE CHECKOUT
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {/* Listings Node */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-10 px-2">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Card key={product.id} className="border-none shadow-sm group bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden hover:shadow-3xl transition-all duration-700">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <Button variant="ghost" size="icon" className="absolute top-6 right-6 h-12 w-12 rounded-2xl bg-white/90 backdrop-blur hover:bg-white shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="h-6 w-6 text-slate-400 hover:text-rose-500 transition-colors" />
                  </Button>
                </div>
                <CardContent className="p-8 md:p-10 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] text-primary font-black uppercase tracking-widest">{product.category}</span>
                    <h4 className="font-black text-slate-900 leading-tight h-12 md:h-14 line-clamp-2 text-sm md:text-base">{product.name}</h4>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-2xl md:text-3xl font-headline font-black text-slate-900 tracking-tighter">KSh {product.price.toLocaleString()}</span>
                    <Button 
                      size="icon" 
                      className="h-12 w-12 md:h-14 md:w-14 rounded-2xl bg-slate-900 text-white shadow-2xl hover:bg-primary transition-all active:scale-90"
                      onClick={() => addToCart(product)}
                    >
                      <Plus className="h-6 w-6 md:h-8 md:w-8" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-32 text-center space-y-8 bg-white rounded-[4rem] shadow-inner border border-slate-50">
              <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Search className="h-16 w-16 text-slate-100" />
              </div>
              <div className="space-y-3">
                <p className="text-slate-400 font-black uppercase tracking-[0.5em] text-xs">No matching nodes found</p>
                <p className="text-slate-300 text-sm font-medium">Try broader search telemetry</p>
              </div>
              <Button variant="outline" onClick={clearSearch} className="rounded-2xl border-slate-200 font-black uppercase tracking-widest text-[10px] h-14 px-10 hover:bg-slate-50">Clear Filters</Button>
            </div>
          )}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
