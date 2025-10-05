import React from 'react';
import { Dumbbell } from 'lucide-react';

export function Navbar() {
  const currentPath = window.location.pathname;

  const handleNavigation = (path: string) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <button 
            onClick={() => handleNavigation('/')}
            className="flex items-center text-gray-900 text-2xl font-bold hover:text-indigo-600 transition-colors"
          >
            <Dumbbell className="w-8 h-8 mr-2" />
            FitnessIndex
          </button>
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => handleNavigation('/')}
              className={`transition-colors ${
                currentPath === '/' 
                  ? 'text-indigo-600 font-semibold' 
                  : 'text-gray-700 hover:text-indigo-600'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigation('/studios')}
              className={`transition-colors ${
                currentPath === '/studios' 
                  ? 'text-indigo-600 font-semibold' 
                  : 'text-gray-700 hover:text-indigo-600'
              }`}
            >
              Studios
            </button>
            <button 
              onClick={() => handleNavigation('/methodology')}
              className={`transition-colors ${
                currentPath === '/methodology' 
                  ? 'text-indigo-600 font-semibold' 
                  : 'text-gray-700 hover:text-indigo-600'
              }`}
            >
              Index Methodology
            </button>
            <button 
              onClick={() => handleNavigation('/blog')}
              className={`transition-colors ${
                currentPath === '/blog' 
                  ? 'text-indigo-600 font-semibold' 
                  : 'text-gray-700 hover:text-indigo-600'
              }`}
            >
              Blog
            </button>
          </div>
        </div>
        <div className="space-x-6">
          <button className="text-gray-700 hover:text-indigo-600 transition-colors">
            Log In
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}