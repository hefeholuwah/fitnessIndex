import React from 'react';

export function GrowthChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Market Growth Trajectory</h3>
      <div className="aspect-[16/9] bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
        <p className="text-white text-center">
          Interactive growth chart will be implemented here
        </p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {['Q1 2024', 'Q2 2024', 'Q3 2024'].map((quarter) => (
          <div key={quarter} className="text-center">
            <p className="text-sm font-medium text-gray-600">{quarter}</p>
            <p className="text-lg font-semibold text-gray-900">+28%</p>
          </div>
        ))}
      </div>
    </div>
  );
}