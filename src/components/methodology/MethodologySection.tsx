import React from 'react';

type Metric = {
  name: string;
  weight: number;
};

type MethodologySectionProps = {
  title: string;
  metrics: Metric[];
};

export function MethodologySection({ title, metrics }: MethodologySectionProps) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>
      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.name} className="flex items-center">
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900">{metric.name}</h3>
              <div className="mt-2 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${metric.weight}%` }}
                />
              </div>
            </div>
            <span className="ml-4 text-lg font-semibold text-gray-900">
              {metric.weight}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}