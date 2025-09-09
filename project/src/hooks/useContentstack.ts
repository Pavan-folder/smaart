import { useState, useEffect, useCallback } from 'react';
import { contentstackService, ContentstackEntry } from '../services/contentstackService';

export function useContentstack() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentEntry, setCurrentEntry] = useState<ContentstackEntry | null>(null);
  const [entries, setEntries] = useState<ContentstackEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeContentstack();
  }, []);

  const initializeContentstack = async () => {
    try {
      setLoading(true);
      const initialized = await contentstackService.initialize();
      
      if (initialized) {
        setIsInitialized(true);
        
        // Get current entry if in sidebar widget
        const entry = await contentstackService.getCurrentEntry();
        setCurrentEntry(entry);
        
        // Listen for entry changes
        contentstackService.onEntryChange((updatedEntry) => {
          setCurrentEntry(updatedEntry);
        });
        
        // Load entries
        await loadEntries();
      } else {
        setError('Failed to initialize Contentstack SDK');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const loadEntries = useCallback(async (contentTypeUid?: string) => {
    try {
      setLoading(true);
      const fetchedEntries = await contentstackService.getEntries(contentTypeUid);
      setEntries(fetchedEntries);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load entries');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateEntry = useCallback(async (entryUid: string, data: any) => {
    try {
      const success = await contentstackService.updateEntry(entryUid, data);
      if (success) {
        contentstackService.showNotification('Entry updated successfully', 'success');
        // Refresh entries
        await loadEntries();
        return true;
      } else {
        contentstackService.showNotification('Failed to update entry', 'error');
        return false;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update entry';
      contentstackService.showNotification(message, 'error');
      return false;
    }
  }, [loadEntries]);

  const searchEntries = useCallback(async (query: string, contentTypeUid?: string) => {
    try {
      setLoading(true);
      const results = await contentstackService.searchInContent(query, contentTypeUid);
      return results;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    isInitialized,
    currentEntry,
    entries,
    loading,
    error,
    loadEntries,
    updateEntry,
    searchEntries,
    showNotification: contentstackService.showNotification.bind(contentstackService)
  };
}