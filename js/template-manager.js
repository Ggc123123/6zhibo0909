/**
 * Template Management System
 * Handles multiple style templates for WeChat formatting
 */

class TemplateManager {
    constructor() {
        this.currentTemplate = 'anthropic';
        this.templates = new Map();
        
        // Only create CSSInlineEngine if it's available
        if (typeof CSSInlineEngine !== 'undefined') {
            this.cssInlineEngine = new CSSInlineEngine();
        } else {
            console.warn('CSSInlineEngine not available, template style inlining will be limited');
            this.cssInlineEngine = null;
        }
        
        this.initializeTemplates();
    }

    /**
     * Initialize available templates
     */
    initializeTemplates() {
        this.templates.set('anthropic', {
            name: 'Anthropic',
            description: 'Clean, minimal design with neutral colors',
            cssUrl: null, // Uses main.css by default
            preview: '🎨'
        });

        this.templates.set('neizi', {
            name: '内资风',
            description: 'Professional business style with traditional Chinese aesthetics',
            cssUrl: null, // Uses main.css
            preview: '💼'
        });

        this.templates.set('tech', {
            name: '科技感',
            description: 'Modern tech style with neon effects and dark theme',
            cssUrl: null, // Uses main.css
            preview: '🚀'
        });

        this.templates.set('minimal', {
            name: '简约风',
            description: 'Clean and elegant minimal style with generous spacing',
            cssUrl: null, // Uses main.css
            preview: '✨'
        });

        this.templates.set('academic', {
            name: '学术风',
            description: 'Professional academic paper style with clean typography',
            cssUrl: 'themes/academic.css',
            preview: '🎓'
        });

        this.templates.set('news', {
            name: '新闻风',
            description: 'Modern news/magazine style with attention-grabbing headlines',
            cssUrl: 'themes/news.css',
            preview: '📰'
        });

        this.templates.set('blog', {
            name: '个人博客',
            description: 'Warm, friendly style with personal touches and modern design',
            cssUrl: 'themes/blog.css',
            preview: '📝'
        });
    }

    /**
     * Get all available templates
     */
    getAllTemplates() {
        return Array.from(this.templates.values());
    }

    /**
     * Get template by ID
     */
    getTemplate(templateId) {
        return this.templates.get(templateId);
    }

    /**
     * Get current template
     */
    getCurrentTemplate() {
        return this.getTemplate(this.currentTemplate);
    }

    /**
     * Switch to a different template
     */
    async switchTemplate(templateId) {
        if (!this.templates.has(templateId)) {
            throw new Error(`Template "${templateId}" not found`);
        }

        const template = this.templates.get(templateId);
        const previewElement = document.getElementById('markdownPreview');

        try {
            // Remove all theme classes
            this.removeAllThemeClasses(previewElement);

            // Add new theme class
            if (templateId !== 'anthropic') {
                previewElement.classList.add(`theme-${templateId}`);
            }

            // Load and apply template CSS
            if (template.cssUrl) {
                await this.loadTemplateCSS(template.cssUrl);
            }

            // Update current template
            this.currentTemplate = templateId;

            // Update preview
            this.updatePreview();

            // Update UI
            this.updateTemplateUI();

            return true;

        } catch (error) {
            console.error('Template switch error:', error);
            throw error;
        }
    }

    /**
     * Remove all theme classes from element
     */
    removeAllThemeClasses(element) {
        const themeClasses = Array.from(element.classList).filter(className => 
            className.startsWith('theme-')
        );
        themeClasses.forEach(className => {
            element.classList.remove(className);
        });
    }

    /**
     * Load template CSS file
     */
    async loadTemplateCSS(cssUrl) {
        return new Promise((resolve, reject) => {
            // Check if CSS is already loaded
            const existingLink = document.querySelector(`link[href="${cssUrl}"]`);
            if (existingLink) {
                resolve();
                return;
            }

            // Create new link element
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = cssUrl;
            link.onload = () => resolve();
            link.onerror = () => reject(new Error(`Failed to load CSS: ${cssUrl}`));

            document.head.appendChild(link);
        });
    }

    /**
     * Update preview with current template
     */
    updatePreview() {
        if (window.markdownFormatter && typeof window.markdownFormatter.updatePreview === 'function') {
            window.markdownFormatter.updatePreview();
        } else {
            console.warn('markdownFormatter or updatePreview method not available, skipping preview update');
        }
    }

    /**
     * Update template UI elements
     */
    updateTemplateUI() {
        // Update template selector
        const selector = document.getElementById('templateSelector');
        if (selector) {
            selector.value = this.currentTemplate;
        }

        // Update template info
        const info = document.getElementById('templateInfo');
        if (info) {
            const template = this.getCurrentTemplate();
            info.innerHTML = `
                <div class="template-info-content">
                    <span class="template-preview">${template.preview}</span>
                    <div class="template-details">
                        <h4>${template.name}</h4>
                        <p>${template.description}</p>
                    </div>
                </div>
            `;
        }
    }

