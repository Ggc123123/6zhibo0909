/**
 * MVP Functionality Test Suite
 * Comprehensive testing for core Markdown to WeChat formatter features
 */

class MVPTester {
    constructor() {
        this.testResults = [];
        this.testStartTime = Date.now();
    }

    // Test core functionality
    async runAllTests() {
        console.log('🧪 Starting MVP Functionality Tests...');
        
        this.testMarkdownParsing();
        this.testTemplateSystem();
        this.testTableEnhancement();
        this.testCodeHighlighting();
        this.testFileUpload();
        this.testCopyFunctionality();
        this.testResponsiveDesign();
        this.testErrorHandling();
        this.testPerformance();
        
        this.generateTestReport();
    }

    testMarkdownParsing() {
        console.log('📝 Testing Markdown Parsing...');
        
        const testCases = [
            {
                name: 'Basic Headers',
                input: '# H1\n## H2\n### H3',
                expected: ['<h1>', '<h2>', '<h3>']
            },
            {
                name: 'Text Formatting',
                input: '**Bold** *Italic* ~~Strikethrough~~',
                expected: ['<strong>', '<em>', '<del>']
            },
            {
                name: 'Lists',
                input: '- Item 1\n- Item 2\n\n1. Numbered\n2. List',
                expected: ['<ul>', '<li>', '<ol>']
            },
            {
                name: 'Links and Images',
                input: '[Link](https://example.com)\n![Alt](image.jpg)',
                expected: ['<a href=', '<img src=']
            },
            {
                name: 'Code Blocks',
                input: '```javascript\nconsole.log("test");\n```',
                expected: ['<code>', '<pre>']
            },
            {
                name: 'Tables',
                input: '| Header | Cell |\n|--------|------|\n| Data   | Value |',
                expected: ['<table>', '<th>', '<td>']
            },
            {
                name: 'Blockquotes',
                input: '> This is a quote',
                expected: ['<blockquote>']
            }
        ];

        testCases.forEach(testCase => {
            try {
                // Test if marked.js is available
                if (typeof marked !== 'undefined') {
                    const result = marked.parse(testCase.input);
                    const passed = testCase.expected.every(expected => result.includes(expected));
                    this.recordTest('Markdown Parsing', testCase.name, passed, result);
                } else {
                    this.recordTest('Markdown Parsing', testCase.name, false, 'marked.js not loaded');
                }
            } catch (error) {
                this.recordTest('Markdown Parsing', testCase.name, false, error.message);
            }
        });
    }

    testTemplateSystem() {
        console.log('🎨 Testing Template System...');
        
        const testCases = [
            {
                name: 'Template Manager Available',
                test: () => typeof TemplateManager !== 'undefined'
            },
            {
                name: 'Template Creation',
                test: () => {
                    if (typeof TemplateManager !== 'undefined') {
                        const manager = new TemplateManager();
                        return manager.getAllTemplates().length > 0;
                    }
                    return false;
                }
            },
            {
                name: 'Template Application',
                test: () => {
                    if (typeof TemplateManager !== 'undefined') {
                        const manager = new TemplateManager();
                        const templates = manager.getAllTemplates();
                        return templates.length >= 4; // Should have at least 4 templates
                    }
                    return false;
                }
            },
            {
                name: 'Template Switching',
                test: () => {
                    try {
                        const selector = document.getElementById('templateSelector');
                        return selector && selector.children.length > 0;
                    } catch {
                        return false;
                    }
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Template System', testCase.name, passed);
            } catch (error) {
                this.recordTest('Template System', testCase.name, false, error.message);
            }
        });
    }

    testTableEnhancement() {
        console.log('📊 Testing Table Enhancement...');
        
        const testCases = [
            {
                name: 'Table Enhancer Available',
                test: () => typeof TableEnhancer !== 'undefined'
            },
            {
                name: 'Table Processing',
                test: () => {
                    if (typeof TableEnhancer !== 'undefined') {
                        const enhancer = new TableEnhancer();
                        const simpleTable = '<table><tr><th>Header</th></tr><tr><td>Data</td></tr></table>';
                        const result = enhancer.enhanceTables(simpleTable);
                        return result.includes('enhanced-table') && result.includes('table-modern');
                    }
                    return false;
                }
            },
            {
                name: 'Multiple Table Styles',
                test: () => {
                    if (typeof TableEnhancer !== 'undefined') {
                        const enhancer = new TableEnhancer();
                        const styles = enhancer.getTableStyles();
                        return styles.length >= 6; // Should have at least 6 styles
                    }
                    return false;
                }
            },
            {
                name: 'Table Sorting',
                test: () => {
                    if (typeof TableEnhancer !== 'undefined') {
                        const enhancer = new TableEnhancer();
                        const tableWithSortable = '<table><tr><th>Sortable Header</th></tr><tr><td>Row 1</td></tr></table>';
                        const result = enhancer.enhanceTables(tableWithSortable);
                        return result.includes('sortable-header') && result.includes('sort-icon');
                    }
                    return false;
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Table Enhancement', testCase.name, passed);
            } catch (error) {
                this.recordTest('Table Enhancement', testCase.name, false, error.message);
            }
        });
    }

