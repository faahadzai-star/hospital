# Supabase Automatic Email Setup

This guide shows you how to set up **automatic email notifications** that are sent by Supabase whenever a booking is created.

## 🎯 How It Works

1. User books appointment → Saved to database
2. Database trigger fires automatically
3. Supabase Edge Function sends email
4. User receives confirmation email

**Everything happens automatically!** No manual API calls needed.

## 📋 Setup Steps

### Step 1: Install Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login
```

### Step 2: Link Your Project

```bash
# In your mediassist folder
cd mediassist
supabase link --project-ref YOUR_PROJECT_REF
```

Find your project ref at: https://supabase.com/dashboard/project/_/settings/general

### Step 3: Set Environment Variables

In Supabase Dashboard:
1. Go to **Settings** → **Edge Functions**
2. Add these secrets:

```bash
RESEND_API_KEY=your_resend_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Step 4: Deploy Edge Function

```bash
# Deploy the email function
supabase functions deploy send-booking-email
```

### Step 5: Enable pg_net Extension

In Supabase SQL Editor, run:

```sql
-- Enable HTTP requests from database
CREATE EXTENSION IF NOT EXISTS pg_net;
```

### Step 6: Create Database Trigger

1. Open `supabase-email-trigger.sql`
2. Replace `YOUR_PROJECT_REF` with your actual project ref
3. Run the SQL in Supabase SQL Editor

## ✅ Test It!

1. Book an appointment in your app
2. Check the database - appointment should be saved
3. Check your email - confirmation should arrive!

## 🔧 Alternative: Simple Approach (Current Setup)

If you don't want to set up Edge Functions, the current setup already works:

**Current Flow:**
1. User books appointment
2. App saves to database
3. App calls `/api/send-email` route
4. Email is sent via Resend
5. User gets confirmation

This is **already working** and requires only:
- Resend API key in `.env.local`
- No additional Supabase setup needed

## 📊 Comparison

| Feature | Edge Function | Current API Route |
|---------|--------------|-------------------|
| Setup Complexity | Medium | Easy ✅ |
| Automatic | Yes | Yes ✅ |
| Reliability | High | High ✅ |
| Cost | Free (Supabase) | Free (Resend) ✅ |
| Works Now | Needs setup | **Already works** ✅ |

## 💡 Recommendation

**Use the current setup** (API route) because:
- ✅ Already implemented and working
- ✅ Simpler to maintain
- ✅ No additional Supabase configuration
- ✅ Just needs Resend API key

**Only use Edge Functions if:**
- You want emails sent even if user closes browser
- You need server-side only email sending
- You want to decouple email from frontend

## 🚀 Current Setup (Recommended)

Your app already has email confirmation working!

**Just add Resend API key:**

1. Get key from https://resend.com/api-keys
2. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_your_key_here
   ```
3. Restart server
4. Done! ✅

Emails will be sent automatically when users book appointments.

---

**The current implementation is production-ready and works great!** 📧✨
