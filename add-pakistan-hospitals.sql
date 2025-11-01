-- Add Hospitals in Pakistan
-- Run this in your Supabase SQL Editor to add Pakistani hospitals

-- Major cities in Pakistan with hospitals

-- Karachi Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Aga Khan University Hospital', 'Stadium Road, Karachi', 24.8607, 67.0011, 'Leading tertiary care hospital with advanced facilities'),
('Liaquat National Hospital', 'National Stadium Road, Karachi', 24.8935, 67.0820, 'Multi-specialty hospital with emergency services'),
('Ziauddin Hospital', 'Clifton, Karachi', 24.8138, 67.0299, 'Modern healthcare facility with multiple specialties'),
('South City Hospital', 'Clifton Block 9, Karachi', 24.8256, 67.0331, 'State-of-the-art medical center'),
('Patel Hospital', 'Stadium Road, Karachi', 24.8789, 67.0624, 'Comprehensive healthcare services');

-- Lahore Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Shaukat Khanum Memorial Cancer Hospital', 'Johar Town, Lahore', 31.4697, 74.2728, 'Specialized cancer treatment center'),
('Services Hospital', 'Jail Road, Lahore', 31.5204, 74.3587, 'Government teaching hospital'),
('Fatima Memorial Hospital', 'Shadman, Lahore', 31.5497, 74.3436, 'Modern private hospital'),
('Hameed Latif Hospital', 'Garden Town, Lahore', 31.4933, 74.3233, 'Multi-specialty medical facility'),
('Doctors Hospital', 'Jail Road, Lahore', 31.5015, 74.3267, 'Advanced healthcare services');

-- Islamabad Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Shifa International Hospital', 'H-8/4, Islamabad', 33.6651, 73.0169, 'Leading private hospital in capital'),
('Pakistan Institute of Medical Sciences (PIMS)', 'G-8/3, Islamabad', 33.6844, 73.0479, 'Major government hospital'),
('Maroof International Hospital', 'G-11 Markaz, Islamabad', 33.6751, 73.0946, 'Modern healthcare facility'),
('Quaid-e-Azam International Hospital', 'I-14, Islamabad', 33.6392, 73.1497, 'Comprehensive medical services'),
('Kulsum International Hospital', 'F-11 Markaz, Islamabad', 33.6973, 73.0544, 'Multi-specialty hospital');

-- Rawalpindi Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Fauji Foundation Hospital', 'Westridge, Rawalpindi', 33.5651, 73.0169, 'Well-equipped medical center'),
('Holy Family Hospital', 'Satellite Town, Rawalpindi', 33.6007, 73.0679, 'Government teaching hospital'),
('Hearts International Hospital', 'Rawal Road, Rawalpindi', 33.5651, 73.0469, 'Cardiac care specialist');

-- Faisalabad Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Allied Hospital', 'Sargodha Road, Faisalabad', 31.4504, 73.1350, 'Major teaching hospital'),
('Faisalabad Institute of Cardiology', 'Jail Road, Faisalabad', 31.4180, 73.0790, 'Specialized cardiac care');

-- Multan Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Nishtar Hospital', 'Nishtar Road, Multan', 30.1978, 71.4711, 'Large government hospital'),
('Multan Institute of Cardiology', 'Nishtar Road, Multan', 30.1875, 71.4656, 'Heart disease treatment center');

-- Peshawar Hospitals
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Hayatabad Medical Complex', 'Hayatabad, Peshawar', 33.9697, 71.4278, 'Major tertiary care hospital'),
('Lady Reading Hospital', 'University Road, Peshawar', 34.0151, 71.5805, 'Government teaching hospital');

-- Add corresponding doctors for Pakistani hospitals
-- Aga Khan Hospital Doctors
INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Ahmed Khan', 'Cardiologist', id, '{"Monday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}'::jsonb, 4.9
FROM hospitals WHERE name = 'Aga Khan University Hospital';

INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Fatima Ali', 'General Physician', id, '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"]}'::jsonb, 4.8
FROM hospitals WHERE name = 'Aga Khan University Hospital';

INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Hassan Raza', 'Orthopedic Surgeon', id, '{"Tuesday": ["10:00-16:00"], "Thursday": ["10:00-16:00"]}'::jsonb, 4.7
FROM hospitals WHERE name = 'Aga Khan University Hospital';

-- Shifa Hospital Doctors
INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Ayesha Malik', 'Pediatrician', id, '{"Monday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}'::jsonb, 4.8
FROM hospitals WHERE name = 'Shifa International Hospital';

INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Imran Sheikh', 'Neurologist', id, '{"Tuesday": ["09:00-17:00"], "Thursday": ["09:00-17:00"]}'::jsonb, 4.9
FROM hospitals WHERE name = 'Shifa International Hospital';

-- Shaukat Khanum Doctors
INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Zainab Hussain', 'Oncologist', id, '{"Monday": ["09:00-17:00"], "Tuesday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"]}'::jsonb, 5.0
FROM hospitals WHERE name = 'Shaukat Khanum Memorial Cancer Hospital';

-- Liaquat National Hospital Doctors
INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Bilal Ahmed', 'Emergency Medicine', id, '{"Monday": ["00:00-23:59"], "Tuesday": ["00:00-23:59"], "Wednesday": ["00:00-23:59"]}'::jsonb, 4.7
FROM hospitals WHERE name = 'Liaquat National Hospital';

INSERT INTO doctors (name, specialization, hospital_id, availability, rating) 
SELECT 'Dr. Sana Tariq', 'Dermatologist', id, '{"Monday": ["09:00-17:00"], "Wednesday": ["09:00-17:00"], "Friday": ["09:00-17:00"]}'::jsonb, 4.6
FROM hospitals WHERE name = 'Liaquat National Hospital';
