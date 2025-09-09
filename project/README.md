# Contentstack Smart Find & Replace App

A sophisticated find and replace tool for Contentstack that provides context-aware replacements, brand compliance checking, and smart link updates.

## Features

- **Contextual Replacement**: AI-powered understanding of content meaning
- **Smart Link Updates**: Automatically updates both display text and URLs
- **Named Entity Recognition**: Finds and replaces companies, emails, etc.
- **Deep Content Coverage**: Scans Rich Text, Tables, nested components, Links, metadata, and custom fields
- **Brand Compliance**: Integration with Brandkit for brand-approved terms
- **Batch Operations**: Process multiple entries simultaneously
- **Change History**: Track all operations with undo/redo functionality

## Setup Instructions

### 1. Environment Configuration

1. Copy `.env.example` to `.env`
2. Fill in your API credentials:
   - Contentstack API key and tokens
   - AI service API key (OpenAI, Claude, etc.)
   - Brandkit API credentials

### 2. Contentstack App Configuration

1. Upload `app-config.json` to your Contentstack app
2. Configure the app permissions and UI locations
3. Deploy the app to your Contentstack organization

### 3. Development

```bash
# Install dependencies
npm install

# Add Contentstack App SDK
npm install @contentstack/app-sdk

# Start development server
npm run dev
```

### 4. Required API Integrations

#### AI Service Setup
- Configure your preferred AI service (OpenAI, Claude, etc.)
- Update `src/services/aiService.ts` with your API endpoints
- Implement proper response parsing for your chosen service

#### Brandkit Integration
- Set up Brandkit API access
- Configure brand rules and guidelines
- Update `src/services/brandkitService.ts` with actual API calls

#### Contentstack SDK
- The app uses `@contentstack/app-sdk` for Contentstack integration
- Ensure proper initialization in `src/services/contentstackService.ts`
- Configure entry and asset permissions

## File Structure

```
src/
├── components/           # React components
│   ├── BrandComplianceChecker.tsx
│   ├── ContextualReplacer.tsx
│   └── DeepContentScanner.tsx
├── services/            # API services
│   ├── contentstackService.ts
│   ├── brandkitService.ts
│   ├── aiService.ts
│   └── linkService.ts
├── hooks/               # Custom React hooks
│   ├── useContentstack.ts
│   └── useSmartReplace.ts
├── utils/               # Utility functions
│   └── contentParser.ts
├── types/               # TypeScript definitions
│   └── index.ts
└── App.tsx             # Main application component
```

## Deployment

### Contentstack Marketplace

1. Build the application: `npm run build`
2. Upload the built files to your hosting service
3. Configure the app in Contentstack Developer Hub
4. Submit for marketplace approval

### Self-Hosted

1. Build the application: `npm run build`
2. Deploy to your preferred hosting service
3. Configure CORS settings for Contentstack domains
4. Update app configuration with your hosted URL

## Usage

1. **Search**: Enter find and replace terms with contextual options
2. **Preview**: Review all proposed changes with confidence scores
3. **Apply**: Execute changes across selected content entries
4. **History**: Track and manage all replacement operations

## API Requirements

- **Contentstack**: Read/write access to entries and assets
- **AI Service**: Text analysis and contextual understanding
- **Brandkit**: Brand guidelines and compliance checking
- **Link Validation**: URL checking and smart link updates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details