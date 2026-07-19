import { GoogleGenAI } from '@google/genai'

const missingKeyMessage = 'Gemini API key not configured. Please add your API key inside the .env file.'
const geminiModel = 'gemini-3.5-flash'

export function isGeminiConfigured() {
  const key = import.meta.env.VITE_GEMINI_API_KEY
  return Boolean(key && key !== 'YOUR_GEMINI_API_KEY_HERE')
}

/**
 * Shared Gemini entry point. Keeping it isolated makes a future server-side
 * proxy or provider swap straightforward.
 */
export async function generateFitnessAdvice(prompt: string): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!isGeminiConfigured() || !apiKey) throw new Error(missingKeyMessage)

  try {
    const client = new GoogleGenAI({ apiKey })
    const response = await client.models.generateContent({
      model: geminiModel,
      contents: `You are FitQuest's supportive AI fitness coach. Keep answers practical, safe, concise, and friendly. ${prompt}`,
    })
    const text = response.text?.trim()
    if (!text) throw new Error('Gemini returned an empty response. Please try again.')
    return text
  } catch (error) {
    if (error instanceof Error && error.message === missingKeyMessage) throw error

    // The SDK's API errors include a useful HTTP status. Do not hide it behind
    // a misleading "check your key" message: a model can be retired even when
    // the key itself is valid.
    const message = error instanceof Error ? error.message : ''
    if (message.includes('"code":404')) {
      throw new Error(`The Gemini model "${geminiModel}" is unavailable. Please update the model configuration.`)
    }
    if (message.includes('"code":401') || message.includes('"code":403')) {
      throw new Error('Gemini rejected the API key. Check that the key is valid and its API restrictions allow this app.')
    }
    throw new Error('Unable to reach Gemini right now. Please check your API key and try again.')
  }
}
