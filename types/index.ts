export interface Hospital {
  id: number;
  name: string;
  address: string;
  lat: number;
  lng: number;
  description: string | null;
  distance?: number;
}

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  hospital_id: number;
  availability: {
    [key: string]: string[];
  };
  rating: number;
}

export interface Appointment {
  id: number;
  user_id: string;
  doctor_id: number;
  hospital_id: number;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  symptoms: string | null;
  created_at: string;
  doctor?: Doctor;
  hospital?: Hospital;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  medical_history: string | null;
}

export interface Location {
  lat: number;
  lng: number;
}
