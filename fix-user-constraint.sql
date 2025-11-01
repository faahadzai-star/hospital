-- Fix for missing user records in users table
-- This ensures all auth users have a corresponding record in the users table

-- Insert missing users from auth.users into public.users
INSERT INTO public.users (id, name, email, medical_history)
SELECT 
  au.id,
  COALESCE(au.raw_user_meta_data->>'name', 'User') as name,
  au.email,
  null as medical_history
FROM auth.users au
LEFT JOIN public.users pu ON au.id = pu.id
WHERE pu.id IS NULL;

-- Verify the trigger exists and recreate it if needed
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, name, email, medical_history)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'name', 'User'),
    new.email,
    null
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Alternative: Remove the foreign key constraint and use auth.uid() directly
-- Uncomment the following if you prefer to reference auth.users directly:

-- ALTER TABLE appointments DROP CONSTRAINT IF EXISTS appointments_user_id_fkey;
-- ALTER TABLE appointments ADD CONSTRAINT appointments_user_id_fkey 
--   FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
