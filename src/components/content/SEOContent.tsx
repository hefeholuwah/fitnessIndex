import React, { useState } from 'react';
import { 
  Search, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Star, 
  MapPin, 
  Calendar,
  ExternalLink,
  Share2,
  BookOpen
} from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  category: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  relatedStudios: string[];
}

const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Fitness Studios in NYC: 2024 Index Rankings',
    slug: 'top-10-fitness-studios-nyc-2024',
    excerpt: 'Discover the best fitness studios in New York City based on our comprehensive Index Score. We evaluated 200+ studios on affordability, cleanliness, accessibility, and more.',
    content: `
      <h2>Our Methodology</h2>
      <p>We analyzed over 200 fitness studios across New York City using our proprietary Index Score system. Each studio was evaluated on eight key factors:</p>
      <ul>
        <li><strong>Affordability (20%):</strong> Price competitiveness and value for money</li>
        <li><strong>Cleanliness (15%):</strong> Facility maintenance and hygiene standards</li>
        <li><strong>Accessibility (15%):</strong> Inclusive features and adaptive programs</li>
        <li><strong>Trainers (15%):</strong> Quality and certification of instructors</li>
        <li><strong>Classes (15%):</strong> Variety and quality of fitness programs</li>
        <li><strong>Amenities (10%):</strong> Available facilities and equipment</li>
        <li><strong>Location (5%):</strong> Convenience and accessibility</li>
        <li><strong>Reviews (5%):</strong> Customer satisfaction scores</li>
      </ul>
      
      <h2>Top 10 Studios</h2>
      <p>Here are the highest-rated fitness studios in NYC according to our 2024 Index:</p>
      
      <h3>1. PureMotion Fitness - 94/100</h3>
      <p>Premium facility with state-of-the-art equipment and expert trainers. Specializing in senior programs and family-friendly fitness.</p>
      <p><strong>Key Features:</strong> Pool, Sauna, Personal Training, Childcare, Senior Programs</p>
      <p><strong>Price Range:</strong> $89/month</p>
      
      <h3>2. Balance Yoga Studio - 91/100</h3>
      <p>Boutique studio focused on mindfulness, mobility, and community. With certified instructors and programs for all levels.</p>
      <p><strong>Key Features:</strong> Wheelchair Access, Meditation Room, Certified Trainers</p>
      <p><strong>Price Range:</strong> $65/month</p>
      
      <h3>3. Iron Temple Gym - 88/100</h3>
      <p>Serious training facility for athletes and fitness enthusiasts. State-of-the-art equipment and competitive atmosphere.</p>
      <p><strong>Key Features:</strong> 24/7 Access, Personal Training, Sauna</p>
      <p><strong>Price Range:</strong> $75/month</p>
      
      <h2>What Makes These Studios Special?</h2>
      <p>Our top-rated studios excel in multiple categories, offering exceptional value, cleanliness, and accessibility. They provide comprehensive amenities and maintain high standards across all evaluation criteria.</p>
      
      <h2>How to Choose the Right Studio</h2>
      <p>When selecting a fitness studio, consider your specific needs:</p>
      <ul>
        <li><strong>Budget:</strong> Look for studios in your price range</li>
        <li><strong>Location:</strong> Choose a convenient location for regular attendance</li>
        <li><strong>Programs:</strong> Ensure they offer classes you're interested in</li>
        <li><strong>Accessibility:</strong> Check for inclusive features if needed</li>
        <li><strong>Schedule:</strong> Verify class times work with your availability</li>
      </ul>
    `,
    author: 'Fitness Index Team',
    publishedAt: '2024-02-20T10:00:00Z',
    readTime: 8,
    tags: ['fitness', 'nyc', 'rankings', 'studios', 'gyms'],
    category: 'Rankings',
    featuredImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48',
    seoTitle: 'Top 10 Fitness Studios NYC 2024: Complete Rankings & Reviews',
    seoDescription: 'Discover the best fitness studios in NYC with our comprehensive 2024 rankings. Compare prices, amenities, and programs to find your perfect gym.',
    keywords: ['fitness studios NYC', 'best gyms NYC', 'fitness rankings', 'gym reviews NYC'],
    relatedStudios: ['1', '2', '3']
  },
  {
    id: '2',
    title: 'Affordable vs Premium: Finding the Right Fitness Studio for Your Budget',
    slug: 'affordable-vs-premium-fitness-studios-budget-guide',
    excerpt: 'Compare affordable and premium fitness studios to find the best value for your money. Learn what features justify higher costs and where to save.',
    content: `
      <h2>Understanding Fitness Studio Pricing</h2>
      <p>Fitness studio pricing in NYC typically ranges from $20-$200+ per month. Understanding what you get at each price point helps you make an informed decision.</p>
      
      <h2>Budget Studios ($20-$50/month)</h2>
      <p>Budget-friendly options focus on essential equipment and basic amenities:</p>
      <ul>
        <li>Basic cardio and strength equipment</li>
        <li>Limited class offerings</li>
        <li>Minimal amenities (lockers, showers)</li>
        <li>Self-service approach</li>
      </ul>
      <p><strong>Best for:</strong> Beginners, students, those on tight budgets</p>
      
      <h2>Mid-Range Studios ($50-$100/month)</h2>
      <p>Balanced options offering good value with moderate amenities:</p>
      <ul>
        <li>Modern equipment and facilities</li>
        <li>Group classes included</li>
        <li>Basic amenities (lockers, showers, parking)</li>
        <li>Some personal training options</li>
      </ul>
      <p><strong>Best for:</strong> Regular exercisers, families, those seeking variety</p>
      
      <h2>Premium Studios ($100+/month)</h2>
      <p>High-end facilities with extensive amenities and services:</p>
      <ul>
        <li>State-of-the-art equipment</li>
        <li>Extensive class schedules</li>
        <li>Premium amenities (pool, sauna, spa, café)</li>
        <li>Personal training and nutrition counseling</li>
        <li>Luxury finishes and design</li>
      </ul>
      <p><strong>Best for:</strong> Fitness enthusiasts, professionals, those seeking luxury</p>
      
      <h2>Value Analysis: What's Worth the Extra Cost?</h2>
      <p>Consider these factors when evaluating studio value:</p>
      
      <h3>Essential Features (Worth Paying For)</h3>
      <ul>
        <li>Clean, well-maintained facilities</li>
        <li>Qualified, certified trainers</li>
        <li>Convenient location and hours</li>
        <li>Equipment variety and quality</li>
      </ul>
      
      <h3>Nice-to-Have Features (Consider Your Budget)</h3>
      <ul>
        <li>Luxury amenities (pool, sauna, spa)</li>
        <li>Extensive class schedules</li>
        <li>Premium finishes and design</li>
        <li>Additional services (nutrition, massage)</li>
      </ul>
      
      <h2>Making Your Decision</h2>
      <p>Ask yourself these questions:</p>
      <ul>
        <li>How often will you use the studio?</li>
        <li>What amenities are most important to you?</li>
        <li>Do you prefer group classes or individual workouts?</li>
        <li>How much can you realistically afford monthly?</li>
        <li>Is location convenience worth extra cost?</li>
      </ul>
      
      <h2>Money-Saving Tips</h2>
      <ul>
        <li>Look for introductory offers and promotions</li>
        <li>Consider annual memberships for discounts</li>
        <li>Check if your employer offers fitness benefits</li>
        <li>Compare multiple studios before committing</li>
        <li>Ask about family or group discounts</li>
      </ul>
    `,
    author: 'Fitness Index Team',
    publishedAt: '2024-02-18T14:30:00Z',
    readTime: 6,
    tags: ['budget', 'pricing', 'value', 'affordable', 'premium'],
    category: 'Guides',
    featuredImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
    seoTitle: 'Affordable vs Premium Fitness Studios: Complete Budget Guide 2024',
    seoDescription: 'Compare affordable and premium fitness studios to find the best value. Learn what features justify higher costs and how to save money.',
    keywords: ['affordable gyms', 'premium fitness', 'gym pricing', 'fitness budget', 'gym value'],
    relatedStudios: ['1', '2', '3']
  },
  {
    id: '3',
    title: 'Best Fitness Studios for Parents: Family-Friendly Gyms with Childcare',
    slug: 'best-fitness-studios-parents-family-friendly-childcare',
    excerpt: 'Find the best family-friendly fitness studios with childcare, family programs, and flexible schedules for busy parents.',
    content: `
      <h2>Why Parents Need Specialized Fitness Studios</h2>
      <p>As a parent, finding time for fitness can be challenging. The right studio can make all the difference by offering childcare, family programs, and flexible schedules.</p>
      
      <h2>Key Features for Parents</h2>
      <p>When evaluating fitness studios as a parent, look for these essential features:</p>
      
      <h3>Childcare Services</h3>
      <ul>
        <li>On-site childcare during workouts</li>
        <li>Qualified, background-checked staff</li>
        <li>Age-appropriate activities and toys</li>
        <li>Flexible hours and drop-in options</li>
        <li>Clean, safe, and supervised environment</li>
      </ul>
      
      <h3>Family Programs</h3>
      <ul>
        <li>Parent-child fitness classes</li>
        <li>Family-friendly equipment and spaces</li>
        <li>Programs for different age groups</li>
        <li>Family membership options</li>
        <li>Special events and activities</li>
      </ul>
      
      <h3>Flexible Scheduling</h3>
      <ul>
        <li>Early morning and evening classes</li>
        <li>Weekend availability</li>
        <li>Drop-in class options</li>
        <li>Online booking and cancellation</li>
        <li>Waitlist management</li>
      </ul>
      
      <h2>Top Family-Friendly Studios in NYC</h2>
      
      <h3>1. PureMotion Fitness - 94/100</h3>
      <p><strong>Why it's great for parents:</strong></p>
      <ul>
        <li>Comprehensive childcare services</li>
        <li>Family membership discounts</li>
        <li>Parent-child fitness classes</li>
        <li>Flexible scheduling options</li>
        <li>Senior programs for grandparents</li>
      </ul>
      <p><strong>Childcare Hours:</strong> Mon-Fri 6am-10pm, Sat-Sun 8am-8pm</p>
      <p><strong>Age Range:</strong> 6 weeks to 12 years</p>
      
      <h3>2. Family Fitness Center - 89/100</h3>
      <p><strong>Why it's great for parents:</strong></p>
      <ul>
        <li>Dedicated family workout areas</li>
        <li>Parent-child swimming lessons</li>
        <li>Family nutrition counseling</li>
        <li>Birthday party packages</li>
        <li>Summer camp programs</li>
      </ul>
      
      <h2>Questions to Ask When Touring</h2>
      <ul>
        <li>What are the childcare hours and policies?</li>
        <li>What qualifications do childcare staff have?</li>
        <li>Are there age restrictions for children?</li>
        <li>What activities are provided for children?</li>
        <li>Is there a maximum time limit for childcare?</li>
        <li>What are the cancellation policies?</li>
        <li>Are there family membership discounts?</li>
        <li>What family programs are available?</li>
      </ul>
      
      <h2>Making the Most of Your Membership</h2>
      <ul>
        <li>Schedule workouts during childcare hours</li>
        <li>Take advantage of family programs</li>
        <li>Connect with other parent members</li>
        <li>Use online booking for convenience</li>
        <li>Consider family fitness challenges</li>
      </ul>
      
      <h2>Budget Considerations</h2>
      <p>Family-friendly studios often cost more due to additional services, but the convenience can be worth it:</p>
      <ul>
        <li>Factor in childcare costs vs. separate babysitting</li>
        <li>Look for family membership discounts</li>
        <li>Consider the value of time saved</li>
        <li>Compare with hiring a babysitter</li>
      </ul>
    `,
    author: 'Fitness Index Team',
    publishedAt: '2024-02-15T09:00:00Z',
    readTime: 7,
    tags: ['parents', 'family', 'childcare', 'family-friendly', 'fitness'],
    category: 'Family',
    featuredImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b',
    seoTitle: 'Best Family-Friendly Fitness Studios with Childcare in NYC 2024',
    seoDescription: 'Find the best fitness studios for parents with childcare, family programs, and flexible schedules. Complete guide to family-friendly gyms.',
    keywords: ['family gyms', 'fitness childcare', 'parent fitness', 'family-friendly gyms', 'gym childcare'],
    relatedStudios: ['1', '2', '3']
  }
];

