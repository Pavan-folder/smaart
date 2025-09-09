// TODO: Add your AI service API credentials (OpenAI, Claude, etc.)
const AI_API_KEY = process.env.VITE_AI_API_KEY || '';
const AI_API_BASE = process.env.VITE_AI_API_BASE || 'https://api.openai.com/v1';

interface ContextualMatch {
  id: string;
  text: string;
  context: string;
  type: 'semantic' | 'entity' | 'link' | 'metadata';
  confidence: number;
  suggestions: string[];
  location: {
    field: string;
    path: string;
  };
}

interface EntityReplacement {
  original: string;
  replacement: string;
  type: 'company' | 'person' | 'email' | 'url' | 'phone';
  confidence: number;
}

class AIService {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = AI_API_KEY;
    this.baseUrl = AI_API_BASE;
  }

  async analyzeContext(text: string, findTerm: string, replaceTerm: string): Promise<ContextualMatch[]> {
    try {
      // TODO: Replace with actual AI API call
      const prompt = `
        Analyze the following text and find contextually appropriate replacements for "${findTerm}" with "${replaceTerm}".
        Consider semantic meaning, not just literal text matching.
        
        Text: ${text}
        
        Return matches with context analysis and confidence scores.
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        })
      });

      if (!response.ok) {
        throw new Error('AI API request failed');
      }

      const data = await response.json();
      return this.parseAIResponse(data.choices[0].message.content);
    } catch (error) {
      console.error('AI service error:', error);
      return this.getMockContextualMatches();
    }
  }

  async extractNamedEntities(text: string): Promise<EntityReplacement[]> {
    try {
      // TODO: Replace with actual NER API call
      const prompt = `
        Extract named entities from the following text and categorize them:
        - Companies
        - People
        - Email addresses
        - URLs
        - Phone numbers
        
        Text: ${text}
        
        Return structured data with entity type and confidence.
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.1
        })
      });

      if (!response.ok) {
        throw new Error('NER API request failed');
      }

      const data = await response.json();
      return this.parseEntityResponse(data.choices[0].message.content);
    } catch (error) {
      console.error('NER service error:', error);
      return [];
    }
  }

  async generateSmartReplacements(original: string, context: string): Promise<string[]> {
    try {
      // TODO: Replace with actual AI API call for generating contextual replacements
      const prompt = `
        Given the original term "${original}" in the context: "${context}"
        Generate 3-5 contextually appropriate replacement suggestions.
        Consider semantic meaning, tone, and context.
      `;

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.5
        })
      });

      if (!response.ok) {
        throw new Error('AI suggestions API request failed');
      }

      const data = await response.json();
      return this.parseSuggestions(data.choices[0].message.content);
    } catch (error) {
      console.error('AI suggestions error:', error);
      return [];
    }
  }

  private parseAIResponse(response: string): ContextualMatch[] {
    // TODO: Implement proper parsing of AI response
    return this.getMockContextualMatches();
  }

  private parseEntityResponse(response: string): EntityReplacement[] {
    // TODO: Implement proper parsing of entity response
    return [];
  }

  private parseSuggestions(response: string): string[] {
    // TODO: Implement proper parsing of suggestions
    return [];
  }

  private getMockContextualMatches(): ContextualMatch[] {
    return [
      {
        id: '1',
        text: 'Gemini 2.5 Pro',
        context: 'AI model comparison in technical documentation',
        type: 'semantic',
        confidence: 95,
        suggestions: ['Claude Sonnet', 'Claude 3.5 Sonnet'],
        location: {
          field: 'content',
          path: 'body.paragraph[2]'
        }
      }
    ];
  }
}

export const aiService = new AIService();
export type { ContextualMatch, EntityReplacement };