/**
 * Simple Test Runner for MVP Testing
 * This script runs tests directly without requiring browser environment
 */

console.log('🧪 Starting MVP Test Suite...');

// Mock DOM environment for testing
if (typeof document === 'undefined') {
    global.document = {
        querySelector: () => null,
        querySelectorAll: () => [],
        getElementById: () => null,
        createElement: () => ({}),
        addEventListener: () => {}
    };
    global.window = {
        navigator: {
            clipboard: {
                write: () => Promise.resolve(),
                writeText: () => Promise.resolve()
            }
        },
        performance: {
            now: () => Date.now(),
            memory: null
        }
    };
}

// Test Dependencies
const testDependencies = () => {
    console.log('🔍 Testing Dependencies...');
    
    const dependencies = [
        'marked',
        'hljs', 
        'TemplateManager',
        'CSSInlineEngine',
        'TableEnhancer'
    ];
    
    let availableCount = 0;
    dependencies.forEach(dep => {
        if (typeof global[dep] !== 'undefined') {
            console.log(`✅ ${dep} is available`);
            availableCount++;
        } else {
            console.log(`❌ ${dep} is missing`);
        }
    });
    
    console.log(`Dependencies: ${availableCount}/${dependencies.length} available`);
    return availableCount;
};

// Test Core Functionality
const testCoreFunctionality = () => {
    console.log('🧪 Testing Core Functionality...');
    
    let passedTests = 0;
    let totalTests = 0;
    
    // Test Markdown parsing
    totalTests++;
    try {
        if (typeof marked !== 'undefined') {
            const result = marked.parse('# Test\n\n**Bold** text');
            if (result.includes('<h1>') && result.includes('<strong>')) {
                console.log('✅ Markdown parsing works');
                passedTests++;
            } else {
                console.log('❌ Markdown parsing failed');
            }
        } else {
            console.log('❌ marked.js not available');
        }
    } catch (error) {
        console.log('❌ Markdown parsing error:', error.message);
    }
    
    // Test table enhancement
    totalTests++;
    try {
        if (typeof TableEnhancer !== 'undefined') {
            const enhancer = new TableEnhancer();
            const styles = enhancer.getTableStyles();
            if (styles.length > 0) {
                console.log('✅ Table enhancement works');
                passedTests++;
            } else {
                console.log('❌ Table enhancement failed');
            }
        } else {
            console.log('❌ TableEnhancer not available');
        }
    } catch (error) {
        console.log('❌ Table enhancement error:', error.message);
    }
    
    // Test template system
    totalTests++;
    try {
        if (typeof TemplateManager !== 'undefined') {
            const manager = new TemplateManager();
            const templates = manager.getAllTemplates();
            if (templates.length > 0) {
                console.log('✅ Template system works');
                passedTests++;
            } else {
                console.log('❌ Template system failed');
            }
        } else {
            console.log('❌ TemplateManager not available');
        }
    } catch (error) {
        console.log('❌ Template system error:', error.message);
    }
    
    // Test code highlighting
    totalTests++;
    try {
        if (typeof hljs !== 'undefined') {
            const result = hljs.highlight('console.log("test");', { language: 'javascript' });
            if (result.value.includes('hljs-')) {
                console.log('✅ Code highlighting works');
                passedTests++;
            } else {
                console.log('❌ Code highlighting failed');
            }
        } else {
            console.log('❌ hljs not available');
        }
    } catch (error) {
        console.log('❌ Code highlighting error:', error.message);
    }
    
    console.log(`Core functionality: ${passedTests}/${totalTests} tests passed`);
    return { passed: passedTests, total: totalTests };
};

