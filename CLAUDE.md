# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Markdown to WeChat Official Account Formatting Tool** - a pure frontend, no-backend, disposable tool that converts Markdown documents to inline-styled HTML for WeChat Official Account publishing.

### Core Purpose
- Input: Markdown text (paste/upload .md files)
- Processing: Convert Markdown to HTML with CSS styles inlined
- Output: Copy-ready HTML for direct paste into WeChat editor
- Key Feature: Multiple predefined style templates (内资风, 科技感, etc.)

### Technical Architecture
- **Pure Frontend**: No backend, no registration, no data storage
- **Single Page Application**: Simple, responsive interface
- **Markdown Processing**: Client-side Markdown to HTML conversion
- **CSS Inlining**: Automatic conversion of CSS styles to inline attributes
- **Template System**: Predefined CSS themes for different formatting styles

## Development Commands

Since this is a new project, common development commands will be:
- `npm start` or `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run code linting
- `npm test` - Run tests (if implemented)

## Key Technical Components

### 1. Markdown Parser
- Use marked.js or similar for Markdown to HTML conversion
- Support images, flowcharts, math formulas, basic elements

### 2. CSS Inlining Engine
- Convert external CSS to inline styles
- Handle CSS specificity and inheritance
- Ensure WeChat editor compatibility

### 3. Template System
- Multiple predefined CSS themes
- Template switching mechanism
- Style isolation and management

### 4. File Handling
- .md file upload/paste support
- File reading and parsing
- Error handling for invalid files

### 5. Copy to Clipboard
- One-click HTML copy functionality
- Clipboard API integration
- User feedback on copy success

## Development Guidelines

### Privacy First
- No user data collection or storage
- All processing happens client-side
- No external API calls except CDN libraries

### WeChat Compatibility
- Test output in WeChat Official Account editor
- Handle WeChat's CSS restrictions
- Ensure mobile responsiveness

### Performance Considerations
- Fast Markdown parsing for large documents
- Efficient CSS inlining algorithm
- Minimal external dependencies

### User Experience
- Simple, intuitive interface
- Real-time preview capability
- Clear error messages and feedback

## File Structure (To be implemented)
```
/
├── index.html          # Main HTML page
├── css/
│   ├── main.css        # Application styles
│   └── themes/         # Predefined style templates
├── js/
│   ├── main.js         # Main application logic
│   ├── parser.js       # Markdown parsing
│   └── inliner.js      # CSS inlining engine
├── package.json        # Dependencies and scripts
└── README.md           # Project documentation
```

## Third-Party Libraries (Recommended)
- **marked.js** - Markdown parsing
- **juice** or similar - CSS inlining
- **highlight.js** - Code syntax highlighting
- **mermaid** - Diagram support (optional)

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers for WeChat integration
- Clipboard API support
- File API support for .md uploads

## Security Considerations
- Sanitize HTML output to prevent XSS
- Validate file uploads
- Use secure CDNs for external libraries