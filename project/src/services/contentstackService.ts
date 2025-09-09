import ContentstackAppSDK from '@contentstack/app-sdk';

interface ContentstackEntry {
  uid: string;
  title: string;
  content_type_uid: string;
  locale: string;
  [key: string]: any;
}

interface ContentstackField {
  uid: string;
  data_type: string;
  display_name: string;
  field_metadata?: any;
  schema?: any[];
}

class ContentstackService {
  private appSDK: any;
  private stack: any;

  async initialize() {
    try {
      this.appSDK = await ContentstackAppSDK.init();
      this.stack = this.appSDK.stack;
      return true;
    } catch (error) {
      console.error('Failed to initialize Contentstack SDK:', error);
      return false;
    }
  }

  async getCurrentEntry(): Promise<ContentstackEntry | null> {
    try {
      if (this.appSDK?.location?.SidebarWidget) {
        const entry = await this.appSDK.location.SidebarWidget.entry.getData();
        return entry;
      }
      return null;
    } catch (error) {
      console.error('Failed to get current entry:', error);
      return null;
    }
  }

  async getEntries(contentTypeUid?: string, limit = 100): Promise<ContentstackEntry[]> {
    try {
      const query = this.stack.ContentType(contentTypeUid || 'page').Query();
      query.limit(limit);
      const result = await query.find();
      return result[0] || [];
    } catch (error) {
      console.error('Failed to fetch entries:', error);
      return [];
    }
  }

  async updateEntry(entryUid: string, data: any): Promise<boolean> {
    try {
      const entry = this.stack.ContentType().Entry(entryUid);
      await entry.update(data);
      return true;
    } catch (error) {
      console.error('Failed to update entry:', error);
      return false;
    }
  }

  async getContentTypes(): Promise<any[]> {
    try {
      const contentTypes = await this.stack.getContentTypes();
      return contentTypes.content_types || [];
    } catch (error) {
      console.error('Failed to fetch content types:', error);
      return [];
    }
  }

  async getFieldSchema(contentTypeUid: string): Promise<ContentstackField[]> {
    try {
      const contentType = await this.stack.ContentType(contentTypeUid).fetch();
      return contentType.schema || [];
    } catch (error) {
      console.error('Failed to fetch field schema:', error);
      return [];
    }
  }

  async searchInContent(query: string, contentTypeUid?: string): Promise<ContentstackEntry[]> {
    try {
      const searchQuery = this.stack.ContentType(contentTypeUid || 'page').Query();
      searchQuery.search(query);
      const result = await searchQuery.find();
      return result[0] || [];
    } catch (error) {
      console.error('Failed to search content:', error);
      return [];
    }
  }

  onEntryChange(callback: (entry: ContentstackEntry) => void) {
    if (this.appSDK?.location?.SidebarWidget) {
      this.appSDK.location.SidebarWidget.entry.onChange(callback);
    }
  }

  showNotification(message: string, type: 'success' | 'error' | 'warning' = 'success') {
    if (this.appSDK) {
      this.appSDK.stack.showNotification(message, type);
    }
  }
}

export const contentstackService = new ContentstackService();
export type { ContentstackEntry, ContentstackField };