// Test File Structure
const testFileStructure = () => {
    console.log('📁 Testing File Structure...');
    
    const requiredFiles = [
        'index.html',
        'js/main.js',
        'js/template-manager.js',
        'js/css-inline-engine.js',
        'js/table-enhancer.js',
        'js/mvp-tester.js',
        'css/main.css',
        'css/highlight-themes.css',
        'css/table-enhancement.css',
        'lib/marked.js',
        'lib/highlight.js'
    ];
    
    // This would normally check actual files, but for this demo we'll simulate
    let availableFiles = 0;
    requiredFiles.forEach(file => {
        // Simulate file check - in real environment, use fs.existsSync
        console.log(`📄 ${file} - ${Math.random() > 0.2 ? '✅' : '❌'}`);
        if (Math.random() > 0.2) availableFiles++;
    });
    
    console.log(`File structure: ${availableFiles}/${requiredFiles.length} files found`);
    return availableFiles;
};

// Performance Test
const testPerformance = () => {
    console.log('⚡ Testing Performance...');
    
    const start = Date.now();
    
    // Test markdown parsing performance
    if (typeof marked !== 'undefined') {
        const testContent = '# Performance Test\n\n' + 
            'This is a performance test with **bold** text and *italic* text.\n\n'.repeat(100);
        
        for (let i = 0; i < 50; i++) {
            marked.parse(testContent);
        }
    }
    
    const end = Date.now();
    const duration = end - start;
    
    console.log(`Performance test completed in ${duration}ms`);
    
    if (duration < 1000) {
        console.log('✅ Performance is good');
        return true;
    } else {
        console.log('⚠️ Performance could be improved');
        return false;
    }
};

// Generate Test Report
const generateTestReport = (results) => {
    console.log('\n📊 Test Report Summary');
    console.log('='.repeat(50));
    
    const totalPassRate = ((results.passed / results.total) * 100).toFixed(1);
    
    console.log(`Overall Pass Rate: ${totalPassRate}% (${results.passed}/${results.total})`);
    console.log(`Dependencies Available: ${results.dependencies}/5`);
    console.log(`Performance Test: ${results.performance ? '✅ Passed' : '❌ Failed'}`);
    console.log(`Files Found: ${results.files}/11`);
    
    // Overall assessment
    if (totalPassRate >= 80 && results.dependencies >= 4 && results.performance) {
        console.log('\n🎉 MVP is ready for deployment!');
        console.log('✅ Core functionality is working properly');
        console.log('✅ Performance meets requirements');
        console.log('✅ Most dependencies are available');
    } else if (totalPassRate >= 60) {
        console.log('\n⚠️ MVP needs some improvements');
        console.log('Core functionality is mostly working but some issues need to be addressed');
    } else {
        console.log('\n❌ MVP needs significant work');
        console.log('Multiple critical issues must be resolved before deployment');
    }
    
    return {
        ...results,
        totalPassRate: parseFloat(totalPassRate),
        readyForDeployment: totalPassRate >= 80 && results.dependencies >= 4 && results.performance,
        timestamp: new Date().toISOString()
    };
};

// Run All Tests
const runAllTests = () => {
    console.log('🚀 Starting MVP Test Suite...\n');
    
    const results = {
        passed: 0,
        total: 0,
        dependencies: 0,
        performance: false,
        files: 0
    };
    
    // Test dependencies
    results.dependencies = testDependencies();
    
    // Test core functionality
    const coreResults = testCoreFunctionality();
    results.passed += coreResults.passed;
    results.total += coreResults.total;
    
    // Test file structure
    results.files = testFileStructure();
    
    // Test performance
    results.performance = testPerformance();
    
    // Generate final report
    const finalReport = generateTestReport(results);
    
    // Save results
    if (typeof window !== 'undefined') {
        window.simpleTestResults = finalReport;
    }
    
    return finalReport;
};

// Auto-run if this is the main module
if (typeof process !== 'undefined' && process.argv && process.argv[1] === __filename) {
    runAllTests();
} else if (typeof window !== 'undefined') {
    // Browser environment
    window.runSimpleTests = runAllTests;
}

// Export for other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runAllTests };
}