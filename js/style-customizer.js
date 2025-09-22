/**
 * Style Customization Module
 * Provides UI for customizing template styles in real-time
 */

class StyleCustomizer {
    constructor() {
        this.customizations = new Map();
        this.currentTemplate = 'anthropic';
        this.defaultStyles = new Map();
        this.initializeDefaultStyles();
    }

    /**
     * Initialize default style values
     */
    initializeDefaultStyles() {
        this.defaultStyles.set('fontSize', {
            value: '16px',
            min: '12px',
            max: '24px',
            step: '1px',
            label: '字体大小',
            unit: 'px'
        });

        this.defaultStyles.set('lineHeight', {
            value: '1.6',
            min: '1.2',
            max: '2.0',
            step: '0.1',
            label: '行间距',
            unit: ''
        });

        this.defaultStyles.set('paragraphSpacing', {
            value: '16px',
            min: '8px',
            max: '32px',
            step: '2px',
            label: '段落间距',
            unit: 'px'
        });

        this.defaultStyles.set('headingSpacing', {
            value: '20px',
            min: '12px',
            max: '40px',
            step: '2px',
            label: '标题间距',
            unit: 'px'
        });

        this.defaultStyles.set('textColor', {
            value: '#333333',
            label: '文字颜色',
            type: 'color'
        });

        this.defaultStyles.set('headingColor', {
            value: '#1a1a1a',
            label: '标题颜色',
            type: 'color'
        });

        this.defaultStyles.set('linkColor', {
            value: '#0066cc',
            label: '链接颜色',
            type: 'color'
        });

        this.defaultStyles.set('backgroundColor', {
            value: '#ffffff',
            label: '背景颜色',
            type: 'color'
        });

        this.defaultStyles.set('fontFamily', {
            value: 'default',
            options: [
                { value: 'default', label: '默认字体' },
                { value: 'serif', label: '衬线字体' },
                { value: 'sans-serif', label: '无衬线字体' },
                { value: 'monospace', label: '等宽字体' }
            ],
            label: '字体类型'
        });

        this.defaultStyles.set('borderRadius', {
            value: '4px',
            min: '0px',
            max: '12px',
            step: '1px',
            label: '圆角大小',
            unit: 'px'
        });

        this.defaultStyles.set('maxWidth', {
            value: '800px',
            min: '400px',
            max: '1200px',
            step: '50px',
            label: '内容宽度',
            unit: 'px'
        });
    }

