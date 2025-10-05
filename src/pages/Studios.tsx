import { useState } from 'react';
import { Search, MapPin, Filter, Star, Users, Clock, DollarSign, Award, Heart, Baby, GraduationCap, Accessibility, Briefcase, BarChart3, GitCompare } from 'lucide-react';
import { StudioMap } from '../components/studios/StudioMap';
import { StudioFilterPanel } from '../components/studios/StudioFilterPanel';
import { TopStudiosRanking } from '../components/rankings/TopStudiosRanking';
import { StudioComparison } from '../components/comparison/StudioComparison';
import { StudioProfile } from '../components/studio-profile/StudioProfile';
import { useStudios } from '../hooks/useStudios';
import { trackSearch, trackStudioView } from '../utils/analytics';

const personas = [
  { id: 'all', label: 'All Studios', icon: Users },
  { id: 'beginners', label: 'Beginners', icon: GraduationCap },
  { id: 'parents', label: 'Parents', icon: Baby },
  { id: 'seniors', label: 'Seniors', icon: Heart },
  { id: 'athletes', label: 'Athletes', icon: Award },
  { id: 'adaptive', label: 'Adaptive Needs', icon: Accessibility }
];

export function Studios() {
  const { studios, filters, setFilters } = useStudios();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPersona, setSelectedPersona] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedStudio, setSelectedStudio] = useState<any>(null);
  const [comparisonStudios, setComparisonStudios] = useState<any[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showRankings, setShowRankings] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-24 h-24 border border-white/30 rounded-full"></div>
          <div className="absolute top-20 right-32 w-16 h-16 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 left-1/3 w-12 h-12 border border-white/25 rounded-full"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Discover Studios Near You
            </h1>
            <p className="text-xl text-indigo-100 mb-8">
              Compare gyms and wellness studios by ratings, programs, pricing, and inclusivity.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter city or ZIP code..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    // Track search as user types (debounced in real implementation)
                    if (e.target.value.length > 2) {
                      trackSearch(e.target.value, filters, studios.length);
                    }
                  }}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-0 text-lg focus:ring-2 focus:ring-white/50 focus:outline-none"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Persona Filter Bar */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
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
                {persona.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[350px,1fr] gap-8">
          {/* Filter Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center mb-4">
                <Filter className="w-5 h-5 text-indigo-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Refine Your Search</h2>
              </div>
              <p className="text-sm text-gray-600 mb-6">
                Choose filters to see only the studios that match your lifestyle
              </p>
              <StudioFilterPanel filters={filters} onFilterChange={setFilters} />
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Results</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Studios found:</span>
                  <span className="font-semibold">{studios.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average rating:</span>
                  <span className="font-semibold">4.2/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price range:</span>
                  <span className="font-semibold">$20-$150</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Main Content Area */}
          <div className="space-y-6">
            {/* View Controls */}
            <div className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">
                    Showing {studios.length} studios
                  </span>
                  {selectedPersona !== 'all' && (
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm">
                      Optimized for {personas.find(p => p.id === selectedPersona)?.label}
                    </span>
                  )}
                  {comparisonStudios.length > 0 && (
                    <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm">
                      {comparisonStudios.length} in comparison
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowRankings(!showRankings)}
                    className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      showRankings ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Rankings
                  </button>
                  <button
                    onClick={() => setShowComparison(true)}
                    disabled={comparisonStudios.length === 0}
                    className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      comparisonStudios.length === 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    <GitCompare className="w-4 h-4 mr-2" />
                    Compare ({comparisonStudios.length})
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${
                      viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                      <div className="bg-current rounded-sm"></div>
                      <div className="bg-current rounded-sm"></div>
                      <div className="bg-current rounded-sm"></div>
                      <div className="bg-current rounded-sm"></div>
                    </div>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${
                      viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <div className="w-4 h-4 space-y-1">
                      <div className="bg-current h-0.5 rounded"></div>
                      <div className="bg-current h-0.5 rounded"></div>
                      <div className="bg-current h-0.5 rounded"></div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Rankings Section */}
            {showRankings && (
              <TopStudiosRanking 
                studios={studios} 
                onStudioSelect={(studio) => {
                  setSelectedStudio(studio);
                  trackStudioView(studio.id, studio.name, 'ranking');
                }} 
              />
            )}

            {/* Map View */}
            <StudioMap studios={studios} />
            
            {/* Studio Cards */}
            <div className="space-y-6">
              {studios.map(studio => (
                <StudioCard 
                  key={studio.id} 
                  studio={studio} 
                  viewMode={viewMode}
                  onSelect={(studio) => {
                    setSelectedStudio(studio);
                    trackStudioView(studio.id, studio.name, 'studio_card');
                  }}
                  onAddToComparison={(studio) => {
                    if (comparisonStudios.length < 3 && !comparisonStudios.find(s => s.id === studio.id)) {
                      setComparisonStudios([...comparisonStudios, studio]);
                    }
                  }}
                  isInComparison={comparisonStudios.some(s => s.id === studio.id)}
                />
              ))}
            </div>

            {studios.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No studios found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search in a different area.
                </p>
                <button
                  onClick={() => setFilters({ priceRange: [], amenities: [], classes: [], rating: 0 })}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedStudio && (
        <StudioProfile 
          studio={selectedStudio} 
          onClose={() => setSelectedStudio(null)} 
        />
      )}

      {showComparison && comparisonStudios.length > 0 && (
        <StudioComparison 
          studios={comparisonStudios}
          onClose={() => setShowComparison(false)}
          onRemoveStudio={(studioId) => {
            setComparisonStudios(comparisonStudios.filter(s => s.id !== studioId));
          }}
        />
      )}
    </div>
  );
}

// Enhanced Studio Card Component
function StudioCard({ 
  studio, 
  viewMode, 
  onSelect, 
  onAddToComparison, 
  isInComparison 
}: { 
  studio: any; 
  viewMode: 'grid' | 'list';
  onSelect: (studio: any) => void;
  onAddToComparison: (studio: any) => void;
  isInComparison: boolean;
}) {
  const highlights = [
    ...(studio.amenities.includes('Pool') ? ['Pool Available'] : []),
    ...(studio.amenities.includes('Personal Training') ? ['Certified Trainers'] : []),
    ...(studio.amenities.includes('Parking') ? ['Free Parking'] : []),
  ].slice(0, 3);

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <div className="flex">
          <img
            src={studio.images[0]}
            alt={studio.name}
            className="w-48 h-32 object-cover"
          />
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{studio.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex items-center bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold mr-3">
                    <span>Score: {Math.round(studio.rating * 20)}/100</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    <span className="text-gray-900 font-medium">{studio.rating.toFixed(1)}</span>
                    <span className="text-gray-500 ml-1">({studio.reviewCount})</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-gray-900">From ${studio.priceRange === '$' ? '20' : studio.priceRange === '$$' ? '49' : studio.priceRange === '$$$' ? '89' : '149'}/month</div>
                <div className="text-sm text-gray-500">Starting price</div>
              </div>
            </div>
            
            <p className="text-gray-600 mb-3 line-clamp-2">{studio.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {highlights.map(highlight => (
                <span key={highlight} className="px-2 py-1 bg-green-50 text-green-600 rounded text-xs font-medium">
                  {highlight}
                </span>
              ))}
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="w-4 h-4 mr-1" />
                {studio.location.address.split(',')[0]}
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => onSelect(studio)}
                  className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                >
                  View Details
                </button>
                <button 
                  onClick={() => onAddToComparison(studio)}
                  disabled={isInComparison}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    isInComparison 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {isInComparison ? 'Added' : 'Compare'}
                </button>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <img
        src={studio.images[0]}
        alt={studio.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-900">{studio.name}</h3>
          <div className="flex items-center bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            <span>Score: {Math.round(studio.rating * 20)}/100</span>
          </div>
        </div>
        
        <div className="flex items-center mb-3">
          <Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
          <span className="text-gray-900 font-medium">{studio.rating.toFixed(1)}</span>
          <span className="text-gray-500 ml-1">({studio.reviewCount} reviews)</span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{studio.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {highlights.map(highlight => (
            <span key={highlight} className="px-2 py-1 bg-green-50 text-green-600 rounded text-xs font-medium">
              {highlight}
            </span>
          ))}
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-1" />
            {studio.location.address.split(',')[0]}
          </div>
          <div className="text-lg font-semibold text-gray-900">
            From ${studio.priceRange === '$' ? '20' : studio.priceRange === '$$' ? '49' : studio.priceRange === '$$$' ? '89' : '149'}/month
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => onSelect(studio)}
            className="flex-1 px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            View Details
          </button>
          <button 
            onClick={() => onAddToComparison(studio)}
            disabled={isInComparison}
            className={`px-4 py-2 rounded-lg transition-colors ${
              isInComparison 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isInComparison ? 'Added' : 'Compare'}
          </button>
          <button className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Join Now
          </button>
        </div>
      </div>
    </div>
  );
}