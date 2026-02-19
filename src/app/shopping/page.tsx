"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Plus, Trash2, X, ShoppingBag, Heart } from "lucide-react";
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
    toast({ title: "Added to Cart", description: `${product.name} synchronized.` });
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

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 px-2">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h2 className="text-3xl md:text-5xl">Market Hub</h2>
            </div>
            <p className="text-slate-400 font-black uppercase text-[9px] tracking-[0.3em] ml-1">Essential Scholar Marketplace</p>
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative h-12 w-12 rounded-2xl shadow-md bg-white border-none">
                <ShoppingCart className="h-5 w-5 text-slate-900" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-black border-2 border-white">
                    {cart.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-sm rounded-l-[2rem] p-8">
              <SheetHeader>
                <SheetTitle className="text-2xl">Scholar Basket</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-4 overflow-y-auto max-h-[60vh]">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-4">
                    <ShoppingCart className="h-10 w-10 text-slate-200 mx-auto" />
                    <p className="text-[10px] font-black uppercase text-slate-400">Your basket is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <img src={item.product.image} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt="" />
                      <div className="flex-1">
                        <h4 className="font-black text-xs leading-tight line-clamp-1">{item.product.name}</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">KSh {item.product.price.toLocaleString()} x {item.qty}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)} className="h-8 w-8 text-slate-300 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="absolute bottom-8 left-8 right-8 space-y-4">
                  <div className="flex justify-between items-end border-t pt-4">
                    <div>
                      <span className="text-slate-400 font-black uppercase text-[8px] tracking-[0.2em]">Total Commitment</span>
                      <p className="text-2xl font-black text-slate-900">KSh {total.toLocaleString()}</p>
                    </div>
                  </div>
                  <Button onClick={handleCheckout} className="w-full h-12 rounded-xl font-black text-sm bg-primary shadow-lg">
                    INITIALIZE CHECKOUT
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 px-2">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="smart-card overflow-hidden group">
              <div className="relative aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 rounded-lg bg-white/80 backdrop-blur opacity-0 group-hover:opacity-100 transition-all">
                  <Heart className="h-4 w-4 text-slate-400 hover:text-rose-500" />
                </Button>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1">
                  <span className="text-[8px] text-primary font-black uppercase tracking-widest">{product.category}</span>
                  <h4 className="font-black text-slate-900 leading-tight h-10 line-clamp-2 text-xs">{product.name}</h4>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base font-black text-slate-900">KSh {product.price.toLocaleString()}</span>
                  <Button 
                    size="icon" 
                    className="h-8 w-8 rounded-lg bg-slate-900 text-white shadow-md hover:bg-primary transition-all"
                    onClick={() => addToCart(product)}
                  >
                    <Plus className="h-4 w-4" />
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