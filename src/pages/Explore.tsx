import React from 'react';
import { Navbar } from '../components/Navbar';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MOCK_LISTINGS, MOCK_ATTRACTIONS } from '../data/mockData';
import { MapPin, Star } from 'lucide-react';

export const Explore = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-secondary mb-4">Explore Destinations</h1>
          <p className="text-xl text-gray-600">Discover top-rated homestays and local attractions.</p>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-secondary mb-6 pl-2 border-l-4 border-primary">Featured Homestays</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_LISTINGS.map(listing => (
              <Card key={listing.id} hover className="flex flex-col h-full">
                <div className="relative h-48">
                  <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-xs font-bold shadow-sm flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" /> {listing.rating}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{listing.title}</h3>
                  <p className="text-gray-500 text-xs flex items-center mb-3">
                    <MapPin size={12} className="mr-1" /> {listing.location}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold text-primary">${listing.price}</span>
                    <Button size="sm" variant="outline" className="text-xs px-2 py-1">View</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-secondary mb-6 pl-2 border-l-4 border-primary">Popular Attractions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {MOCK_ATTRACTIONS.map(attraction => (
              <Card key={attraction.id} hover className="flex overflow-hidden">
                <img src={attraction.image} alt={attraction.name} className="w-1/3 object-cover" />
                <div className="p-6 flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{attraction.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{attraction.description}</p>
                  <span className="inline-block w-fit text-xs font-bold text-white bg-secondary px-3 py-1 rounded-full uppercase">
                    {attraction.category}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
