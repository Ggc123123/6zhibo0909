/**
 * CSS Inline Engine for WeChat Compatibility
 * Converts external CSS styles to inline styles for HTML elements
 */

class CSSInlineEngine {
    constructor() {
        this.cssRules = [];
        this.styleCache = new Map();
        this.userAgentStyles = this.getUserAgentStyles();
    }

    /**
     * Parse CSS text and extract rules
     */
    parseCSS(cssText) {
        this.cssRules = [];
        const rules = cssText.match(/[^{}]+\{[^{}]*\}/g) || [];
        
        rules.forEach(rule => {
            const match = rule.match(/([^{]+)\{([^}]*)\}/);
            if (match) {
                const selectors = match[1].trim();
                const declarations = match[2].trim();
                
                const selectorArray = selectors.split(',').map(s => s.trim());
                this.cssRules.push({
                    selectors: selectorArray,
                    declarations: this.parseDeclarations(declarations),
                    specificity: this.calculateSelectorsSpecificity(selectorArray)
                });
            }
        });
        
        // Sort rules by specificity (higher specificity first)
        this.cssRules.sort((a, b) => b.specificity - a.specificity);
    }

    /**
     * Parse CSS declarations
     */
    parseDeclarations(declarationsText) {
        const declarations = {};
        const decls = declarationsText.split(';');
        
        decls.forEach(decl => {
            const match = decl.match(/^([^:]+):\s*(.+)$/);
            if (match) {
                const property = match[1].trim();
                const value = match[2].trim();
                
                // Skip certain properties that don't work inline
                if (!this.shouldSkipProperty(property)) {
                    declarations[this.normalizeProperty(property)] = value;
                }
            }
        });
        
        return declarations;
    }

    /**
     * Check if property should be skipped for inline styles
     */
    shouldSkipProperty(property) {
        const skipProperties = [
            ':hover', ':active', ':focus', ':visited', ':link',
            '::before', '::after', '::first-letter', '::first-line',
            'content', 'counter-increment', 'counter-reset',
            'orphans', 'widows', 'page-break-after', 'page-break-before',
            'page-break-inside'
        ];
        
        return skipProperties.some(skip => property.includes(skip));
    }

    /**
     * Normalize CSS property name
     */
    normalizeProperty(property) {
        return property.replace(/^-ms-/, 'ms-')
                     .replace(/^-webkit-/, 'webkit-')
                     .replace(/^-moz-/, 'moz-')
                     .replace(/^-o-/, 'o-')
                     .toLowerCase();
    }

    /**
     * Calculate specificity for CSS selectors
     */
    calculateSelectorsSpecificity(selectors) {
        let maxSpecificity = 0;
        
        selectors.forEach(selector => {
            const specificity = this.calculateSelectorSpecificity(selector);
            maxSpecificity = Math.max(maxSpecificity, specificity);
        });
        
        return maxSpecificity;
    }

