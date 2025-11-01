import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { medicalHistory } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json({
        insights: 'Medical history recorded. Please consult with your healthcare provider for personalized insights.',
      });
    }

    const prompt = `You are a medical assistant AI. Review the following medical history and provide helpful, general health insights.

IMPORTANT:
- Do NOT provide medical diagnosis
- Provide general wellness suggestions only
- Always recommend consulting with healthcare professionals
- Include safety disclaimers

Medical History: ${medicalHistory}

Provide general health insights and recommendations.`;

    if (process.env.GEMINI_API_KEY) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();
      const insights = data.candidates?.[0]?.content?.parts?.[0]?.text || 
        'Please consult with your healthcare provider for personalized medical advice.';

      return NextResponse.json({ insights });
    }

    return NextResponse.json({
      insights: 'Medical history recorded. For personalized health insights, please consult with your healthcare provider.',
    });

  } catch (error) {
    console.error('Error generating insights:', error);
    return NextResponse.json(
      { error: 'Failed to generate insights' },
      { status: 500 }
    );
  }
}
