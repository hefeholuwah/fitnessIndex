import React, { useState } from 'react';
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  ExternalLink, 
  Share2, 
  Heart, 
  Award,
  Users,
  DollarSign,
  Calendar,
  Instagram,
  Facebook,
  Twitter,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Studio } from '../../types/studio';
import { StudioHeader } from './StudioHeader';
import { InstructorList } from './InstructorList';
import { VirtualTour } from './VirtualTour';
import { StudioMap } from './StudioMap';
import { calculateStudioScore, getScoreColor, getScoreLabel } from '../../utils/scoring';

interface StudioProfileProps {
  studio: Studio;
  onClose: () => void;
}

export function StudioProfile({ studio, onClose }: StudioProfileProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'classes' | 'instructors' | 'reviews'>('overview');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const score = calculateStudioScore(studio);
  const scoreColor = getScoreColor(score.overall);
  const scoreLabel = getScoreLabel(score.overall);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % studio.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + studio.images.length) % studio.images.length);
  };

  const handleJoinNow = () => {
    // Track affiliate click
    if (studio.affiliateUrl) {
      // In a real implementation, this would track the click
      console.log('Affiliate click tracked:', studio.affiliateUrl);
      window.open(studio.affiliateUrl, '_blank');
    } else {
      // Fallback to website or contact
      if (studio.website) {
        window.open(studio.website, '_blank');
      } else {
        window.open(`tel:${studio.phone}`);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative">
          <div className="h-80 relative overflow-hidden">
            <img
              src={studio.images[currentImageIndex]}
              alt={studio.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Navigation arrows */}
            {studio.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
            
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
            >
              ×
            </button>
            
            {/* Studio info overlay */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{studio.name}</h1>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
                      <span className="font-semibold">{studio.rating.toFixed(1)}</span>
                      <span className="text-white/80 ml-1">({studio.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-1" />
                      <span>{studio.location.address}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-bold ${scoreColor}`}>
                    <Award className="w-5 h-5 mr-2" />
                    {score.overall}/100
                  </div>
                  <p className="text-sm text-white/80 mt-1">{scoreLabel}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Action buttons */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex space-x-3">
              <button
                onClick={handleJoinNow}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition-colors"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                Join Now
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center transition-colors">
                <Heart className="w-5 h-5 mr-2" />
                Save
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center transition-colors">
                <Share2 className="w-5 h-5 mr-2" />
                Share
              </button>
            </div>
            
            {/* Social media links */}
            {studio.socialMedia && (
              <div className="flex space-x-2">
                {studio.socialMedia.instagram && (
                  <a
                    href={studio.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {studio.socialMedia.facebook && (
                  <a
                    href={studio.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {studio.socialMedia.twitter && (
                  <a
                    href={studio.socialMedia.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-blue-400 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: Award },
                { id: 'classes', label: 'Classes', icon: Calendar },
                { id: 'instructors', label: 'Instructors', icon: Users },
                { id: 'reviews', label: 'Reviews', icon: Star }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab content */}
          <div className="min-h-[400px]">
            {activeTab === 'overview' && (
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left column */}
                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
                    <p className="text-gray-600 leading-relaxed">{studio.description}</p>
                  </div>

                  {/* Contact info */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Phone className="w-4 h-4 mr-3" />
                        <span>{studio.phone}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="w-4 h-4 mr-3" />
                        <span>{studio.hours}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <MapPin className="w-4 h-4 mr-3" />
                        <span>{studio.location.address}</span>
                      </div>
                      {studio.website && (
                        <div className="flex items-center text-gray-600">
                          <ExternalLink className="w-4 h-4 mr-3" />
                          <a href={studio.website} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
                            Visit Website
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing */}
                  {studio.pricing && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Pricing</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {studio.pricing.monthly && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="text-sm text-gray-600">Monthly</div>
                            <div className="font-semibold text-lg">${studio.pricing.monthly}</div>
                          </div>
                        )}
                        {studio.pricing.annual && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="text-sm text-gray-600">Annual</div>
                            <div className="font-semibold text-lg">${studio.pricing.annual}</div>
                          </div>
                        )}
                        {studio.pricing.dropIn && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="text-sm text-gray-600">Drop-in</div>
                            <div className="font-semibold text-lg">${studio.pricing.dropIn}</div>
                          </div>
                        )}
                        {studio.pricing.personalTraining && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="text-sm text-gray-600">Personal Training</div>
                            <div className="font-semibold text-lg">${studio.pricing.personalTraining}/session</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right column */}
                <div className="space-y-6">
                  {/* Score breakdown */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Index Score Breakdown</h3>
                    <div className="space-y-3">
                      {score.breakdown.map((item) => (
                        <div key={item.factor} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{item.factor}</span>
                          <div className="flex items-center space-x-3">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${item.score}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8 text-right">{item.score}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
                    <div className="flex flex-wrap gap-2">
                      {studio.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Classes */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Available Classes</h3>
                    <div className="flex flex-wrap gap-2">
                      {studio.classes.map((className) => (
                        <span
                          key={className}
                          className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm"
                        >
                          {className}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Map */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
                    <StudioMap studios={[studio]} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'classes' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Schedule</h3>
                {studio.classSchedule && studio.classSchedule.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {studio.classSchedule.map((schedule, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{schedule.day}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.time}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.class}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.instructor}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Class schedule coming soon</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'instructors' && (
              <InstructorList instructors={studio.instructors} />
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Reviews</h3>
                <div className="space-y-4">
                  {studio.reviews.map((review) => (
                    <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                            <span className="text-indigo-600 font-semibold text-sm">
                              {review.userName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{review.userName}</div>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}