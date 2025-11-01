// Quick test script for Resend API
const RESEND_API_KEY = 're_ejfRxDCr_HreSJExr3sneaQWDhn6P466t';

async function testResendAPI() {
  console.log('🧪 Testing Resend API...\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'MediAssist <onboarding@resend.dev>',
        to: ['delivered@resend.dev'], // Resend test email
        subject: 'Test Email from MediAssist',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">✅ Resend API Test Successful!</h2>
            <p>This is a test email from your MediAssist application.</p>
            <p>If you're seeing this, your Resend integration is working perfectly! 🎉</p>
            <hr style="border: 1px solid #e5e7eb; margin: 20px 0;">
            <p style="color: #6b7280; font-size: 14px;">
              Sent from MediAssist Email System
            </p>
          </div>
        `,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log('✅ SUCCESS! Email sent successfully!');
      console.log('📧 Email ID:', data.id);
      console.log('\n📊 Response:', JSON.stringify(data, null, 2));
      console.log('\n✨ Your Resend API is working perfectly!');
      console.log('🔍 Check your Resend dashboard: https://resend.com/emails');
    } else {
      console.log('❌ FAILED! Error sending email:');
      console.log('Status:', response.status);
      console.log('Error:', JSON.stringify(data, null, 2));
      
      if (response.status === 401) {
        console.log('\n⚠️  API Key issue - Check if your key is valid');
      } else if (response.status === 403) {
        console.log('\n⚠️  Permission issue - Check your Resend account status');
      }
    }
  } catch (error) {
    console.log('❌ ERROR:', error.message);
  }
}

testResendAPI();