    /**
     * Calculate specificity for a single selector
     */
    calculateSelectorSpecificity(selector) {
        // Remove pseudo-classes and pseudo-elements
        const cleanSelector = selector.replace(/::?[a-zA-Z-]+/g, '');
        
        const idCount = (cleanSelector.match(/#/g) || []).length;
        const classCount = (cleanSelector.match(/\./g) || []).length + 
                          (cleanSelector.match(/\[|\]/g) || []).length / 2;
        const elementCount = (cleanSelector.match(/[a-zA-Z]+/g) || []).length - classCount;
        
        return idCount * 10000 + classCount * 100 + elementCount;
    }

    /**
     * Apply inline styles to HTML element
     */
    applyInlineStyles(element, customCSS = '') {
        if (!element || !element.tagName) return element;
        
        // Parse custom CSS if provided
        if (customCSS) {
            this.parseCSS(customCSS);
        }
        
        // Clone element to avoid modifying original
        const clonedElement = element.cloneNode(true);
        
        // Process element and its children
        this.processElement(clonedElement);
        
        return clonedElement;
    }

    /**
     * Process a single element and apply matching styles
     */
    processElement(element) {
        if (element.nodeType === Node.TEXT_NODE) return;
        
        // Get all matching styles for this element
        const matchingStyles = this.getMatchingStyles(element);
        
        // Apply existing inline styles
        const existingStyles = this.parseExistingStyles(element);
        
        // Merge styles with proper precedence
        const mergedStyles = this.mergeStyles(existingStyles, matchingStyles);
        
        // Apply merged styles to element
        this.applyStylesToElement(element, mergedStyles);
        
        // Process children recursively
        Array.from(element.children).forEach(child => {
            this.processElement(child);
        });
    }

    /**
     * Get all CSS rules that match the given element
     */
    getMatchingStyles(element) {
        const matchingStyles = {};
        
        this.cssRules.forEach(rule => {
            rule.selectors.forEach(selector => {
                const matches = this.elementMatchesSelector(element, selector);
                if (matches) {
                    console.log(`✅ [CSS Engine] Selector "${selector}" matches element`, element.tagName);
                    // Merge declarations with existing ones
                    Object.assign(matchingStyles, rule.declarations);
                } else {
                    console.log(`❌ [CSS Engine] Selector "${selector}" does NOT match element`, element.tagName, element.className);
                }
            });
        });
        
        if (Object.keys(matchingStyles).length > 0) {
            console.log(`✅ [CSS Engine] Found ${Object.keys(matchingStyles).length} matching styles for element`, element.tagName);
        }
        
        return matchingStyles;
    }

    /**
     * Check if element matches CSS selector
     */
    elementMatchesSelector(element, selector) {
        try {
            // Basic selector matching (can be enhanced)
            if (selector === '*') return true;
            
            // ID selector
            if (selector.startsWith('#')) {
                return element.id === selector.substring(1);
            }
            
            // Class selector
            if (selector.startsWith('.')) {
                return element.classList && element.classList.contains(selector.substring(1));
            }
            
            // Element selector
            if (selector.match(/^[a-zA-Z]+$/)) {
                return element.tagName.toLowerCase() === selector.toLowerCase();
            }
            
            // More complex selectors (simplified)
            if (selector.includes(' ')) {
                const parts = selector.split(' ').filter(p => p.trim());
                let current = element;
                
                for (let i = parts.length - 1; i >= 0; i--) {
                    if (!current || !this.elementMatchesSelector(current, parts[i])) {
                        return false;
                    }
                    current = current.parentElement;
                }
                return true;
            }
            
            // Attribute selector (basic)
            if (selector.includes('[') && selector.includes(']')) {
                const match = selector.match(/\[([^\]]+)\]/);
                if (match) {
                    const [attr, value] = match[1].split('=');
                    if (value) {
                        return element.getAttribute(attr.trim()) === value.replace(/['"]/g, '');
                    }
                    return element.hasAttribute(attr.trim());
                }
            }
            
            return false;
            
        } catch (error) {
            console.warn('Selector matching error:', selector, error);
            return false;
        }
    }

    /**
     * Parse existing inline styles from element
     */
    parseExistingStyles(element) {
        const styleAttr = element.getAttribute('style');
        const styles = {};
        
        if (styleAttr) {
            const decls = styleAttr.split(';');
            decls.forEach(decl => {
                const match = decl.match(/^([^:]+):\s*(.+)$/);
                if (match) {
                    const property = this.normalizeProperty(match[1].trim());
                    const value = match[2].trim();
                    styles[property] = value;
                }
            });
        }
        
        return styles;
    }

    /**
     * Merge existing styles with new matching styles
     */
    mergeStyles(existingStyles, matchingStyles) {
        const merged = { ...existingStyles };
        
        // Apply matching styles (higher specificity overrides)
        Object.keys(matchingStyles).forEach(property => {
            if (this.isValidProperty(property) && this.isValidValue(matchingStyles[property])) {
                merged[property] = matchingStyles[property];
            }
        });
        
        return merged;
    }

    /**
     * Check if CSS property is valid for inline styles
     */
    isValidProperty(property) {
        const validProperties = [
            'color', 'background-color', 'background', 'font-family', 'font-size',
            'font-weight', 'font-style', 'text-decoration', 'text-align',
            'line-height', 'letter-spacing', 'word-spacing', 'text-indent',
            'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
            'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
            'border', 'border-top', 'border-right', 'border-bottom', 'border-left',
            'border-color', 'border-style', 'border-width', 'border-radius',
            'width', 'height', 'min-width', 'min-height', 'max-width', 'max-height',
            'display', 'position', 'top', 'right', 'bottom', 'left',
            'float', 'clear', 'overflow', 'visibility', 'z-index',
            'opacity', 'transform', 'transition', 'animation',
            'text-shadow', 'box-shadow', 'background-image',
            'list-style', 'list-style-type', 'list-style-position',
            'vertical-align', 'white-space', 'word-wrap', 'word-break',
            'direction', 'unicode-bidi', 'writing-mode'
        ];
        
        return validProperties.includes(property);
    }

    /**
     * Check if CSS value is valid
     */
    isValidValue(value) {
        return value && typeof value === 'string' && value.trim() !== '';
    }

    /**
     * Apply styles to element
     */
    applyStylesToElement(element, styles) {
        const styleString = Object.entries(styles)
            .map(([property, value]) => {
                // Convert kebab-case to camelCase for inline styles
                const camelProperty = property.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                return `${camelProperty}: ${value}`;
            })
            .join('; ');
        
        if (styleString) {
            element.setAttribute('style', styleString);
        }
    }

    /**
     * Get default user agent styles
     */
    getUserAgentStyles() {
        return `
            body { margin: 8px; }
            h1 { font-size: 2em; font-weight: bold; margin: 0.67em 0; }
            h2 { font-size: 1.5em; font-weight: bold; margin: 0.83em 0; }
            h3 { font-size: 1.17em; font-weight: bold; margin: 1em 0; }
            h4 { font-size: 1em; font-weight: bold; margin: 1.33em 0; }
            h5 { font-size: 0.83em; font-weight: bold; margin: 1.67em 0; }
            h6 { font-size: 0.67em; font-weight: bold; margin: 2.33em 0; }
            p { margin: 1em 0; }
            ul, ol { margin: 1em 0; padding-left: 40px; }
            li { margin: 0; }
            blockquote { margin: 1em 40px; }
            pre { margin: 1em 0; white-space: pre; }
            code { font-family: monospace; }
            a { color: #0000EE; text-decoration: underline; }
            img { border: 0; }
            table { border-collapse: collapse; border-spacing: 0; }
            td, th { padding: 2px; }
        `;
    }

    /**
     * Convert HTML string with inline styles
     */
    processHTMLString(htmlString, customCSS = '') {
        // Parse CSS first
        if (customCSS) {
            this.parseCSS(customCSS);
        }
        
        // Create a temporary DOM element
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlString;
        
        // Process the DOM tree
        this.processElement(tempDiv);
        
        return tempDiv.innerHTML;
    }

    /**
     * Clear cached styles and rules
     */
    clear() {
        this.cssRules = [];
        this.styleCache.clear();
    }

    /**
     * Get statistics about applied styles
     */
    getStats() {
        return {
            rulesCount: this.cssRules.length,
            cacheSize: this.styleCache.size
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CSSInlineEngine;
} else if (typeof window !== 'undefined') {
    window.CSSInlineEngine = CSSInlineEngine;
}