'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { createClient } from '@/lib/supabase/client';
import { Hospital, Location } from '@/types';
import { getUserLocation } from '@/lib/utils/geolocation';
import { calculateDistance } from '@/lib/utils/distance';
import HospitalCard from '@/components/HospitalCard';
import Button from '@/components/ui/Button';
import { MapPin, List, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const Map = dynamic(() => import('@/components/Map'), { ssr: false });

export default function HospitalsPage() {
  const router = useRouter();
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(false);
  const [locationRequested, setLocationRequested] = useState(false);
  const [error, setError] = useState('');
  const [maxDistance, setMaxDistance] = useState<number | null>(null); // null = show all
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const supabase = createClient();

  const requestLocationAndLoadHospitals = async () => {
    try {
      setLoading(true);
      setLocationRequested(true);
      setError('');

      // Get user's current location
      const location = await getUserLocation();
      setUserLocation(location);

      // Fetch hospitals from database
      const { data: dbHospitals, error: fetchError } = await supabase
        .from('hospitals')
        .select('*');

      if (fetchError) throw fetchError;

      const nearbyHospitals = dbHospitals || [];

      // Calculate distances and sort by nearest
      const hospitalsWithDistance = nearbyHospitals.map((hospital: any) => ({
        ...hospital,
        distance: calculateDistance(location, {
          lat: hospital.lat,
          lng: hospital.lng,
        }),
      })).sort((a: any, b: any) => a.distance - b.distance);

      setHospitals(hospitalsWithDistance);
      
      // Store hospitals in localStorage for detail page access
      if (typeof window !== 'undefined') {
        localStorage.setItem('nearbyHospitals', JSON.stringify(hospitalsWithDistance));
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load hospitals. Please check your internet connection.');
      setLocationRequested(false);
    } finally {
      setLoading(false);
    }
  };

  // Filter hospitals based on selected distance
  const filteredHospitals = maxDistance 
    ? hospitals.filter(h => h.distance && h.distance <= maxDistance)
    : hospitals;

  const handleHospitalSelect = (hospital: Hospital) => {
    router.push(`/hospitals/${hospital.id}`);
  };

  // Show location request screen
  if (!locationRequested && !userLocation) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-10 h-10 text-[#2962FF]" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Find Hospitals Near You
            </h2>
            <p className="text-gray-600 mb-6">
              We need your location to show you the nearest hospitals and calculate distances accurately.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-blue-800">
                <strong>Why we need this:</strong>
              </p>
              <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
                <li>Show hospitals sorted by distance</li>
                <li>Display accurate travel distances</li>
                <li>Show your location on the map</li>
              </ul>
            </div>
            <Button
              onClick={requestLocationAndLoadHospitals}
              size="lg"
              className="w-full"
              isLoading={loading}
            >
              <MapPin className="w-5 h-5 mr-2" />
              Allow Location Access
            </Button>
            <p className="text-xs text-gray-500 mt-4">
              Your location is only used to find nearby hospitals and is not stored.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#2962FF] animate-spin mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Finding hospitals near you...</p>
          <p className="text-gray-500 text-sm mt-2">Please allow location access when prompted</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          <div className="bg-red-50 border border-red-200 rounded-xl p-8">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-red-800 mb-2 text-center">
              Location Access Required
            </h2>
            <p className="text-red-600 mb-4 text-center">{error}</p>
            <div className="bg-white rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Common issues:</strong>
              </p>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Location services are disabled</li>
                <li>Browser blocked location access</li>
                <li>Using HTTP instead of HTTPS</li>
              </ul>
            </div>
            <Button onClick={requestLocationAndLoadHospitals} className="w-full">
              Try Again
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Hospitals Near You
          </h1>
          <p className="text-gray-600 mb-6">
            {filteredHospitals.length > 0 && filteredHospitals[0].distance && (
              <>Nearest hospital is {filteredHospitals[0].distance.toFixed(1)}km away • </>
            )}
            Showing {filteredHospitals.length} hospital{filteredHospitals.length !== 1 ? 's' : ''}
            {maxDistance && ` within ${maxDistance}km`}
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">
                Filter by Distance:
              </label>
              <select
                value={maxDistance || 'all'}
                onChange={(e) => setMaxDistance(e.target.value === 'all' ? null : Number(e.target.value))}
                className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#2962FF] focus:outline-none"
              >
                <option value="all">All Hospitals</option>
                <option value={1}>Within 1 km</option>
                <option value={3}>Within 3 km</option>
                <option value={5}>Within 5 km</option>
                <option value={10}>Within 10 km</option>
                <option value={25}>Within 25 km</option>
                <option value={50}>Within 50 km</option>
              </select>
            </div>

            <div className="flex gap-2">
              <Button
                variant={viewMode === 'map' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setViewMode('map')}
                className="flex items-center"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Map View
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="flex items-center"
              >
                <List className="w-4 h-4 mr-2" />
                List View
              </Button>
            </div>
          </div>
        </motion.div>

        {viewMode === 'map' && userLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <Map
              center={userLocation}
              hospitals={filteredHospitals}
              onHospitalClick={handleHospitalSelect}
            />
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHospitals.map((hospital) => (
            <HospitalCard
              key={hospital.id}
              hospital={hospital}
              onSelect={handleHospitalSelect}
            />
          ))}
        </div>

        {filteredHospitals.length === 0 && hospitals.length > 0 && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No hospitals within selected distance
            </h3>
            <p className="text-gray-500 mb-4">
              Try selecting "All Hospitals" to see {hospitals.length} available hospital{hospitals.length !== 1 ? 's' : ''}
            </p>
            <Button onClick={() => setMaxDistance(null)}>
              Show All Hospitals
            </Button>
          </div>
        )}

        {hospitals.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No hospitals found
            </h3>
            <p className="text-gray-500">
              Please check your database configuration
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
