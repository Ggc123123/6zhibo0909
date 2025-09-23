/**
 * Math Formula Support Module
 * MathJax integration for mathematical formula rendering
 */

class MathFormulaSupport {
    constructor() {
        this.initialized = false;
        this.mathJaxLoaded = false;
        this.formulaCount = 0;
        this.waitForMathJaxAttempts = 0;
        this.maxAttempts = 50; // 5秒最大等待时间
    }

    /**
     * Initialize MathJax support
     */
    async initialize() {
        if (this.initialized) return;

        try {
            await this.waitForMathJax();
            this.configureMathJax();
            this.initialized = true;
            console.log('MathJax support initialized successfully');
        } catch (error) {
            console.error('Failed to initialize MathJax:', error);
            this.showFallbackMessage();
        }
    }

    /**
     * Wait for MathJax to be loaded (since it's loaded async in HTML)
     */
    async waitForMathJax() {
        return new Promise((resolve, reject) => {
            const checkMathJax = () => {
                if (typeof MathJax !== 'undefined' && typeof MathJax.typeset === 'function') {
                    this.mathJaxLoaded = true;
                    resolve();
                } else if (this.waitForMathJaxAttempts >= this.maxAttempts) {
                    reject(new Error('MathJax loading timeout'));
                } else {
                    this.waitForMathJaxAttempts++;
                    setTimeout(checkMathJax, 100); // 每100ms检查一次
                }
            };
            
            checkMathJax();
        });
    }

    /**
     * Configure MathJax options for MathJax v3
     */
    configureMathJax() {
        if (typeof MathJax === 'undefined') return;

        // MathJax v3 is already configured via HTML script, just ensure proper settings
        try {
            // Set global MathJax configuration if not already set
            if (!window.MathJax) {
                window.MathJax = {
                    tex: {
                        inlineMath: [['$', '$'], ['\\(', '\\)']],
                        displayMath: [['$$', '$$'], ['\\[', '\\]']],
                        processEscapes: true,
                        processEnvironments: true
                    },
                    options: {
                        skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre']
                    },
                    startup: {
                        typeset: false  // We'll trigger typeset manually
                    }
                };
            }
            
            console.log('MathJax configuration completed');
        } catch (error) {
            console.warn('MathJax configuration warning:', error);
        }
    }

    /**
     * Process mathematical formulas in HTML content
     */
    processMathFormulas(htmlContent) {
        if (!this.mathJaxLoaded) {
            console.warn('MathJax not loaded, formulas will not be rendered');
            return htmlContent;
        }

        try {
            // Extract LaTeX formulas from markdown-style syntax
            let processedContent = htmlContent;

            // Process inline math: $formula$
            processedContent = processedContent.replace(/\$([^$]+)\$/g, (match, formula) => {
                return `\\(${formula.trim()}\\)`;
            });

            // Process display math: $$formula$$
            processedContent = processedContent.replace(/\$\$([^$]+)\$\$/g, (match, formula) => {
                return `\\[${formula.trim()}\\]`;
            });

            // Add MathJax processing class
            processedContent = `<div class="math-formula-container">${processedContent}</div>`;

            return processedContent;
        } catch (error) {
            console.error('Error processing math formulas:', error);
            return htmlContent;
        }
    }

    /**
     * Render math formulas in a specific container
     */
    async renderFormulas(container) {
        if (!this.mathJaxLoaded || typeof MathJax === 'undefined') {
            return;
        }

        try {
            // Find all elements with math content
            const mathElements = container.querySelectorAll('.math-formula-container, .math-display, .math-inline');
            
            if (mathElements.length > 0) {
                // Use MathJax to render the formulas
                await MathJax.typesetPromise(mathElements);
                console.log(`Rendered ${mathElements.length} mathematical formulas`);
            }
        } catch (error) {
            console.error('Error rendering math formulas:', error);
        }
    }

