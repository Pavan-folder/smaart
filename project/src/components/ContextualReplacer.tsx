import React from 'react';
import { Brain, Link, Mail, Building, Tag } from 'lucide-react';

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

interface ContextualReplacerProps {
  matches: ContextualMatch[];
  onReplace: (matchId: string, replacement: string) => void;
}

export function ContextualReplacer({ matches, onReplace }: ContextualReplacerProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'semantic':
        return <Brain className="w-4 h-4 text-purple-500" />;
      case 'entity':
        return <Building className="w-4 h-4 text-blue-500" />;
      case 'link':
        return <Link className="w-4 h-4 text-green-500" />;
      case 'metadata':
        return <Tag className="w-4 h-4 text-orange-500" />;
      default:
        return <Brain className="w-4 h-4 text-gray-500" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-100';
    if (confidence >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">Contextual Analysis Results</h3>
      
      {matches.map((match) => (
        <div key={match.id} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-2">
              {getTypeIcon(match.type)}
              <span className="text-sm font-medium text-gray-900 capitalize">
                {match.type} Match
              </span>
            </div>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getConfidenceColor(match.confidence)}`}>
              {match.confidence}% confidence
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-1">Found text:</p>
              <code className="px-3 py-2 bg-gray-50 text-gray-800 rounded text-sm block">
                {match.text}
              </code>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Context:</p>
              <p className="text-sm text-gray-800">{match.context}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Location:</p>
              <p className="text-xs text-gray-500">{match.location.field} → {match.location.path}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Suggested replacements:</p>
              <div className="grid grid-cols-1 gap-2">
                {match.suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => onReplace(match.id, suggestion)}
                    className="flex items-center justify-between p-2 text-left border border-gray-200 rounded hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm"
                  >
                    <span className="text-gray-800">{suggestion}</span>
                    <span className="text-blue-600 text-xs font-medium">Apply</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}