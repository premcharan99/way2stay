import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { Search, MapPin, Home, Star } from 'lucide-react';

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-secondary text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Find Your Perfect Stay with <span className="text-primary-light">Local Insights</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Connect with local hosts, discover hidden gems, and experience travel like never before.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/explore">
              <Button size="lg" className="w-full sm:w-auto">Start Exploring</Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-secondary">
                Become a Host
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary mb-4">Why Choose Way2Stay?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We bridge the gap between tourists and authentic local experiences.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Home className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Authentic Homestays</h3>
            <p className="text-gray-600">Stay in hand-picked homes that offer comfort and a taste of local living.</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Local Guides</h3>
            <p className="text-gray-600">Get recommendations from certified local guides who know the area best.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Star className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Curated Experiences</h3>
            <p className="text-gray-600">Discover nearby attractions and hidden spots rated by our community.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
