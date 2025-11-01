import { Doctor } from '@/types';

export async function analyzeSymptoms(
  symptoms: string,
  doctors: Doctor[]
): Promise<{ recommendation: string; suggestedDoctors: Doctor[] }> {
  try {
    const response = await fetch('/api/llm/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms, doctors }),
    });

    if (!response.ok) throw new Error('Failed to analyze symptoms');
    
    return await response.json();
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    throw error;
  }
}

export async function getMedicalInsights(medicalHistory: string): Promise<string> {
  try {
    const response = await fetch('/api/llm/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ medicalHistory }),
    });

    if (!response.ok) throw new Error('Failed to get insights');
    
    const data = await response.json();
    return data.insights;
  } catch (error) {
    console.error('Error getting insights:', error);
    throw error;
  }
}
