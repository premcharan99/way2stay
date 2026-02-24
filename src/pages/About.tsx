import React from 'react';
import { Navbar } from '../components/Navbar';
import { Users, Heart, Globe, Shield, CheckCircle } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-secondary text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80" 
            alt="Team working together" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Redefining Local Travel</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We connect curious explorers with welcoming locals to create authentic, unforgettable travel experiences.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold text-sm rounded-full mb-4">
              OUR MISSION
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">Travel Like a Local, Not a Tourist</h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Founded in 2023, Way2Stay began with a simple idea: the best way to experience a place is through the eyes of those who live there. We wanted to move beyond impersonal hotels and crowded tourist traps.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Today, we are a growing community of hosts, guides, and travelers who believe in authentic connections. Whether it's a cozy cottage in the mountains or a hidden culinary gem in the city, Way2Stay helps you find it.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary w-5 h-5" />
                <span className="text-gray-700 font-medium">Verified Local Hosts</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary w-5 h-5" />
                <span className="text-gray-700 font-medium">Curated Experiences</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary w-5 h-5" />
                <span className="text-gray-700 font-medium">24/7 Support for Travelers</span>
              </div>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=800&q=80" 
              alt="Travelers looking at map" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide every decision we make.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-10">
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Users size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Community First</h3>
              <p className="text-gray-600">We build bridges between cultures and people, fostering global friendships.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Heart size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Authenticity</h3>
              <p className="text-gray-600">Real homes, real guides, and real experiences that you can't fake.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Shield size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Trust & Safety</h3>
              <p className="text-gray-600">Rigorous verification for hosts and secure bookings for total peace of mind.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Globe size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Sustainability</h3>
              <p className="text-gray-600">Promoting responsible tourism that directly benefits local economies.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl p-10 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6">Ready to start your journey?</h2>
              <p className="text-primary-100 mb-8 max-w-xl mx-auto text-lg">
                Join thousands of travelers and hosts who are changing the way the world travels.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/explore" className="bg-white text-primary font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
                  Explore Stays
                </a>
                <a href="/register" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors">
                  Become a Host
                </a>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 -mt-10 -ml-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-0 -mb-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
