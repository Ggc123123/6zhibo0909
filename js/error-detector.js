/**
 * Error Detection and Fix Script
 * Identifies and fixes common initialization errors
 */

class ErrorDetector {
    constructor() {
        this.errors = [];
        this.warnings = [];
    }

    /**
     * Run comprehensive error detection
     */
    runDiagnostics() {
        console.log('🔍 Running error diagnostics...');
        
        this.checkDependencies();
        this.checkInitialization();
        this.checkDOMElements();
        this.checkCSSFiles();
        
        this.reportResults();
    }

    /**
     * Check if all required dependencies are loaded
     */
    checkDependencies() {
        const requiredDependencies = [
            'marked',
            'hljs',
            'CSSInlineEngine',
            'TemplateManager',
            'TableEnhancer',
            'MathFormulaSupport',
            'StyleCustomizer'
        ];

        requiredDependencies.forEach(dep => {
            if (typeof window[dep] === 'undefined') {
                this.errors.push(`Missing dependency: ${dep}`);
            } else {
                console.log(`✅ ${dep} is loaded`);
            }
        });

        // Check for MathJax
        if (typeof MathJax === 'undefined') {
            this.warnings.push('MathJax is not loaded - math formulas may not work');
        }
    }

    /**
     * Check initialization order
     */
    checkInitialization() {
        if (typeof window.markdownFormatter === 'undefined') {
            this.errors.push('MarkdownFormatter not initialized');
        } else {
            console.log('✅ MarkdownFormatter is initialized');
        }

        // Check if TemplateManager exists (either globally or as property of markdownFormatter)
        if (typeof window.templateManager === 'undefined' && 
            (typeof window.markdownFormatter === 'undefined' || !window.markdownFormatter.templateManager)) {
            this.errors.push('TemplateManager not initialized');
        } else {
            console.log('✅ TemplateManager is initialized');
        }
    }

    /**
     * Check if required DOM elements exist
     */
    checkDOMElements() {
        const requiredElements = [
            'markdownEditor',
            'markdownPreview',
            'copyBtn',
            'importBtn',
            'templateSelector'
        ];

        requiredElements.forEach(id => {
            const element = document.getElementById(id);
            if (!element) {
                this.errors.push(`Missing DOM element: ${id}`);
            } else {
                console.log(`✅ Found element: ${id}`);
            }
        });
    }

    /**
     * Check if CSS files are loaded
     */
    checkCSSFiles() {
        const cssLinks = document.querySelectorAll('link[rel="stylesheet"]');
        const cssFiles = Array.from(cssLinks).map(link => link.href);
        
        console.log('📋 Loaded CSS files:');
        cssFiles.forEach(file => console.log(`  - ${file}`));

        const requiredCSS = [
            'main.css',
            'table-enhancement.css',
            'math-formula.css',
            'style-customizer.css'
        ];

        requiredCSS.forEach(css => {
            const isLoaded = cssFiles.some(file => file.includes(css));
            if (!isLoaded) {
                this.warnings.push(`CSS file may not be loaded: ${css}`);
            } else {
                console.log(`✅ CSS file loaded: ${css}`);
            }
        });
    }

    /**
     * Report diagnostic results
     */
    reportResults() {
        console.log('\n📊 Error Detection Results:');
        console.log('========================');
        
        if (this.errors.length === 0) {
            console.log('✅ No critical errors found!');
        } else {
            console.log('❌ Critical errors found:');
            this.errors.forEach((error, index) => {
                console.log(`  ${index + 1}. ${error}`);
            });
        }

        if (this.warnings.length > 0) {
            console.log('\n⚠️  Warnings:');
            this.warnings.forEach((warning, index) => {
                console.log(`  ${index + 1}. ${warning}`);
            });
        }

        // Only display results on page if there are errors
        if (this.errors.length > 0) {
            this.displayResultsOnPage();
        }
    }

