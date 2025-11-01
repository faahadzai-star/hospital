'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Hospital, Doctor } from '@/types';
import { analyzeSymptoms } from '@/lib/llm/gemini';
import DoctorCard from '@/components/DoctorCard';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { MapPin, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HospitalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [symptoms, setSymptoms] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState('');
  const [suggestedDoctors, setSuggestedDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    loadHospitalData();
  }, [params.id]);

  const loadHospitalData = async () => {
    try {
      if (!params.id) return;
      const hospitalId = params.id.toString();
      
      // Check if this is an OpenStreetMap or Google Places hospital
      if (hospitalId.startsWith('osm-') || hospitalId.startsWith('google-') || hospitalId.startsWith('sample-')) {
        // Load from localStorage (cached from nearby search)
        const cached = localStorage.getItem('nearbyHospitals');
        if (cached) {
          const hospitals = JSON.parse(cached);
          const foundHospital = hospitals.find((h: any) => h.id === hospitalId);
          if (foundHospital) {
            setHospital(foundHospital);
            
            // Generate sample doctors for real-time hospitals
            setDoctors([
              {
                id: 1,
                name: 'General Consultation',
                specialization: 'General Physician',
                hospital_id: 0,
                availability: { 
                  'Monday': ['09:00-17:00'], 
                  'Tuesday': ['09:00-17:00'],
                  'Wednesday': ['09:00-17:00'],
                  'Thursday': ['09:00-17:00'],
                  'Friday': ['09:00-17:00']
                },
                rating: 4.5,
              } as any,
              {
                id: 2,
                name: 'Emergency Services',
                specialization: 'Emergency Medicine',
                hospital_id: 0,
                availability: { 
                  'Monday': ['00:00-23:59'], 
                  'Tuesday': ['00:00-23:59'],
                  'Wednesday': ['00:00-23:59'],
                  'Thursday': ['00:00-23:59'],
                  'Friday': ['00:00-23:59'],
                  'Saturday': ['00:00-23:59'],
                  'Sunday': ['00:00-23:59']
                },
                rating: 4.7,
              } as any
            ]);
            setLoading(false);
            return;
          }
        }
        
        // If not found in cache, show error
        setHospital(null);
        setLoading(false);
        return;
      }
      
      // Load from database for manually added hospitals
      const { data: hospitalData } = await supabase
        .from('hospitals')
        .select('*')
        .eq('id', hospitalId)
        .single();

      const { data: doctorsData } = await supabase
        .from('doctors')
        .select('*')
        .eq('hospital_id', hospitalId);

      setHospital(hospitalData);
      setDoctors(doctorsData || []);
    } catch (error) {
      console.error('Error loading hospital:', error);
      setHospital(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeSymptoms = async () => {
    if (!symptoms.trim()) return;

    setAnalyzing(true);
    try {
      const result = await analyzeSymptoms(symptoms, doctors);
      setRecommendation(result.recommendation);
      setSuggestedDoctors(result.suggestedDoctors);
    } catch (error) {
      console.error('Error analyzing symptoms:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleBookDoctor = (doctor: Doctor) => {
    router.push(`/book-appointment?doctorId=${doctor.id}&hospitalId=${params.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#2962FF] animate-spin" />
      </div>
    );
  }

  if (!hospital) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8">
            <h2 className="text-xl font-semibold text-yellow-800 mb-2">
              Hospital Not Found
            </h2>
            <p className="text-yellow-700 mb-4">
              This hospital information is not available. Please go back and select a hospital from the list.
            </p>
            <Button onClick={() => router.push('/hospitals')}>
              Back to Hospital List
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const displayDoctors = suggestedDoctors.length > 0 ? suggestedDoctors : doctors;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {hospital.name}
            </h1>
            <div className="flex items-start text-gray-600 mb-4">
              <MapPin className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
              <p>{hospital.address}</p>
            </div>
            {hospital.description && (
              <p className="text-gray-600">{hospital.description}</p>
            )}
          </Card>

          <Card className="mb-8">
            <div className="flex items-center mb-4">
              <Sparkles className="w-6 h-6 text-[#2962FF] mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">
                AI Symptom Analyzer
              </h2>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4 flex items-start">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-yellow-800">
                <strong>Disclaimer:</strong> This is NOT a medical diagnosis. 
                Always consult with a qualified healthcare professional for proper evaluation and treatment.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe your symptoms:
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="E.g., I have a persistent headache and fever for 2 days..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2962FF] focus:outline-none min-h-[120px]"
                />
              </div>

              <Button
                onClick={handleAnalyzeSymptoms}
                isLoading={analyzing}
                disabled={!symptoms.trim()}
                className="w-full md:w-auto"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Analyze Symptoms
              </Button>

              {recommendation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                >
                  <h3 className="font-semibold text-blue-900 mb-2">
                    AI Recommendation:
                  </h3>
                  <p className="text-blue-800 whitespace-pre-line">{recommendation}</p>
                </motion.div>
              )}
            </div>
          </Card>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {suggestedDoctors.length > 0 ? 'Recommended Doctors' : 'Available Doctors'}
            </h2>
            <p className="text-gray-600">
              {displayDoctors.length} doctor{displayDoctors.length !== 1 ? 's' : ''} available
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onBook={handleBookDoctor}
              />
            ))}
          </div>

          {displayDoctors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No doctors available at this hospital</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
