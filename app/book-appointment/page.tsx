'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Doctor, Hospital } from '@/types';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Toast from '@/components/ui/Toast';
import { Calendar, Clock, User, MapPin, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

function BookAppointmentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const doctorId = searchParams.get('doctorId');
  const hospitalId = searchParams.get('hospitalId');

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const supabase = createClient();

  useEffect(() => {
    loadData();
  }, [doctorId, hospitalId]);

  const loadData = async () => {
    try {
      const { data: doctorData } = await supabase
        .from('doctors')
        .select('*')
        .eq('id', doctorId)
        .single();

      const { data: hospitalData } = await supabase
        .from('hospitals')
        .select('*')
        .eq('id', hospitalId)
        .single();

      setDoctor(doctorData);
      setHospital(hospitalData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      const appointmentDateTime = `${selectedDate}T${selectedTime}:00`;

      const { error: insertError } = await supabase
        .from('appointments')
        .insert([
          {
            user_id: user.id,
            doctor_id: Number(doctorId),
            hospital_id: Number(hospitalId),
            date: appointmentDateTime,
            status: 'pending',
            symptoms,
          },
        ]);

      if (insertError) throw insertError;

      // Send confirmation email (non-blocking)
      try {
        await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: user.email,
            doctorName: doctor?.name,
            hospitalName: hospital?.name,
            date: format(new Date(selectedDate), 'PPP'),
            time: selectedTime,
            symptoms: symptoms,
          }),
        });
      } catch (emailError) {
        // Email failure doesn't affect booking
      }

      // Show success notification
      setToastMessage(`Your appointment with ${doctor?.name} on ${format(new Date(selectedDate), 'PPP')} at ${selectedTime} has been confirmed! Check your email.`);
      setShowToast(true);

      // Redirect after showing notification
      setTimeout(() => {
        router.push('/dashboard?tab=appointments');
      }, 2000);
    } catch (error: any) {
      setError(error.message || 'Failed to book appointment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#2962FF] animate-spin" />
      </div>
    );
  }

  if (!doctor || !hospital) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Doctor or hospital not found</p>
      </div>
    );
  }

  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="min-h-screen">
      <Toast 
        message={toastMessage}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Book Appointment
          </h1>

          <Card className="mb-6">
            <div className="flex items-start mb-4">
              <User className="w-6 h-6 text-[#2962FF] mr-3 mt-1" />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {doctor.name}
                </h2>
                <p className="text-[#2962FF]">{doctor.specialization}</p>
              </div>
            </div>

            <div className="flex items-start text-gray-600">
              <MapPin className="w-5 h-5 mr-2 mt-1" />
              <div>
                <p className="font-medium">{hospital.name}</p>
                <p className="text-sm">{hospital.address}</p>
              </div>
            </div>
          </Card>

          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={today}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2962FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Select Time
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2962FF] focus:outline-none"
                >
                  <option value="">Choose a time</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Symptoms / Reason for Visit
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe your symptoms or reason for consultation..."
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2962FF] focus:outline-none min-h-[120px]"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={submitting}
                  className="flex-1"
                >
                  Confirm Booking
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#2962FF] animate-spin" />
      </div>
    }>
      <BookAppointmentContent />
    </Suspense>
  );
}