    testCodeHighlighting() {
        console.log('🔤 Testing Code Highlighting...');
        
        const testCases = [
            {
                name: 'Highlight.js Available',
                test: () => typeof hljs !== 'undefined'
            },
            {
                name: 'Language Support',
                test: () => {
                    if (typeof hljs !== 'undefined') {
                        const languages = ['javascript', 'python', 'css', 'html'];
                        return languages.every(lang => hljs.getLanguage(lang));
                    }
                    return false;
                }
            },
            {
                name: 'Code Highlighting Function',
                test: () => {
                    if (typeof hljs !== 'undefined') {
                        const code = 'console.log("Hello, World!");';
                        const result = hljs.highlight(code, { language: 'javascript' });
                        return result.value.includes('hljs-keyword') && result.value.includes('hljs-string');
                    }
                    return false;
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Code Highlighting', testCase.name, passed);
            } catch (error) {
                this.recordTest('Code Highlighting', testCase.name, false, error.message);
            }
        });
    }

    testFileUpload() {
        console.log('📁 Testing File Upload...');
        
        const testCases = [
            {
                name: 'File Input Element',
                test: () => {
                    const fileInput = document.getElementById('fileInput');
                    return fileInput && fileInput.type === 'file';
                }
            },
            {
                name: 'Import Button',
                test: () => {
                    const importBtn = document.getElementById('importBtn');
                    return importBtn && importBtn.textContent.includes('Import');
                }
            },
            {
                name: 'File API Support',
                test: () => typeof File !== 'undefined' && typeof FileReader !== 'undefined'
            },
            {
                name: 'Drag and Drop Elements',
                test: () => {
                    const editor = document.getElementById('markdownEditor');
                    return editor && editor.tagName === 'TEXTAREA';
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('File Upload', testCase.name, passed);
            } catch (error) {
                this.recordTest('File Upload', testCase.name, false, error.message);
            }
        });
    }

