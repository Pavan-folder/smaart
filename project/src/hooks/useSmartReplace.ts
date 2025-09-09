import { useState, useCallback } from 'react';
import { aiService, ContextualMatch } from '../services/aiService';
import { brandkitService, BrandRule } from '../services/brandkitService';
import { linkService, LinkUpdate } from '../services/linkService';

interface ReplaceOperation {
  id: string;
  entryId: string;
  field: string;
  originalText: string;
  newText: string;
  type: 'text' | 'link' | 'entity';
  confidence: number;
  applied: boolean;
  timestamp: Date;
}

export function useSmartReplace() {
  const [operations, setOperations] = useState<ReplaceOperation[]>([]);
  const [contextualMatches, setContextualMatches] = useState<ContextualMatch[]>([]);
  const [brandViolations, setBrandViolations] = useState<BrandRule[]>([]);
  const [linkUpdates, setLinkUpdates] = useState<LinkUpdate[]>([]);
  const [processing, setProcessing] = useState(false);

  const analyzeContent = useCallback(async (
    text: string, 
    findTerm: string, 
    replaceTerm: string,
    mode: 'simple' | 'smart' | 'entity' = 'smart'
  ) => {
    setProcessing(true);
    
    try {
      // Contextual analysis
      if (mode === 'smart' || mode === 'entity') {
        const matches = await aiService.analyzeContext(text, findTerm, replaceTerm);
        setContextualMatches(matches);
      }

      // Brand compliance check
      const violations = await brandkitService.validateContent(text);
      setBrandViolations(violations);

      // Smart link updates
      const links = await linkService.updateSmartLinks(text, findTerm, replaceTerm);
      setLinkUpdates(links);

    } catch (error) {
      console.error('Content analysis failed:', error);
    } finally {
      setProcessing(false);
    }
  }, []);

  const applyReplacement = useCallback((
    entryId: string,
    field: string,
    originalText: string,
    newText: string,
    type: 'text' | 'link' | 'entity',
    confidence: number
  ) => {
    const operation: ReplaceOperation = {
      id: `${Date.now()}-${Math.random()}`,
      entryId,
      field,
      originalText,
      newText,
      type,
      confidence,
      applied: true,
      timestamp: new Date()
    };

    setOperations(prev => [...prev, operation]);
    return operation.id;
  }, []);

  const undoOperation = useCallback((operationId: string) => {
    setOperations(prev => 
      prev.map(op => 
        op.id === operationId 
          ? { ...op, applied: false }
          : op
      )
    );
  }, []);

  const redoOperation = useCallback((operationId: string) => {
    setOperations(prev => 
      prev.map(op => 
        op.id === operationId 
          ? { ...op, applied: true }
          : op
      )
    );
  }, []);

  const clearHistory = useCallback(() => {
    setOperations([]);
    setContextualMatches([]);
    setBrandViolations([]);
    setLinkUpdates([]);
  }, []);

  const getOperationHistory = useCallback(() => {
    return operations.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [operations]);

  return {
    operations,
    contextualMatches,
    brandViolations,
    linkUpdates,
    processing,
    analyzeContent,
    applyReplacement,
    undoOperation,
    redoOperation,
    clearHistory,
    getOperationHistory
  };
}