import React from 'react';
import { Dumbbell, Users, Calendar, DollarSign } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Premium Equipment',
    description: 'Browse studios with state-of-the-art fitness equipment and facilities'
  },
  {
    icon: Users,
    title: 'Expert Trainers',
    description: 'Find certified trainers specializing in various fitness disciplines'
  },
  {
    icon: Calendar,
    title: 'Flexible Classes',
    description: 'Access diverse class schedules that fit your lifestyle'
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Compare membership options and find the best value for your budget'
  }
];

export function Features() {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything You Need to Find Your Fitness Home
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Compare studios and make informed decisions with our comprehensive features
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
              <feature.icon className="w-12 h-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}