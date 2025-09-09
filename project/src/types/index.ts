export interface ReplaceRule {
  id: string;
  find: string;
  replace: string;
  type: 'text' | 'link' | 'entity' | 'brand';
  context?: string;
  confidence?: number;
}

export interface ContentEntry {
  id: string;
  title: string;
  contentType: string;
  fields: Record<string, any>;
  changes?: number;
  locale?: string;
  uid?: string;
}

export interface ContentField {
  id: string;
  name: string;
  type: 'rich_text' | 'link' | 'table' | 'metadata' | 'reference' | 'custom';
  path: string;
  matches: number;
  nested?: ContentField[];
}

export interface BrandCompliance {
  enabled: boolean;
  rules: BrandRule[];
  violations: BrandViolation[];
}

export interface BrandRule {
  id: string;
  type: 'approved' | 'banned' | 'preferred' | 'tone';
  term: string;
  replacement?: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
}

export interface BrandViolation {
  ruleId: string;
  text: string;
  position: number;
  field: string;
  suggestion?: string;
}

export interface SearchOptions {
  mode: 'simple' | 'smart' | 'entity';
  caseSensitive: boolean;
  wholeWords: boolean;
  regex: boolean;
  includeMetadata: boolean;
  contentTypes: string[];
  locales: string[];
}

export interface ReplaceOperation {
  id: string;
  entryId: string;
  field: string;
  originalText: string;
  newText: string;
  type: 'text' | 'link' | 'entity';
  confidence: number;
  applied: boolean;
  timestamp: Date;
  user?: string;
}

export interface AppState {
  activeTab: 'search' | 'preview' | 'history';
  searchQuery: string;
  replaceText: string;
  searchOptions: SearchOptions;
  selectedEntries: string[];
  previewChanges: ReplaceRule[];
  operations: ReplaceOperation[];
  brandCompliance: BrandCompliance;
  loading: boolean;
  error: string | null;
}