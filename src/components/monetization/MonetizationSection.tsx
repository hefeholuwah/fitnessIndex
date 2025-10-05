import React from 'react';
import { PricingCard } from './PricingCard';

const pricingTiers = [
  {
    name: 'Basic Listing',
    price: 'Free',
    description: 'Essential features for studios getting started',
    features: [
      'Basic studio profile',
      'Standard search listing',
      'Basic analytics',
      'Customer reviews'
    ]
  },
  {
    name: 'Premium',
    price: '$49',
    description: 'Enhanced visibility and premium features',
    features: [
      'Priority search placement',
      'Advanced analytics',
      'Promotional badges',
      'Virtual tour support',
      'Email support'
    ],
    isPopular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Custom solutions for large fitness chains',
    features: [
      'Custom branding',
      'API access',
      'Multiple location management',
      'Dedicated account manager',
      'Custom integration support'
    ]
  }
];

export function MonetizationSection() {
  return (
    <div className="bg-gray-50 py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Choose the Perfect Plan for Your Studio
          </h2>
          <p className="text-lg text-gray-600">
            Boost your studio's visibility and grow your business with our flexible pricing options
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={index} {...tier} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Additional Revenue Opportunities
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                Affiliate Partnerships
              </h4>
              <p className="text-gray-600">
                Partner with leading fitness brands and earn commissions on equipment sales,
                workout gear, and supplements recommended through your studio profile.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                Sponsored Content
              </h4>
              <p className="text-gray-600">
                Create sponsored content, featured articles, and promotional events
                to showcase your studio's unique offerings and expertise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}