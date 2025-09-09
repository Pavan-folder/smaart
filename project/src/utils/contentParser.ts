interface ParsedContent {
  text: string;
  links: Array<{
    text: string;
    url: string;
    position: number;
  }>;
  entities: Array<{
    text: string;
    type: 'email' | 'url' | 'phone' | 'company';
    position: number;
  }>;
  metadata: Record<string, any>;
}

export class ContentParser {
  static parseRichText(richTextData: any): ParsedContent {
    // TODO: Implement based on your rich text editor format
    // This could be Draft.js, Slate, or Contentstack's native format
    
    const result: ParsedContent = {
      text: '',
      links: [],
      entities: [],
      metadata: {}
    };

    if (typeof richTextData === 'string') {
      result.text = richTextData;
      result.links = this.extractLinksFromHTML(richTextData);
      result.entities = this.extractEntitiesFromText(richTextData);
    } else if (richTextData && typeof richTextData === 'object') {
      // Handle structured rich text data
      result.text = this.extractTextFromStructured(richTextData);
      result.links = this.extractLinksFromStructured(richTextData);
      result.entities = this.extractEntitiesFromText(result.text);
      result.metadata = richTextData.metadata || {};
    }

    return result;
  }

  static parseTableData(tableData: any): ParsedContent {
    const result: ParsedContent = {
      text: '',
      links: [],
      entities: [],
      metadata: {}
    };

    if (Array.isArray(tableData)) {
      const textParts: string[] = [];
      
      tableData.forEach((row, rowIndex) => {
        if (Array.isArray(row)) {
          row.forEach((cell, cellIndex) => {
            if (typeof cell === 'string') {
              textParts.push(cell);
            } else if (cell && typeof cell === 'object') {
              const cellText = this.extractTextFromStructured(cell);
              textParts.push(cellText);
            }
          });
        }
      });

      result.text = textParts.join(' ');
      result.entities = this.extractEntitiesFromText(result.text);
    }

    return result;
  }

  private static extractLinksFromHTML(html: string): Array<{text: string, url: string, position: number}> {
    const links: Array<{text: string, url: string, position: number}> = [];
    const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([^<]+)<\/a>/gi;
    let match;

    while ((match = linkRegex.exec(html)) !== null) {
      links.push({
        url: match[1],
        text: match[2],
        position: match.index
      });
    }

    return links;
  }

  private static extractLinksFromStructured(data: any): Array<{text: string, url: string, position: number}> {
    const links: Array<{text: string, url: string, position: number}> = [];
    
    // TODO: Implement based on your structured data format
    // This will depend on how your rich text editor stores link data
    
    return links;
  }

  private static extractTextFromStructured(data: any): string {
    // TODO: Implement based on your structured data format
    // This should recursively extract plain text from structured content
    
    if (typeof data === 'string') {
      return data;
    }
    
    if (data && typeof data === 'object') {
      if (data.text) {
        return data.text;
      }
      
      if (data.children && Array.isArray(data.children)) {
        return data.children.map((child: any) => this.extractTextFromStructured(child)).join('');
      }
    }
    
    return '';
  }

  private static extractEntitiesFromText(text: string): Array<{text: string, type: 'email' | 'url' | 'phone' | 'company', position: number}> {
    const entities: Array<{text: string, type: 'email' | 'url' | 'phone' | 'company', position: number}> = [];
    
    // Email regex
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    let match;
    
    while ((match = emailRegex.exec(text)) !== null) {
      entities.push({
        text: match[0],
        type: 'email',
        position: match.index
      });
    }

    // URL regex
    const urlRegex = /https?:\/\/[^\s]+/g;
    while ((match = urlRegex.exec(text)) !== null) {
      entities.push({
        text: match[0],
        type: 'url',
        position: match.index
      });
    }

    // Phone regex (basic US format)
    const phoneRegex = /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g;
    while ((match = phoneRegex.exec(text)) !== null) {
      entities.push({
        text: match[0],
        type: 'phone',
        position: match.index
      });
    }

    return entities;
  }

  static updateContentWithReplacements(
    originalContent: any,
    replacements: Array<{
      find: string;
      replace: string;
      field?: string;
      position?: number;
    }>
  ): any {
    // TODO: Implement content update logic based on your content structure
    let updatedContent = JSON.parse(JSON.stringify(originalContent));
    
    replacements.forEach(replacement => {
      if (typeof updatedContent === 'string') {
        updatedContent = updatedContent.replace(
          new RegExp(replacement.find, 'g'),
          replacement.replace
        );
      } else if (updatedContent && typeof updatedContent === 'object') {
        updatedContent = this.updateStructuredContent(updatedContent, replacement);
      }
    });

    return updatedContent;
  }

  private static updateStructuredContent(content: any, replacement: {find: string, replace: string}): any {
    // TODO: Implement structured content update logic
    // This should recursively update structured content
    
    if (typeof content === 'string') {
      return content.replace(new RegExp(replacement.find, 'g'), replacement.replace);
    }
    
    if (content && typeof content === 'object') {
      const updated = { ...content };
      
      Object.keys(updated).forEach(key => {
        if (typeof updated[key] === 'string') {
          updated[key] = updated[key].replace(new RegExp(replacement.find, 'g'), replacement.replace);
        } else if (updated[key] && typeof updated[key] === 'object') {
          updated[key] = this.updateStructuredContent(updated[key], replacement);
        }
      });
      
      return updated;
    }
    
    return content;
  }
}

export type { ParsedContent };