export function SEOContent() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = mockBlogPosts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back button */}
        <button
          onClick={() => setSelectedPost(null)}
          className="flex items-center text-indigo-600 hover:text-indigo-700 mb-6"
        >
          ← Back to Articles
        </button>

        {/* Article header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{selectedPost.title}</h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
            <span>By {selectedPost.author}</span>
            <span>•</span>
            <span>{formatDate(selectedPost.publishedAt)}</span>
            <span>•</span>
            <span>{selectedPost.readTime} min read</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedPost.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Featured image */}
        <img
          src={selectedPost.featuredImage}
          alt={selectedPost.title}
          className="w-full h-64 object-cover rounded-lg mb-8"
        />

        {/* Article content */}
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: selectedPost.content }}
        />

        {/* Article footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </button>
            </div>
            <div className="text-sm text-gray-500">
              Last updated: {formatDate(selectedPost.publishedAt)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Fitness Studio Guides & Reviews</h1>
        <p className="text-xl text-gray-600 mb-8">
          Expert insights, rankings, and guides to help you find the perfect fitness studio
        </p>
        
        {/* Search */}
        <div className="max-w-md mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Featured article */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="md:flex">
            <img
              src={mockBlogPosts[0].featuredImage}
              alt={mockBlogPosts[0].title}
              className="md:w-1/3 h-48 md:h-auto object-cover"
            />
            <div className="p-6 md:w-2/3">
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded text-sm font-medium">
                  {mockBlogPosts[0].category}
                </span>
                <span className="text-sm text-gray-500">{mockBlogPosts[0].readTime} min read</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{mockBlogPosts[0].title}</h3>
              <p className="text-gray-600 mb-4">{mockBlogPosts[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>By {mockBlogPosts[0].author}</span>
                  <span>•</span>
                  <span>{formatDate(mockBlogPosts[0].publishedAt)}</span>
                </div>
                <button
                  onClick={() => setSelectedPost(mockBlogPosts[0])}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All articles */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">All Articles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm font-medium">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">{post.readTime} min read</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {formatDate(post.publishedAt)}
                  </div>
                  <div className="flex items-center text-indigo-600 text-sm font-medium">
                    Read More
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Rankings', 'Guides', 'Family', 'Reviews'].map((category) => (
            <div
              key={category}
              className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow cursor-pointer"
            >
              <BookOpen className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">{category}</h3>
              <p className="text-sm text-gray-600">
                {mockBlogPosts.filter(post => post.category === category).length} articles
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
