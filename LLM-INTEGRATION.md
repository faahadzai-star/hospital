# LLM Integration Guide for MediAssist

This guide explains how to integrate and use different LLM providers (Gemini, Claude, OpenAI) with MediAssist.

## 🤖 Overview

MediAssist uses LLM for two main features:
1. **Symptom Analysis**: Recommends suitable doctors based on patient symptoms
2. **Medical Insights**: Provides general health insights from medical history

## 🔑 API Key Setup

### Option 1: Google Gemini (Recommended)

**Why Gemini?**
- Free tier with generous limits (60 requests/minute)
- Fast response times
- Good medical knowledge
- Easy to set up

**Setup Steps:**

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add to `.env.local`:

```env
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**API Endpoint:**
```
https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
```

### Option 2: OpenAI GPT

**Why OpenAI?**
- Most advanced language understanding
- Excellent medical knowledge
- Reliable and well-documented

**Setup Steps:**

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create account or sign in
3. Click "Create new secret key"
4. Copy the key and add to `.env.local`:

```env
OPENAI_API_KEY=sk-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**Pricing:** ~$0.002 per request (GPT-3.5-turbo)

### Option 3: Anthropic Claude

**Why Claude?**
- Strong reasoning capabilities
- Good at following instructions
- Safety-focused

**Setup Steps:**

1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Sign up for account
3. Navigate to API Keys
4. Create new key and add to `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

## 🔧 Implementation Details

### Current Implementation (Gemini)

The app is pre-configured to use Gemini API. Here's how it works:

**File: `app/api/llm/analyze/route.ts`**

```typescript
// Analyzes symptoms and recommends doctors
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
```

### Switching to OpenAI

To use OpenAI instead, modify `app/api/llm/analyze/route.ts`:

```typescript
// Add at the top
import OpenAI from 'openai';

// In the POST function
if (process.env.OPENAI_API_KEY) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a medical assistant AI. Provide doctor recommendations based on symptoms."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7,
  });

  const text = completion.choices[0].message.content;
  // Parse and return response
}
```

**Install OpenAI SDK:**
```bash
npm install openai
```

### Switching to Claude

To use Claude, modify `app/api/llm/analyze/route.ts`:

```typescript
// Add at the top
import Anthropic from '@anthropic-ai/sdk';

// In the POST function
if (process.env.ANTHROPIC_API_KEY) {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  const message = await anthropic.messages.create({
    model: "claude-3-sonnet-20240229",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
  });

  const text = message.content[0].text;
  // Parse and return response
}
```

**Install Anthropic SDK:**
```bash
npm install @anthropic-ai/sdk
```

## 🧪 Testing LLM Integration

### Test Symptom Analysis

1. Start the development server:
```bash
npm run dev
```

2. Navigate to a hospital page
3. Enter symptoms: "I have a persistent headache and fever for 2 days"
4. Click "Analyze Symptoms"
5. Verify AI recommendation appears

### Test Medical Insights

1. Go to Dashboard > Medical Records
2. Enter medical history: "Allergic to penicillin, had appendectomy in 2020"
3. Click "Get AI Insights"
4. Verify insights are generated

### Test via API Directly

**Using curl:**

```bash
# Test symptom analysis
curl -X POST http://localhost:3000/api/llm/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "symptoms": "headache and fever",
    "doctors": [
      {"id": 1, "name": "Dr. Smith", "specialization": "General Physician", "rating": 4.5}
    ]
  }'

# Test medical insights
curl -X POST http://localhost:3000/api/llm/insights \
  -H "Content-Type: application/json" \
  -d '{
    "medicalHistory": "Allergic to penicillin"
  }'
```

## 📝 Prompt Engineering

### Symptom Analysis Prompt

```typescript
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
```

### Medical Insights Prompt

```typescript
const prompt = `You are a medical assistant AI. Review the following medical history and provide helpful, general health insights.

IMPORTANT:
- Do NOT provide medical diagnosis
- Provide general wellness suggestions only
- Always recommend consulting with healthcare professionals
- Include safety disclaimers

Medical History: ${medicalHistory}

Provide general health insights and recommendations.`;
```

## 🎯 Best Practices

### 1. Error Handling

Always implement fallbacks:

```typescript
try {
  const result = await analyzeSymptoms(symptoms, doctors);
  setRecommendation(result.recommendation);
} catch (error) {
  console.error('LLM Error:', error);
  // Fallback to basic recommendation
  setRecommendation('Please consult with a general physician for evaluation.');
}
```

### 2. Rate Limiting

Implement rate limiting to avoid API quota issues:

```typescript
// Simple in-memory rate limiter
const rateLimiter = new Map();

