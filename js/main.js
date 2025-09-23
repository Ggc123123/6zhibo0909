/**
 * Markdown to WeChat Formatter
 * Clean, simple tool with Anthropic-inspired design
 */

class MarkdownFormatter {
    constructor() {
        this.initializeElements();
        this.setupEventListeners();
        this.initializeMarkdownParser();
        this.initializeTemplateManager();
        this.initializeCSSInlineEngine();
        this.initializeHighlightJS();
        this.initializeTableEnhancer();
        this.initializeMathFormulaSupport();
        this.setupKeyboardShortcuts();
        this.loadSampleContent();
    }

    initializeElements() {
        this.editor = document.getElementById('markdownEditor');
        this.preview = document.getElementById('markdownPreview');
        this.importBtn = document.getElementById('importBtn');
        this.fileInput = document.getElementById('fileInput');
        this.copyBtn = document.getElementById('copyBtn');
        this.templateSelector = document.getElementById('templateSelector');
        
        // State
        this.isProcessing = false;
        this.currentContent = '';
    }

    setupEventListeners() {
        // Editor input - real-time preview
        this.editor.addEventListener('input', this.debounce(() => {
            this.updatePreview();
        }, 150));

        // Import button
        this.importBtn.addEventListener('click', () => {
            this.fileInput.click();
        });

        // File input
        this.fileInput.addEventListener('change', (e) => {
            this.handleFileImport(e);
        });

        // Copy button
        this.copyBtn.addEventListener('click', () => {
            this.copyFormattedHtml();
        });

        // Drag and drop
        this.setupDragAndDrop();
    }

    initializeMarkdownParser() {
        // Configure marked options
        if (typeof marked !== 'undefined') {
            marked.setOptions({
                breaks: true,
                gfm: true,
                headerIds: false,
                mangle: false,
                sanitize: false,
                sanitizer: null,
                pedantic: false,
                smartLists: true,
                smartypants: false
            });
        }
    }

    initializeTemplateManager() {
        if (typeof TemplateManager !== 'undefined') {
            this.templateManager = new TemplateManager();
            
            // Create and add template selector to DOM
            if (this.templateSelector) {
                const selectorElement = this.templateManager.createTemplateSelector();
                this.templateSelector.appendChild(selectorElement);
                
                // Update UI
                this.templateManager.updateTemplateUI();
            }
        } else {
            console.warn('TemplateManager not loaded');
        }
    }

    initializeCSSInlineEngine() {
        if (typeof CSSInlineEngine !== 'undefined') {
            this.cssInlineEngine = new CSSInlineEngine();
        } else {
            console.warn('CSSInlineEngine not loaded');
        }
    }

    initializeHighlightJS() {
        if (typeof hljs !== 'undefined') {
            // Configure highlight.js
            hljs.configure({
                languages: ['javascript', 'python', 'java', 'cpp', 'c', 'css', 'html', 'json', 'xml', 'sql', 'bash', 'markdown']
            });
            
            console.log('Highlight.js initialized with languages:', ['javascript', 'python', 'java', 'cpp', 'c', 'css', 'html', 'json', 'xml', 'sql', 'bash', 'markdown']);
        } else {
            console.warn('Highlight.js not loaded');
        }
    }

    initializeTableEnhancer() {
        if (typeof TableEnhancer !== 'undefined') {
            this.tableEnhancer = new TableEnhancer();
            console.log('TableEnhancer initialized');
        } else {
            console.warn('TableEnhancer not loaded');
        }
    }

    initializeMathFormulaSupport() {
        if (typeof MathFormulaSupport !== 'undefined') {
            this.mathFormulaSupport = new MathFormulaSupport();
            this.mathFormulaSupport.initialize().then(() => {
                console.log('MathFormulaSupport initialized');
            }).catch(error => {
                console.warn('MathFormulaSupport initialization failed:', error);
            });
        } else {
            console.warn('MathFormulaSupport not loaded');
        }
    }

  setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S: Copy HTML
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.copyFormattedHtml();
            }
            
            // Ctrl/Cmd + O: Import file
            if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
                e.preventDefault();
                this.fileInput.click();
            }
            
            // Ctrl/Cmd + D: Toggle focus between editor and preview
            if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
                e.preventDefault();
                this.toggleFocus();
            }
            
            // Ctrl/Cmd + 1-7: Switch templates
            if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '7') {
                e.preventDefault();
                const templateIndex = parseInt(e.key) - 1;
                const templates = this.templateManager?.getAllTemplates() || [];
                if (templates[templateIndex]) {
                    // This is a bit hacky, but we need to find the template ID
                    const templateMap = {
                        0: 'anthropic',
                        1: 'neizi', 
                        2: 'tech',
                        3: 'minimal',
                        4: 'academic',
                        5: 'news',
                        6: 'blog'
                    };
                    const templateId = templateMap[templateIndex];
                    if (templateId && this.templateManager) {
                        this.templateManager.handleTemplateChange(templateId);
                    }
                }
            }
        });
    }

    setupDragAndDrop() {
        this.editor.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.editor.classList.add('drag-over');
        });

        this.editor.addEventListener('dragleave', () => {
            this.editor.classList.remove('drag-over');
        });

        this.editor.addEventListener('drop', (e) => {
            e.preventDefault();
            this.editor.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFile(files[0]);
            }
        });
    }

    loadSampleContent() {
        const sampleContent = `# Welcome to Markdown Formatter

This is a **clean**, simple tool for converting Markdown to WeChat-ready HTML.

## Features

- **Real-time preview** - See changes as you type
- **File import** - Drag and drop or click to import .md files
- **Clean formatting** - Optimized for WeChat Official Account
- **Copy HTML** - One-click copy with inline styles
- **Math formulas** - Support for LaTeX mathematical expressions

## Typography Examples

### Bold and Italic
This is **bold text** and this is *italic text*. You can also use ***bold italic***.

### Lists
1. First ordered item
2. Second ordered item
3. Third ordered item

- Unordered item one
- Unordered item two  
- Unordered item three

### Code
Inline code: \`console.log('Hello World')\`

Code block:
\`\`\`javascript
function greeting(name) {
    return \`Hello, \${name}!\`;
}
\`\`\`

### Blockquotes
> This is a blockquote. It's useful for highlighting important information or quotes.

### Links
[Visit Anthropic](https://www.anthropic.com)

---

## Mathematical Formulas

### Inline Math
The famous equation $E=mc^2$ shows the relationship between mass and energy.

### Block Math
The quadratic formula is:
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

### More Complex Formms
Euler's identity: $e^{i\\pi} + 1 = 0$

The Gaussian integral:
$$\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}$$

### Greek Letters and Symbols
Common Greek letters: $\\alpha, \\beta, \\gamma, \\delta, \\pi, \\sigma, \\theta, \\lambda$

---

## Keyboard Shortcuts

- \`Ctrl/Cmd + S\`: Copy formatted HTML
- \`Ctrl/Cmd + O\`: Import file
- \`Ctrl/Cmd + D\`: Toggle focus
- \`Ctrl/Cmd + 1-7\`: Switch templates (Anthropic, 内资风, 科技感, 简约风, 学术风, 新闻风, 个人博客)

Start typing or import a Markdown file to begin!`;

        this.editor.value = sampleContent;
        this.updatePreview();
    }

    updatePreview() {
        const markdownText = this.editor.value;
        this.currentContent = markdownText;

        // Clear preview if empty
        if (!markdownText.trim()) {
            this.preview.innerHTML = this.getPlaceholderHtml();
            return;
        }

        try {
            let htmlContent = '';
            
            if (typeof marked !== 'undefined') {
                htmlContent = marked.parse(markdownText);
            } else {
                htmlContent = this.fallbackMarkdownParse(markdownText);
            }

            // Apply syntax highlighting to code blocks
            htmlContent = this.applySyntaxHighlighting(htmlContent);

            // Apply table enhancement if available
            if (this.tableEnhancer) {
                htmlContent = this.tableEnhancer.enhanceTables(htmlContent, {
                    style: 'modern',
                    enableInteractivity: true,
                    enableSearch: false,
                    enablePagination: false,
                    enableExport: false,
                    enableColumnToggle: false,
                    striped: true,
                    bordered: false,
                    hover: true,
                    compact: false
                });
            }

            // Apply math formula processing if available
            if (this.mathFormulaSupport && this.mathFormulaSupport.mathJaxLoaded) {
                htmlContent = this.mathFormulaSupport.processMathFormulas(htmlContent);
            }

            this.preview.innerHTML = htmlContent;
            this.preview.classList.remove('preview-placeholder');
            
            // Render math formulas after DOM update
            if (this.mathFormulaSupport && this.mathFormulaSupport.mathJaxLoaded) {
                setTimeout(() => {
                    this.mathFormulaSupport.renderFormulas(this.preview);
                }, 100);
            }
            
        } catch (error) {
            console.error('Markdown parsing error:', error);
            this.preview.innerHTML = this.getErrorHtml(error.message);
        }
    }

    fallbackMarkdownParse(markdown) {
        // Simple fallback if marked.js is not available
        return markdown
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
            .replace(/\*(.*)\*/gim, '<em>$1</em>')
            .replace(/^\* (.*$)/gim, '<li>$1</li>')
            .replace(/^\d+\. (.*$)/gim, '<li>$1</li>')
            .replace(/\n\n/gim, '</p><p>')
            .replace(/\n/gim, '<br>')
            .replace(/^(.*)$/gim, '<p>$1</p>')
            .replace(/<p><\/p>/g, '')
            .replace(/<p><h([1-6])>/gim, '<h$1>')
            .replace(/<\/h([1-6])><\/p>/gim, '</h$1>')
            .replace(/<p><li>/gim, '<li>')
            .replace(/<\/li><\/p>/gim, '</li>');
    }

    getPlaceholderHtml() {
        return `
            <div class="preview-placeholder">
                <svg class="placeholder-icon" width="48" height="48" viewBox="0 0 48 48" fill="currentColor">
                    <path d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4zm2 30h-4v-4h4v4zm0-8h-4V14h4v12z"/>
                </svg>
                <p>Start typing to see your formatted Markdown here</p>
            </div>
        `;
    }

    getErrorHtml(message) {
        return `
            <div class="preview-placeholder">
                <svg class="placeholder-icon" width="48" height="48" viewBox="0 0 48 48" fill="currentColor">
                    <path d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4zm-2 30h-4v-4h4v4zm-2.34-10.66l-1.41-1.41 2.34-2.34-2.34-2.34 1.41-1.41 3.75 3.75-3.75 3.75z"/>
                </svg>
                <p>Rendering error: ${message}</p>
            </div>
        `;
    }

    applySyntaxHighlighting(htmlContent) {
        if (typeof hljs === 'undefined') {
            return htmlContent;
        }

        // Create a temporary div to parse the HTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlContent;

        // Find all code blocks
        const codeBlocks = tempDiv.querySelectorAll('pre code');
        codeBlocks.forEach((codeBlock) => {
            const preElement = codeBlock.parentElement;
            
            // Get language from class if available
            let language = '';
            const classMatch = codeBlock.className.match(/language-(\w+)/);
            if (classMatch) {
                language = classMatch[1];
            }

            // Remove existing hljs classes
            codeBlock.className = codeBlock.className.replace(/hljs-\w+/g, '').trim();

            try {
                // Apply syntax highlighting
                if (language && hljs.getLanguage(language)) {
                    const result = hljs.highlight(codeBlock.textContent, {
                        language: language,
                        ignoreIllegals: true
                    });
                    codeBlock.innerHTML = result.value;
                    codeBlock.className += ` language-${language}`;
                } else {
                    // Auto-detect language
                    const result = hljs.highlightAuto(codeBlock.textContent);
                    codeBlock.innerHTML = result.value;
                    if (result.language) {
                        codeBlock.className += ` language-${result.language}`;
                    }
                }

                // Add hljs class for styling
                codeBlock.classList.add('hljs');
                
                // Add language label if language is detected
                if (language || (result && result.language)) {
                    const detectedLang = language || result.language;
                    const langLabel = document.createElement('div');
                    langLabel.className = 'code-language';
                    langLabel.textContent = detectedLang.toUpperCase();
                    preElement.style.position = 'relative';
                    preElement.appendChild(langLabel);
                }

                // Add copy button
                const copyBtn = document.createElement('button');
                copyBtn.className = 'code-copy-btn';
                copyBtn.innerHTML = 'Copy';
                copyBtn.onclick = (e) => {
                    e.preventDefault();
                    this.copyCode(codeBlock.textContent, copyBtn);
                };
                preElement.style.position = 'relative';
                preElement.appendChild(copyBtn);

            } catch (error) {
                console.warn('Syntax highlighting error:', error);
                // Keep original code if highlighting fails
                codeBlock.classList.add('hljs');
            }
        });

        return tempDiv.innerHTML;
    }

    copyCode(codeText, button) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(codeText).then(() => {
                const originalText = button.innerHTML;
                button.innerHTML = 'Copied!';
                button.style.background = '#10b981';
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.style.background = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy code:', err);
                this.showMessage('Failed to copy code', 'error');
            });
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = codeText;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();

            try {
                document.execCommand('copy');
                const originalText = button.innerHTML;
                button.innerHTML = 'Copied!';
                button.style.background = '#10b981';
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.style.background = '';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy code:', err);
                this.showMessage('Failed to copy code', 'error');
            }

            document.body.removeChild(textArea);
        }
    }

    handleFileImport(event) {
        const file = event.target.files[0];
        if (file) {
            this.handleFile(file);
        }
    }

    handleFile(file) {
        // Validate file type
        const validTypes = ['.md', '.markdown', 'text/markdown'];
        const isValidFile = validTypes.some(type => 
            file.name.toLowerCase().endsWith(type) || 
            file.type === 'text/markdown' || 
            file.type === 'text/plain'
        );

        if (!isValidFile) {
            this.showMessage('Please select a Markdown file (.md or .markdown)', 'error');
            return;
        }

        // Check file size (limit to 1MB)
        if (file.size > 1024 * 1024) {
            this.showMessage('File size must be less than 1MB', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                this.editor.value = e.target.result;
                this.updatePreview();
                this.showMessage(`File "${file.name}" imported successfully`, 'success');
                
                // Clear file input
                this.fileInput.value = '';
                
            } catch (error) {
                this.showMessage('Error reading file', 'error');
                console.error('File reading error:', error);
            }
        };

        reader.onerror = () => {
            this.showMessage('Error reading file', 'error');
        };

        reader.readAsText(file, 'UTF-8');
    }

    async copyFormattedHtml() {
        if (this.isProcessing) return;
        
        this.isProcessing = true;
        this.copyBtn.disabled = true;
        this.copyBtn.innerHTML = `
            <svg class="icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M11 2a1 1 0 011 1v2a1 1 0 11-2 0V3H3v10h2a1 1 0 110 2H3a2 2 0 01-2-2V3a2 2 0 012-2h8z"/>
                <path d="M6 7a2 2 0 012-2h5a2 2 0 012 2v7a2 2 0 01-2 2H8a2 2 0 01-2-2V7z"/>
            </svg>
            Copying...
        `;

        try {
            // Get HTML content
            let htmlContent = this.preview.innerHTML;
            
            console.log('📋 [DEBUG] Original HTML content:', htmlContent.substring(0, 200) + '...');
            
            if (!htmlContent || this.preview.querySelector('.preview-placeholder')) {
                this.showMessage('No content to copy', 'warning');
                return;
            }

            // Apply template styles if available
            if (this.templateManager) {
                htmlContent = await this.templateManager.applyTemplateStyles(htmlContent);
            }

            // Apply table enhancement for copied content (with full features)
            if (this.tableEnhancer) {
                htmlContent = this.tableEnhancer.enhanceTables(htmlContent, {
                    style: 'modern',
                    enableInteractivity: true,
                    enableSearch: true,
                    enablePagination: true,
                    enableExport: true,
                    enableColumnToggle: true,
                    striped: true,
                    bordered: false,
                    hover: true,
                    compact: false
                });
            }

            // Apply math formula processing for copied content
            if (this.mathFormulaSupport && this.mathFormulaSupport.mathJaxLoaded) {
                htmlContent = this.mathFormulaSupport.processMathFormulas(htmlContent);
            }

            // Apply inline styles for WeChat compatibility
            let styledHtml = htmlContent;
            if (this.cssInlineEngine) {
                console.log('📋 [DEBUG] CSS Inline Engine available');
                
                try {
                    // Get current template CSS
                    let templateCSS = '';
                    if (this.templateManager) {
                        const currentTemplate = this.templateManager.getCurrentTemplate();
                        console.log('📋 [DEBUG] Current template:', currentTemplate);
                        if (currentTemplate && currentTemplate.cssUrl) {
                            // Load CSS from file or get inline CSS
                            templateCSS = this.getTemplateCSS(currentTemplate.cssUrl);
                            console.log('📋 [DEBUG] Template CSS length:', templateCSS.length);
                        }
                    }
                    
                    // Also include main CSS styles
                    const mainCSS = this.getMainCSS();
                    const allCSS = mainCSS + templateCSS;
                    console.log('📋 [DEBUG] Total CSS length:', allCSS.length);
                    
                    // Test with simplified CSS first - use direct selectors instead of descendant selectors
                    const simpleCSS = `
                        .markdown-preview { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        h1 { color: #ff0000 !important; font-size: 28px !important; font-weight: bold !important; border: 2px solid #ff0000 !important; }
                        h2 { color: #00ff00 !important; font-size: 24px !important; font-weight: bold !important; border: 2px solid #00ff00 !important; }
                        h3 { color: #0000ff !important; font-size: 20px !important; font-weight: bold !important; border: 2px solid #0000ff !important; }
                        p { color: #333333 !important; margin-bottom: 1em !important; font-size: 16px !important; }
                        strong { color: #ff6600 !important; font-weight: bold !important; background-color: yellow !important; }
                        em { color: #9900ff !important; font-style: italic !important; text-decoration: underline !important; }
                    `;
                    
                    console.log('📋 [DEBUG] CSS to apply:', simpleCSS);
                    // Wrap HTML in markdown-preview container before processing
                    const wrappedHtml = `<div class="markdown-preview">${htmlContent}</div>`;
                    console.log('🔄 [DEBUG] *** NEW VERSION - Wrapped HTML:', wrappedHtml.substring(0, 200) + '...');
                    
                    styledHtml = this.cssInlineEngine.processHTMLString(wrappedHtml, simpleCSS);
                    console.log('📋 [DEBUG] Styled HTML result:', styledHtml.substring(0, 500) + '...');
                    console.log('📋 [DEBUG] Checking if styles applied...');
                    
                    // Check if styles were applied by looking for style attributes
                    if (styledHtml.includes('style=')) {
                        console.log('✅ [DEBUG] Styles were applied!');
                    } else {
                        console.log('❌ [DEBUG] No styles were applied!');
                    }
                } catch (cssError) {
                    console.error('📋 [DEBUG] CSS processing error:', cssError);
                    // If CSS processing fails, use original HTML
                    styledHtml = htmlContent;
                }
            } else {
                console.log('📋 [DEBUG] CSS Inline Engine NOT available - using original HTML');
                styledHtml = htmlContent;
            }

            // Copy to clipboard - use direct approach
            console.log('📋 [DEBUG] Attempting to copy to clipboard...');
            console.log('📋 [DEBUG] HTML Blob size:', new Blob([styledHtml], { type: 'text/html' }).size);
            console.log('📋 [DEBUG] Plain text Blob size:', new Blob([this.extractTextContent(htmlContent)], { type: 'text/plain' }).size);
            console.log('📋 [DEBUG] Styled HTML preview:', styledHtml.substring(0, 500) + '...');
            
            let copySuccess = false;
            let methodUsed = '';
            
            // Method 1: Enhanced execCommand approach (most reliable for WeChat)
            try {
                console.log('📋 [DEBUG] Method 1: Enhanced execCommand approach...');
                
                // Create a properly styled content div
                const contentDiv = document.createElement('div');
                contentDiv.contentEditable = true;
                contentDiv.style.position = 'fixed';
                contentDiv.style.left = '-999999px';
                contentDiv.style.top = '-999999px';
                contentDiv.style.width = '1000px';
                contentDiv.style.height = '1000px';
                contentDiv.style.overflow = 'hidden';
                contentDiv.style.background = 'white';
                contentDiv.style.padding = '20px';
                contentDiv.style.fontFamily = 'Arial, sans-serif';
                contentDiv.style.fontSize = '16px';
                contentDiv.style.lineHeight = '1.6';
                contentDiv.style.color = '#333';
                
                // Insert the styled HTML
                contentDiv.innerHTML = styledHtml;
                document.body.appendChild(contentDiv);
                
                // Force a reflow to ensure proper rendering
                contentDiv.offsetHeight;
                
                // Select content with enhanced approach
                const range = document.createRange();
                range.selectNodeContents(contentDiv);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                
                // Focus and try multiple copy attempts
                contentDiv.focus();
                let successful = false;
                
                for (let i = 0; i < 3; i++) {
                    try {
                        successful = document.execCommand('copy');
                        if (successful) break;
                        await new Promise(resolve => setTimeout(resolve, 100));
                    } catch (e) {
                        console.warn(`📋 [DEBUG] Copy attempt ${i + 1} failed:`, e);
                    }
                }
                
                // Clean up
                document.body.removeChild(contentDiv);
                selection.removeAllRanges();
                
                if (successful) {
                    console.log('📋 [DEBUG] ✅ Enhanced execCommand successful');
                    copySuccess = true;
                    methodUsed = 'execCommand-enhanced';
                } else {
                    throw new Error('Enhanced execCommand failed');
                }
            } catch (error) {
                console.warn('📋 [DEBUG] Method 1 failed:', error.message);
                
                // Method 2: Enhanced ClipboardItem API
                try {
                    console.log('📋 [DEBUG] Method 2: Enhanced ClipboardItem API...');
                    
                    // Create a complete HTML document for better compatibility
                    const fullHtmlDocument = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { 
            font-family: Arial, sans-serif; 
            margin: 0; 
            padding: 20px; 
            font-size: 16px;
            line-height: 1.6;
            color: #333;
            background: white;
        }
        .markdown-preview {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }
    </style>
</head>
<body>
    <div class="markdown-preview">
        ${styledHtml}
    </div>
</body>
</html>`;
                    
                    const htmlBlob = new Blob([fullHtmlDocument], { type: 'text/html;charset=utf-8' });
                    const textBlob = new Blob([this.extractTextContent(htmlContent)], { type: 'text/plain;charset=utf-8' });
                    
                    const clipboardItem = new ClipboardItem({
                        'text/html': htmlBlob,
                        'text/plain': textBlob
                    });
                    
                    await navigator.clipboard.write([clipboardItem]);
                    console.log('📋 [DEBUG] ✅ Enhanced ClipboardItem API successful');
                    copySuccess = true;
                    methodUsed = 'ClipboardItem-enhanced';
                } catch (apiError) {
                    console.warn('📋 [DEBUG] Method 2 failed:', apiError.message);
                    
                    // Method 3: Multiple fallback approaches
                    try {
                        console.log('📋 [DEBUG] Method 3: Multiple fallback approaches...');
                        
                        // Try different element types
                        const elements = [
                            { tag: 'textarea', value: styledHtml },
                            { tag: 'input', value: styledHtml, type: 'text' }
                        ];
                        
                        let fallbackSuccessful = false;
                        for (const element of elements) {
                            try {
                                const el = document.createElement(element.tag);
                                if (element.type) el.type = element.type;
                                el.value = element.value;
                                el.style.position = 'fixed';
                                el.style.left = '-999999px';
                                el.style.top = '-999999px';
                                document.body.appendChild(el);
                                el.select();
                                if (element.tag === 'input') {
                                    el.setSelectionRange(0, 99999);
                                }
                                
                                const success = document.execCommand('copy');
                                document.body.removeChild(el);
                                
                                if (success) {
                                    console.log(`📋 [DEBUG] ✅ ${element.tag} fallback successful`);
                                    fallbackSuccessful = true;
                                    methodUsed = `${element.tag}-fallback`;
                                    break;
                                }
                            } catch (e) {
                                console.warn(`📋 [DEBUG] ${element.tag} fallback failed:`, e);
                            }
                        }
                        
                        if (fallbackSuccessful) {
                            copySuccess = true;
                        } else {
                            throw new Error('All fallback methods failed');
                        }
                    } catch (fallbackError) {
                        console.error('📋 [DEBUG] All methods failed:', fallbackError);
                        
                        // Last resort: plain text with detailed guidance
                        try {
                            console.log('📋 [DEBUG] Last resort: plain text...');
                            const plainText = this.extractTextContent(htmlContent);
                            await navigator.clipboard.writeText(plainText);
                            this.showMessage('Only text copied. HTML may not be supported in your browser.', 'warning');
                            return;
                        } catch (lastError) {
                            this.showMessage('Failed to copy to clipboard', 'error');
                            return;
                        }
                    }
                }
            }

            if (copySuccess) {
                console.log(`📋 [DEBUG] ✅ Copy successful using method: ${methodUsed}`);
                this.showMessage(`HTML copied to clipboard! (${methodUsed})`, 'success');
                
                // Show the copied HTML in console for verification
                console.log('📋 [DEBUG] Copied HTML content:', styledHtml);
                console.log('📋 [DEBUG] Expected paste result (first 200 chars):', styledHtml.substring(0, 200));
                
                // Also provide manual copy option as backup
                this.showManualCopyOption(styledHtml);
            }
            
        } finally {
            this.isProcessing = false;
            this.copyBtn.disabled = false;
            this.copyBtn.innerHTML = `
                <svg class="icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 2a2 2 0 00-2 2v8a2 2 0 002 2h2a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8zm6 4a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"/>
                </svg>
                Copy HTML
            `;
        }
    }

    applyInlineStyles(html) {
        // Create a temporary DOM element to process HTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;

        // Define inline styles for WeChat compatibility
        const styles = {
            'h1': 'font-size: 24px; font-weight: 600; margin: 24px 0 16px 0; color: #1a1a1a; line-height: 1.25; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px;',
            'h2': 'font-size: 20px; font-weight: 600; margin: 20px 0 12px 0; color: #1a1a1a; line-height: 1.25; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px;',
            'h3': 'font-size: 18px; font-weight: 600; margin: 16px 0 8px 0; color: #1a1a1a; line-height: 1.25;',
            'h4': 'font-size: 16px; font-weight: 600; margin: 16px 0 8px 0; color: #1a1a1a; line-height: 1.25;',
            'p': 'font-size: 16px; margin: 16px 0; color: #1a1a1a; line-height: 1.75;',
            'ul': 'font-size: 16px; margin: 16px 0; padding-left: 24px; color: #1a1a1a; line-height: 1.75;',
            'ol': 'font-size: 16px; margin: 16px 0; padding-left: 24px; color: #1a1a1a; line-height: 1.75;',
            'li': 'font-size: 16px; margin: 8px 0; color: #1a1a1a; line-height: 1.75;',
            'blockquote': 'font-size: 16px; margin: 16px 0; padding: 16px 24px; border-left: 4px solid #d1d5db; color: #4b5563; background-color: #f9fafb; line-height: 1.75;',
            'code': 'font-size: 12px; background-color: #f3f4f6; color: #1a1a1a; padding: 2px 6px; border-radius: 4px; font-family: Monaco, Menlo, Ubuntu Mono, monospace;',
            'pre': 'font-size: 14px; background-color: #f3f4f6; color: #1a1a1a; padding: 16px; border-radius: 8px; overflow-x: auto; margin: 16px 0; border: 1px solid #e5e7eb; line-height: 1.5;',
            'strong': 'font-weight: 600; color: #1a1a1a;',
            'em': 'font-style: italic; color: #1a1a1a;',
            'a': 'color: #0066cc; text-decoration: none; font-size: 16px;',
            'table': 'width: 100%; border-collapse: collapse; margin: 16px 0; border: 1px solid #e5e7eb; font-size: 16px;',
            'th': 'background-color: #f9fafb; padding: 8px 16px; text-align: left; border-bottom: 1px solid #e5e7eb; font-weight: 600; color: #1a1a1a; font-size: 14px;',
            'td': 'padding: 8px 16px; border-bottom: 1px solid #e5e7eb; color: #1a1a1a; font-size: 14px;'
        };

        // Apply styles to elements
        Object.keys(styles).forEach(tagName => {
            const elements = tempDiv.getElementsByTagName(tagName);
            for (let element of elements) {
                const existingStyle = element.getAttribute('style') || '';
                element.setAttribute('style', existingStyle + styles[tagName]);
            }
        });

        return tempDiv.innerHTML;
    }

    extractTextContent(html) {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        return tempDiv.textContent || tempDiv.innerText || '';
    }

    showManualCopyOption(htmlContent) {
        // Create a modal or panel to show HTML content for manual copying
        const existingPanel = document.getElementById('manual-copy-panel');
        if (existingPanel) {
            existingPanel.remove();
        }

        const panel = document.createElement('div');
        panel.id = 'manual-copy-panel';
        panel.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80%;
            max-width: 600px;
            max-height: 70vh;
            background: white;
            border: 2px solid #007bff;
            border-radius: 8px;
            padding: 20px;
            z-index: 10000;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            font-family: monospace;
            font-size: 12px;
        `;

        panel.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <h3 style="margin: 0; color: #333;">Manual Copy Option</h3>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    Close
                </button>
            </div>
            <p style="margin: 0 0 10px 0; color: #666; font-family: Arial;">
                If automatic copying doesn't work, you can manually copy the HTML below:
            </p>
            <textarea readonly style="width: 100%; height: 300px; border: 1px solid #ccc; border-radius: 4px; padding: 10px; font-family: monospace; font-size: 11px; resize: vertical;"
                      onclick="this.select()">${htmlContent}</textarea>
            <div style="margin-top: 10px; text-align: center;">
                <button onclick="document.getElementById('manual-copy-panel').querySelector('textarea').select(); document.execCommand('copy'); alert('HTML copied to clipboard!');" 
                        style="background: #28a745; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-right: 10px;">
                    Copy HTML
                </button>
                <button onclick="document.getElementById('manual-copy-panel').remove()" 
                        style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
                    Close
                </button>
            </div>
        `;

        document.body.appendChild(panel);
    }

    getTemplateCSS(cssUrl) {
        try {
            // Try to get CSS from loaded link elements
            const linkElement = document.querySelector(`link[href="${cssUrl}"]`);
            if (linkElement) {
                // Return a simplified version of the theme styles
                return this.generateThemeStyles(this.templateManager?.currentTemplate || 'anthropic');
            }
            
            // Fallback: generate theme styles based on template ID
            return this.generateThemeStyles(this.templateManager?.currentTemplate || 'anthropic');
        } catch (error) {
            console.warn('Failed to get template CSS:', error);
            return '';
        }
    }

    getMainCSS() {
        // Return essential inline styles for WeChat compatibility
        return `
            .markdown-preview { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif; line-height: 1.6; color: #333; max-width: 100%; }
            .markdown-preview h1, .markdown-preview h2, .markdown-preview h3, .markdown-preview h4, .markdown-preview h5, .markdown-preview h6 { 
                margin-top: 1.5em; margin-bottom: 0.5em; font-weight: 600; line-height: 1.4; 
            }
            .markdown-preview h1 { font-size: 2em; border-bottom: 2px solid #e1e4e8; padding-bottom: 0.3em; }
            .markdown-preview h2 { font-size: 1.5em; border-bottom: 1px solid #e1e4e8; padding-bottom: 0.3em; }
            .markdown-preview h3 { font-size: 1.25em; }
            .markdown-preview h4 { font-size: 1em; }
            .markdown-preview p { margin-bottom: 1em; }
            .markdown-preview ul, .markdown-preview ol { margin-bottom: 1em; padding-left: 2em; }
            .markdown-preview li { margin-bottom: 0.25em; }
            .markdown-preview blockquote { 
                margin: 1em 0; padding: 0 1em; border-left: 4px solid #dfe2e5; color: #6a737d; 
            }
            .markdown-preview code { 
                background-color: #f6f8fa; padding: 0.2em 0.4em; margin: 0; font-size: 85%; border-radius: 3px; 
                font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; 
            }
            .markdown-preview pre { 
                background-color: #f6f8fa; padding: 16px; overflow: auto; border-radius: 6px; margin-bottom: 1em; 
            }
            .markdown-preview pre code { 
                background-color: transparent; padding: 0; margin: 0; font-size: 100%; 
            }
            .markdown-preview table { 
                border-collapse: collapse; width: 100%; margin-bottom: 1em; 
            }
            .markdown-preview th, .markdown-preview td { 
                border: 1px solid #dfe2e5; padding: 6px 13px; text-align: left; 
            }
            .markdown-preview th { 
                background-color: #f6f8fa; font-weight: 600; 
            }
            .markdown-preview tr:nth-child(even) { 
                background-color: #f8f9fa; 
            }
            .markdown-preview a { color: #0366d6; text-decoration: none; }
            .markdown-preview a:hover { text-decoration: underline; }
            .markdown-preview strong { font-weight: 600; }
            .markdown-preview em { font-style: italic; }
            .markdown-preview hr { 
                height: 0.25em; padding: 0; margin: 24px 0; background-color: #e1e4e8; border: 0; 
            }
            .markdown-preview img { max-width: 100%; height: auto; }
        `;
    }

    generateThemeStyles(templateId) {
        const themeStyles = {
            'anthropic': `
                .theme-anthropic { color: #333; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
                .theme-anthropic h1 { color: #111827; border-bottom-color: #e5e7eb; }
                .theme-anthropic h2 { color: #111827; border-bottom-color: #e5e7eb; }
                .theme-anthropic a { color: #3b82f6; }
                .theme-anthropic code { background-color: #f3f4f6; }
                .theme-anthropic pre { background-color: #f3f4f6; }
            `,
            'neizi': `
                .theme-neizi { color: #263238; font-family: 'PingFang SC', 'Microsoft YaHei', serif; }
                .theme-neizi h1 { color: #1a237e; border-bottom-color: #c5cae9; }
                .theme-neizi h2 { color: #1a237e; border-bottom-color: #c5cae9; }
                .theme-neizi a { color: #3949ab; }
                .theme-neizi code { background-color: #e8eaf6; }
                .theme-neizi pre { background-color: #e8eaf6; }
            `,
            'tech': `
                .theme-tech { color: #e2e8f0; font-family: 'SFMono-Regular', Consolas, monospace; }
                .theme-tech h1 { color: #60a5fa; border-bottom-color: #1e40af; }
                .theme-tech h2 { color: #60a5fa; border-bottom-color: #1e40af; }
                .theme-tech a { color: #fbbf24; }
                .theme-tech code { background-color: #1e293b; color: #fbbf24; }
                .theme-tech pre { background-color: #1e293b; color: #e2e8f0; }
            `,
            'academic': `
                .theme-academic { color: #333; font-family: 'Times New Roman', serif; }
                .theme-academic h1 { color: #1a1a1a; border-bottom-color: #666; }
                .theme-academic h2 { color: #1a1a1a; border-bottom-color: #666; }
                .theme-academic a { color: #0066cc; }
                .theme-academic code { background-color: #f5f5f5; }
                .theme-academic pre { background-color: #f5f5f5; }
            `
        };
        
        return themeStyles[templateId] || themeStyles['anthropic'];
    }

    toggleFocus() {
        if (document.activeElement === this.editor) {
            this.preview.focus();
        } else {
            this.editor.focus();
        }
    }

    showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message-toast');
        existingMessages.forEach(msg => msg.remove());

        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `message-toast message-${type}`;
        messageEl.textContent = message;

        // Add message styles if not exists
        if (!document.getElementById('message-styles')) {
            const styleEl = document.createElement('style');
            styleEl.id = 'message-styles';
            styleEl.textContent = `
                .message-toast {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 12px 20px;
                    border-radius: 8px;
                    font-size: 14px;
                    font-weight: 500;
                    z-index: 10000;
                    max-width: 300px;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                    animation: slideIn 0.3s ease-out;
                    font-family: var(--font-family);
                }
                
                .message-success {
                    background-color: #10b981;
                    color: white;
                }
                
                .message-error {
                    background-color: #ef4444;
                    color: white;
                }
                
                .message-warning {
                    background-color: #f59e0b;
                    color: white;
                }
                
                .message-info {
                    background-color: #3b82f6;
                    color: white;
                }
                
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(styleEl);
        }

        document.body.appendChild(messageEl);

        // Auto remove after 3 seconds
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }

    // Utility functions
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.markdownFormatter = new MarkdownFormatter();
    
    // Log initialization
    console.log('Markdown Formatter initialized with Anthropic-inspired design');
});

// Error handling for uncaught errors
window.addEventListener('error', (e) => {
    console.error('Main.js Global error:', e.error);
    console.error('Main.js Error details:', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno,
        colno: e.colno,
        stack: e.error?.stack
    });
    
    // TEMPORARY: Disable error message display to identify source
    console.log('MAIN.JS ERROR: Would show message - but disabled for debugging');
    
    // Show user-friendly error message
    // if (window.markdownFormatter && typeof window.markdownFormatter.showMessage === 'function') {
    //     window.markdownFormatter.showMessage('An error occurred. Please refresh the page.', 'error');
    // } else {
    //     // Fallback to alert
    //     console.error('Application error occurred. Please refresh the page.');
    // }
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Main.js Unhandled promise rejection:', e.reason);
    console.error('Main.js Promise rejection details:', {
        reason: e.reason,
        type: typeof e.reason,
        stack: e.reason?.stack
    });
    
    // TEMPORARY: Disable error message display to identify source
    console.log('MAIN.JS PROMISE REJECTION: Would show message - but disabled for debugging');
    
    // if (window.markdownFormatter && typeof window.markdownFormatter.showMessage === 'function') {
    //     window.markdownFormatter.showMessage('An error occurred. Please try again.', 'error');
    // } else {
    //     // Fallback to console
    //     console.error('Promise rejection occurred. Please try again.');
    // }
});