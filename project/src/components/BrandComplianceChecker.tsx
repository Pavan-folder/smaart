import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

interface BrandRule {
  id: string;
  type: 'approved' | 'banned' | 'preferred' | 'tone';
  term: string;
  replacement?: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
}

interface BrandComplianceCheckerProps {
  text: string;
  onSuggestion: (suggestion: BrandRule) => void;
}

export function BrandComplianceChecker({ text, onSuggestion }: BrandComplianceCheckerProps) {
  const mockBrandRules: BrandRule[] = [
    {
      id: '1',
      type: 'banned',
      term: 'cheap',
      replacement: 'affordable',
      reason: 'Avoid negative pricing connotations',
      severity: 'high'
    },
    {
      id: '2', 
      type: 'preferred',
      term: 'AI',
      replacement: 'Artificial Intelligence',
      reason: 'Use full term on first mention',
      severity: 'medium'
    },
    {
      id: '3',
      type: 'tone',
      term: 'amazing',
      replacement: 'exceptional',
      reason: 'Maintain professional tone',
      severity: 'low'
    }
  ];

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'low':
        return <Info className="w-4 h-4 text-blue-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'border-red-200 bg-red-50';
      case 'medium':
        return 'border-yellow-200 bg-yellow-50';
      case 'low':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-green-200 bg-green-50';
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Brand Compliance Check</h3>
      
      {mockBrandRules.map((rule) => (
        <div
          key={rule.id}
          className={`p-3 rounded-md border ${getSeverityColor(rule.severity)}`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2">
              {getSeverityIcon(rule.severity)}
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {rule.type === 'banned' && 'Banned Term Detected'}
                  {rule.type === 'preferred' && 'Preferred Term Available'}
                  {rule.type === 'tone' && 'Tone Adjustment'}
                  {rule.type === 'approved' && 'Approved Term'}
                </p>
                <p className="text-xs text-gray-600 mt-1">{rule.reason}</p>
              </div>
            </div>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              rule.severity === 'high' ? 'bg-red-100 text-red-800' :
              rule.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {rule.severity}
            </span>
          </div>

          <div className="mt-2 flex items-center space-x-4 text-sm">
            <span className="text-gray-600">Replace:</span>
            <code className="px-2 py-1 bg-gray-100 text-gray-800 rounded">{rule.term}</code>
            <span className="text-gray-600">with:</span>
            <code className="px-2 py-1 bg-green-100 text-green-800 rounded">{rule.replacement}</code>
          </div>

          <div className="mt-3 flex space-x-2">
            <button 
              onClick={() => onSuggestion(rule)}
              className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Apply Suggestion
            </button>
            <button className="px-3 py-1 text-xs border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
              Ignore
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}