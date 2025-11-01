// Supabase Edge Function to send booking confirmation emails
// This runs automatically when a new appointment is created

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

serve(async (req) => {
  try {
    const { record } = await req.json()
    
    // Get Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Fetch related data
    const { data: appointment } = await supabase
      .from('appointments')
      .select(`
        *,
        doctor:doctors(*),
        hospital:hospitals(*),
        user:users(*)
      `)
      .eq('id', record.id)
      .single()

    if (!appointment) {
      throw new Error('Appointment not found')
    }

    // Format date and time
    const appointmentDate = new Date(appointment.date)
    const formattedDate = appointmentDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    const formattedTime = appointmentDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })

    // Send email using Resend
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'MediAssist <onboarding@resend.dev>',
        to: [appointment.user.email],
        subject: '✅ Appointment Confirmed - MediAssist',
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
            </head>
            <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f5f5f5;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
                <tr>
                  <td align="center">
                    <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                      
                      <tr>
                        <td style="background: linear-gradient(135deg, #000000 0%, #333333 100%); padding: 40px; text-align: center;">
                          <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600;">❤️ MediAssist</h1>
                        </td>
                      </tr>
                      
                      <tr>
                        <td style="padding: 40px 40px 20px; text-align: center;">
                          <div style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; border-radius: 50px; font-size: 16px; font-weight: 600;">
                            ✓ Appointment Confirmed
                          </div>
                        </td>
                      </tr>
                      
                      <tr>
                        <td style="padding: 20px 40px;">
                          <h2 style="margin: 0 0 20px; color: #000000; font-size: 24px; font-weight: 600;">
                            Your appointment has been booked!
                          </h2>
                          <p style="margin: 0 0 30px; color: #666666; font-size: 16px; line-height: 1.6;">
                            We've successfully scheduled your appointment. Here are the details:
                          </p>
                          
                          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; border-radius: 12px; border: 2px solid #e5e7eb; margin-bottom: 30px;">
                            <tr>
                              <td style="padding: 24px;">
                                
                                <div style="margin-bottom: 20px;">
                                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Doctor</div>
                                  <div style="color: #000000; font-size: 18px; font-weight: 600;">${appointment.doctor.name}</div>
                                  <div style="color: #666666; font-size: 14px;">${appointment.doctor.specialization}</div>
                                </div>
                                
                                <div style="margin-bottom: 20px;">
                                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Hospital</div>
                                  <div style="color: #000000; font-size: 16px;">${appointment.hospital.name}</div>
                                  <div style="color: #666666; font-size: 14px;">${appointment.hospital.address}</div>
                                </div>
                                
                                <div style="margin-bottom: 20px;">
                                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Date & Time</div>
                                  <div style="color: #000000; font-size: 16px;">📅 ${formattedDate} at ${formattedTime}</div>
                                </div>
                                
                                ${appointment.symptoms ? `
                                <div>
                                  <div style="color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Reason for Visit</div>
                                  <div style="color: #000000; font-size: 16px;">${appointment.symptoms}</div>
                                </div>
                                ` : ''}
                                
                              </td>
                            </tr>
                          </table>
                          
                          <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 8px; margin-bottom: 30px;">
                            <p style="margin: 0; color: #92400e; font-size: 14px; line-height: 1.6;">
                              <strong>⚠️ Important:</strong> Please arrive 15 minutes before your scheduled time. Bring any relevant medical documents or previous prescriptions.
                            </p>
                          </div>
                          
                        </td>
                      </tr>
                      
                      <tr>
                        <td style="padding: 30px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb;">
                          <p style="margin: 0; color: #9ca3af; font-size: 12px; text-align: center;">
                            © 2024 MediAssist. All rights reserved.
                          </p>
                        </td>
                      </tr>
                      
                    </table>
                  </td>
                </tr>
              </table>
            </body>
          </html>
        `
      })
    })

    if (!emailResponse.ok) {
      throw new Error('Failed to send email')
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Email sent successfully' }),
      { headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
