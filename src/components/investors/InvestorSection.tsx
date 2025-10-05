import React from 'react';
import { Users, TrendingUp, Building2, Globe } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { GrowthChart } from './GrowthChart';

const metrics = [
  {
    title: 'Monthly Active Users',
    value: '250K+',
    description: 'Consistent user growth across all markets',
    icon: Users,
    trend: '+24% YoY'
  },
  {
    title: 'Partner Studios',
    value: '5,000+',
    description: 'Verified fitness facilities nationwide',
    icon: Building2,
    trend: '+32% YoY'
  },
  {
    title: 'Market Reach',
    value: '45+',
    description: 'Major metropolitan areas covered',
    icon: Globe,
    trend: '+15% YoY'
  },
  {
    title: 'Revenue Growth',
    value: '$12M+',
    description: 'Annual recurring revenue',
    icon: TrendingUp,
    trend: '+40% YoY'
  }
];

export function InvestorSection() {
  return (
    <div className="bg-gray-900 py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Investment Opportunity
          </h2>
          <p className="text-lg text-gray-300">
            Join us in revolutionizing the fitness industry through technology and community
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <GrowthChart />
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Investment Highlights
            </h3>
            <ul className="space-y-4">
              {[
                'Market leader in fitness facility discovery platform',
                'Proprietary AI-driven matching algorithm',
                'Strong network effects with 90% partner retention',
                'Scalable SaaS business model',
                'Experienced management team from tech and fitness sectors'
              ].map((highlight, index) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3" />
                  <span className="text-gray-600">{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <button className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                Request Investor Package
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}