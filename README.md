# MediAssist - Smart Medical Assistant Web App

A production-ready healthcare web application built with Next.js 14, Supabase, and AI-powered features to help users find hospitals, connect with doctors, and book appointments.

## 🚀 Features

- **Authentication**: Secure login/signup with Supabase Auth
- **Hospital Finder**: GPS-based hospital search within 1-10km radius
- **Interactive Map**: View hospitals on an interactive map using Leaflet
- **AI Symptom Analyzer**: Get doctor recommendations based on symptoms using LLM
- **Appointment Booking**: Book appointments with doctors and track status
- **User Dashboard**: Manage profile, medical history, and appointments
- **Medical Insights**: AI-powered health insights from medical records
- **Responsive Design**: Mobile-friendly UI with smooth animations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database & Auth**: Supabase
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Maps**: React Leaflet + OpenStreetMap
- **AI/LLM**: Gemini API (or Claude/GPT)
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ installed
- Supabase account
- LLM API key (Gemini, Claude, or OpenAI)

## 🔧 Installation

### 1. Clone and Install Dependencies

```bash
cd mediassist
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase-setup.sql`
3. Get your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Create `.env.local` file:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# LLM API Keys (Choose one)
GEMINI_API_KEY=your_gemini_api_key
# ANTHROPIC_API_KEY=your_claude_api_key
# OPENAI_API_KEY=your_openai_api_key
```

### 4. Get LLM API Key

#### Option A: Google Gemini (Recommended - Free tier available)
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Add to `.env.local` as `GEMINI_API_KEY`

#### Option B: OpenAI
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create an API key
3. Add to `.env.local` as `OPENAI_API_KEY`

#### Option C: Anthropic Claude
1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Create an API key
3. Add to `.env.local` as `ANTHROPIC_API_KEY`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
mediassist/
├── app/
│   ├── api/
│   │   └── llm/              # LLM API routes
│   ├── book-appointment/     # Appointment booking page
│   ├── dashboard/            # User dashboard
│   ├── hospitals/            # Hospital finder & details
│   ├── login/                # Login page
│   ├── signup/               # Signup page
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── DoctorCard.tsx
│   ├── HospitalCard.tsx
│   ├── Map.tsx
│   └── Navbar.tsx
├── lib/
│   ├── llm/                  # LLM integration
│   ├── supabase/             # Supabase clients
│   └── utils/                # Utility functions
├── types/                    # TypeScript types
└── supabase-setup.sql        # Database schema
```

## 🗄️ Database Schema

### Tables

1. **users**: User profiles and medical history
2. **hospitals**: Hospital information with geolocation
3. **doctors**: Doctor profiles with specialization and availability
4. **appointments**: Appointment bookings with status tracking

### Row Level Security (RLS)

- Users can only view/edit their own data
- Hospitals and doctors are publicly readable
- Appointments are private to each user

## 🤖 LLM Integration

The app uses LLM for two main features:

### 1. Symptom Analysis
- User describes symptoms
- LLM analyzes and recommends suitable doctors
- Includes medical safety disclaimers

### 2. Medical Insights
- Reviews user's medical history
- Provides general health insights
- Always recommends consulting healthcare professionals

**Important**: The LLM does NOT provide medical diagnosis, only recommendations.

## 🎨 Color Palette

- **Primary Blue**: #2962FF
- **Mint Green**: #00C49A
- **Royal Blue**: #0047AB
- **White**: #FFFFFF
- **Gray Shades**: For text and backgrounds

## 🚀 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY` (or your chosen LLM)
4. Click "Deploy"

### 3. Configure Domain (Optional)

Add your custom domain in Vercel project settings.

## 📱 Usage Guide

### For Users

1. **Sign Up**: Create an account with email/password
2. **Find Hospitals**: Allow location access to see nearby hospitals
3. **Describe Symptoms**: Use AI to get doctor recommendations
4. **Book Appointment**: Select date, time, and describe your condition
5. **Track Appointments**: View status in your dashboard
6. **Medical Records**: Store and get AI insights on your medical history

### Sample Credentials (Development)

After running the SQL setup, you can create test accounts through the signup page.

## 🔒 Security Features

- Supabase Auth with secure password hashing
- Row Level Security (RLS) policies
- Environment variables for sensitive data
- HTTPS enforced in production
- Input validation and sanitization

## 🧪 Testing

```bash
# Run type checking
npm run build

# Check for linting errors
npm run lint
```

## 📝 API Routes

- `POST /api/llm/analyze`: Analyze symptoms and recommend doctors
- `POST /api/llm/insights`: Generate medical insights from history

## 🐛 Troubleshooting

### Map not loading
- Check if Leaflet CSS is imported
- Ensure component is client-side rendered

### Geolocation not working
- Enable location permissions in browser
- Use HTTPS in production

### Supabase connection issues
- Verify environment variables
- Check Supabase project status
- Ensure RLS policies are set correctly

### LLM API errors
- Verify API key is correct
- Check API quota/limits
- Review API endpoint URLs

## 🤝 Contributing

This is a production-ready template. Feel free to customize:

- Add more specializations
- Implement payment integration
- Add video consultation features
- Enhance AI capabilities
- Add admin dashboard

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## ⚠️ Medical Disclaimer

This application is for informational purposes only and does not provide medical advice, diagnosis, or treatment. Always seek the advice of qualified health providers with any questions regarding medical conditions.

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Supabase documentation
3. Check Next.js documentation
4. Review LLM provider documentation

## 🎯 Future Enhancements

- [ ] Video consultation integration
- [ ] Payment gateway for appointments
- [ ] Prescription management
- [ ] Lab reports upload
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Admin dashboard
- [ ] Doctor availability calendar
- [ ] Insurance integration
- [ ] Telemedicine features

---

Built with ❤️ using Next.js, Supabase, and AI
