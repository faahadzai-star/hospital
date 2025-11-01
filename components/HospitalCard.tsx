'use client';

import { Hospital } from '@/types';
import Card from './ui/Card';
import { MapPin, Navigation } from 'lucide-react';
import Button from './ui/Button';

interface HospitalCardProps {
  hospital: Hospital;
  onSelect: (hospital: Hospital) => void;
}

export default function HospitalCard({ hospital, onSelect }: HospitalCardProps) {
  return (
    <Card hover className="cursor-pointer" onClick={() => onSelect(hospital)}>
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-800">{hospital.name}</h3>
        {hospital.distance && (
          <span className="flex items-center text-[#2962FF] font-medium">
            <Navigation className="w-4 h-4 mr-1" />
            {hospital.distance} km
          </span>
        )}
      </div>
      
      <div className="flex items-start text-gray-600 mb-3">
        <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
        <p className="text-sm">{hospital.address}</p>
      </div>
      
      {hospital.description && (
        <p className="text-sm text-gray-500 mb-4">{hospital.description}</p>
      )}
      
      <Button 
        variant="primary" 
        size="sm" 
        className="w-full"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(hospital);
        }}
      >
        View Doctors
      </Button>
    </Card>
  );
}
