import React from 'react';
import { Dumbbell, Users, Calendar, DollarSign } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative h-[600px] flex items-center mt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80"
          alt="Fitness studio"
          className="w-full h-full object-cover brightness-50"
        />
      </div>
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold text-white mb-6">
            Find Your Perfect Fitness Studio
          </h1>
          <p className="text-xl text-gray-200 mb-8">
            Discover and compare the best gyms and studios in your area. Filter by classes,
            equipment, trainers, and pricing to find your ideal fitness destination.
          </p>
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors">
            Start Exploring
          </button>
        </div>
      </div>
    </div>
  );
}