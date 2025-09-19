# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Markdown to WeChat Official Account Formatting Tool** - a pure frontend static website project that converts Markdown documents to inline-styled HTML for WeChat Official Account publishing.

### Core Purpose
- Input: Markdown text (paste/upload .md files)
- Processing: Convert Markdown to HTML with CSS styles inlined
- Output: Copy-ready HTML for direct paste into WeChat editor
- Key Feature: Multiple predefined style templates (内资风, 科技感, etc.)

### Technical Architecture
- **Pure Frontend**: No backend, no registration, no data storage
- **Static Website**: Single HTML file with embedded CSS and JavaScript
- **Markdown Processing**: Client-side Markdown to HTML conversion using marked.js
- **CSS Inlining**: Automatic conversion of CSS styles to inline attributes for WeChat compatibility
- **Template System**: Predefined CSS themes for different formatting styles

## Development Commands

### Testing and Development
- `python3 -m http.server 8000` - Start local HTTP server on port 8000 for testing
- Open browser to `http://localhost:8000` to access the application

### File Structure
```
/
├── index.html          # Main HTML page with embedded application
├── css/
│   └── main.css        # Application styles with Anthropic-inspired design
├── js/
│   └── main.js         # Main application logic with MarkdownFormatter class
└── docs/
    └── technical-specification.md  # Detailed technical documentation
```

## Key Technical Components

### 1. Main Application (js/main.js)
- **MarkdownFormatter Class**: Core application logic
- **Real-time Preview**: Debounced input handling for live preview updates
- **File Import**: Drag & drop and click-to-upload .md file support
- **Clipboard Copy**: HTML and plain text copy with fallback mechanisms
- **Keyboard Shortcuts**: Ctrl+S (copy), Ctrl+O (import), Ctrl+D (toggle focus)
- **Error Handling**: Comprehensive error handling with user-friendly messages

### 2. Markdown Processing
- **marked.js Integration**: CDN-hosted marked.js for Markdown parsing
- **Fallback Parser**: Simple regex-based parser if marked.js unavailable
- **WeChat Optimization**: Inline styles applied for WeChat editor compatibility
- **Content Validation**: File type and size validation (1MB limit)

### 3. CSS Inlining Engine
- **applyInlineStyles()**: Converts CSS styles to inline style attributes
- **WeChat Compatibility**: Styles optimized for WeChat Official Account editor
- **Style Definitions**: Predefined styles for all HTML elements (h1-h4, p, ul, ol, li, blockquote, code, pre, etc.)

### 4. User Interface (css/main.css)
- **Anthropic-Inspired Design**: Clean, modern design system
- **CSS Variables**: Comprehensive design token system
- **Responsive Layout**: Grid-based layout that adapts to mobile devices
- **Interactive Elements**: Hover states, focus indicators, smooth transitions

## Current Implementation Status

### Completed Features
- ✅ Real-time Markdown preview
- ✅ File import (drag & drop + click)
- ✅ HTML copy with inline styles
- ✅ Keyboard shortcuts
- ✅ Responsive design
- ✅ Error handling and user feedback
- ✅ WeChat-optimized output

### Technical Specifications
- **Framework**: Pure vanilla JavaScript (no frameworks)
- **Dependencies**: marked.js (CDN-only)
- **Styling**: Custom CSS with CSS variables
- **Architecture**: Single-page application with class-based structure
- **Compatibility**: Modern browsers with Clipboard API support

## Development Workflow

### Testing
1. Start local server: `python3 -m http.server 8000`
2. Open `http://localhost:8000` in browser
3. Test Markdown input and preview functionality
4. Verify file import and copy operations
5. Test on mobile devices for responsive behavior

### Code Structure
- **Modular Design**: Clear separation of concerns in MarkdownFormatter class
- **Event-Driven**: Comprehensive event handling for user interactions
- **Error Resilience**: Graceful fallbacks and error recovery
- **Performance**: Debounced input handling and efficient DOM manipulation

## Browser Compatibility
- **Desktop**: Chrome, Firefox, Safari, Edge (modern versions)
- **Mobile**: iOS Safari, Chrome Mobile, Firefox Mobile
- **Required APIs**: Clipboard API, File API, Drag & Drop API
- **Fallback Support**: Basic functionality without modern APIs

## Security Considerations
- **Client-Side Only**: No server communication or data transmission
- **File Validation**: Type and size validation for uploaded files
- **Content Sanitization**: Basic HTML sanitization through marked.js
- **No External Dependencies**: Except for marked.js CDN

## Performance Considerations
- **Lightweight**: Minimal file size and fast loading
- **Efficient Parsing**: Optimized Markdown processing with debouncing
- **Memory Management**: Proper cleanup and event handling
- **CDN Optimization**: External libraries loaded from reliable CDNs
- 每完成task 中的任务时 都更新一下完成进度