    /**
     * Create math formula editor interface
     */
    createFormulaEditor() {
        const editorHTML = `
            <div class="math-formula-editor" style="display: none;">
                <div class="math-editor-header">
                    <h3>数学公式编辑器</h3>
                    <button class="close-editor" onclick="this.closest('.math-formula-editor').style.display='none'">×</button>
                </div>
                <div class="math-editor-content">
                    <div class="math-editor-tabs">
                        <button class="tab-btn active" data-tab="inline">行内公式</button>
                        <button class="tab-btn" data-tab="display">块级公式</button>
                        <button class="tab-btn" data-tab="templates">模板</button>
                    </div>
                    
                    <div class="math-editor-body">
                        <div class="tab-content active" id="inline-tab">
                            <p>行内公式格式: <code>$公式$</code></p>
                            <textarea class="formula-input" placeholder="例如: E=mc^2"></textarea>
                            <div class="formula-preview"></div>
                            <div class="formula-actions">
                                <button class="insert-formula">插入公式</button>
                                <button class="clear-formula">清空</button>
                            </div>
                        </div>
                        
                        <div class="tab-content" id="display-tab">
                            <p>块级公式格式: <code>$$公式$$</code></p>
                            <textarea class="formula-input" placeholder="例如: \\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}"></textarea>
                            <div class="formula-preview"></div>
                            <div class="formula-actions">
                                <button class="insert-formula">插入公式</button>
                                <button class="clear-formula">清空</button>
                            </div>
                        </div>
                        
                        <div class="tab-content" id="templates-tab">
                            <div class="formula-templates">
                                <div class="template-category">
                                    <h4>基础符号</h4>
                                    <div class="template-buttons">
                                        <button data-formula="\\alpha">α</button>
                                        <button data-formula="\\beta">β</button>
                                        <button data-formula="\\gamma">γ</button>
                                        <button data-formula="\\delta">δ</button>
                                        <button data-formula="\\epsilon">ε</button>
                                        <button data-formula="\\pi">π</button>
                                        <button data-formula="\\sigma">σ</button>
                                        <button data-formula="\\theta">θ</button>
                                        <button data-formula="\\lambda">λ</button>
                                        <button data-formula="\\mu">μ</button>
                                        <button data-formula="\\omega">ω</button>
                                    </div>
                                </div>
                                
                                <div class="template-category">
                                    <h4>运算符号</h4>
                                    <div class="template-buttons">
                                        <button data-formula="\\sum_{i=1}^{n}">求和</button>
                                        <button data-formula="\\int_{a}^{b}">积分</button>
                                        <button data-formula="\\prod_{i=1}^{n}">乘积</button>
                                        <button data-formula="\\lim_{x \\to \\infty}">极限</button>
                                        <button data-formula="\\frac{a}{b}">分数</button>
                                        <button data-formula="\\sqrt{x}">平方根</button>
                                        <button data-formula="\\sqrt[n]{x}">n次根</button>
                                    </div>
                                </div>
                                
                                <div class="template-category">
                                    <h4>常用公式</h4>
                                    <div class="template-buttons">
                                        <button data-formula="E=mc^2">质能方程</button>
                                        <button data-formula="a^2 + b^2 = c^2">勾股定理</button>
                                        <button data-formula="e^{i\\pi} + 1 = 0">欧拉恒等式</button>
                                        <button data-formula="\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\epsilon_0}">高斯定律</button>
                                        <button data-formula="F = ma">牛顿第二定律</button>
                                        <button data-formula="\\frac{d}{dx}[f(x)g(x)] = f'(x)g(x) + f(x)g'(x)">乘积法则</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add the formula editor to the page
        const editorContainer = document.createElement('div');
        editorContainer.innerHTML = editorHTML;
        document.body.appendChild(editorContainer);

        // Add event listeners
        this.setupFormulaEditorEvents();
    }

    /**
     * Setup formula editor event listeners
     */
    setupFormulaEditorEvents() {
        const editor = document.querySelector('.math-formula-editor');
        if (!editor) return;

        // Tab switching
        const tabButtons = editor.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const tabId = btn.getAttribute('data-tab');
                const tabContents = editor.querySelectorAll('.tab-content');
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${tabId}-tab`) {
                        content.classList.add('active');
                    }
                });
            });
        });

        // Formula input preview
        const formulaInputs = editor.querySelectorAll('.formula-input');
        formulaInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                const formula = e.target.value;
                const preview = e.target.parentNode.querySelector('.formula-preview');
                
                if (formula && preview) {
                    const isInline = e.target.closest('#inline-tab');
                    const wrappedFormula = isInline ? `$${formula}$` : `$$${formula}$$`;
                    preview.innerHTML = this.processMathFormulas(wrappedFormula);
                    
                    // Render the preview
                    setTimeout(() => {
                        if (typeof MathJax !== 'undefined') {
                            MathJax.typesetPromise([preview]).catch(console.error);
                        }
                    }, 100);
                }
            });
        });

        // Template buttons
        const templateButtons = editor.querySelectorAll('[data-formula]');
        templateButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const formula = btn.getAttribute('data-formula');
                const activeTab = editor.querySelector('.tab-content.active .formula-input');
                if (activeTab) {
                    activeTab.value = formula;
                    activeTab.dispatchEvent(new Event('input'));
                }
            });
        });

        // Insert formula button
        const insertButtons = editor.querySelectorAll('.insert-formula');
        insertButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.closest('.tab-content').querySelector('.formula-input');
                const formula = input.value;
                if (formula) {
                    const isInline = btn.closest('#inline-tab');
                    const wrappedFormula = isInline ? `$${formula}$` : `$$${formula}$$`;
                    
                    // Insert into markdown editor
                    const markdownEditor = document.getElementById('markdownEditor');
                    if (markdownEditor) {
                        const start = markdownEditor.selectionStart;
                        const end = markdownEditor.selectionEnd;
                        const text = markdownEditor.value;
                        const before = text.substring(0, start);
                        const after = text.substring(end);
                        
                        markdownEditor.value = before + wrappedFormula + after;
                        markdownEditor.selectionStart = markdownEditor.selectionEnd = start + wrappedFormula.length;
                        markdownEditor.focus();
                        
                        // Trigger preview update
                        markdownEditor.dispatchEvent(new Event('input'));
                    }
                    
                    // Close editor
                    editor.style.display = 'none';
                    input.value = '';
                }
            });
        });

        // Clear formula button
        const clearButtons = editor.querySelectorAll('.clear-formula');
        clearButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.closest('.tab-content').querySelector('.formula-input');
                const preview = btn.closest('.tab-content').querySelector('.formula-preview');
                input.value = '';
                preview.innerHTML = '';
            });
        });
    }

    /**
     * Show math formula button in toolbar
     */
    addMathFormulaButton() {
        const toolbar = document.querySelector('.editor-panel .panel-header');
        if (!toolbar) return;

        const mathButton = document.createElement('button');
        mathButton.className = 'btn btn-secondary math-formula-btn';
        mathButton.innerHTML = `
            <svg class="icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3 3h10v1H3V3zm0 4h10v1H3V7zm0 4h6v1H3v-1zm0 4h10v1H3v-1z"/>
            </svg>
            公式
        `;
        mathButton.title = '插入数学公式';
        mathButton.onclick = () => {
            const editor = document.querySelector('.math-formula-editor');
            if (editor) {
                editor.style.display = 'block';
            }
        };

        toolbar.appendChild(mathButton);
    }

    /**
     * Show fallback message when MathJax fails to load
     */
    showFallbackMessage() {
        const message = document.createElement('div');
        message.className = 'math-formula-fallback';
        message.innerHTML = `
            <p>数学公式功能暂时不可用，请检查网络连接后刷新页面。</p>
            <p>您仍可以使用 LaTeX 语法编写公式：行内公式用 $公式$，块级公式用 $$公式$$</p>
        `;
        message.style.cssText = `
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            color: #856404;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        `;

        const preview = document.getElementById('markdownPreview');
        if (preview) {
            preview.appendChild(message);
        }
    }

    /**
     * Get statistics about formula usage
     */
    getFormulaStats() {
        return {
            initialized: this.initialized,
            mathJaxLoaded: this.mathJaxLoaded,
            formulaCount: this.formulaCount,
            supported: this.mathJaxLoaded
        };
    }
}

// Auto-initialize when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const mathSupport = new MathFormulaSupport();
        mathSupport.initialize().then(() => {
            // Create formula editor interface
            mathSupport.createFormulaEditor();
            
            // Add math formula button
            mathSupport.addMathFormulaButton();
            
            // Store globally for access
            window.mathFormulaSupport = mathSupport;
            
            console.log('Math formula support initialized');
        });
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MathFormulaSupport;
} else if (typeof window !== 'undefined') {
    window.MathFormulaSupport = MathFormulaSupport;
}