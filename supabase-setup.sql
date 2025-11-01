-- MediAssist Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  medical_history TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Hospitals table
CREATE TABLE hospitals (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Doctors table
CREATE TABLE doctors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT NOT NULL,
  hospital_id INTEGER REFERENCES hospitals(id) ON DELETE CASCADE,
  availability JSONB NOT NULL DEFAULT '{}',
  rating DECIMAL(2,1) DEFAULT 4.5 CHECK (rating >= 0 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  doctor_id INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  hospital_id INTEGER REFERENCES hospitals(id) ON DELETE CASCADE,
  date TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  symptoms TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (RLS) Policies

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Allow authenticated users to insert their own profile
CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, name, email, medical_history)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'name', 'User'),
    new.email,
    null
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Hospitals policies (public read)
CREATE POLICY "Anyone can view hospitals" ON hospitals
  FOR SELECT USING (true);

-- Doctors policies (public read)
CREATE POLICY "Anyone can view doctors" ON doctors
  FOR SELECT USING (true);

-- Appointments policies
CREATE POLICY "Users can view own appointments" ON appointments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own appointments" ON appointments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments" ON appointments
  FOR UPDATE USING (auth.uid() = user_id);

-- Sample Data

-- Insert sample hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('City General Hospital', '123 Main Street, Downtown', 40.7128, -74.0060, 'Full-service hospital with emergency care'),
('St. Mary Medical Center', '456 Oak Avenue, Midtown', 40.7580, -73.9855, 'Specialized in cardiology and orthopedics'),
('Community Health Clinic', '789 Pine Road, Uptown', 40.7829, -73.9654, 'Primary care and family medicine'),
('Metro Emergency Hospital', '321 Elm Street, Central', 40.7489, -73.9680, '24/7 emergency services'),
('Wellness Medical Center', '654 Maple Drive, Westside', 40.7614, -73.9776, 'Preventive care and wellness programs');

-- Insert sample doctors
INSERT INTO doctors (name, specialization, hospital_id, availability, rating) VALUES
('Dr. Sarah Johnson', 'Cardiologist', 1, '{"Monday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}', 4.8),
('Dr. Michael Chen', 'General Physician', 1, '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"]}', 4.7),
('Dr. Emily Rodriguez', 'Pediatrician', 2, '{"Tuesday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}', 4.9),
('Dr. James Wilson', 'Orthopedic Surgeon', 2, '{"Monday": ["10:00-16:00"], "Thursday": ["10:00-16:00"]}', 4.6),
('Dr. Lisa Anderson', 'Dermatologist', 3, '{"Monday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}', 4.8),
('Dr. Robert Taylor', 'Neurologist', 3, '{"Tuesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"]}', 4.7),
('Dr. Jennifer Lee', 'Emergency Medicine', 4, '{"Monday": ["00:00-23:59"], "Tuesday": ["00:00-23:59"], "Wednesday": ["00:00-23:59"]}', 4.9),
('Dr. David Martinez', 'Internal Medicine', 4, '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}', 4.5),
('Dr. Amanda White', 'Psychiatrist', 5, '{"Wednesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}', 4.8),
('Dr. Christopher Brown', 'Family Medicine', 5, '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"]}', 4.6);

-- Create indexes for better performance
CREATE INDEX idx_doctors_hospital ON doctors(hospital_id);
CREATE INDEX idx_appointments_user ON appointments(user_id);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_appointments_date ON appointments(date);
CREATE INDEX idx_hospitals_lat ON hospitals(lat);
CREATE INDEX idx_hospitals_lng ON hospitals(lng);
