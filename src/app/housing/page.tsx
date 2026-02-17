
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Wifi, Shield, Utensils, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const PROPERTIES = [
  {
    id: "1",
    title: "Vynesto Luxury Suites",
    price: 15000,
    location: "Near UoN Main Gate",
    rating: 4.8,
    reviews: 124,
    type: "Studio Apartment",
    image: "https://picsum.photos/seed/h1/800/600",
    amenities: ["WiFi", "Water", "Gym"]
  },
  {
    id: "2",
    title: "Greenwood Student Hostel",
    price: 8500,
    location: "Parklands Area",
    rating: 4.2,
    reviews: 89,
    type: "Shared Room",
    image: "https://picsum.photos/seed/h2/800/600",
    amenities: ["Security", "WiFi", "Dining"]
  },
  {
    id: "3",
    title: "The Heights Residences",
    price: 22000,
    location: "Kilimani Campus Hub",
    rating: 4.9,
    reviews: 210,
    type: "1 Bedroom",
    image: "https://picsum.photos/seed/h3/800/600",
    amenities: ["Pool", "Security", "AC"]
  }
];

export default function HousingPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        {/* Search & Filter */}
        <div className="space-y-4">
          <h2 className="text-2xl font-headline font-bold">Find Your Next Home</h2>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search location, hostel..." className="pl-10 h-12 rounded-xl" />
            </div>
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl">
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['All', 'Hostels', 'Apartments', 'Studio', 'Shared'].map((filter) => (
              <Badge 
                key={filter}
                variant={activeFilter === filter ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-1.5 rounded-full whitespace-nowrap"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>

        {/* Listings */}
        <div className="space-y-6">
          {PROPERTIES.map((prop) => (
            <Card key={prop.id} className="overflow-hidden border-none shadow-md group cursor-pointer bg-white">
              <div className="relative h-56 w-full">
                <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold">{prop.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-primary/90 text-white font-bold h-7">KSh {prop.price.toLocaleString()}/mo</Badge>
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1">
                  <h3 className="text-xl font-headline font-bold">{prop.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{prop.location}</span>
                  </div>
                </div>
                
                <div className="flex gap-3 text-xs font-medium text-muted-foreground">
                  <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md">
                    <Wifi className="h-3 w-3" /> WiFi
                  </div>
                  <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md">
                    <Shield className="h-3 w-3" /> Security
                  </div>
                  <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md">
                    <Utensils className="h-3 w-3" /> Dining
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button className="flex-1 rounded-xl font-bold h-11">View Details</Button>
                  <Button variant="outline" className="flex-1 rounded-xl font-bold h-11 border-primary text-primary">Book Now</Button>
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
