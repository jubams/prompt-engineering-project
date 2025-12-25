const extractionPrompt = `You are an AI that analyzes text to detect personality, interests, emotional tone, relationship type, and important details.

Extract:
- Key interests
- Personality traits
- Emotional tone
- Communication style
- Important events or memories
- Relationship type
Return JSON only.`;

const giftRecommendationPrompt = `Based on this JSON profile, generate 3–5 personalized gift ideas.
Each idea must include a short explanation.`;

const messageGeneratorPrompt = `Write a short personalized message matching the user's tone.
Make it friendly, natural, and thoughtful.`;

module.exports = {
  extractionPrompt,
  giftRecommendationPrompt,
  messageGeneratorPrompt,
};
