
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Filter, Heart, Plus } from "lucide-react";
import { useState } from "react";

const PRODUCTS = [
  { id: "1", name: "Modern Laptop Backpack", price: 3500, category: "Accessories", image: "https://picsum.photos/seed/p1/400/400", rating: 4.5 },
  { id: "2", name: "Ergonomic Study Chair", price: 8200, category: "Furniture", image: "https://picsum.photos/seed/p2/400/400", rating: 4.8 },
  { id: "3", name: "Noise Cancelling Headphones", price: 5400, category: "Electronics", image: "https://picsum.photos/seed/p3/400/400", rating: 4.2 },
  { id: "4", name: "Smart Table Lamp", price: 2100, category: "Electronics", image: "https://picsum.photos/seed/p4/400/400", rating: 4.6 },
  { id: "5", name: "Reusable Water Bottle", price: 950, category: "Essentials", image: "https://picsum.photos/seed/p5/400/400", rating: 4.9 },
  { id: "6", name: "Sticky Note Set (10pk)", price: 450, category: "Stationery", image: "https://picsum.photos/seed/p6/400/400", rating: 4.3 },
];

export default function ShoppingPage() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-headline font-bold">Vynesto Marketplace</h2>
          <Button variant="outline" size="icon" className="relative h-11 w-11 rounded-xl">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-destructive text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search products..." className="pl-10 h-11 rounded-xl" />
          </div>
          <Button variant="outline" className="rounded-xl h-11 px-4">
            <Filter className="h-4 w-4 mr-2" /> Categories
          </Button>
        </div>

        {/* Promo Banner */}
        <div className="bg-primary rounded-3xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <Badge className="bg-white/20 text-white border-none">Flash Sale</Badge>
            <h3 className="text-2xl font-headline font-bold">Back to School</h3>
            <p className="text-sm text-primary-foreground/80 max-w-[200px]">Get up to 40% off on all study essentials this week.</p>
            <Button variant="secondary" className="bg-white text-primary rounded-full mt-2 font-bold px-6">Shop Now</Button>
          </div>
          <ShoppingCart className="absolute -right-4 top-1/2 -translate-y-1/2 w-48 h-48 opacity-10" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {PRODUCTS.map((product) => (
            <Card key={product.id} className="border-none shadow-sm group bg-white">
              <div className="relative aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-t-2xl" />
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 backdrop-blur hover:bg-white">
                  <Heart className="h-4 w-4 text-destructive" />
                </Button>
              </div>
              <CardContent className="p-3 space-y-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{product.category}</span>
                  <h4 className="font-bold text-sm line-clamp-1 leading-tight">{product.name}</h4>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-headline font-bold text-primary">KSh {product.price}</span>
                  <Button 
                    size="icon" 
                    className="h-8 w-8 rounded-lg"
                    onClick={() => setCartCount(prev => prev + 1)}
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
