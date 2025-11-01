import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { lat, lng, radius = 10000 } = await request.json(); // radius in meters (10km default)

    // Use Overpass API (OpenStreetMap) - Free, no API key needed
    const radiusKm = radius / 1000;
    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radius},${lat},${lng});
        way["amenity"="hospital"](around:${radius},${lat},${lng});
        node["amenity"="clinic"](around:${radius},${lat},${lng});
        way["amenity"="clinic"](around:${radius},${lat},${lng});
      );
      out body;
      >;
      out skel qt;
    `;

    const overpassUrl = 'https://overpass-api.de/api/interpreter';
    
    const response = await fetch(overpassUrl, {
      method: 'POST',
      body: `data=${encodeURIComponent(overpassQuery)}`,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch from OpenStreetMap');
    }

    const data = await response.json();

    // Transform OpenStreetMap data to our hospital format
    const hospitals = data.elements
      ?.filter((element: any) => element.tags?.name) // Only include named facilities
      .map((element: any, index: number) => {
        const elementLat = element.lat || element.center?.lat || lat;
        const elementLng = element.lon || element.center?.lon || lng;
        
        return {
          id: `osm-${element.id}`,
          name: element.tags.name || 'Medical Facility',
          address: [
            element.tags['addr:street'],
            element.tags['addr:city'],
            element.tags['addr:postcode']
          ].filter(Boolean).join(', ') || 'Address not available',
          lat: elementLat,
          lng: elementLng,
          description: element.tags.amenity === 'hospital' ? 'Hospital' : 'Medical Clinic',
          rating: 4.0,
          phone: element.tags.phone || null,
          website: element.tags.website || null,
          emergency: element.tags.emergency === 'yes',
        };
      })
      .filter((h: any) => h.lat && h.lng) || [];

    // If no results from OpenStreetMap, return sample data
    if (hospitals.length === 0) {
      return NextResponse.json({
        hospitals: [
          {
            id: 'sample-1',
            name: 'No hospitals found in OpenStreetMap',
            address: 'Try increasing search radius or check your location',
            lat: lat,
            lng: lng,
            description: 'Please add hospitals to your Supabase database',
            rating: 0,
          }
        ]
      });
    }

    return NextResponse.json({ hospitals });

  } catch (error: any) {
    console.error('Error fetching nearby hospitals:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch hospitals' },
      { status: 500 }
    );
  }
}
