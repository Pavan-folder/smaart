interface LinkUpdate {
  originalText: string;
  originalUrl: string;
  newText: string;
  newUrl: string;
  confidence: number;
}

interface LinkMapping {
  [key: string]: string;
}

class LinkService {
  private linkMappings: LinkMapping = {
    'google': 'https://google.com',
    'bing': 'https://bing.com',
    'microsoft': 'https://microsoft.com',
    'apple': 'https://apple.com',
    'amazon': 'https://amazon.com'
  };

  async updateSmartLinks(text: string, originalTerm: string, newTerm: string): Promise<LinkUpdate[]> {
    const updates: LinkUpdate[] = [];
    
    // Find all links in the text
    const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([^<]+)<\/a>/gi;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      const url = match[1];
      const linkText = match[2];

      // Check if the link text contains the term to replace
      if (linkText.toLowerCase().includes(originalTerm.toLowerCase())) {
        const newLinkText = linkText.replace(new RegExp(originalTerm, 'gi'), newTerm);
        const newUrl = this.generateNewUrl(url, originalTerm, newTerm);

        updates.push({
          originalText: linkText,
          originalUrl: url,
          newText: newLinkText,
          newUrl: newUrl,
          confidence: this.calculateLinkConfidence(url, originalTerm, newTerm)
        });
      }
    }

    return updates;
  }

  private generateNewUrl(originalUrl: string, originalTerm: string, newTerm: string): string {
    // Simple mapping for common services
    const lowerNewTerm = newTerm.toLowerCase();
    
    if (this.linkMappings[lowerNewTerm]) {
      return this.linkMappings[lowerNewTerm];
    }

    // Try to intelligently update the URL
    if (originalUrl.includes(originalTerm.toLowerCase())) {
      return originalUrl.replace(new RegExp(originalTerm, 'gi'), newTerm);
    }

    // If we can't determine a new URL, return the original
    return originalUrl;
  }

  private calculateLinkConfidence(url: string, originalTerm: string, newTerm: string): number {
    const lowerNewTerm = newTerm.toLowerCase();
    
    // High confidence if we have a direct mapping
    if (this.linkMappings[lowerNewTerm]) {
      return 95;
    }

    // Medium confidence if URL contains the original term
    if (url.toLowerCase().includes(originalTerm.toLowerCase())) {
      return 80;
    }

    // Low confidence otherwise
    return 40;
  }

  async validateUrl(url: string): Promise<boolean> {
    try {
      const response = await fetch(url, { method: 'HEAD', mode: 'no-cors' });
      return response.ok;
    } catch (error) {
      console.error('URL validation failed:', error);
      return false;
    }
  }

  extractLinksFromRichText(richText: any): Array<{text: string, url: string, field: string}> {
    const links: Array<{text: string, url: string, field: string}> = [];
    
    // TODO: Implement rich text parsing based on your rich text editor format
    // This will depend on whether you're using Contentstack's rich text editor,
    // or another format like Draft.js, Slate, etc.
    
    return links;
  }

  updateLinksInRichText(richText: any, updates: LinkUpdate[]): any {
    // TODO: Implement rich text link updates based on your rich text format
    return richText;
  }
}

export const linkService = new LinkService();
export type { LinkUpdate, LinkMapping };