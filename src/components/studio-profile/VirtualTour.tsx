import React from 'react';

type VirtualTourProps = {
  tourUrl: string;
};

export function VirtualTour({ tourUrl }: VirtualTourProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h2 className="text-xl font-semibold mb-4">Virtual Tour</h2>
      <div className="aspect-video rounded-lg overflow-hidden">
        <iframe
          src={tourUrl}
          title="Virtual Tour"
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}