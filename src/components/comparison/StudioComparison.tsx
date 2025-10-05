import React, { useState } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  DollarSign, 
  Clock, 
  Phone, 
  ExternalLink,
  Award,
  Users,
  Check,
  X as XIcon
} from 'lucide-react';
import { Studio } from '../../types/studio';
import { calculateStudioScore, getScoreColor } from '../../utils/scoring';

interface StudioComparisonProps {
  studios: Studio[];
  onClose: () => void;
  onRemoveStudio: (studioId: string) => void;
}

export function StudioComparison({ studios, onClose, onRemoveStudio }: StudioComparisonProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'pricing' | 'amenities' | 'classes'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'amenities', label: 'Amenities' },
    { id: 'classes', label: 'Classes' }
  ];

  const handleJoinNow = (studio: Studio) => {
    if (studio.affiliateUrl) {
      console.log('Affiliate click tracked:', studio.affiliateUrl);
      window.open(studio.affiliateUrl, '_blank');
    } else if (studio.website) {
      window.open(studio.website, '_blank');
    } else {
      window.open(`tel:${studio.phone}`);
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Basic Info */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {studios.map((studio) => {
            const score = calculateStudioScore(studio);
            const scoreColor = getScoreColor(score.overall);
            
            return (
              <div key={studio.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">{studio.name}</h4>
                  <button
                    onClick={() => onRemoveStudio(studio.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XIcon className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-2" />
                    <span>{studio.rating.toFixed(1)} ({studio.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="truncate">{studio.location.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gray-400 mr-2" />
                    <span>{studio.hours}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-gray-400 mr-2" />
                    <span>{studio.phone}</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${scoreColor}`}>
                    <Award className="w-4 h-4 mr-1" />
                    {score.overall}/100
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Score Breakdown */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Factor</th>
                {studios.map((studio) => (
                  <th key={studio.id} className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {studio.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {['Affordability', 'Cleanliness', 'Accessibility', 'Trainers', 'Classes', 'Amenities', 'Location', 'Reviews'].map((factor) => (
                <tr key={factor}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{factor}</td>
                  {studios.map((studio) => {
                    const score = calculateStudioScore(studio);
                    const factorScore = score.breakdown.find(f => f.factor === factor)?.score || 0;
                    const colorClass = getScoreColor(factorScore);
                    
                    return (
                      <td key={studio.id} className="px-4 py-4 whitespace-nowrap text-center">
                        <div className={`inline-flex items-center px-2 py-1 rounded text-sm font-semibold ${colorClass}`}>
                          {factorScore}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPricing = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing Comparison</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studios.map((studio) => (
          <div key={studio.id} className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">{studio.name}</h4>
              <button
                onClick={() => onRemoveStudio(studio.id)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              {studio.pricing ? (
                <>
                  {studio.pricing.monthly && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Monthly</span>
                      <span className="font-semibold">${studio.pricing.monthly}</span>
                    </div>
                  )}
                  {studio.pricing.annual && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Annual</span>
                      <span className="font-semibold">${studio.pricing.annual}</span>
                    </div>
                  )}
                  {studio.pricing.dropIn && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Drop-in</span>
                      <span className="font-semibold">${studio.pricing.dropIn}</span>
                    </div>
                  )}
                  {studio.pricing.personalTraining && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600">Personal Training</span>
                      <span className="font-semibold">${studio.pricing.personalTraining}/session</span>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-4 text-gray-500">
                  <DollarSign className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Pricing not available</p>
                </div>
              )}
            </div>
            
            <button
              onClick={() => handleJoinNow(studio)}
              className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Join Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAmenities = () => {
    const allAmenities = Array.from(new Set(studios.flatMap(studio => studio.amenities)));
    
    return (
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Amenities Comparison</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amenity</th>
                {studios.map((studio) => (
                  <th key={studio.id} className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {studio.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {allAmenities.map((amenity) => (
                <tr key={amenity}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{amenity}</td>
                  {studios.map((studio) => (
                    <td key={studio.id} className="px-4 py-4 whitespace-nowrap text-center">
                      {studio.amenities.includes(amenity) ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <XIcon className="w-5 h-5 text-gray-300 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderClasses = () => {
    const allClasses = Array.from(new Set(studios.flatMap(studio => studio.classes)));
    
    return (
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Classes Comparison</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Type</th>
                {studios.map((studio) => (
                  <th key={studio.id} className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {studio.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {allClasses.map((className) => (
                <tr key={className}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{className}</td>
                  {studios.map((studio) => (
                    <td key={studio.id} className="px-4 py-4 whitespace-nowrap text-center">
                      {studio.classes.includes(className) ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <XIcon className="w-5 h-5 text-gray-300 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Compare Studios</h2>
              <p className="text-gray-600">Side-by-side comparison of {studios.length} studios</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {selectedTab === 'overview' && renderOverview()}
          {selectedTab === 'pricing' && renderPricing()}
          {selectedTab === 'amenities' && renderAmenities()}
          {selectedTab === 'classes' && renderClasses()}
        </div>
      </div>
    </div>
  );
}
