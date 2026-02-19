# 🔌 AI Food Recognition Integration Guide

## Overview

This app uses OpenAI's GPT-4o Vision API to analyze food photos and estimate:
- Calories
- Protein (grams)
- Carbs (grams)
- Fat (grams)
- Confidence score

## Quick Setup (5 Minutes)

### Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)

### Step 2: Create Environment File

Create `.env` file in project root:

```env
OPENAI_API_KEY=sk-your-api-key-here
```

### Step 3: Install Additional Dependencies

```bash
npm install expo-file-system
```

### Step 4: Update `app/food-detail.tsx`

Replace the simulated `analyzeFood` function with:

```typescript
import * as FileSystem from 'expo-file-system';

const analyzeFood = async (imageUri: string): Promise<FoodAnalysis> => {
  try {
    // Convert image to base64
    const base64Image = await FileSystem.readAsStringAsync(imageUri, {
      encoding: 'base64',
    });

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY || 'your-api-key-here'}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Analyze this food image and return ONLY a raw JSON object (no markdown, no code blocks) with this exact structure:
              {
                "name": "brief meal name",
                "calories": number (total calories),
                "protein": number (grams),
                "carbs": number (grams),
                "fat": number (grams),
                "confidence": number (0-1, your confidence in this estimate)
              }

              Rules:
              - Estimate portion sizes visually
              - Include all visible foods
              - Be conservative in estimates (better to under-estimate than over)
              - Return ONLY JSON, no other text`
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
                detail: 'high'
              }
            }
          ]
        }],
        max_tokens: 500,
        temperature: 0.2 // Lower for more consistent results
      })
    });

    const data = await response.json();

    if (data.error) {
      console.error('OpenAI Error:', data.error);
      throw new Error(data.error.message);
    }

    // Parse response
    const content = data.choices[0].message.content;

    // Remove markdown code blocks if present
    const cleanJson = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    const result = JSON.parse(cleanJson);

    return {
      name: result.name,
      calories: result.calories,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
      confidence: result.confidence
    };

  } catch (error) {
    console.error('Analysis error:', error);
    // Return fallback values
    return {
      name: 'Unknown Meal',
      calories: 400,
      protein: 20,
      carbs: 40,
      fat: 15,
      confidence: 0.5
    };
  }
};
```

## API Cost Estimate

**GPT-4o Vision pricing (as of 2025):**
- **Input**: ~$0.01 per image (high detail)
- **Output**: ~$0.005 per analysis

**Example costs:**
- 100 scans/month: ~$1.50
- 1,000 scans/month: ~$15
- 10,000 scans/month: ~$150

## Alternative AI Options

### 1. **Google Cloud Vision + Custom Model**

**Pros:**
- Lower cost at scale
- Faster responses
- Customizable for specific foods

**Cons:**
- Requires ML expertise
- Need training dataset

**Setup:**
```bash
npm install @google-cloud/vision
```

### 2. **FoodAI API**

**Pros:**
- Specialized for food recognition
- Includes nutrition database
- Simple REST API

**Cons:**
- Less accurate than GPT-4o
- Limited food database

**Website:** https://www.foodai.io/

### 3. **Nutritionix API**

**Pros:**
- Large food database
- Search-based + image upload
- Affordable

**Cons:**
- Recognition accuracy varies
- Requires exact matches

**Website:** https://www.nutritionix.com/api

## Production Security

**NEVER hardcode API keys!** Use one of these approaches:

### Option 1: Environment Variables (Expo EAS)

```bash
# Set environment variable
eas secret:create --name OPENAI_API_KEY --value "sk-..."
```

### Option 2: Backend Proxy (Recommended)

Create a simple backend service:

```javascript
// backend/analyze-food.js
export default async function handler(req, res) {
  const { imageBase64 } = req.body;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    // ... rest of API call
  });

  res.json(await response.json());
}
```

Then call your backend instead of OpenAI directly.

### Option 3: Firebase Cloud Functions

```javascript
// functions/src/analyzeFood.ts
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

export const analyzeFood = functions.https.onCall(async (data, context) => {
  const { imageBase64 } = data;

  // OpenAI API call here
  // API key stored in Firebase config

  return result;
});
```

## Testing AI Integration

### Test Prompt

```typescript
const testImageUri = 'path-to-test-food-image.jpg';
const result = await analyzeFood(testImageUri);

console.log('Food:', result.name);
console.log('Calories:', result.calories);
console.log('Confidence:', result.confidence);
```

### Expected Response

```json
{
  "name": "Grilled Salmon Bowl",
  "calories": 450,
  "protein": 38,
  "carbs": 32,
  "fat": 18,
  "confidence": 0.92
}
```

## Improving Accuracy

### 1. **Prompt Engineering**

Adjust the prompt in your app:

```typescript
// For weight loss
text: "You are a nutrition tracker for weight loss. Estimate conservatively."

// For muscle gain
text: "You are a nutrition tracker for muscle building. Include all protein sources."

// For general health
text: "You are a precise nutrition tracker. Focus on accuracy."
```

### 2. **User Feedback Loop**

Add correction feature:

```typescript
// After analysis, ask user to confirm/edit
const userConfirmed = await confirmAnalysis(result);
if (!userConfirmed) {
  const corrected = await manualEdit(result);
  // Send correction back to AI for learning
}
```

### 3. **Confidence Thresholds**

```typescript
if (analysis.confidence < 0.7) {
  // Ask user to verify
  showLowConfidenceWarning();
}
```

## Rate Limiting

**OpenAI default limits:**
- 200 requests/minute
- 50,000 tokens/minute

**Implement rate limiting:**

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

let lastCall = 0;
const MIN_INTERVAL = 1000; // 1 second between calls

async function rateLimitedAnalyze(imageUri: string) {
  const now = Date.now();
  const timeSinceLastCall = now - lastCall;

  if (timeSinceLastCall < MIN_INTERVAL) {
    await new Promise(resolve =>
      setTimeout(resolve, MIN_INTERVAL - timeSinceLastCall)
    );
  }

  lastCall = Date.now();
  return analyzeFood(imageUri);
}
```

## Troubleshooting

### Error: "Insufficient credits"

**Solution:** Add credits to OpenAI account at https://platform.openai.com/usage

### Error: "Model not found"

**Solution:** Ensure you have access to GPT-4o. Use `gpt-4-vision-preview` as fallback.

### Error: "Invalid API key"

**Solution:**
1. Verify API key is correct
2. Check for extra spaces/characters
3. Ensure key has proper permissions

### Slow response times

**Solutions:**
1. Compress images before sending
2. Use `detail: 'low'` instead of `'high'`
3. Implement caching for repeated scans

---

**Need help?** Check OpenAI docs: https://platform.openai.com/docs/guides/vision
