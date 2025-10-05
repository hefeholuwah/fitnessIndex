import React from 'react';
import { Check } from 'lucide-react';

type PricingTierProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
};

export function PricingCard({ name, price, description, features, isPopular }: PricingTierProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-lg p-8 ${isPopular ? 'ring-2 ring-indigo-600' : ''}`}>
      {isPopular && (
        <span className="inline-block px-4 py-1 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-full mb-4">
          Most Popular
        </span>
      )}
      <h3 className="text-xl font-bold text-gray-900">{name}</h3>
      <p className="mt-4 text-gray-600">{description}</p>
      <div className="mt-6">
        <span className="text-4xl font-bold text-gray-900">{price}</span>
        {price !== 'Custom' && <span className="text-gray-600">/month</span>}
      </div>
      <ul className="mt-6 space-y-4">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <Check className="h-5 w-5 text-indigo-600 mr-2" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`mt-8 w-full py-3 px-4 rounded-lg font-semibold ${
        isPopular 
          ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
      } transition-colors`}>
        Get Started
      </button>
    </div>
  );
}