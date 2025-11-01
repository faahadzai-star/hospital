# MediAssist Deployment Guide

Complete step-by-step guide to deploy MediAssist to production.

## 📋 Pre-Deployment Checklist

- [ ] Supabase project created and configured
- [ ] Database schema applied
- [ ] Sample data inserted
- [ ] LLM API key obtained
- [ ] Environment variables configured
- [ ] Application tested locally
- [ ] GitHub repository created

## 🗄️ Step 1: Supabase Setup

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose organization and project name
4. Set a strong database password
5. Select region closest to your users
6. Wait for project to be ready (~2 minutes)

### 1.2 Run Database Schema

1. Go to SQL Editor in Supabase dashboard
2. Click "New Query"
3. Copy entire contents of `supabase-setup.sql`
4. Paste and click "Run"
5. Verify all tables created successfully

### 1.3 Configure Authentication

1. Go to Authentication > Settings
2. Enable Email provider
3. Configure email templates (optional)
4. Set Site URL to your domain (or localhost for testing)
5. Add redirect URLs for production

### 1.4 Get API Credentials

1. Go to Settings > API
2. Copy "Project URL" → `NEXT_PUBLIC_SUPABASE_URL`
3. Copy "anon public" key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 🤖 Step 2: LLM API Setup

### Option A: Google Gemini (Recommended)

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key → `GEMINI_API_KEY`

**Pricing**: Free tier includes 60 requests/minute

### Option B: OpenAI GPT

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create account
3. Click "Create new secret key"
4. Copy the key → `OPENAI_API_KEY`

**Pricing**: Pay-as-you-go, ~$0.002 per request

### Option C: Anthropic Claude

1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Sign up for account
3. Go to API Keys
4. Create new key → `ANTHROPIC_API_KEY`

**Pricing**: Pay-as-you-go, varies by model

## 🚀 Step 3: Deploy to Vercel

### 3.1 Prepare Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: MediAssist app"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/mediassist.git
git branch -M main
git push -u origin main
```

### 3.2 Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Import your repository
5. Configure project:
   - Framework Preset: Next.js
   - Root Directory: `./` (or `mediassist` if in subdirectory)
   - Build Command: `npm run build`
   - Output Directory: `.next`

### 3.3 Add Environment Variables

In Vercel project settings, add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**Important**: 
- Variables starting with `NEXT_PUBLIC_` are exposed to browser
- Keep API keys without `NEXT_PUBLIC_` prefix private

### 3.4 Deploy

1. Click "Deploy"
2. Wait for build to complete (~2-3 minutes)
3. Visit your deployment URL

### 3.5 Update Supabase URLs

1. Go back to Supabase dashboard
2. Authentication > URL Configuration
3. Add your Vercel URL to:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/**`

## 🌐 Step 4: Custom Domain (Optional)

### 4.1 Add Domain in Vercel

1. Go to Project Settings > Domains
2. Add your domain (e.g., `mediassist.com`)
3. Follow DNS configuration instructions

### 4.2 Configure DNS

Add these records to your domain provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 4.3 Update Supabase

Update Site URL and Redirect URLs in Supabase to use your custom domain.

## 🔒 Step 5: Security Configuration

### 5.1 Environment Variables

Ensure these are set in Vercel:
- ✅ All API keys configured
- ✅ No sensitive data in code
- ✅ `.env.local` in `.gitignore`

### 5.2 Supabase RLS

Verify Row Level Security is enabled:

```sql
-- Check RLS status
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
```

All tables should show `rowsecurity = true`

### 5.3 CORS Configuration

Supabase automatically handles CORS for your domain. Verify in:
- Settings > API > API Settings

## 📊 Step 6: Monitoring & Analytics

### 6.1 Vercel Analytics

1. Go to Analytics tab in Vercel
2. Enable Web Analytics
3. Monitor page views and performance

### 6.2 Supabase Monitoring

1. Go to Database > Logs
2. Monitor queries and errors
3. Set up alerts for issues

### 6.3 Error Tracking (Optional)

Consider adding:
- [Sentry](https://sentry.io) for error tracking
- [LogRocket](https://logrocket.com) for session replay

## 🧪 Step 7: Testing Production

### 7.1 Functionality Tests

- [ ] Sign up new user
- [ ] Login with credentials
- [ ] Allow location access
- [ ] View hospitals on map
- [ ] Enter symptoms and get AI recommendations
- [ ] Book an appointment
- [ ] View dashboard
- [ ] Update profile
- [ ] Add medical history
- [ ] Get AI insights
- [ ] Logout

### 7.2 Performance Tests

- [ ] Page load times < 3 seconds
- [ ] Map loads smoothly
- [ ] API responses < 1 second
- [ ] Mobile responsive
- [ ] Works on different browsers

### 7.3 Security Tests

- [ ] Cannot access other users' data
- [ ] Authentication required for protected routes
- [ ] API keys not exposed in browser
- [ ] HTTPS enforced

## 🔄 Step 8: Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# Vercel automatically builds and deploys
```

### Preview Deployments

- Every pull request gets a preview URL
- Test changes before merging to main
- Automatic cleanup after merge

## 📈 Step 9: Scaling Considerations

### Database

- Monitor Supabase usage in dashboard
- Upgrade plan if needed (free tier: 500MB, 2GB bandwidth)
- Add database indexes for performance

### LLM API

- Monitor API usage and costs
- Implement rate limiting if needed
- Cache common responses

### Vercel

- Free tier: 100GB bandwidth
- Upgrade to Pro for more resources
- Enable Edge Functions for better performance

## 🐛 Troubleshooting

### Build Fails

```bash
# Check build locally
npm run build

# Fix TypeScript errors
npm run type-check

# Fix linting errors
npm run lint
```

### Environment Variables Not Working

- Ensure variables are added in Vercel dashboard
- Redeploy after adding variables
- Check variable names match exactly

### Supabase Connection Issues

- Verify URL and keys are correct
- Check Supabase project is active
- Review RLS policies

### Map Not Loading

- Check Leaflet CSS is imported
- Ensure dynamic import for client-side only
- Verify no SSR issues

### Geolocation Not Working

- HTTPS required for geolocation API
- User must grant permission
- Fallback to manual location entry

## 📞 Support Resources

- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Supabase**: [supabase.com/docs](https://supabase.com/docs)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Gemini API**: [ai.google.dev](https://ai.google.dev)

## ✅ Post-Deployment Checklist

- [ ] Application accessible at production URL
- [ ] All features working correctly
- [ ] Authentication flow complete
- [ ] Database queries successful
- [ ] LLM integration functional
- [ ] Mobile responsive
- [ ] Performance acceptable
- [ ] Error tracking configured
- [ ] Monitoring set up
- [ ] Documentation updated
- [ ] Team notified

## 🎉 Success!

Your MediAssist application is now live and ready to help users find healthcare services!

### Next Steps

1. Share the URL with users
2. Gather feedback
3. Monitor usage and performance
4. Plan feature enhancements
5. Scale as needed

---

Need help? Check the main README.md or create an issue on GitHub.
