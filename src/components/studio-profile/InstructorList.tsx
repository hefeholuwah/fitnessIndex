import React from 'react';
import { Instructor } from '../../types/studio';

type InstructorListProps = {
  instructors: Instructor[];
};

export function InstructorList({ instructors }: InstructorListProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Instructors</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {instructors.map((instructor) => (
          <div key={instructor.id} className="flex items-start space-x-4">
            <img
              src={instructor.image}
              alt={instructor.name}
              className="w-20 h-20 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{instructor.name}</h3>
              <p className="text-sm text-indigo-600 mb-2">{instructor.specialties.join(', ')}</p>
              <p className="text-sm text-gray-600">{instructor.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}