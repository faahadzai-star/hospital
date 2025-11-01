-- Add Islamabad Hospitals and Doctors
-- Run this in your Supabase SQL Editor

-- First, add the hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Capital Health Clinic', '123 Jinnah Avenue, Blue Area, Islamabad', 33.7077, 73.0578, 'General healthcare facility'),
('City Dental Care', '45-F, F-8 Markaz, Islamabad', 33.7077, 73.0578, 'Specialized dental care'),
('Child Health Center', 'House 5, Street 10, F-7/2, Islamabad', 33.7294, 73.0551, 'Pediatric care center')
ON CONFLICT DO NOTHING;

-- Add Dr. Ayesha Khan
INSERT INTO doctors (name, specialization, hospital_id, availability, rating)
SELECT 
  'Dr. Ayesha Khan',
  'General Physician',
  id,
  '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}'::jsonb,
  4.8
FROM hospitals WHERE name = 'Capital Health Clinic'
LIMIT 1;

-- Add Dr. Bilal Ahmed
INSERT INTO doctors (name, specialization, hospital_id, availability, rating)
SELECT 
  'Dr. Bilal Ahmed',
  'Dentist',
  id,
  '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"], "Friday": ["09:00-17:00"], "Saturday": ["09:00-13:00"]}'::jsonb,
  4.9
FROM hospitals WHERE name = 'City Dental Care'
LIMIT 1;

-- Add Dr. Sana Javed
INSERT INTO doctors (name, specialization, hospital_id, availability, rating)
SELECT 
  'Dr. Sana Javed',
  'Pediatrician',
  id,
  '{"Monday": ["11:00-19:00"], "Tuesday": ["11:00-19:00"], "Wednesday": ["11:00-19:00"], "Thursday": ["11:00-19:00"], "Friday": ["11:00-19:00"]}'::jsonb,
  4.9
FROM hospitals WHERE name = 'Child Health Center'
LIMIT 1;

-- Verify the data
SELECT 
  h.name as hospital_name,
  d.name as doctor_name,
  d.specialization,
  d.rating
FROM doctors d
JOIN hospitals h ON d.hospital_id = h.id
WHERE h.address LIKE '%Islamabad%'
ORDER BY h.name, d.name;
