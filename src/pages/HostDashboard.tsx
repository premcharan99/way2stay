import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { MOCK_LISTINGS, MOCK_BOOKINGS } from '../data/mockData';
import { Plus, MapPin, DollarSign } from 'lucide-react';
import { Listing } from '../types';

export const HostDashboard = () => {
  const [listings, setListings] = useState(MOCK_LISTINGS.slice(0, 2)); // Simulate user's listings
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [newListing, setNewListing] = useState({
    title: '',
    location: '',
    price: '',
    description: ''
  });

  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault();
    const listing: Listing = {
      id: Math.random().toString(),
      hostId: 'current-user',
      title: newListing.title,
      location: newListing.location,
      price: Number(newListing.price),
      description: newListing.description,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80', // Placeholder
      rating: 0
    };
    setListings([...listings, listing]);
    setShowForm(false);
    setNewListing({ title: '', location: '', price: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-secondary">Host Dashboard</h1>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus size={20} /> Add New Listing
          </Button>
        </div>

        {/* Add Listing Form */}
        {showForm && (
          <Card className="p-6 mb-8 border-primary/20 ring-4 ring-primary/5">
            <h3 className="text-lg font-bold mb-4">Add New Property</h3>
            <form onSubmit={handleAddListing} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Property Title" 
                value={newListing.title}
                onChange={(e) => setNewListing({...newListing, title: e.target.value})}
                required
              />
              <Input 
                label="Location" 
                value={newListing.location}
                onChange={(e) => setNewListing({...newListing, location: e.target.value})}
                required
              />
              <Input 
                label="Price per Night ($)" 
                type="number"
                value={newListing.price}
                onChange={(e) => setNewListing({...newListing, price: e.target.value})}
                required
              />
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  rows={3}
                  value={newListing.description}
                  onChange={(e) => setNewListing({...newListing, description: e.target.value})}
                  required
                />
              </div>
              <div className="md:col-span-2 flex justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button type="submit">Publish Listing</Button>
              </div>
            </form>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* My Listings */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-gray-800">My Listings</h2>
            {listings.map(listing => (
              <Card key={listing.id} className="flex flex-col md:flex-row gap-4 p-4">
                <img src={listing.image} alt={listing.title} className="w-full md:w-48 h-32 object-cover rounded-lg" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{listing.title}</h3>
                  <div className="flex items-center text-gray-500 text-sm mt-1 mb-2">
                    <MapPin size={16} className="mr-1" /> {listing.location}
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-3">{listing.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary text-lg">${listing.price}<span className="text-sm text-gray-400 font-normal">/night</span></span>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Recent Bookings */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Bookings</h2>
            {MOCK_BOOKINGS.map(booking => (
              <Card key={booking.id} className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-900 text-sm">{booking.listingTitle}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-1">Date: {booking.date}</p>
                <p className="text-sm font-medium text-gray-900">Total: ${booking.totalPrice}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
