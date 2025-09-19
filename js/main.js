/**
 * Markdown to WeChat Formatter
 * Clean, simple tool with Anthropic-inspired design
 */

class MarkdownFormatter {
    constructor() {
        this.initializeElements();
        this.setupEventListeners();
        this.initializeMarkdownParser();
        this.setupKeyboardShortcuts();
        this.loadSampleContent();
    }

    initializeElements() {
        this.editor = document.getElementById('markdownEditor');
        this.preview = document.getElementById('markdownPreview');
        this.importBtn = document.getElementById('importBtn');
        this.fileInput = document.getElementById('fileInput');
        this.copyBtn = document.getElementById('copyBtn');
        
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

## Keyboard Shortcuts

- \`Ctrl/Cmd + S\`: Copy formatted HTML
- \`Ctrl/Cmd + O\`: Import file
- \`Ctrl/Cmd + D\`: Toggle focus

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

            this.preview.innerHTML = htmlContent;
            this.preview.classList.remove('preview-placeholder');
            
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
            const htmlContent = this.preview.innerHTML;
            
            if (!htmlContent || this.preview.querySelector('.preview-placeholder')) {
                this.showMessage('No content to copy', 'warning');
                return;
            }

            // Apply inline styles for WeChat compatibility
            const styledHtml = this.applyInlineStyles(htmlContent);
            
            // Copy to clipboard
            await navigator.clipboard.write([
                new ClipboardItem({
                    'text/html': new Blob([styledHtml], { type: 'text/html' }),
                    'text/plain': new Blob([this.extractTextContent(htmlContent)], { type: 'text/plain' })
                })
            ]);

            this.showMessage('HTML copied to clipboard!', 'success');
            
        } catch (error) {
            console.error('Copy error:', error);
            
            // Fallback: copy as plain text
            try {
                const plainText = this.extractTextContent(this.preview.innerHTML);
                await navigator.clipboard.writeText(plainText);
                this.showMessage('Text copied to clipboard (HTML formatting unavailable)', 'success');
            } catch (fallbackError) {
                this.showMessage('Failed to copy to clipboard', 'error');
                console.error('Fallback copy error:', fallbackError);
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
    console.error('Global error:', e.error);
    
    // Show user-friendly error message
    if (window.markdownFormatter) {
        window.markdownFormatter.showMessage('An error occurred. Please refresh the page.', 'error');
    }
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    
    if (window.markdownFormatter) {
        window.markdownFormatter.showMessage('An error occurred. Please try again.', 'error');
    }
});