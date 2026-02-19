"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Filter, Heart, Plus, Trash2, X } from "lucide-react";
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
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-headline font-black tracking-tight">Vynesto Marketplace</h2>
            {searchQuery && (
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none flex items-center gap-2 px-4 py-1.5 rounded-full">
                Results for: "{searchQuery}"
                <X className="h-3 w-3 cursor-pointer" onClick={clearSearch} />
              </Badge>
            )}
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative h-14 w-14 rounded-2xl shadow-xl bg-white border-2">
                <ShoppingCart className="h-6 w-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white">
                    {cart.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md bg-white rounded-l-[2.5rem] border-none shadow-2xl">
              <SheetHeader>
                <SheetTitle className="text-2xl font-headline font-black">Scholar Basket</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-6 overflow-y-auto max-h-[60vh] pr-2">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                      <ShoppingCart className="h-10 w-10 text-slate-200" />
                    </div>
                    <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">Your basket is currently empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <img src={item.product.image} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt="" />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm leading-tight line-clamp-1">{item.product.name}</h4>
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
                <div className="absolute bottom-10 left-6 right-6 space-y-6">
                  <div className="flex justify-between items-end border-t pt-6">
                    <div className="space-y-1">
                      <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Total Hub Amount</span>
                      <p className="text-3xl font-black text-slate-900">KSh {total.toLocaleString()}</p>
                    </div>
                  </div>
                  <Button onClick={handleCheckout} className="w-full h-16 rounded-2xl font-black text-lg bg-primary shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform">
                    INITIALIZE CHECKOUT
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {/* Listings Node */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Card key={product.id} className="border-none shadow-sm group bg-white rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition-all duration-500">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-11 w-11 rounded-2xl bg-white/80 backdrop-blur hover:bg-white shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="h-5 w-5 text-slate-400 hover:text-rose-500 transition-colors" />
                  </Button>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-primary font-black uppercase tracking-widest">{product.category}</span>
                    <h4 className="font-bold text-slate-900 leading-tight h-10 line-clamp-2 text-sm">{product.name}</h4>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-2xl font-headline font-black text-slate-900">KSh {product.price.toLocaleString()}</span>
                    <Button 
                      size="icon" 
                      className="h-12 w-12 rounded-2xl bg-slate-900 text-white shadow-xl hover:bg-primary transition-all active:scale-90"
                      onClick={() => addToCart(product)}
                    >
                      <Plus className="h-6 w-6" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-24 text-center space-y-6 bg-white rounded-[3rem] shadow-inner border border-slate-50">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                <Search className="h-12 w-12 text-slate-100" />
              </div>
              <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-xs">No matching nodes found</p>
              <Button variant="outline" onClick={clearSearch} className="rounded-xl border-slate-200 font-black uppercase tracking-widest text-[10px]">Clear Filters</Button>
            </div>
          )}
        </div>
      </main>
      <Navbar />
    </div>
  );
}