    /**
     * Create template selector UI
     */
    createTemplateSelector() {
        const selector = document.createElement('div');
        selector.className = 'template-selector';
        selector.innerHTML = `
            <div class="template-header">
                <h3>Style Templates</h3>
                <div class="template-info" id="templateInfo"></div>
            </div>
            <div class="template-options">
                ${this.createTemplateOptions()}
            </div>
        `;

        // Add event listeners
        const options = selector.querySelectorAll('.template-option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                const templateId = option.dataset.template;
                this.handleTemplateChange(templateId);
            });
        });

        return selector;
    }

    /**
     * Create template option buttons
     */
    createTemplateOptions() {
        return Array.from(this.templates.entries()).map(([id, template]) => `
            <button class="template-option ${id === this.currentTemplate ? 'active' : ''}" 
                    data-template="${id}"
                    title="${template.description}">
                <span class="template-preview">${template.preview}</span>
                <span class="template-name">${template.name}</span>
            </button>
        `).join('');
    }

    /**
     * Handle template change
     */
    async handleTemplateChange(templateId) {
        try {
            // Show loading state
            this.setLoadingState(true);

            // Switch template
            await this.switchTemplate(templateId);

            // Show success message
            this.showMessage(`Switched to ${this.getTemplate(templateId).name} style`, 'success');

        } catch (error) {
            console.error('Template change error:', error);
            this.showMessage('Failed to switch template', 'error');
        } finally {
            this.setLoadingState(false);
        }
    }

    /**
     * Set loading state
     */
    setLoadingState(loading) {
        const options = document.querySelectorAll('.template-option');
        options.forEach(option => {
            option.disabled = loading;
            if (loading) {
                option.classList.add('loading');
            } else {
                option.classList.remove('loading');
            }
        });
    }

    /**
     * Show message to user
     */
    showMessage(message, type = 'info') {
        if (window.markdownFormatter && typeof window.markdownFormatter.showMessage === 'function') {
            window.markdownFormatter.showMessage(message, type);
        } else {
            // Fallback to console.log or alert
            console.log(`Template message (${type}): ${message}`);
            if (type === 'error') {
                alert(message);
            }
        }
    }

    /**
     * Apply template styles to HTML for export
     */
    async applyTemplateStyles(htmlContent) {
        const template = this.getCurrentTemplate();
        
        try {
            // Load template CSS if not already loaded
            if (template.cssUrl) {
                await this.loadTemplateCSS(template.cssUrl);
                
                // Get CSS content
                const cssResponse = await fetch(template.cssUrl);
                const cssText = await cssResponse.text();
                
                // Apply inline styles if CSSInlineEngine is available
                let processedHTML = htmlContent;
                if (this.cssInlineEngine) {
                    processedHTML = this.cssInlineEngine.processHTMLString(htmlContent, cssText);
                }
                
                // Add theme class to root element
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = processedHTML;
                
                if (template.name !== 'Anthropic') {
                    const mainElement = tempDiv.firstElementChild;
                    if (mainElement) {
                        mainElement.className = `theme-${this.currentTemplate} ${mainElement.className}`.trim();
                    }
                }
                
                return tempDiv.innerHTML;
            }
            
            return htmlContent;
            
        } catch (error) {
            console.error('Template style application error:', error);
            return htmlContent; // Return original HTML if failed
        }
    }

    /**
     * Get template-specific CSS custom properties
     */
    getTemplateCustomProperties() {
        const template = this.getCurrentTemplate();
        const previewElement = document.getElementById('markdownPreview');
        
        if (!previewElement) return {};
        
        // Get computed styles for custom properties
        const computedStyles = window.getComputedStyle(previewElement);
        const customProperties = {};
        
        // Extract CSS custom properties
        for (let i = 0; i < computedStyles.length; i++) {
            const property = computedStyles[i];
            if (property.startsWith('--theme-')) {
                customProperties[property] = computedStyles.getPropertyValue(property);
            }
        }
        
        return customProperties;
    }

    /**
     * Export template configuration
     */
    exportTemplateConfig() {
        return {
            currentTemplate: this.currentTemplate,
            templates: Array.from(this.templates.entries()).map(([id, template]) => ({
                id,
                name: template.name,
                description: template.description,
                cssUrl: template.cssUrl
            }))
        };
    }

    /**
     * Import template configuration
     */
    importTemplateConfig(config) {
        try {
            if (config.currentTemplate && this.templates.has(config.currentTemplate)) {
                this.switchTemplate(config.currentTemplate);
            }
            
            if (config.templates) {
                config.templates.forEach(templateConfig => {
                    if (!this.templates.has(templateConfig.id)) {
                        this.templates.set(templateConfig.id, {
                            name: templateConfig.name,
                            description: templateConfig.description,
                            cssUrl: templateConfig.cssUrl,
                            preview: '🎨' // Default preview
                        });
                    }
                });
            }
            
            return true;
        } catch (error) {
            console.error('Template config import error:', error);
            return false;
        }
    }

    /**
     * Reset to default template
     */
    resetToDefault() {
        return this.switchTemplate('anthropic');
    }

    /**
     * Get template statistics
     */
    getStats() {
        return {
            totalTemplates: this.templates.size,
            currentTemplate: this.currentTemplate,
            currentTemplateName: this.getCurrentTemplate().name,
            loadedCSS: Array.from(document.querySelectorAll('link[href^="themes/"]')).length
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TemplateManager;
} else if (typeof window !== 'undefined') {
    window.TemplateManager = TemplateManager;
}