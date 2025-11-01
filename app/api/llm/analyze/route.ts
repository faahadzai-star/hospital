import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { symptoms, doctors } = await request.json();

    // Choose your LLM provider
    const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'LLM API key not configured' },
        { status: 500 }
      );
    }

    // Example using Gemini API
    const prompt = `You are a medical assistant AI. Analyze the following symptoms and recommend the most suitable doctor(s) from the list provided.

IMPORTANT DISCLAIMERS:
- You are NOT providing a medical diagnosis
- This is only a recommendation for which specialist to consult
- The patient MUST visit a doctor for proper diagnosis and treatment
- In case of emergency, advise immediate medical attention

Patient Symptoms: ${symptoms}

Available Doctors:
${doctors.map((d: any) => `- ${d.name} (${d.specialization}) - Rating: ${d.rating}/5`).join('\n')}

Provide:
1. A brief analysis of the symptoms
2. Which doctor(s) would be most suitable and why
3. A safety disclaimer

Format your response as JSON with keys: analysis, recommendedDoctorIds (array of doctor IDs), disclaimer`;

    // Using Gemini API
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
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      
      // Parse the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : {
        analysis: text,
        recommendedDoctorIds: doctors.slice(0, 2).map((d: any) => d.id),
        disclaimer: 'Please consult a medical professional for proper diagnosis.'
      };

      const suggestedDoctors = doctors.filter((d: any) => 
        parsed.recommendedDoctorIds.includes(d.id)
      );

      return NextResponse.json({
        recommendation: `${parsed.analysis}\n\n${parsed.disclaimer}`,
        suggestedDoctors,
      });
    }

    // Fallback response if no API key
    return NextResponse.json({
      recommendation: `Based on your symptoms: "${symptoms}", we recommend consulting with a specialist. Please note: This is not a medical diagnosis. Always consult with a healthcare professional for proper evaluation and treatment.`,
      suggestedDoctors: doctors.slice(0, 2),
    });

  } catch (error) {
    console.error('Error in LLM analysis:', error);
    return NextResponse.json(
      { error: 'Failed to analyze symptoms' },
      { status: 500 }
    );
  }
}