function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const userRequests = rateLimiter.get(userId) || [];
  const recentRequests = userRequests.filter((time: number) => now - time < 60000);
  
  if (recentRequests.length >= 5) {
    return false; // Max 5 requests per minute
  }
  
  recentRequests.push(now);
  rateLimiter.set(userId, recentRequests);
  return true;
}
```

### 3. Caching

Cache common symptom analyses:

```typescript
const cache = new Map();

async function analyzeWithCache(symptoms: string, doctors: Doctor[]) {
  const cacheKey = `${symptoms}-${doctors.map(d => d.id).join(',')}`;
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  
  const result = await analyzeSymptoms(symptoms, doctors);
  cache.set(cacheKey, result);
  
  return result;
}
```

### 4. Timeout Handling

Set timeouts for LLM requests:

```typescript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

try {
  const response = await fetch(apiUrl, {
    signal: controller.signal,
    // ... other options
  });
} catch (error) {
  if (error.name === 'AbortError') {
    console.error('Request timeout');
  }
} finally {
  clearTimeout(timeoutId);
}
```

## 🔒 Security Considerations

### 1. API Key Protection

- ✅ Store API keys in environment variables
- ✅ Never commit API keys to Git
- ✅ Use server-side API routes only
- ❌ Never expose API keys to client-side code

### 2. Input Validation

```typescript
function validateSymptoms(symptoms: string): boolean {
  if (!symptoms || symptoms.length < 10) {
    throw new Error('Symptoms description too short');
  }
  if (symptoms.length > 1000) {
    throw new Error('Symptoms description too long');
  }
  return true;
}
```

### 3. Output Sanitization

```typescript
function sanitizeResponse(text: string): string {
  // Remove any potential harmful content
  return text
    .replace(/<script>/gi, '')
    .replace(/javascript:/gi, '')
    .trim();
}
```

## 📊 Monitoring & Analytics

### Track LLM Usage

```typescript
// Log LLM requests
console.log({
  timestamp: new Date().toISOString(),
  endpoint: 'symptom-analysis',
  userId: user.id,
  tokensUsed: response.usage?.total_tokens,
  responseTime: Date.now() - startTime,
});
```

### Monitor Costs

Keep track of API usage:
- Gemini: Free tier (60 req/min)
- OpenAI: ~$0.002 per request
- Claude: Varies by model

## 🐛 Troubleshooting

### Issue: API Key Invalid

**Solution:**
1. Verify key is correct in `.env.local`
2. Restart development server
3. Check key hasn't expired

### Issue: Rate Limit Exceeded

**Solution:**
1. Implement request throttling
2. Upgrade API plan
3. Add caching layer

### Issue: Slow Response Times

**Solution:**
1. Use faster models (e.g., GPT-3.5 instead of GPT-4)
2. Reduce prompt length
3. Implement timeout handling

### Issue: Inconsistent Responses

**Solution:**
1. Improve prompt clarity
2. Add response format examples
3. Implement response validation

## 📚 Additional Resources

- [Gemini API Docs](https://ai.google.dev/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Anthropic API Docs](https://docs.anthropic.com)
- [Prompt Engineering Guide](https://www.promptingguide.ai/)

## ⚠️ Medical Disclaimer

**IMPORTANT**: The LLM integration is designed to:
- ✅ Recommend which type of specialist to consult
- ✅ Provide general health information
- ✅ Help users make informed decisions

**NOT** designed to:
- ❌ Provide medical diagnosis
- ❌ Replace professional medical advice
- ❌ Prescribe treatments or medications

Always include disclaimers in LLM responses and encourage users to consult healthcare professionals.

---

For questions or issues with LLM integration, refer to the main README.md or create an issue.
