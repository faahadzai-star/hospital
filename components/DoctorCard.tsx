'use client';

import { Doctor } from '@/types';
import Card from './ui/Card';
import { Star, Calendar } from 'lucide-react';
import Button from './ui/Button';

interface DoctorCardProps {
  doctor: Doctor;
  onBook: (doctor: Doctor) => void;
}

export default function DoctorCard({ doctor, onBook }: DoctorCardProps) {
  return (
    <Card hover>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{doctor.name}</h3>
          <p className="text-[#2962FF] font-medium">{doctor.specialization}</p>
        </div>
        <div className="flex items-center bg-[#00C49A] text-white px-3 py-1 rounded-full">
          <Star className="w-4 h-4 mr-1 fill-current" />
          <span className="font-semibold">{doctor.rating}</span>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2 flex items-center">
          <Calendar className="w-4 h-4 mr-2" />
          Available Days:
        </p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(doctor.availability).map((day) => (
            <span
              key={day}
              className="px-3 py-1 bg-blue-50 text-[#2962FF] text-xs rounded-full"
            >
              {day}
            </span>
          ))}
        </div>
      </div>
      
      <Button 
        variant="secondary" 
        size="sm" 
        className="w-full"
        onClick={() => onBook(doctor)}
      >
        Book Appointment
      </Button>
    </Card>
  );
}
