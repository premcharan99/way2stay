export type UserRole = 'admin' | 'host' | 'tourist' | 'guide';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Listing {
  id: string;
  hostId: string;
  title: string;
  location: string;
  price: number;
  description: string;
  image: string;
  rating: number;
}

export interface Booking {
  id: string;
  listingId: string;
  touristId: string;
  date: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  totalPrice: number;
  listingTitle?: string; // For display convenience
}

export interface Attraction {
  id: string;
  name: string;
  description: string;
  category: 'nature' | 'culture' | 'food' | 'adventure';
  rating: number;
  image: string;
  guideId?: string;
}

export interface Recommendation {
  id: string;
  guideId: string;
  placeName: string;
  description: string;
  category: string;
  dateAdded: string;
}
