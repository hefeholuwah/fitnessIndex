import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Users, Shield, Star, BarChart3, Globe, Smartphone, Heart, Baby, GraduationCap, Accessibility, Briefcase } from 'lucide-react';

const scoringCategories = [
  {
    id: 'facilities',
    title: 'Facilities & Equipment',
    description: 'Range, quality, and upkeep of gym equipment and facilities',
    weight: 20,
    icon: BarChart3,
    details: [
      'Equipment variety and condition',
      'Facility cleanliness and maintenance',
      'Space utilization and layout',
      'Locker rooms and amenities'
    ]
  },
  {
    id: 'trainers',
    title: 'Trainers & Expertise',
    description: 'Staff certifications, coaching quality, and expertise',
    weight: 18,
    icon: GraduationCap,
    details: [
      'Trainer certifications and credentials',
      'Coaching quality and approach',
      'Staff availability and responsiveness',
      'Specialized program expertise'
    ]
  },
  {
    id: 'accessibility',
    title: 'Accessibility & Inclusivity',
    description: 'Wheelchair access, adaptive equipment, childcare, senior programs',
    weight: 15,
    icon: Accessibility,
    details: [
      'Physical accessibility features',
      'Adaptive equipment availability',
      'Childcare and family services',
      'Senior-friendly programs'
    ]
  },
  {
    id: 'pricing',
    title: 'Pricing & Value',
    description: 'Transparency, affordability, and contract flexibility',
    weight: 15,
    icon: Star,
    details: [
      'Pricing transparency',
      'Value for money',
      'Contract flexibility',
      'Hidden fees assessment'
    ]
  },
  {
    id: 'community',
    title: 'Community & Atmosphere',
    description: 'Sentiment about vibe, friendliness, and intimidation levels',
    weight: 12,
    icon: Heart,
    details: [
      'Member community sentiment',
      'Welcoming atmosphere',
      'Intimidation factor assessment',
      'Social engagement opportunities'
    ]
  },
  {
    id: 'classes',
    title: 'Classes & Programs',
    description: 'Diversity, beginner-friendliness, and trending programs',
    weight: 12,
    icon: Users,
    details: [
      'Class variety and scheduling',
      'Beginner-friendly options',
      'Trending fitness programs',
      'Program quality and instruction'
    ]
  },
  {
    id: 'technology',
    title: 'Technology & Innovation',
    description: 'Booking apps, wearables integration, hybrid memberships',
    weight: 8,
    icon: Smartphone,
    details: [
      'Mobile app functionality',
      'Wearables integration',
      'Online booking systems',
      'Virtual/hybrid offerings'
    ]
  }
];

const dataSources = [
  {
    icon: Globe,
    title: 'Public Reviews',
    description: 'Google, Yelp, ClassPass, Mindbody reviews'
  },
  {
    icon: Database,
    title: 'Gym Websites',
    description: 'Class schedules, pricing, facility information'
  },
  {
    icon: BarChart3,
    title: 'Photos & Videos',
    description: 'Cleanliness assessment, equipment detection'
  },
  {
    icon: Users,
    title: 'Social Media',
    description: 'Community sentiment and vibe analysis'
  }
];

const personas = [
  {
    id: 'seniors',
    title: 'Seniors',
    icon: Heart,
    description: 'Prioritizes accessibility, safety, and senior-friendly programs',
    weights: { accessibility: 25, community: 20, facilities: 15, trainers: 15, classes: 10, pricing: 10, technology: 5 }
  },
  {
    id: 'parents',
    title: 'Parents & Caregivers',
    icon: Baby,
    description: 'Values childcare, flexible scheduling, and family amenities',
    weights: { accessibility: 22, pricing: 18, classes: 16, facilities: 14, community: 12, trainers: 10, technology: 8 }
  },
  {
    id: 'beginners',
    title: 'Beginners',
    icon: GraduationCap,
    description: 'Focuses on welcoming atmosphere and beginner-friendly programs',
    weights: { community: 25, trainers: 20, classes: 18, facilities: 12, accessibility: 10, pricing: 10, technology: 5 }
  },
  {
    id: 'adaptive',
    title: 'Adaptive Needs',
    icon: Accessibility,
    description: 'Emphasizes accessibility, specialized equipment, and trained staff',
    weights: { accessibility: 30, trainers: 20, facilities: 15, community: 12, classes: 10, pricing: 8, technology: 5 }
  },
  {
    id: 'professionals',
    title: 'Professionals',
    icon: Briefcase,
    description: 'Values convenience, technology, and flexible scheduling',
    weights: { technology: 20, facilities: 18, classes: 16, pricing: 14, trainers: 12, community: 10, accessibility: 10 }
  }
];

