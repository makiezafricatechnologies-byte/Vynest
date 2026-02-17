
export type VerifiedStatus = 'unverified' | 'pending' | 'verified';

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
  verified_status: VerifiedStatus;
  avatar_url?: string;
  createdAt: string;
}

export interface Property {
  id: string;
  landlordId: string;
  title: string;
  description: string;
  address: string;
  city: string;
  pricePerMonth: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  imageUrls: string[];
  availabilityStatus: 'available' | 'booked' | 'maintenance';
  rating: number;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  price: number;
  imageUrls: string[];
  category: string;
  stockQuantity: number;
}

export interface Booking {
  id: string;
  studentId: string;
  propertyId: string;
  landlordId: string;
  bookingDate: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'escrow_held' | 'escrow_released';
  totalAmount: number;
  paymentReference: string;
}

export interface Gig {
  id: string;
  title: string;
  description: string;
  reward: number;
  points: number;
  status: 'open' | 'in_progress' | 'completed';
  category: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  criteria: string;
}
