import React, { useState } from 'react';
import { FileText, Link2, Table, Mail, Hash, ChevronDown, ChevronRight } from 'lucide-react';

interface ContentField {
  id: string;
  name: string;
  type: 'rich_text' | 'link' | 'table' | 'metadata' | 'reference' | 'custom';
  path: string;
  matches: number;
  nested?: ContentField[];
}

interface DeepContentScannerProps {
  fields: ContentField[];
  onFieldToggle: (fieldId: string) => void;
  selectedFields: string[];
}

export function DeepContentScanner({ fields, onFieldToggle, selectedFields }: DeepContentScannerProps) {
  const [expandedFields, setExpandedFields] = useState<string[]>([]);

  const getFieldIcon = (type: string) => {
    switch (type) {
      case 'rich_text':
        return <FileText className="w-4 h-4 text-blue-500" />;
      case 'link':
        return <Link2 className="w-4 h-4 text-green-500" />;
      case 'table':
        return <Table className="w-4 h-4 text-purple-500" />;
      case 'metadata':
        return <Hash className="w-4 h-4 text-orange-500" />;
      case 'reference':
        return <Link2 className="w-4 h-4 text-teal-500" />;
      case 'custom':
        return <Hash className="w-4 h-4 text-gray-500" />;
      default:
        return <FileText className="w-4 h-4 text-gray-400" />;
    }
  };

  const toggleExpanded = (fieldId: string) => {
    setExpandedFields(prev => 
      prev.includes(fieldId) 
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const renderField = (field: ContentField, depth = 0) => {
    const isExpanded = expandedFields.includes(field.id);
    const isSelected = selectedFields.includes(field.id);
    const hasNested = field.nested && field.nested.length > 0;

    return (
      <div key={field.id} className="space-y-1">
        <div 
          className={`flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
          }`}
          style={{ marginLeft: `${depth * 16}px` }}
          onClick={() => onFieldToggle(field.id)}
        >
          <div className="flex items-center space-x-2">
            {hasNested && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpanded(field.id);
                }}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-gray-500" />
                )}
              </button>
            )}
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onFieldToggle(field.id)}
              onClick={(e) => e.stopPropagation()}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            {getFieldIcon(field.type)}
            <span className="text-sm font-medium text-gray-900">{field.name}</span>
            <span className="text-xs text-gray-500">({field.type.replace('_', ' ')})</span>
          </div>
          
          <div className="flex items-center space-x-2">
            {field.matches > 0 && (
              <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded-full">
                {field.matches} matches
              </span>
            )}
            <span className="text-xs text-gray-400">{field.path}</span>
          </div>
        </div>

        {hasNested && isExpanded && (
          <div className="ml-4">
            {field.nested!.map(nestedField => renderField(nestedField, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Content Fields</h3>
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <span>{selectedFields.length} selected</span>
          <span>•</span>
          <span>{fields.reduce((acc, field) => acc + field.matches, 0)} total matches</span>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-1 border border-gray-200 rounded-lg p-2">
        {fields.map(field => renderField(field))}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 bg-gray-50 p-2 rounded">
        <span>Deep scanning enabled for all field types</span>
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Rich Text</span>
          </span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Links</span>
          </span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span>Tables</span>
          </span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <span>Metadata</span>
          </span>
        </div>
      </div>
    </div>
  );
}