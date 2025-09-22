/**
 * Bug Fixer - Simplified version without syntax errors
 */

class BugFixer {
    constructor() {
        this.fixesApplied = [];
    }

    applyAllFixes() {
        console.log('🔧 Applying bug fixes...');
        
        this.fixInitializationOrder();
        this.fixCommonIssues();
        
        this.fixesApplied.push('All fixes applied');
    }

    fixInitializationOrder() {
        // Ensure proper initialization order
        if (typeof window !== 'undefined') {
            // Fix marked.js if needed
            if (typeof window.marked === 'undefined' && typeof marked !== 'undefined') {
                window.marked = marked;
                console.log('✅ Fixed: window.marked assignment');
            }
        }
    }

    fixCommonIssues() {
        // Fix common runtime issues
        if (typeof window !== 'undefined') {
            // Ensure markdownFormatter exists
            if (typeof window.markdownFormatter === 'undefined' && typeof MarkdownFormatter !== 'undefined') {
                window.markdownFormatter = new MarkdownFormatter();
                console.log('✅ Fixed: markdownFormatter created');
            }
        }
    }
}

// Auto-apply fixes when script loads
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const bugFixer = new BugFixer();
        bugFixer.applyAllFixes();
        window.bugFixer = bugFixer;
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BugFixer;
} else if (typeof window !== 'undefined') {
    window.BugFixer = BugFixer;
}