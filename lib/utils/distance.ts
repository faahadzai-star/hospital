import { Location } from '@/types';

export function calculateDistance(
  point1: Location,
  point2: Location
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(point2.lat - point1.lat);
  const dLon = toRad(point2.lng - point1.lng);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(point1.lat)) *
    Math.cos(toRad(point2.lat)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 100) / 100;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export function filterHospitalsByDistance(
  hospitals: any[],
  userLocation: Location,
  maxDistance: number = 10
) {
  return hospitals
    .map(hospital => ({
      ...hospital,
      distance: calculateDistance(userLocation, {
        lat: hospital.lat,
        lng: hospital.lng,
      }),
    }))
    .filter(hospital => hospital.distance <= maxDistance)
    .sort((a, b) => a.distance - b.distance);
}
