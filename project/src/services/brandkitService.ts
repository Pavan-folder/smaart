// TODO: Add your Brandkit API credentials and endpoints
const BRANDKIT_API_BASE = process.env.VITE_BRANDKIT_API_URL || '';
const BRANDKIT_API_KEY = process.env.VITE_BRANDKIT_API_KEY || '';

interface BrandRule {
  id: string;
  type: 'approved' | 'banned' | 'preferred' | 'tone';
  term: string;
  replacement?: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
  category?: string;
}

interface BrandGuidelines {
  rules: BrandRule[];
  toneOfVoice: {
    formal: boolean;
    friendly: boolean;
    technical: boolean;
  };
  approvedTerms: string[];
  bannedTerms: string[];
}

class BrandkitService {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = BRANDKIT_API_KEY;
    this.baseUrl = BRANDKIT_API_BASE;
  }

  async getBrandGuidelines(): Promise<BrandGuidelines> {
    try {
      // TODO: Replace with actual Brandkit API call
      const response = await fetch(`${this.baseUrl}/guidelines`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch brand guidelines');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Brandkit API error:', error);
      // Return mock data for development
      return this.getMockBrandGuidelines();
    }
  }

  async validateContent(text: string): Promise<BrandRule[]> {
    try {
      // TODO: Replace with actual Brandkit validation API
      const response = await fetch(`${this.baseUrl}/validate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text })
      });
      
      if (!response.ok) {
        throw new Error('Failed to validate content');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Brandkit validation error:', error);
      return this.getMockValidationResults();
    }
  }

  async getSuggestedReplacements(term: string): Promise<string[]> {
    try {
      // TODO: Replace with actual Brandkit suggestions API
      const response = await fetch(`${this.baseUrl}/suggestions?term=${encodeURIComponent(term)}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to get suggestions');
      }
      
      const data = await response.json();
      return data.suggestions || [];
    } catch (error) {
      console.error('Brandkit suggestions error:', error);
      return [];
    }
  }

  private getMockBrandGuidelines(): BrandGuidelines {
    return {
      rules: [
        {
          id: '1',
          type: 'banned',
          term: 'cheap',
          replacement: 'affordable',
          reason: 'Avoid negative pricing connotations',
          severity: 'high',
          category: 'pricing'
        },
        {
          id: '2',
          type: 'preferred',
          term: 'AI',
          replacement: 'Artificial Intelligence',
          reason: 'Use full term on first mention',
          severity: 'medium',
          category: 'technology'
        }
      ],
      toneOfVoice: {
        formal: true,
        friendly: true,
        technical: false
      },
      approvedTerms: ['innovative', 'cutting-edge', 'professional', 'reliable'],
      bannedTerms: ['cheap', 'basic', 'simple', 'outdated']
    };
  }

  private getMockValidationResults(): BrandRule[] {
    return [
      {
        id: '1',
        type: 'banned',
        term: 'cheap',
        replacement: 'affordable',
        reason: 'Avoid negative pricing connotations',
        severity: 'high'
      }
    ];
  }
}

export const brandkitService = new BrandkitService();
export type { BrandRule, BrandGuidelines };