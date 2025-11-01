import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { to, doctorName, hospitalName, date, time, symptoms } = body;

    // Validate required fields
    if (!to || !doctorName || !hospitalName || !date || !time) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    
    if (!resendApiKey || resendApiKey === 'your_resend_api_key_here') {
      return NextResponse.json({ 
        success: false, 
        message: 'Email service not configured' 
      }, { status: 200 }); // Return 200 so booking doesn't fail
    }

    const resend = new Resend(resendApiKey);

    // Note: Using onboarding@resend.dev only allows sending to verified emails
    // For production, add your own domain in Resend dashboard
    const { data, error } = await resend.emails.send({
      from: 'MediAssist <onboarding@resend.dev>',
      to: [to],
      subject: '✅ Appointment Confirmed - MediAssist',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f5f5f5; padding: 20px;">
          <div style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            
            <div style="background: linear-gradient(135deg, #000 0%, #333 100%); padding: 40px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">❤️ MediAssist</h1>
            </div>
            
            <div style="padding: 40px; text-align: center;">
              <div style="background: #10b981; color: white; padding: 12px 24px; border-radius: 50px; display: inline-block; font-weight: 600;">
                ✓ Appointment Confirmed
              </div>
            </div>
            
            <div style="padding: 0 40px 40px;">
              <h2 style="color: #000; font-size: 24px; margin-bottom: 10px;">Your appointment has been booked!</h2>
              <p style="color: #666; margin-bottom: 30px;">We've successfully scheduled your appointment.</p>
              
              <div style="background: #f9fafb; border: 2px solid #e5e7eb; border-radius: 12px; padding: 24px; margin-bottom: 20px;">
                <div style="margin-bottom: 15px;">
                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase;">Doctor</div>
                  <div style="color: #000; font-size: 18px; font-weight: 600;">${doctorName}</div>
                </div>
                
                <div style="margin-bottom: 15px;">
                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase;">Hospital</div>
                  <div style="color: #000; font-size: 16px;">${hospitalName}</div>
                </div>
                
                <div style="margin-bottom: 15px;">
                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase;">Date & Time</div>
                  <div style="color: #000; font-size: 16px;">📅 ${date} at ${time}</div>
                </div>
                
                ${symptoms ? `
                <div>
                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase;">Reason</div>
                  <div style="color: #000; font-size: 16px;">${symptoms}</div>
                </div>
                ` : ''}
              </div>
              
              <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 8px;">
                <p style="margin: 0; color: #92400e; font-size: 14px;">
                  <strong>⚠️ Important:</strong> Please arrive 15 minutes before your scheduled time.
                </p>
              </div>
            </div>
            
            <div style="padding: 30px; background: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">© 2024 MediAssist. All rights reserved.</p>
            </div>
            
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json({ 
        success: false, 
        error: error.message 
      }, { status: 200 }); // Return 200 so booking doesn't fail
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 200 }); // Return 200 so booking doesn't fail
  }
}
