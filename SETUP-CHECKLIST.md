# MediAssist Setup Checklist

Use this checklist to ensure everything is properly configured before deployment.

## 📋 Pre-Setup Requirements

- [ ] Node.js 18+ installed
- [ ] npm or yarn installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)
- [ ] Modern web browser

## 🔧 Local Development Setup

### Step 1: Project Installation
- [ ] Navigate to project directory
- [ ] Run `npm install`
- [ ] Verify no installation errors
- [ ] Check `node_modules` folder created

### Step 2: Supabase Configuration
- [ ] Create Supabase account at [supabase.com](https://supabase.com)
- [ ] Create new project
- [ ] Note down project name and region
- [ ] Wait for project initialization (~2 minutes)
- [ ] Copy Project URL from Settings > API
- [ ] Copy Anon Public Key from Settings > API

### Step 3: Database Setup
- [ ] Open Supabase SQL Editor
- [ ] Copy contents of `supabase-setup.sql`
- [ ] Paste into SQL Editor
- [ ] Click "Run" to execute
- [ ] Verify all tables created:
  - [ ] users
  - [ ] hospitals
  - [ ] doctors
  - [ ] appointments
- [ ] Check sample data inserted (5 hospitals, 10 doctors)
- [ ] Verify RLS policies enabled

### Step 4: LLM API Key
- [ ] Choose LLM provider (Gemini recommended)
- [ ] Create account with provider
- [ ] Generate API key
- [ ] Copy API key securely
- [ ] Test API key (optional)

### Step 5: Environment Variables
- [ ] Create `.env.local` file in project root
- [ ] Add `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Add `GEMINI_API_KEY` (or chosen provider)
- [ ] Verify no spaces around `=` signs
- [ ] Ensure file is in `.gitignore`

### Step 6: Run Development Server
- [ ] Run `npm run dev`
- [ ] Wait for compilation
- [ ] Open [http://localhost:3000](http://localhost:3000)
- [ ] Verify landing page loads
- [ ] Check browser console for errors

## 🧪 Feature Testing

### Authentication
- [ ] Click "Sign Up"
- [ ] Enter test credentials
- [ ] Verify account created
- [ ] Check Supabase Auth dashboard for user
- [ ] Logout
- [ ] Login with same credentials
- [ ] Verify successful login

### Hospital Finder
- [ ] Navigate to "Find Hospitals"
- [ ] Allow location access when prompted
- [ ] Verify map loads
- [ ] Check hospital markers appear
- [ ] Verify hospital cards display
- [ ] Test distance filter (1km, 3km, 5km, 10km)
- [ ] Toggle between map and list view
- [ ] Click on a hospital card

### Doctor Recommendations
- [ ] On hospital detail page, enter symptoms
- [ ] Example: "headache and fever for 2 days"
- [ ] Click "Analyze Symptoms"
- [ ] Wait for AI response
- [ ] Verify recommended doctors appear
- [ ] Check disclaimer is displayed
- [ ] Verify doctors are highlighted

### Appointment Booking
- [ ] Click "Book Appointment" on a doctor
- [ ] Select future date
- [ ] Choose time slot
- [ ] Enter symptoms/reason
- [ ] Click "Confirm Booking"
- [ ] Verify redirect to dashboard
- [ ] Check success message appears

### User Dashboard
- [ ] Navigate to Dashboard
- [ ] Verify profile tab shows user info
- [ ] Update name and save
- [ ] Switch to Appointments tab
- [ ] Verify booked appointment appears
- [ ] Check appointment status (pending)
- [ ] Switch to Medical Records tab
- [ ] Enter medical history
- [ ] Click "Save Medical History"
- [ ] Click "Get AI Insights"
- [ ] Verify insights generated

## 🔒 Security Verification

### Environment Variables
- [ ] `.env.local` exists
- [ ] `.env.local` in `.gitignore`
- [ ] No API keys in source code
- [ ] No hardcoded credentials

### Supabase Security
- [ ] RLS enabled on all tables
- [ ] Users can only see own data
- [ ] Test accessing other user's data (should fail)
- [ ] Verify public tables (hospitals, doctors) readable

### Authentication
- [ ] Cannot access dashboard without login
- [ ] Cannot book appointment without login
- [ ] Logout works correctly
- [ ] Session persists on page refresh

## 🎨 UI/UX Verification

### Responsive Design
- [ ] Test on mobile (320px width)
- [ ] Test on tablet (768px width)
- [ ] Test on desktop (1024px+ width)
- [ ] All components responsive
- [ ] No horizontal scroll
- [ ] Touch-friendly on mobile

### Animations
- [ ] Landing page hero animation
- [ ] Button hover effects
- [ ] Card hover effects
- [ ] Page transitions smooth
- [ ] Loading spinners work
- [ ] Success notifications appear

### Colors & Branding
- [ ] Primary blue (#2962FF) used correctly
- [ ] Mint green (#00C49A) for secondary actions
- [ ] Royal blue (#0047AB) for accents
- [ ] Consistent color usage
- [ ] Good contrast ratios

## 📱 Browser Testing

- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## 🚀 Pre-Deployment Checklist

### Code Quality
- [ ] Run `npm run build` successfully
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] No console warnings (or acceptable)
- [ ] Code formatted consistently

### Git Repository
- [ ] Initialize Git repository
- [ ] Create `.gitignore` file
- [ ] Verify `.env.local` ignored
- [ ] Commit all files
- [ ] Push to GitHub

### Documentation
- [ ] README.md complete
- [ ] Environment variables documented
- [ ] Setup instructions clear
- [ ] API documentation included

## 🌐 Vercel Deployment

### Pre-Deployment
- [ ] GitHub repository created
- [ ] All code pushed to main branch
- [ ] `.env.local` NOT in repository
- [ ] Build succeeds locally

### Vercel Setup
- [ ] Create Vercel account
- [ ] Import GitHub repository
- [ ] Configure project settings
- [ ] Add environment variables:
  - [ ] NEXT_PUBLIC_SUPABASE_URL
  - [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
  - [ ] GEMINI_API_KEY
- [ ] Click Deploy
- [ ] Wait for deployment (~2-3 minutes)

### Post-Deployment
- [ ] Visit deployment URL
- [ ] Test all features in production
- [ ] Update Supabase redirect URLs
- [ ] Add production URL to Supabase
- [ ] Test authentication flow
- [ ] Verify map loads
- [ ] Test LLM integration
- [ ] Check mobile responsiveness

## 🔍 Production Testing

### Functionality
- [ ] Sign up new user
- [ ] Login works
- [ ] Location detection works
- [ ] Hospitals load
- [ ] Map displays correctly
- [ ] AI recommendations work
- [ ] Appointment booking works
- [ ] Dashboard accessible
- [ ] Profile updates save
- [ ] Medical insights generate

### Performance
- [ ] Page load < 3 seconds
- [ ] Map loads quickly
- [ ] API responses < 1 second
- [ ] No layout shifts
- [ ] Images optimized

### Security
- [ ] HTTPS enforced
- [ ] API keys not exposed
- [ ] Authentication required
- [ ] RLS working
- [ ] No console errors

## 📊 Monitoring Setup

### Vercel Analytics
- [ ] Enable Web Analytics
- [ ] Check deployment logs
- [ ] Monitor function logs
- [ ] Set up error alerts

### Supabase Monitoring
- [ ] Check database usage
- [ ] Monitor API requests
- [ ] Review auth logs
- [ ] Set up usage alerts

## ✅ Final Verification

### User Flow
- [ ] Complete user journey works end-to-end
- [ ] No broken links
- [ ] All buttons functional
- [ ] Forms validate correctly
- [ ] Error messages helpful

### Documentation
- [ ] README.md accessible
- [ ] Setup guide clear
- [ ] Deployment guide complete
- [ ] API documentation available

### Support
- [ ] Contact information provided
- [ ] Issue reporting process clear
- [ ] FAQ available (if needed)

## 🎉 Launch Checklist

- [ ] All features tested
- [ ] All bugs fixed
- [ ] Documentation complete
- [ ] Deployment successful
- [ ] Production tested
- [ ] Monitoring enabled
- [ ] Team notified
- [ ] Users can access
- [ ] Backup plan ready
- [ ] Support ready

## 📝 Notes

### Common Issues & Solutions

**Issue**: Map not loading
- Solution: Check Leaflet CSS imported, ensure client-side rendering

**Issue**: Location not working
- Solution: HTTPS required, check browser permissions

**Issue**: Supabase connection error
- Solution: Verify environment variables, check project status

**Issue**: LLM not responding
- Solution: Check API key, verify quota, test endpoint

**Issue**: Build fails
- Solution: Run `npm run build` locally, fix TypeScript errors

## 🆘 Emergency Contacts

- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Supabase Support**: [supabase.com/support](https://supabase.com/support)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)

## 📅 Maintenance Schedule

### Daily
- [ ] Check error logs
- [ ] Monitor uptime
- [ ] Review user feedback

### Weekly
- [ ] Review analytics
- [ ] Check API usage
- [ ] Update dependencies (if needed)

### Monthly
- [ ] Security audit
- [ ] Performance review
- [ ] Feature planning

---

**Status**: [ ] Not Started | [ ] In Progress | [ ] Complete

**Last Updated**: _______________

**Deployed By**: _______________

**Production URL**: _______________

---

Use this checklist to ensure a smooth setup and deployment process!
