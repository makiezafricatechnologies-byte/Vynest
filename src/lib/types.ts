
export type VerifiedStatus = 'unverified' | 'pending' | 'verified';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  admissionNo: string;
  dob: string;
  institution: string;
  course: string;
  year: number;
  pointsBalance: number;
  walletBalance: number;
  verifiedStatus: VerifiedStatus;
  avatarUrl?: string;
  emergencyContacts: EmergencyContact[];
  gpsLocation?: { lat: number; lng: number };
  referralCode: string;
  level: number;
  createdAt: string;
}

export interface SocialPost {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  content: string;
  imageUrl?: string;
  likes: string[];
  commentsCount: number;
  createdAt: string;
}

export interface Receipt {
  id: string;
  transactionType: 'rent' | 'shopping' | 'service';
  amount: number;
  pointsEarned: number;
  date: string;
  studentName: string;
  details: string;
  reference: string;
}
