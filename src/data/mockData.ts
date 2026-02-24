import { User, Listing, Booking, Attraction, Recommendation } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@way2stay.com', role: 'admin' },
  { id: '2', name: 'Sarah Host', email: 'sarah@host.com', role: 'host' },
  { id: '3', name: 'Tom Tourist', email: 'tom@tourist.com', role: 'tourist' },
  { id: '4', name: 'Gary Guide', email: 'gary@guide.com', role: 'guide' },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '101',
    hostId: '2',
    title: 'Cozy Cottage in the Woods',
    location: 'Asheville, NC',
    price: 120,
    description: 'A beautiful escape surrounded by nature. Perfect for hiking enthusiasts looking for tranquility.',
    image: 'https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
  },
  {
    id: '102',
    hostId: '2',
    title: 'Modern Downtown Loft',
    location: 'Seattle, WA',
    price: 250,
    description: 'Experience the city life in this luxurious loft apartment with skyline views.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
  },
  {
    id: '103',
    hostId: '5',
    title: 'Seaside Villa',
    location: 'Malibu, CA',
    price: 450,
    description: 'Wake up to the sound of waves in this stunning villa with private beach access.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
  },
  {
    id: '104',
    hostId: '5',
    title: 'Rustic Mountain Cabin',
    location: 'Denver, CO',
    price: 180,
    description: 'Cozy cabin with a fireplace and mountain views, perfect for winter getaways.',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
  },
  {
    id: '105',
    hostId: '6',
    title: 'Tropical Garden Bungalow',
    location: 'Key West, FL',
    price: 210,
    description: 'A lush paradise retreat with a private garden and pool.',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
  },
  {
    id: '106',
    hostId: '6',
    title: 'Urban Artist Studio',
    location: 'Brooklyn, NY',
    price: 165,
    description: 'Creative space in the heart of the arts district, walking distance to galleries.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    listingId: '101',
    touristId: '3',
    date: '2023-11-15',
    status: 'confirmed',
    totalPrice: 360,
    listingTitle: 'Cozy Cottage in the Woods'
  },
  {
    id: 'b2',
    listingId: '102',
    touristId: '3',
    date: '2023-12-01',
    status: 'pending',
    totalPrice: 500,
    listingTitle: 'Modern Downtown Loft'
  }
];

export const MOCK_ATTRACTIONS: Attraction[] = [
  {
    id: 'a1',
    name: 'Blue Ridge Parkway',
    description: 'Scenic drive offering stunning views of the Appalachian Highlands.',
    category: 'nature',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'a2',
    name: 'Pike Place Market',
    description: 'One of the oldest public farmers markets in the United States.',
    category: 'culture',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1542262744-8c830d24c256?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'a3',
    name: 'Golden Gate Bridge',
    description: 'The iconic suspension bridge spanning the Golden Gate strait.',
    category: 'nature',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'a4',
    name: 'Central Park',
    description: 'Urban park in New York City, offering a peaceful escape.',
    category: 'nature',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'r1',
    guideId: '4',
    placeName: 'Hidden Waterfall Trail',
    description: 'A secluded trail only locals know about. Great for morning hikes.',
    category: 'nature',
    dateAdded: '2023-10-10'
  }
];