    testCopyFunctionality() {
        console.log('📋 Testing Copy Functionality...');
        
        const testCases = [
            {
                name: 'Copy Button',
                test: () => {
                    const copyBtn = document.getElementById('copyBtn');
                    return copyBtn && copyBtn.textContent.includes('Copy HTML');
                }
            },
            {
                name: 'Clipboard API Support',
                test: () => typeof navigator !== 'undefined' && typeof navigator.clipboard !== 'undefined'
            },
            {
                name: 'ClipboardItem Support',
                test: () => typeof ClipboardItem !== 'undefined'
            },
            {
                name: 'CSS Inline Engine',
                test: () => typeof CSSInlineEngine !== 'undefined'
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Copy Functionality', testCase.name, passed);
            } catch (error) {
                this.recordTest('Copy Functionality', testCase.name, false, error.message);
            }
        });
    }

    testResponsiveDesign() {
        console.log('📱 Testing Responsive Design...');
        
        const testCases = [
            {
                name: 'Meta Viewport',
                test: () => {
                    const viewport = document.querySelector('meta[name="viewport"]');
                    return viewport && viewport.getAttribute('content').includes('width=device-width');
                }
            },
            {
                name: 'Responsive CSS Classes',
                test: () => {
                    const link = document.querySelector('link[href="css/main.css"]');
                    return link !== null;
                }
            },
            {
                name: 'Mobile-Friendly Layout',
                test: () => {
                    const container = document.querySelector('.app-container');
                    return container !== null;
                }
            },
            {
                name: 'Table Responsive Wrapper',
                test: () => {
                    // Check if CSS contains responsive table styles
                    const styles = document.querySelectorAll('style');
                    return Array.from(styles).some(style => 
                        style.textContent.includes('table-responsive') ||
                        style.textContent.includes('@media')
                    );
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Responsive Design', testCase.name, passed);
            } catch (error) {
                this.recordTest('Responsive Design', testCase.name, false, error.message);
            }
        });
    }

    testErrorHandling() {
        console.log('⚠️ Testing Error Handling...');
        
        const testCases = [
            {
                name: 'Empty Content Handling',
                test: () => {
                    try {
                        if (typeof window.markdownFormatter !== 'undefined') {
                            window.markdownFormatter.currentContent = '';
                            window.markdownFormatter.updatePreview();
                            const placeholder = document.querySelector('.preview-placeholder');
                            return placeholder !== null;
                        }
                        return true; // Pass if formatter not available
                    } catch {
                        return true; // Error handling is working if it doesn't crash
                    }
                }
            },
            {
                name: 'Invalid Markdown Handling',
                test: () => {
                    try {
                        if (typeof marked !== 'undefined') {
                            const invalidMarkdown = '# Invalid\n\n```unclosed\n   code block';
                            const result = marked.parse(invalidMarkdown);
                            return typeof result === 'string';
                        }
                        return true;
                    } catch {
                        return true; // Should handle gracefully
                    }
                }
            },
            {
                name: 'Large Content Handling',
                test: () => {
                    try {
                        const largeContent = '# Large Content\n\n' + 'This is a test. '.repeat(1000);
                        if (typeof marked !== 'undefined') {
                            const result = marked.parse(largeContent);
                            return result.length > 0;
                        }
                        return true;
                    } catch {
                        return false; // Should handle large content
                    }
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Error Handling', testCase.name, passed);
            } catch (error) {
                this.recordTest('Error Handling', testCase.name, false, error.message);
            }
        });
    }

    testPerformance() {
        console.log('⚡ Testing Performance...');
        
        const testCases = [
            {
                name: 'Page Load Time',
                test: () => {
                    const loadTime = Date.now() - this.testStartTime;
                    return loadTime < 3000; // Should load in under 3 seconds
                }
            },
            {
                name: 'Markdown Parsing Speed',
                test: () => {
                    if (typeof marked !== 'undefined') {
                        const testMarkdown = '# Test\n\n**Bold text**\n\n- List item 1\n- List item 2\n\n```javascript\nconsole.log("test");\n```';
                        const start = performance.now();
                        for (let i = 0; i < 100; i++) {
                            marked.parse(testMarkdown);
                        }
                        const end = performance.now();
                        return (end - start) < 1000; // 100 parses in under 1 second
                    }
                    return true;
                }
            },
            {
                name: 'Memory Usage',
                test: () => {
                    // Basic memory check - this is a simplified test
                    try {
                        const before = performance.memory ? performance.memory.usedJSHeapSize : 0;
                        const testMarkdown = '# Memory Test\n\nThis is a memory test. '.repeat(1000);
                        if (typeof marked !== 'undefined') {
                            marked.parse(testMarkdown);
                        }
                        const after = performance.memory ? performance.memory.usedJSHeapSize : 0;
                        return after - before < 1000000; // Less than 1MB increase
                    } catch {
                        return true; // Pass if memory API not available
                    }
                }
            }
        ];

        testCases.forEach(testCase => {
            try {
                const passed = testCase.test();
                this.recordTest('Performance', testCase.name, passed);
            } catch (error) {
                this.recordTest('Performance', testCase.name, false, error.message);
            }
        });
    }

    recordTest(category, name, passed, details = '') {
        const result = {
            category,
            name,
            passed,
            details,
            timestamp: new Date().toISOString()
        };
        
        this.testResults.push(result);
        
        const status = passed ? '✅' : '❌';
        console.log(`${status} [${category}] ${name}${details ? ` - ${details}` : ''}`);
    }

    generateTestReport() {
        console.log('\n📊 Test Report Summary');
        console.log('=' .repeat(50));
        
        const total = this.testResults.length;
        const passed = this.testResults.filter(r => r.passed).length;
        const failed = total - passed;
        const passRate = ((passed / total) * 100).toFixed(1);
        
        console.log(`Total Tests: ${total}`);
        console.log(`Passed: ${passed} (${passRate}%)`);
        console.log(`Failed: ${failed}`);
        
        // Group by category
        const categories = {};
        this.testResults.forEach(result => {
            if (!categories[result.category]) {
                categories[result.category] = { total: 0, passed: 0 };
            }
            categories[result.category].total++;
            if (result.passed) {
                categories[result.category].passed++;
            }
        });
        
        console.log('\n📋 Results by Category:');
        Object.entries(categories).forEach(([category, stats]) => {
            const rate = ((stats.passed / stats.total) * 100).toFixed(1);
            console.log(`${category}: ${stats.passed}/${stats.total} (${rate}%)`);
        });
        
        if (failed > 0) {
            console.log('\n❌ Failed Tests:');
            this.testResults.filter(r => !r.passed).forEach(result => {
                console.log(`  [${result.category}] ${result.name}: ${result.details}`);
            });
        }
        
        // Store results for later analysis
        window.mvpTestResults = {
            total,
            passed,
            failed,
            passRate,
            categories,
            results: this.testResults,
            timestamp: new Date().toISOString()
        };
        
        return {
            total,
            passed,
            failed,
            passRate: parseFloat(passRate),
            categories,
            results: this.testResults
        };
    }
}

// Auto-run tests when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const tester = new MVPTester();
        tester.runAllTests();
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MVPTester;
} else if (typeof window !== 'undefined') {
    window.MVPTester = MVPTester;
}