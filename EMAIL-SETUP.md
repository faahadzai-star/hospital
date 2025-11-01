# Email Notification Setup Guide

## 📧 Get Your Free Resend API Key

### Step 1: Create Resend Account

1. Go to [https://resend.com](https://resend.com)
2. Click "Sign Up" (it's FREE!)
3. Verify your email

### Step 2: Get API Key

1. Go to [https://resend.com/api-keys](https://resend.com/api-keys)
2. Click "Create API Key"
3. Give it a name (e.g., "MediAssist")
4. Copy the API key

### Step 3: Add to Environment Variables

Update your `.env.local` file:

```env
RESEND_API_KEY=re_your_actual_api_key_here
```

### Step 4: Restart Server

```bash
# Stop the server (Ctrl+C)
# Start again
npm run dev
```

## ✅ Test Email Functionality

1. Book an appointment
2. Check your email inbox
3. You should receive a beautiful confirmation email!

## 📧 Email Features

The confirmation email includes:
- ✅ Doctor name and specialization
- ✅ Hospital name and address
- ✅ Appointment date and time
- ✅ Symptoms/reason for visit
- ✅ Important reminders
- ✅ Link to dashboard
- ✅ Beautiful HTML design

## 🎨 Email Design

- Professional medical theme
- Black and white color scheme
- Fully responsive (mobile-friendly)
- Clear appointment details
- Call-to-action buttons

## 🔧 Customization

To customize the email template, edit:
`app/api/send-email/route.ts`

You can change:
- Colors and styling
- Email content
- From address (requires verified domain)
- Subject line

## 🚀 Production Setup

For production, you should:

1. **Verify Your Domain**
   - Go to Resend dashboard
   - Add your domain (e.g., mediassist.com)
   - Add DNS records
   - Change from address to: `noreply@yourdomain.com`

2. **Update Links**
   - Replace `http://localhost:3000` with your production URL
   - Update in `app/api/send-email/route.ts`

## 💡 Free Tier Limits

Resend Free Plan:
- ✅ 100 emails per day
- ✅ 3,000 emails per month
- ✅ Perfect for testing and small apps

## 🐛 Troubleshooting

### Email not sending?

1. Check API key is correct in `.env.local`
2. Restart the development server
3. Check browser console for errors
4. Verify Resend account is active

### Email going to spam?

1. Use a verified domain (not onboarding@resend.dev)
2. Add SPF and DKIM records
3. Warm up your domain gradually

## 📚 Resources

- [Resend Documentation](https://resend.com/docs)
- [Resend React Email](https://react.email)
- [Email Best Practices](https://resend.com/docs/send-with-nextjs)

---

**Your appointment confirmation emails are ready to go!** 📧✨
