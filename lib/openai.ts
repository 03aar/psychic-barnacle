import OpenAI from 'openai'

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function analyzeBrandFromLogo(logoUrl: string, websiteUrl?: string) {
  try {
    const prompt = `Analyze this brand logo and ${websiteUrl ? 'website' : ''} to extract:
1. Primary color palette (3-5 colors with hex codes)
2. Brand personality (professional, playful, warm, cool, energetic, calm)
3. Recommended motion style (subtle, dynamic, energetic)
4. Tone of voice (formal, casual, friendly, authoritative)
5. Visual theme recommendations for an immersive 3D environment

Provide a JSON response with these fields: colors, personality, motionStyle, tone, visualTheme`

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            { type: 'image_url', image_url: { url: logoUrl } }
          ]
        }
      ],
      response_format: { type: 'json_object' }
    })

    const analysis = JSON.parse(response.choices[0].message.content || '{}')
    return analysis
  } catch (error) {
    console.error('Brand analysis error:', error)
    return null
  }
}

export async function generateExperienceFromPrompt(prompt: string) {
  try {
    const systemPrompt = `You are an expert at creating feedback experiences. Convert the user's request into a structured experience with questions, logic, and settings. Return JSON with:
{
  "title": "Experience title",
  "description": "Brief description",
  "type": "feedback|survey|nps|event|registration",
  "questions": [
    {
      "title": "Question text",
      "type": "text|multiline|slider|choice|multiple|emoji|rating",
      "description": "Optional helper text",
      "required": boolean,
      "options": ["option1", "option2"], // for choice types
      "validation": {},
      "logicRules": [] // conditional logic
    }
  ],
  "rewardEnabled": boolean,
  "rewardConfig": {}
}`

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' }
    })

    const experience = JSON.parse(response.choices[0].message.content || '{}')
    return experience
  } catch (error) {
    console.error('Experience generation error:', error)
    return null
  }
}

export async function generateInsightsSummary(responses: any[]) {
  try {
    const prompt = `Analyze these feedback responses and provide:
1. Key themes and topics (as an array)
2. Overall sentiment breakdown (positive, neutral, negative percentages)
3. Top insights (3-5 key findings)
4. Recommendations for improvement

Responses: ${JSON.stringify(responses.slice(0, 100))} // Limit for token efficiency

Return JSON format.`

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' }
    })

    return JSON.parse(response.choices[0].message.content || '{}')
  } catch (error) {
    console.error('Insights generation error:', error)
    return null
  }
}