const faqs = [
  {
    question: 'How often are gyms scored?',
    answer: 'Every gym is updated at least once per quarter, with faster updates if new reviews or data sources appear.'
  },
  {
    question: 'Can gyms improve their score?',
    answer: 'Yes — by improving facilities, accessibility, community, and programs. Our data reflects real changes in customer experience, not advertising spend.'
  },
  {
    question: 'How do you ensure accuracy?',
    answer: 'We use multiple data sources, confidence scoring, and human review for quality assurance. Every score comes with a confidence rating.'
  },
  {
    question: 'Can gyms pay for higher rankings?',
    answer: 'No. Our system is completely independent. Gyms can claim profiles to provide accurate information, but cannot buy higher rankings.'
  }
];

export function Methodology() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedPersona, setSelectedPersona] = useState('seniors');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border border-white/30 rounded-full"></div>
          <div className="absolute top-40 right-32 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-32 left-1/3 w-16 h-16 border border-white/25 rounded-full"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              How the Fitness Index Works
            </h1>
            <p className="text-xl text-indigo-100">
              Transparent, data-driven rankings you can trust.
            </p>
          </div>
        </div>
      </div>

      {/* Intro Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed">
              Choosing a gym shouldn't feel like guesswork. That's why we built the Fitness Index — 
              the first AI-powered scoring system that measures gyms across 15+ real-world factors, 
              not just star ratings. Our mission is simple: help people find the right fitness 
              environment for their needs, while giving gyms clear insight into how to serve their 
              communities better.
            </p>
          </div>
        </div>
      </div>

      {/* Scoring Framework Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Measure</h2>
              <p className="text-lg text-gray-600">
                Each gym is scored across seven factor categories
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scoringCategories.map((category) => (
                <div key={category.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <category.icon className="w-8 h-8 text-indigo-600" />
                      <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                        {category.weight}%
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    
                    <button
                      onClick={() => setExpandedCategory(
                        expandedCategory === category.id ? null : category.id
                      )}
                      className="flex items-center text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      {expandedCategory === category.id ? (
                        <ChevronDown className="w-4 h-4 mr-1" />
                      ) : (
                        <ChevronRight className="w-4 h-4 mr-1" />
                      )}
                      View details
                    </button>

                    {expandedCategory === category.id && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <ul className="space-y-2">
                          {category.details.map((detail, index) => (
                            <li key={index} className="flex items-start">
                              <span className="inline-block w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-sm text-gray-600">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Data Sources Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Data Sources</h2>
              <p className="text-lg text-gray-600">
                We don't rely on a single review site. Our AI gathers and analyzes signals from multiple sources.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {dataSources.map((source, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <source.icon className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{source.title}</h3>
                  <p className="text-gray-600">{source.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gray-50 rounded-xl p-8">
              <p className="text-center text-gray-700">
                Every data point is validated for accuracy, freshness, and consistency through our 
                AI-powered quality assurance system.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Persona Weighting Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">One Size Doesn't Fit All</h2>
              <p className="text-lg text-gray-600">
                Our algorithm adjusts weights to reflect what matters most to each group.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {personas.map((persona) => (
                  <button
                    key={persona.id}
                    onClick={() => setSelectedPersona(persona.id)}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                      selectedPersona === persona.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <persona.icon className="w-4 h-4 mr-2" />
                    {persona.title}
                  </button>
                ))}
              </div>

              {personas.map((persona) => (
                selectedPersona === persona.id && (
                  <div key={persona.id} className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{persona.title}</h3>
                      <p className="text-gray-600">{persona.description}</p>
                    </div>

                    <div className="space-y-4">
                      {Object.entries(persona.weights).map(([category, weight]) => {
                        const categoryData = scoringCategories.find(c => c.id === category);
                        return (
                          <div key={category} className="flex items-center">
                            <div className="w-32 text-sm font-medium text-gray-700">
                              {categoryData?.title}
                            </div>
                            <div className="flex-1 mx-4">
                              <div className="h-3 bg-gray-200 rounded-full">
                                <div
                                  className="h-3 bg-indigo-600 rounded-full transition-all duration-500"
                                  style={{ width: `${weight}%` }}
                                />
                              </div>
                            </div>
                            <div className="w-12 text-sm font-semibold text-gray-900">
                              {weight}%
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quality & Integrity Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Independent. Transparent. Fair.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <Shield className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Confidence Scoring</h3>
                <p className="text-gray-600">Every gym score comes with a confidence rating</p>
              </div>
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Quarterly Updates</h3>
                <p className="text-gray-600">Scores refreshed with new data regularly</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Human Review</h3>
                <p className="text-gray-600">Low-confidence cases checked manually</p>
              </div>
              <div className="text-center">
                <Star className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Pay-to-Win</h3>
                <p className="text-gray-600">Gyms cannot buy higher rankings</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                    {expandedFaq === index ? (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="py-16 bg-indigo-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-8">
              Ready to Find Your Perfect Fitness Match?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-indigo-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Search Gyms Near You
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-900 transition-colors">
                Claim Your Gym Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}