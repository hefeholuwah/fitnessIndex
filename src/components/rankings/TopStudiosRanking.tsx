import React, { useState } from 'react';
import { 
  Award, 
  Trophy, 
  Medal, 
  Star, 
  MapPin, 
  DollarSign, 
  Users, 
  ExternalLink,
  TrendingUp,
  ChevronRight
} from 'lucide-react';
import { Studio } from '../../types/studio';
import { calculateStudioScore, getScoreColor, getScoreLabel } from '../../utils/scoring';

interface TopStudiosRankingProps {
  studios: Studio[];
  onStudioSelect: (studio: Studio) => void;
}

export function TopStudiosRanking({ studios, onStudioSelect }: TopStudiosRankingProps) {
  const [selectedCategory, setSelectedCategory] = useState<'overall' | 'affordability' | 'cleanliness' | 'accessibility'>('overall');
  
  // Calculate scores and sort studios
  const studiosWithScores = studios.map(studio => ({
    ...studio,
    score: calculateStudioScore(studio)
  })).sort((a, b) => b.score.overall - a.score.overall);

  const topStudios = studiosWithScores.slice(0, 10);

  const getRankingIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-amber-600" />;
      default: return <span className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">{rank}</span>;
    }
  };

  const getRankingColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200';
      case 2: return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200';
      case 3: return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200';
      default: return 'bg-white border-gray-200';
    }
  };

  const getCategoryScore = (studio: any, category: string) => {
    switch (category) {
      case 'affordability': return studio.score.factors.affordability;
      case 'cleanliness': return studio.score.factors.cleanliness;
      case 'accessibility': return studio.score.factors.accessibility;
      default: return studio.score.overall;
    }
  };

  const sortedByCategory = [...topStudios].sort((a, b) => 
    getCategoryScore(b, selectedCategory) - getCategoryScore(a, selectedCategory)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Top 10 Studios</h2>
          <p className="text-gray-600">Ranked by our comprehensive Index Score</p>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <TrendingUp className="w-4 h-4 mr-1" />
          Updated daily
        </div>
      </div>

      {/* Category filters */}
      <div className="flex space-x-2 mb-6">
        {[
          { id: 'overall', label: 'Overall Score' },
          { id: 'affordability', label: 'Most Affordable' },
          { id: 'cleanliness', label: 'Cleanest' },
          { id: 'accessibility', label: 'Most Accessible' }
        ].map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Rankings list */}
      <div className="space-y-3">
        {sortedByCategory.map((studio, index) => {
          const rank = index + 1;
          const score = getCategoryScore(studio, selectedCategory);
          const scoreColor = getScoreColor(score);
          const scoreLabel = getScoreLabel(score);
          
          return (
            <div
              key={studio.id}
              className={`border rounded-lg p-4 hover:shadow-md transition-all cursor-pointer ${getRankingColor(rank)}`}
              onClick={() => onStudioSelect(studio)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8">
                    {getRankingIcon(rank)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{studio.name}</h3>
                      <div className="flex items-center space-x-4">
                        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${scoreColor}`}>
                          {Math.round(score)}/100
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                        <span>{studio.rating.toFixed(1)} ({studio.reviewCount})</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{studio.location.address.split(',')[0]}</span>
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        <span>{studio.priceRange}</span>
                      </div>
                    </div>
                    
                    <div className="mt-2 flex flex-wrap gap-2">
                      {studio.amenities.slice(0, 3).map((amenity) => (
                        <span
                          key={amenity}
                          className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs"
                        >
                          {amenity}
                        </span>
                      ))}
                      {studio.amenities.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          +{studio.amenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Score breakdown for top 3 */}
              {rank <= 3 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {studio.score.breakdown.slice(0, 4).map((factor) => (
                      <div key={factor.factor} className="text-center">
                        <div className="text-xs text-gray-500 mb-1">{factor.factor}</div>
                        <div className="text-sm font-semibold text-gray-900">{factor.score}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* View all button */}
      <div className="mt-6 text-center">
        <button className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center justify-center mx-auto">
          View All Studios
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  );
}
