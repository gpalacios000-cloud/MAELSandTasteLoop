export interface Experience {
  id: string;
  title: string;
  chef: string;
  location: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  category: ExperienceCategory;
  duration: number; // minutes
  maxGuests: number;
  description: string;
}

export type ExperienceCategory =
  | 'private-dining'
  | 'cooking-class'
  | 'food-tour'
  | 'chef-table'
  | 'market-visit';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Booking {
  id: string;
  experienceId: string;
  userId: string;
  date: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
}
