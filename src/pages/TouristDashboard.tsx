import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { MOCK_LISTINGS, MOCK_ATTRACTIONS } from '../data/mockData';
import { Search, MapPin, Star } from 'lucide-react';

export const TouristDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);

  const filteredListings = MOCK_LISTINGS.filter(
    l => l.location.toLowerCase().includes(searchTerm.toLowerCase()) && l.price <= maxPrice
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search & Filter */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="grid md:grid-cols-3 gap-6 items-end">
            <div className="md:col-span-2">
              <Input 
                label="Where do you want to go?" 
                placeholder="Search by city or location..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Price: ${maxPrice}</label>
              <input 
                type="range" 
                min="50" 
                max="1000" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Listings Grid */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-secondary mb-6">Available Homestays</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredListings.map(listing => (
                <Card key={listing.id} hover className="flex flex-col h-full">
                  <div className="relative h-48">
                    <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-xs font-bold shadow-sm flex items-center gap-1">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" /> {listing.rating}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{listing.title}</h3>
                    <p className="text-gray-500 text-sm flex items-center mb-3">
                      <MapPin size={14} className="mr-1" /> {listing.location}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">${listing.price}<span className="text-sm text-gray-400 font-normal">/night</span></span>
                      <Button size="sm">Book Now</Button>
                    </div>
                  </div>
                </Card>
              ))}
              {filteredListings.length === 0 && (
                <p className="text-gray-500 col-span-2 text-center py-10">No homestays found matching your criteria.</p>
              )}
            </div>
          </div>

          {/* Nearby Attractions */}
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-6">Nearby Attractions</h2>
            <div className="space-y-6">
              {MOCK_ATTRACTIONS.map(attraction => (
                <Card key={attraction.id} className="flex gap-4 p-3">
                  <img src={attraction.image} alt={attraction.name} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">{attraction.name}</h4>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase tracking-wide">
                      {attraction.category}
                    </span>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{attraction.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
