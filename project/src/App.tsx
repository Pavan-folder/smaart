import React, { useState } from 'react';
import { Search, Replace, FileText, Link, Mail, Building, CheckCircle, AlertTriangle, Eye, History, Undo2, Redo2 } from 'lucide-react';

interface ReplaceRule {
  id: string;
  find: string;
  replace: string;
  type: 'text' | 'link' | 'entity' | 'brand';
  context?: string;
  confidence?: number;
}

interface ContentEntry {
  id: string;
  title: string;
  contentType: string;
  fields: Record<string, any>;
  changes?: number;
}

function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'preview' | 'history'>('search');
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [replaceMode, setReplaceMode] = useState<'simple' | 'smart' | 'entity'>('smart');
  const [selectedEntries, setSelectedEntries] = useState<string[]>([]);
  const [brandCompliance, setBrandCompliance] = useState(true);
  const [previewChanges, setPreviewChanges] = useState<ReplaceRule[]>([]);

  const mockEntries: ContentEntry[] = [
    {
      id: '1',
      title: 'Product Comparison Guide',
      contentType: 'Article',
      fields: { content: 'Compare Gemini 2.5 Pro features...', links: 2 },
      changes: 3
    },
    {
      id: '2', 
      title: 'Contact Information',
      contentType: 'Page',
      fields: { email: 'contact@alphacompany.com', company: 'Alpha Company' },
      changes: 2
    },
    {
      id: '3',
      title: 'About Us',
      contentType: 'Page', 
      fields: { content: 'Alpha Company was founded...', metadata: 'company info' },
      changes: 1
    }
  ];

  const mockReplaceRules: ReplaceRule[] = [
    {
      id: '1',
      find: 'Gemini 2.5 Pro',
      replace: 'Claude Sonnet',
      type: 'text',
      context: 'AI model comparison',
      confidence: 95
    },
    {
      id: '2', 
      find: 'Alpha Company',
      replace: 'Omega Corporation',
      type: 'entity',
      context: 'Company name',
      confidence: 98
    },
    {
      id: '3',
      find: 'contact@alphacompany.com',
      replace: 'info@omegacorp.com', 
      type: 'entity',
      context: 'Email address',
      confidence: 100
    }
  ];

  const handleSearch = () => {
    setPreviewChanges(mockReplaceRules);
    setActiveTab('preview');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBrandComplianceIcon = (compliant: boolean) => {
    return compliant ? (
      <CheckCircle className="w-4 h-4 text-green-500" />
    ) : (
      <AlertTriangle className="w-4 h-4 text-yellow-500" />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Search className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-semibold text-gray-900">Smart Find & Replace</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
              <Undo2 className="w-4 h-4" />
              <span>Undo</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
              <Redo2 className="w-4 h-4" />
              <span>Redo</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar - Search Controls */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <div className="flex space-x-1 mb-4">
              {[
                { id: 'search', label: 'Search', icon: Search },
                { id: 'preview', label: 'Preview', icon: Eye },
                { id: 'history', label: 'History', icon: History }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {activeTab === 'search' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Find
                  </label>
                  <input
                    type="text"
                    value={findText}
                    onChange={(e) => setFindText(e.target.value)}
                    placeholder="Enter text to find..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Replace with
                  </label>
                  <input
                    type="text"
                    value={replaceText}
                    onChange={(e) => setReplaceText(e.target.value)}
                    placeholder="Enter replacement text..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Replacement Mode
                  </label>
                  <select
                    value={replaceMode}
                    onChange={(e) => setReplaceMode(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="simple">Simple Text Replace</option>
                    <option value="smart">Smart Contextual Replace</option>
                    <option value="entity">Named Entity Replace</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-md">
                  <div className="flex items-center space-x-2">
                    {getBrandComplianceIcon(brandCompliance)}
                    <span className="text-sm font-medium text-gray-700">Brand Compliance</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={brandCompliance}
                      onChange={(e) => setBrandCompliance(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <button
                  onClick={handleSearch}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                  Find & Preview Changes
                </button>
              </div>
            )}
          </div>

          {/* Content Entries */}
          <div className="flex-1 overflow-y-auto p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Content Entries</h3>
            <div className="space-y-2">
              {mockEntries.map((entry) => (
                <div
                  key={entry.id}
                  className={`p-3 rounded-md border-2 transition-all cursor-pointer ${
                    selectedEntries.includes(entry.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSelectedEntries(prev => 
                      prev.includes(entry.id) 
                        ? prev.filter(id => id !== entry.id)
                        : [...prev, entry.id]
                    )
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{entry.title}</span>
                    {entry.changes && (
                      <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded-full">
                        {entry.changes} changes
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{entry.contentType}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-white">
          {activeTab === 'preview' && (
            <>
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Preview Changes</h2>
                <p className="text-sm text-gray-600">Review proposed changes before applying them to your content.</p>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-4">
                  {previewChanges.map((rule) => (
                    <div key={rule.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {rule.type === 'link' && <Link className="w-4 h-4 text-blue-500" />}
                          {rule.type === 'entity' && <Building className="w-4 h-4 text-purple-500" />}
                          {rule.type === 'text' && <FileText className="w-4 h-4 text-gray-500" />}
                          <span className="text-sm font-medium text-gray-900 capitalize">{rule.type} Replacement</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-medium ${getConfidenceColor(rule.confidence || 0)}`}>
                            {rule.confidence}% confidence
                          </span>
                          {getBrandComplianceIcon(brandCompliance)}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-gray-600">Find:</span>
                          <code className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">{rule.find}</code>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-gray-600">Replace:</span>
                          <code className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">{rule.replace}</code>
                        </div>
                        {rule.context && (
                          <div className="flex items-center space-x-2 text-sm">
                            <span className="text-gray-600">Context:</span>
                            <span className="text-gray-800">{rule.context}</span>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex items-center space-x-2">
                        <button className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
                          Apply
                        </button>
                        <button className="px-3 py-1 text-sm bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">
                          Skip
                        </button>
                        <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
                          Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-blue-900">Ready to Apply Changes</h4>
                    <p className="text-sm text-blue-700">3 replacements across 2 content entries</p>
                  </div>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
                    Apply All Changes
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'search' && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-md">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Smart Find & Replace</h3>
                <p className="text-gray-600 mb-6">
                  Enter your search terms and replacement text to get started. Our AI will analyze context and suggest intelligent replacements.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Context-aware</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Link updates</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Entity recognition</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Brand compliance</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <>
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Change History</h2>
                <p className="text-sm text-gray-600">Track all find and replace operations performed on your content.</p>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-3">
                  {[
                    { time: '2 minutes ago', action: 'Replaced "Alpha Company" with "Omega Corporation"', entries: 3, user: 'John Doe' },
                    { time: '1 hour ago', action: 'Updated email addresses from alphacompany.com to omegacorp.com', entries: 5, user: 'Jane Smith' },
                    { time: '3 hours ago', action: 'Contextual replacement: "Gemini 2.5 Pro" → "Claude Sonnet"', entries: 2, user: 'John Doe' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.action}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs text-gray-500">{item.time}</span>
                          <span className="text-xs text-gray-500">{item.entries} entries affected</span>
                          <span className="text-xs text-gray-500">by {item.user}</span>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Revert
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;