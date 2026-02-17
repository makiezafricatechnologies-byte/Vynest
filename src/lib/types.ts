
export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  institution: string;
  course: string;
  year: number;
  points_balance: number;
  wallet_balance: number;
  verified_status: 'unverified' | 'pending' | 'verified';
  avatar_url?: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  images: string[];
  description: string;
  type: 'hostel' | 'apartment' | 'shared';
  amenities: string[];
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  vendor: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  rank: number;
}