    /**
     * Display results on the page (only if explicitly requested)
     */
    displayResultsOnPage() {
        // Only display if there are actual errors or if explicitly requested
        if (this.errors.length === 0 && !this.showDiagnosticsPanel) {
            return; // Don't show panel if no errors
        }

        const resultsDiv = document.createElement('div');
        resultsDiv.id = 'error-diagnostics';
        resultsDiv.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: white;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 16px;
            max-width: 400px;
            max-height: 300px;
            overflow-y: auto;
            z-index: 99999;
            font-family: monospace;
            font-size: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        `;

        let content = '<h4>🔍 Error Diagnostics</h4>';
        
        if (this.errors.length === 0) {
            content += '<div style="color: green;">✅ No critical errors found!</div>';
        } else {
            content += '<div style="color: red;">❌ Critical errors:</div><ul>';
            this.errors.forEach(error => {
                content += `<li>${error}</li>`;
            });
            content += '</ul>';
        }

        if (this.warnings.length > 0) {
            content += '<div style="color: orange;">⚠️ Warnings:</div><ul>';
            this.warnings.forEach(warning => {
                content += `<li>${warning}</li>`;
            });
            content += '</ul>';
        }

        content += '<button onclick="this.parentElement.remove()" style="margin-top: 8px; padding: 4px 8px; font-size: 10px;">Close</button>';
        
        resultsDiv.innerHTML = content;
        document.body.appendChild(resultsDiv);
    }

    /**
     * Show diagnostics panel manually
     */
    showDiagnostics() {
        this.showDiagnosticsPanel = true;
        this.displayResultsOnPage();
    }

    /**
     * Create a hidden diagnostics button for developers
     */
    createDiagnosticsButton() {
        const button = document.createElement('button');
        button.id = 'diagnostics-trigger';
        button.innerHTML = '🔍';
        button.style.cssText = `
            position: fixed;
            bottom: 10px;
            right: 10px;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            border: 1px solid #ddd;
            background: #f8f9fa;
            color: #666;
            font-size: 14px;
            cursor: pointer;
            z-index: 1000;
            opacity: 0.3;
            transition: opacity 0.3s;
        `;
        
        button.title = 'Run diagnostics (Developer tool)';
        
        // Show on hover
        button.addEventListener('mouseenter', () => {
            button.style.opacity = '0.8';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.opacity = '0.3';
        });
        
        button.addEventListener('click', () => {
            this.runDiagnostics();
        });
        
        document.body.appendChild(button);
    }

    /**
     * Fix common errors automatically
     */
    fixCommonErrors() {
        console.log('🔧 Attempting to fix common errors...');

        // Fix markdownFormatter reference issues
        if (typeof window.markdownFormatter === 'undefined' && typeof MarkdownFormatter !== 'undefined') {
            window.markdownFormatter = new MarkdownFormatter();
            console.log('✅ Fixed: Created markdownFormatter instance');
        }

        // Fix templateManager reference issues - it should be inside markdownFormatter, not global
        if (typeof window.markdownFormatter !== 'undefined' && !window.markdownFormatter.templateManager && typeof TemplateManager !== 'undefined') {
            window.markdownFormatter.templateManager = new TemplateManager();
            console.log('✅ Fixed: Created templateManager instance inside markdownFormatter');
        }

        // Re-run diagnostics after fixes
        setTimeout(() => {
            this.runDiagnostics();
        }, 1000);
    }
}

// Auto-run diagnostics when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        // Wait a bit for everything to load
        setTimeout(() => {
            const errorDetector = new ErrorDetector();
            window.errorDetector = errorDetector;
            
            // Only run diagnostics if explicitly requested (via console)
            console.log('ErrorDetector loaded. Use:');
            console.log('  - window.errorDetector.runDiagnostics() to run diagnostics in console');
            console.log('  - window.errorDetector.showDiagnostics() to show diagnostics panel');
            
            // Create a hidden diagnostics button for developers
            errorDetector.createDiagnosticsButton();
            
            // Auto-fix common issues silently
            errorDetector.fixCommonErrors();
        }, 1000);
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ErrorDetector;
} else if (typeof window !== 'undefined') {
    window.ErrorDetector = ErrorDetector;
}