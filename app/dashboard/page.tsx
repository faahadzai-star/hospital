'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { UserProfile, Appointment } from '@/types';
import { getMedicalInsights } from '@/lib/llm/gemini';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { User, Calendar, FileText, Sparkles, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [name, setName] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [generatingInsights, setGeneratingInsights] = useState(false);
  const [showSuccess, setShowSuccess] = useState(searchParams.get('success') === 'true');
  const supabase = createClient();

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (showSuccess) {
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [showSuccess]);

  const loadUserData = async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      
      if (!authUser) {
        router.push('/login');
        return;
      }

      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single();

      const { data: appointmentsData } = await supabase
        .from('appointments')
        .select(`
          *,
          doctor:doctors(*),
          hospital:hospitals(*)
        `)
        .eq('user_id', authUser.id)
        .order('date', { ascending: false });

      setUser(userData);
      setName(userData?.name || '');
      setMedicalHistory(userData?.medical_history || '');
      setAppointments(appointmentsData || []);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      
      if (!authUser) return;

      const { error } = await supabase
        .from('users')
        .update({ name, medical_history: medicalHistory })
        .eq('id', authUser.id);

      if (error) throw error;

      setUser({ ...user!, name, medical_history: medicalHistory });
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateInsights = async () => {
    if (!medicalHistory.trim()) return;

    setGeneratingInsights(true);
    try {
      const result = await getMedicalInsights(medicalHistory);
      setInsights(result);
    } catch (error) {
      console.error('Error generating insights:', error);
    } finally {
      setGeneratingInsights(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#2962FF] animate-spin" />
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center"
          >
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <p className="text-green-800">Appointment booked successfully!</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            My Dashboard
          </h1>

          <div className="flex gap-4 mb-8 border-b border-gray-200">
            {[
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'appointments', label: 'Appointments', icon: Calendar },
              { id: 'medical', label: 'Medical Records', icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-[#2962FF] text-[#2962FF]'
                    : 'border-transparent text-gray-600 hover:text-[#2962FF]'
                }`}
              >
                <tab.icon className="w-5 h-5 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'profile' && (
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Profile Information
              </h2>
              <div className="space-y-6">
                <Input
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  label="Email"
                  value={user?.email || ''}
                  disabled
                />
                <Button
                  onClick={handleSaveProfile}
                  isLoading={saving}
                >
                  Save Changes
                </Button>
              </div>
            </Card>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">
                  My Appointments
                </h2>
                <Button onClick={() => router.push('/hospitals')}>
                  Book New Appointment
                </Button>
              </div>

              {appointments.length === 0 ? (
                <Card>
                  <div className="text-center py-12">
                    <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No appointments yet</p>
                  </div>
                </Card>
              ) : (
                appointments.map((appointment) => (
                  <Card key={appointment.id} hover>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {appointment.doctor?.name}
                        </h3>
                        <p className="text-[#2962FF]">
                          {appointment.doctor?.specialization}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </span>
                    </div>
                    <div className="space-y-2 text-gray-600">
                      <p className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {format(new Date(appointment.date), 'PPP p')}
                      </p>
                      <p className="flex items-start">
                        <FileText className="w-4 h-4 mr-2 mt-1" />
                        <span>{appointment.symptoms}</span>
                      </p>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}

          {activeTab === 'medical' && (
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Medical History
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Medical History
                  </label>
                  <textarea
                    value={medicalHistory}
                    onChange={(e) => setMedicalHistory(e.target.value)}
                    placeholder="Enter your medical history, allergies, past conditions, medications, etc."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2962FF] focus:outline-none min-h-[200px]"
                  />
                </div>

                <div className="flex gap-4">
                  <Button onClick={handleSaveProfile} isLoading={saving}>
                    Save Medical History
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={handleGenerateInsights}
                    isLoading={generatingInsights}
                    disabled={!medicalHistory.trim()}
                    className="flex items-center"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Get AI Insights
                  </Button>
                </div>

                {insights && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-50 border border-blue-200 rounded-lg p-6"
                  >
                    <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2" />
                      AI Health Insights
                    </h3>
                    <p className="text-blue-800 whitespace-pre-line">{insights}</p>
                  </motion.div>
                )}
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#2962FF] animate-spin" />
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
