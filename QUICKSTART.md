# MediAssist Quick Start Guide

Get MediAssist up and running in 10 minutes!

## ⚡ Quick Setup (5 Steps)

### Step 1: Install Dependencies (2 min)

```bash
cd mediassist
npm install
```

### Step 2: Set Up Supabase (3 min)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Go to SQL Editor
4. Copy and run `supabase-setup.sql`
5. Go to Settings > API and copy:
   - Project URL
   - Anon public key

### Step 3: Get Gemini API Key (2 min)

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key

### Step 4: Configure Environment (1 min)

Create `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
GEMINI_API_KEY=your_gemini_key
```

### Step 5: Run the App (1 min)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎯 Test the App

### 1. Create Account
- Click "Sign Up"
- Enter name, email, password
- Click "Create Account"

### 2. Find Hospitals
- Allow location access
- View hospitals on map
- Click on a hospital

### 3. Get AI Recommendations
- Enter symptoms: "headache and fever"
- Click "Analyze Symptoms"
- View recommended doctors

### 4. Book Appointment
- Click "Book Appointment" on a doctor
- Select date and time
- Enter symptoms
- Click "Confirm Booking"

### 5. View Dashboard
- Click "Dashboard" in navbar
- View your appointments
- Update profile
- Add medical history

## 🚀 Deploy to Production

### Quick Deploy to Vercel

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main

# Deploy on Vercel
# 1. Go to vercel.com
# 2. Import repository
# 3. Add environment variables
# 4. Click Deploy
```

## 📱 Features Overview

| Feature | Description |
|---------|-------------|
| 🏥 Hospital Finder | GPS-based search within 10km |
| 🗺️ Interactive Map | View hospitals on map |
| 🤖 AI Symptom Analyzer | Get doctor recommendations |
| 📅 Appointment Booking | Book and track appointments |
| 👤 User Dashboard | Manage profile and records |
| 💡 Medical Insights | AI-powered health insights |

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#2962FF',    // Change primary color
      secondary: '#00C49A',  // Change secondary color
    }
  }
}
```

### Add More Hospitals

Run in Supabase SQL Editor:

```sql
INSERT INTO hospitals (name, address, lat, lng, description) VALUES
('Your Hospital', '123 Street', 40.7128, -74.0060, 'Description');
```

### Add More Doctors

```sql
INSERT INTO doctors (name, specialization, hospital_id, availability, rating) VALUES
('Dr. Name', 'Specialization', 1, '{"Monday": ["09:00-17:00"]}', 4.5);
```

## 🐛 Common Issues

### Issue: "Cannot find module"
**Solution:** Run `npm install`

### Issue: Map not loading
**Solution:** Check browser console, ensure Leaflet CSS is loaded

### Issue: Location not working
**Solution:** Allow location permissions in browser

### Issue: Supabase connection error
**Solution:** Verify environment variables are correct

### Issue: LLM not responding
**Solution:** Check API key is valid and has quota

## 📚 Next Steps

- [ ] Read full [README.md](./README.md)
- [ ] Review [DEPLOYMENT.md](./DEPLOYMENT.md) for production
- [ ] Check [LLM-INTEGRATION.md](./LLM-INTEGRATION.md) for AI setup
- [ ] Customize colors and branding
- [ ] Add more hospitals and doctors
- [ ] Deploy to production

## 💡 Tips

1. **Development**: Use `npm run dev` for hot reload
2. **Production**: Always use environment variables
3. **Testing**: Test on mobile devices
4. **Security**: Never commit `.env.local` to Git
5. **Performance**: Monitor Supabase and LLM usage

## 🆘 Need Help?

- Check [README.md](./README.md) for detailed docs
- Review [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment
- Check [LLM-INTEGRATION.md](./LLM-INTEGRATION.md) for AI setup
- Search issues on GitHub

## ✅ Checklist

- [ ] Dependencies installed
- [ ] Supabase configured
- [ ] Database schema applied
- [ ] Environment variables set
- [ ] LLM API key configured
- [ ] App running locally
- [ ] Tested all features
- [ ] Ready to deploy

---

**Congratulations!** 🎉 You now have a fully functional medical assistant app!

For detailed documentation, see [README.md](./README.md)