    /**
     * Create style customization panel
     */
    createCustomizationPanel() {
        const panelHTML = `
            <div class="style-customizer" style="display: none;">
                <div class="customizer-header">
                    <h3>样式自定义</h3>
                    <button class="close-customizer" onclick="this.closest('.style-customizer').style.display='none'">×</button>
                </div>
                
                <div class="customizer-content">
                    <div class="customizer-section">
                        <h4>基础样式</h4>
                        <div class="style-controls">
                            ${this.createStyleControl('fontSize')}
                            ${this.createStyleControl('lineHeight')}
                            ${this.createStyleControl('paragraphSpacing')}
                            ${this.createStyleControl('headingSpacing')}
                        </div>
                    </div>

                    <div class="customizer-section">
                        <h4>颜色设置</h4>
                        <div class="style-controls">
                            ${this.createStyleControl('textColor')}
                            ${this.createStyleControl('headingColor')}
                            ${this.createStyleControl('linkColor')}
                            ${this.createStyleControl('backgroundColor')}
                        </div>
                    </div>

                    <div class="customizer-section">
                        <h4>排版设置</h4>
                        <div class="style-controls">
                            ${this.createStyleControl('fontFamily')}
                            ${this.createStyleControl('borderRadius')}
                            ${this.createStyleControl('maxWidth')}
                        </div>
                    </div>

                    <div class="customizer-actions">
                        <button class="btn btn-primary" onclick="styleCustomizer.applyCustomizations()">应用样式</button>
                        <button class="btn btn-secondary" onclick="styleCustomizer.resetStyles()">重置默认</button>
                        <button class="btn btn-secondary" onclick="styleCustomizer.savePreset()">保存预设</button>
                    </div>

                    <div class="preset-section">
                        <h4>预设样式</h4>
                        <div class="preset-buttons">
                            ${this.createPresetButtons()}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add to page
        const customizerContainer = document.createElement('div');
        customizerContainer.innerHTML = panelHTML;
        document.body.appendChild(customizerContainer);

        // Setup event listeners
        this.setupCustomizerEvents();
    }

    /**
     * Create individual style control
     */
    createStyleControl(styleName) {
        const style = this.defaultStyles.get(styleName);
        if (!style) return '';

        const currentValue = this.customizations.get(styleName) || style.value;
        
        let controlHTML = '';
        
        if (style.type === 'color') {
            controlHTML = `
                <div class="style-control">
                    <label>${style.label}</label>
                    <input type="color" id="style-${styleName}" value="${currentValue}" />
                </div>
            `;
        } else if (style.options) {
            controlHTML = `
                <div class="style-control">
                    <label>${style.label}</label>
                    <select id="style-${styleName}">
                        ${style.options.map(option => 
                            `<option value="${option.value}" ${currentValue === option.value ? 'selected' : ''}>${option.label}</option>`
                        ).join('')}
                    </select>
                </div>
            `;
        } else {
            controlHTML = `
                <div class="style-control">
                    <label>${style.label}</label>
                    <div class="range-control">
                        <input type="range" 
                               id="style-${styleName}" 
                               value="${parseFloat(currentValue)}" 
                               min="${parseFloat(style.min)}" 
                               max="${parseFloat(style.max)}" 
                               step="${parseFloat(style.step)}" />
                        <span class="range-value">${currentValue}</span>
                    </div>
                </div>
            `;
        }

        return controlHTML;
    }

    /**
     * Create preset buttons
     */
    createPresetButtons() {
        const presets = [
            { name: '阅读友好', styles: { fontSize: '18px', lineHeight: '1.8', maxWidth: '700px' } },
            { name: '紧凑显示', styles: { fontSize: '14px', lineHeight: '1.4', maxWidth: '900px' } },
            { name: '大字体', styles: { fontSize: '20px', lineHeight: '1.7', maxWidth: '800px' } },
            { name: '杂志风格', styles: { fontSize: '16px', lineHeight: '1.6', maxWidth: '600px' } }
        ];

        return presets.map(preset => 
            `<button class="preset-btn" data-preset='${JSON.stringify(preset.styles)}'>${preset.name}</button>`
        ).join('');
    }

    /**
     * Setup customizer event listeners
     */
    setupCustomizerEvents() {
        const customizer = document.querySelector('.style-customizer');
        if (!customizer) return;

        // Range input updates
        const rangeInputs = customizer.querySelectorAll('input[type="range"]');
        rangeInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                const valueSpan = e.target.parentNode.querySelector('.range-value');
                if (valueSpan) {
                    valueSpan.textContent = e.target.value + (this.defaultStyles.get(e.target.id.replace('style-', ''))?.unit || '');
                }
            });
        });

        // Preset button clicks
        const presetButtons = customizer.querySelectorAll('.preset-btn');
        presetButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const presetStyles = JSON.parse(e.target.getAttribute('data-preset'));
                this.applyPreset(presetStyles);
            });
        });
    }

    /**
     * Apply customizations to preview
     */
    applyCustomizations() {
        const preview = document.getElementById('markdownPreview');
        if (!preview) return;

        // Build custom CSS
        let customCSS = '';

        this.customizations.forEach((value, key) => {
            switch (key) {
                case 'fontSize':
                    customCSS += `#markdownPreview { font-size: ${value}; }\n`;
                    break;
                case 'lineHeight':
                    customCSS += `#markdownPreview { line-height: ${value}; }\n`;
                    break;
                case 'textColor':
                    customCSS += `#markdownPreview { color: ${value}; }\n`;
                    break;
                case 'headingColor':
                    customCSS += `#markdownPreview h1, #markdownPreview h2, #markdownPreview h3, #markdownPreview h4 { color: ${value}; }\n`;
                    break;
                case 'linkColor':
                    customCSS += `#markdownPreview a { color: ${value}; }\n`;
                    break;
                case 'backgroundColor':
                    customCSS += `#markdownPreview { background-color: ${value}; }\n`;
                    break;
                case 'fontFamily':
                    const fontFamily = this.getFontFamilyValue(value);
                    customCSS += `#markdownPreview { font-family: ${fontFamily}; }\n`;
                    break;
                case 'maxWidth':
                    customCSS += `#markdownPreview { max-width: ${value}; margin: 0 auto; }\n`;
                    break;
                case 'borderRadius':
                    customCSS += `#markdownPreview table, #markdownPreview pre, #markdownPreview blockquote { border-radius: ${value}; }\n`;
                    break;
                case 'paragraphSpacing':
                    customCSS += `#markdownPreview p { margin: ${value} 0; }\n`;
                    break;
                case 'headingSpacing':
                    customCSS += `#markdownPreview h1 { margin: ${value} 0 calc(${value} * 0.8) 0; }\n`;
                    customCSS += `#markdownPreview h2 { margin: calc(${value} * 0.8) 0 calc(${value} * 0.6) 0; }\n`;
                    customCSS += `#markdownPreview h3 { margin: calc(${value} * 0.6) 0 calc(${value} * 0.4) 0; }\n`;
                    break;
            }
        });

        // Apply custom CSS
        this.applyCustomCSS(customCSS);

        // Update success message
        if (window.markdownFormatter && typeof window.markdownFormatter.showMessage === 'function') {
            window.markdownFormatter.showMessage('样式已应用', 'success');
        } else {
            alert('样式已应用');
        }
    }

    /**
     * Get font family CSS value
     */
    getFontFamilyValue(fontOption) {
        const fontFamilies = {
            'default': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            'serif': 'Georgia, "Times New Roman", serif',
            'sans-serif': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            'monospace': '"SF Mono", Monaco, Consolas, monospace'
        };
        return fontFamilies[fontOption] || fontFamilies['default'];
    }

    /**
     * Apply custom CSS to preview
     */
    applyCustomCSS(css) {
        let customStyleElement = document.getElementById('custom-styles');
        if (!customStyleElement) {
            customStyleElement = document.createElement('style');
            customStyleElement.id = 'custom-styles';
            document.head.appendChild(customStyleElement);
        }
        customStyleElement.textContent = css;
    }

    /**
     * Apply preset styles
     */
    applyPreset(presetStyles) {
        Object.keys(presetStyles).forEach(key => {
            const value = presetStyles[key];
            this.customizations.set(key, value);
            
            // Update UI controls
            const control = document.getElementById(`style-${key}`);
            if (control) {
                control.value = value;
                if (control.type === 'range') {
                    const valueSpan = control.parentNode.querySelector('.range-value');
                    if (valueSpan) {
                        valueSpan.textContent = value + (this.defaultStyles.get(key)?.unit || '');
                    }
                }
            }
        });
        
        this.applyCustomizations();
    }

    /**
     * Reset to default styles
     */
    resetStyles() {
        this.customizations.clear();
        
        // Reset UI controls
        this.defaultStyles.forEach((style, key) => {
            const control = document.getElementById(`style-${key}`);
            if (control) {
                control.value = style.value;
                if (control.type === 'range') {
                    const valueSpan = control.parentNode.querySelector('.range-value');
                    if (valueSpan) {
                        valueSpan.textContent = style.value + (style.unit || '');
                    }
                }
            }
        });

        // Remove custom CSS
        const customStyleElement = document.getElementById('custom-styles');
        if (customStyleElement) {
            customStyleElement.remove();
        }

        if (window.markdownFormatter && typeof window.markdownFormatter.showMessage === 'function') {
            window.markdownFormatter.showMessage('样式已重置', 'info');
        } else {
            alert('样式已重置');
        }
    }

    /**
     * Save current customizations as preset
     */
    savePreset() {
        const presetName = prompt('请输入预设名称：');
        if (!presetName) return;

        const presetData = Object.fromEntries(this.customizations);
        localStorage.setItem(`style-preset-${presetName}`, JSON.stringify(presetData));
        
        if (window.markdownFormatter && typeof window.markdownFormatter.showMessage === 'function') {
            window.markdownFormatter.showMessage(`预设 "${presetName}" 已保存`, 'success');
        } else {
            alert(`预设 "${presetName}" 已保存`);
        }
    }

    /**
     * Load saved preset
     */
    loadPreset(presetName) {
        const presetData = localStorage.getItem(`style-preset-${presetName}`);
        if (presetData) {
            const preset = JSON.parse(presetData);
            this.applyPreset(preset);
            return true;
        }
        return false;
    }

    /**
     * Show style customizer
     */
    show() {
        const customizer = document.querySelector('.style-customizer');
        if (customizer) {
            customizer.style.display = 'block';
        }
    }

    /**
     * Hide style customizer
     */
    hide() {
        const customizer = document.querySelector('.style-customizer');
        if (customizer) {
            customizer.style.display = 'none';
        }
    }
}

// Auto-initialize when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        window.styleCustomizer = new StyleCustomizer();
        window.styleCustomizer.createCustomizationPanel();
        
        // Add style customizer button to toolbar
        const toolbar = document.querySelector('.editor-panel .panel-header');
        if (toolbar) {
            const styleButton = document.createElement('button');
            styleButton.className = 'btn btn-secondary style-customizer-btn';
            styleButton.innerHTML = `
                <svg class="icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 4.754a3.246 3.246 0 100 6.492 3.246 3.246 0 000-6.492zM5.754 8a2.246 2.246 0 114.492 0 2.246 2.246 0 01-4.492 0z"/>
                    <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 01-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 01-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 01.52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 011.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 011.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 01.52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 01-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 01-1.255-.52l-.094-.319zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 002.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 001.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 00-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 00-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 00-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 001.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 003.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 002.692-1.115l.094-.319z"/>
                </svg>
                样式
            `;
            styleButton.title = '自定义样式';
            styleButton.onclick = () => {
                window.styleCustomizer.show();
            };
            toolbar.appendChild(styleButton);
        }
        
        console.log('Style customizer initialized');
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StyleCustomizer;
} else if (typeof window !== 'undefined') {
    window.StyleCustomizer = StyleCustomizer;
}