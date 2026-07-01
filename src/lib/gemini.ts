import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.warn('Missing VITE_GEMINI_API_KEY. AI generation will not work.');
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export type Platform = 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
export type Tone = 'professional' | 'casual' | 'persuasive' | 'humorous' | 'inspirational';
export type ContentLength = 'short' | 'medium' | 'long';

const platformInstructions: Record<Platform, string> = {
  instagram: `Create an Instagram post caption. Use line breaks for readability. Include relevant emojis naturally. Add 5-8 relevant hashtags at the end. Keep it engaging and visual-focused.`,
  linkedin: `Create a LinkedIn post. Use a professional but engaging tone. Structure with short paragraphs for readability. Include a compelling hook in the first line. Add a call-to-action at the end. Use 3-5 relevant hashtags.`,
  twitter: `Create a Twitter/X post. Keep it concise and impactful (under 280 characters for short, up to a thread for longer). Make it shareable. Use 1-3 relevant hashtags maximum.`,
  tiktok: `Create a TikTok video caption/script. Make it catchy and trend-aware. Include a hook in the first 2 seconds. Add relevant hashtags. Keep the energy high and engaging for a young audience.`,
};

const toneInstructions: Record<Tone, string> = {
  professional: 'Use a professional, authoritative tone. Be clear, credible, and polished.',
  casual: 'Use a casual, friendly, conversational tone. Be approachable and relatable.',
  persuasive: 'Use a persuasive, compelling tone. Focus on benefits and call-to-action.',
  humorous: 'Use a humorous, witty tone. Be clever and entertaining while staying on message.',
  inspirational: 'Use an inspirational, motivating tone. Be uplifting and empowering.',
};

const lengthInstructions: Record<ContentLength, string> = {
  short: 'Keep the content short and concise — around 50-100 words.',
  medium: 'Write a medium-length post — around 150-250 words.',
  long: 'Write a detailed, long-form post — around 300-500 words.',
};

export interface GenerateContentParams {
  platform: Platform;
  tone: Tone;
  topic: string;
  length: ContentLength;
}

export async function generateContent(params: GenerateContentParams): Promise<string> {
  if (!genAI) {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
  }

  const { platform, tone, topic, length } = params;

  const prompt = `You are an expert social media content creator and copywriter.

${platformInstructions[platform]}

${toneInstructions[tone]}

${lengthInstructions[length]}

Topic/Brief: ${topic}

Generate the content now. Output ONLY the post content — no explanations, no labels, no meta text. Just the ready-to-publish content.`;

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();

  if (!text) {
    throw new Error('No content was generated. Please try again.');
  }

  return text.trim();
}
