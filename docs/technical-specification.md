# 技术方案文档：
# Markdown一键转公众号排版工具

## 1. 项目概述

### 1.1 项目目标
开发一个纯前端、无后端的工具，将Markdown文档转换为带内联样式的HTML，支持直接复制粘贴到公众号编辑器。

### 1.2 核心价值主张
- **零依赖使用**：单HTML文件，打开即用
- **隐私保护**：所有处理在客户端完成，无数据上传
- **高效排版**：预设多种风格模板，一键切换
- **微信兼容**：输出HTML完全兼容公众号编辑器

### 1.3 技术约束
- 纯前端实现，无后端服务
- 无需注册登录，用完即走
- 支持现代浏览器
- 移动端友好

## 2. 系统架构

### 2.1 技术栈演进分析

**传统Web开发 (2015-2020)**
- jQuery + Bootstrap
- 构建工具：Gulp/Grunt
- 模块化：RequireJS/SystemJS
- 样式：Sass/Less + PostCSS

**现代Web开发 (2020-2024)**
- React/Vue/Angular + TypeScript
- 构建工具：Webpack/Vite
- 样式：CSS-in-JS / CSS Modules
- 部署：JAMstack + Serverless

**最新趋势 (2024-2025)**
- **回归简洁**：原生JavaScript + 现代CSS
- **零构建**：直接在浏览器中运行
- **组件化**：Web Components 原生支持
- **智能优化**：Partial Hydration、Islands Architecture

**为什么选择现代原生栈？**

1. **性能优势**：
   - 无框架运行时开销
   - 更小的包体积
   - 更快的首屏加载

2. **开发效率**：
   - 零配置，开箱即用
   - 标准化技术栈
   - 更好的调试体验

3. **维护性**：
   - 长期稳定的API
   - 更少的依赖更新
   - 更容易的代码审查

4. **兼容性**：
   - 现代浏览器全面支持
   - 渐进式增强策略
   - 降级方案简单

### 2.2 技术栈选择

#### 2.2.1 整体架构图
```
┌─────────────────────────────────────────────────────────┐
│                    用户界面层                           │
├─────────────────┬─────────────────┬─────────────────────┤
│   输入区域      │    控制面板     │     预览区域        │
│  - 文本编辑器   │  - 模板选择     │  - 实时预览         │
│  - 文件上传     │  - 样式调节     │  - HTML源码         │
│  - 工具栏       │  - 操作按钮     │  - 复制按钮         │
└─────────────────┴─────────────────┴─────────────────────┘
┌─────────────────────────────────────────────────────────┐
│                   业务逻辑层                           │
├─────────────────┬─────────────────┬─────────────────────┤
│  Markdown解析   │  样式处理引擎   │   输出处理模块      │
│  - marked.js    │  - CSS选择器    │  - DOM遍历         │
│  - 语法扩展     │  - 样式计算     │  - 内联样式注入     │
│  - 错误处理     │  - 优先级处理   │  - 格式化输出       │
└─────────────────┴─────────────────┴─────────────────────┘
┌─────────────────────────────────────────────────────────┐
│                   数据存储层                           │
├─────────────────┬─────────────────┬─────────────────────┤
│   CSS模板库     │   用户配置      │   临时缓存          │
│  - 预设主题     │  - 本地存储     │  - 编辑状态         │
│  - 样式变量     │  - 偏好设置     │  - 转换结果         │
└─────────────────┴─────────────────┴─────────────────────┘
```

### 2.2 技术栈选择

#### 2.2.1 推荐的现代技术栈对比

根据2024-2025年最新的静态网站开发趋势，以下是几种适合的技术方案：

**方案一：极简原生栈（推荐MVP）**
- **HTML5 + 语义化标签**：构建页面结构
- **CSS3 + 现代特性**：CSS变量、Grid、Flexbox、Container Queries
- **原生JavaScript (ES2023+)**：最新语法特性，无需编译
- **marked.js (CDN)**：轻量级Markdown解析引擎

**方案二：现代框架栈（推荐进阶）**
- **Deno Fresh**：Deno生态的现代Web框架，零配置，TypeScript原生支持
- **Astro**：现代静态站点生成器，支持多种UI框架，部分hydration
- **HTMX**：简化AJAX和DOM操作，减少JavaScript代码量

**方案三：组件化原生方案**
- **Web Components**：浏览器原生组件标准
- **Lit**：轻量级Web Components库
- **Stencil**：Web Components编译器

#### 2.2.2 技术栈选择建议

对于MVP项目，我推荐采用**方案一（极简原生栈）**，理由如下：

**优势：**
1. **零学习成本**：使用标准Web技术
2. **零构建步骤**：直接在浏览器中运行
3. **最佳性能**：无框架开销
4. **最大兼容性**：支持所有现代浏览器
5. **易于维护**：代码简单直接

**何时考虑其他方案：**
- 项目规模扩大，需要组件化时 → 考虑Web Components
- 需要SEO优化和路由时 → 考虑Astro
- 需要后端API时 → 考虑Deno Fresh

#### 2.2.3 核心API选择
- **Clipboard API**：复制到剪贴板
- **File API**：文件上传和读取
- **LocalStorage**：用户偏好存储
- **Drag & Drop API**：文件拖拽上传

#### 2.2.4 现代CSS技术特性

**CSS变量 (Custom Properties)**
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --border-radius: 8px;
    --transition: all 0.3s ease;
}

/* 动态主题切换 */
[data-theme="dark"] {
    --primary-color: #3b82f6;
    --secondary-color: #94a3b8;
}
```

**CSS Grid 和 Flexbox**
```css
/* 现代布局方案 */
.container {
    display: grid;
    grid-template-columns: 1fr 300px 1fr;
    gap: 20px;
}

@media (max-width: 1024px) {
    .container {
        grid-template-columns: 1fr;
    }
}
```

**Container Queries (2024年主流)**
```css
/* 基于容器而非视口的响应式设计 */
.card {
    container-type: inline-size;
}

@container (min-width: 400px) {
    .card {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }
}
```

**CSS Layers (2024年新特性)**
```css
/* 样式优先级管理 */
@layer reset, base, theme, components;

@layer theme {
    .primary-btn {
        background: var(--primary-color);
    }
}
```

#### 2.2.5 现代JavaScript特性 (ES2023+)

**新语法特性**
```javascript
// 数组分组 (ES2023)
const grouped = Object.groupBy(users, user => user.role);

// 查找最后一个 (ES2023)
const lastEven = numbers.findLast(n => n % 2 === 0);

// WeakMap 支持 Symbol 作为键 (ES2023)
const sym = Symbol('description');
const weakMap = new WeakMap();
weakMap.set(obj, sym);

// Hashbang 支持 (ES2023)
#!/usr/bin/env node
console.log('Hello, ES2023!');
```

**现代异步处理**
```javascript
// Top-level await (ES2022)
const data = await fetch('/api/data').then(res => res.json());

// AbortController 增强
const controller = new AbortController();
const signal = controller.signal;

fetch('/api/data', { signal })
    .then(response => response.json())
    .catch(err => {
        if (err.name === 'AbortError') {
            console.log('请求被取消');
        }
    });

// 计划中的 ES2024 特性
// Promise.withResolvers()
// Object.groupBy()
// Map.groupBy()
```

#### 2.2.6 Web Components 进阶用法

**自定义元素**
```javascript
class MarkdownEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.render();
    }
    
    connectedCallback() {
        this.setupEventListeners();
    }
    
    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    padding: 16px;
                }
                
                .editor {
                    width: 100%;
                    min-height: 200px;
                    border: none;
                    outline: none;
                    font-family: monospace;
                }
            </style>
            <textarea class="editor"></textarea>
        `;
    }
    
    setupEventListeners() {
        const editor = this.shadowRoot.querySelector('.editor');
        editor.addEventListener('input', (e) => {
            this.dispatchEvent(new CustomEvent('markdown-change', {
                detail: { value: e.target.value }
            }));
        });
    }
}

customElements.define('markdown-editor', MarkdownEditor);
```

**使用方式**
```html
<markdown-editor id="editor"></markdown-editor>

<script>
    const editor = document.getElementById('editor');
    editor.addEventListener('markdown-change', (e) => {
        console.log('Markdown changed:', e.detail.value);
    });
</script>
```

#### 2.2.7 不使用的技术
- ❌ 前端框架 (React/Vue/Angular)
- ❌ 构建工具 (Webpack/Vite)
- ❌ 后端服务
- ❌ 数据库
- ❌ 用户认证系统

## 3. 核心模块设计

### 3.1 Markdown解析模块
```javascript
// 功能：将Markdown文本转换为HTML
// 输入：Markdown字符串
// 输出：HTML字符串
class MarkdownParser {
  constructor() {
    this.marked = marked; // CDN引入的marked.js
    this.configureParser();
  }
  
  configureParser() {
    // 配置marked.js选项
    marked.setOptions({
      breaks: true,
      gfm: true,
      headerIds: false,
      mangle: false
    });
  }
  
  parse(markdown) {
    return marked.parse(markdown);
  }
}
```

### 3.2 CSS内联引擎
```javascript
// 功能：将CSS样式转换为内联style属性
// 输入：HTML字符串 + CSS样式表
// 输出：带内联样式的HTML字符串
class CSSInliner {
  constructor() {
    this.cssRules = [];
    this.styleCache = new Map();
  }
  
  loadCSS(cssText) {
    // 解析CSS文本为规则对象
    this.cssRules = this.parseCSS(cssText);
  }
  
  inlineStyles(html) {
    // 遍历DOM树，应用内联样式
    const dom = this.parseHTML(html);
    this.processNode(dom);
    return this.serializeHTML(dom);
  }
  
  processNode(node) {
    // 递归处理每个节点
    if (node.nodeType === 1) { // 元素节点
      const styles = this.getMatchedStyles(node);
      if (styles) {
        node.setAttribute('style', styles);
      }
    }
    
    // 处理子节点
    for (let child of node.childNodes) {
      this.processNode(child);
    }
  }
}
```

### 3.3 模板管理系统
```javascript
// 功能：管理CSS模板和样式切换
class TemplateManager {
  constructor() {
    this.templates = new Map();
    this.currentTemplate = null;
    this.loadDefaultTemplates();
  }
  
  loadDefaultTemplates() {
    // 加载预设模板
    this.templates.set('investment', {
      name: '内资风',
      css: this.getInvestmentCSS()
    });
    
    this.templates.set('tech', {
      name: '科技感',
      css: this.getTechCSS()
    });
    
    this.templates.set('minimal', {
      name: '简约风',
      css: this.getMinimalCSS()
    });
  }
  
  applyTemplate(templateName) {
    const template = this.templates.get(templateName);
    if (template) {
      this.currentTemplate = template;
      return template.css;
    }
    return null;
  }
}
```

### 3.4 文件处理模块
```javascript
// 功能：处理文件上传和读取
class FileHandler {
  constructor() {
    this.supportedTypes = ['text/markdown', 'text/plain'];
    this.maxSize = 10 * 1024 * 1024; // 10MB
  }
  
  async readFile(file) {
    return new Promise((resolve, reject) => {
      if (!this.validateFile(file)) {
        reject(new Error('文件格式不支持或文件过大'));
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(new Error('文件读取失败'));
      reader.readAsText(file, 'UTF-8');
    });
  }
  
  validateFile(file) {
    return this.supportedTypes.includes(file.type) && 
           file.size <= this.maxSize;
  }
}
```

## 4. 用户界面设计

### 4.1 页面布局
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown转公众号排版工具</title>
    <style>
        /* 全局样式 */
        :root {
            --primary-color: #2563eb;
            --secondary-color: #64748b;
            --success-color: #22c55e;
            --border-color: #e2e8f0;
            --bg-color: #f8fafc;
            --text-color: #1e293b;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .main-content {
            display: grid;
            grid-template-columns: 1fr 300px 1fr;
            gap: 20px;
            height: 80vh;
        }
        
        .editor-panel, .preview-panel {
            background: white;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }
        
        .panel-header {
            padding: 15px;
            border-bottom: 1px solid var(--border-color);
            font-weight: 600;
            background: #f8fafc;
        }
        
        .panel-content {
            flex: 1;
            padding: 20px;
            overflow: auto;
        }
        
        .control-panel {
            background: white;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            padding: 20px;
        }
        
        .editor-textarea {
            width: 100%;
            height: 100%;
            border: none;
            outline: none;
            resize: none;
            font-family: 'Monaco', 'Menlo', monospace;
            font-size: 14px;
            line-height: 1.6;
        }
        
        .preview-content {
            width: 100%;
            height: 100%;
            border: none;
            outline: none;
        }
        
        .template-selector {
            margin-bottom: 20px;
        }
        
        .template-buttons {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        .template-btn {
            padding: 10px;
            border: 1px solid var(--border-color);
            border-radius: 6px;
            background: white;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .template-btn:hover {
            border-color: var(--primary-color);
            background: #f0f9ff;
        }
        
        .template-btn.active {
            border-color: var(--primary-color);
            background: var(--primary-color);
            color: white;
        }
        
        .action-buttons {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 20px;
        }
        
        .action-btn {
            padding: 12px;
            border: none;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .primary-btn {
            background: var(--primary-color);
            color: white;
        }
        
        .primary-btn:hover {
            background: #1d4ed8;
        }
        
        .secondary-btn {
            background: var(--secondary-color);
            color: white;
        }
        
        .secondary-btn:hover {
            background: #475569;
        }
        
        .file-upload {
            margin-bottom: 20px;
        }
        
        .file-input {
            display: none;
        }
        
        .file-label {
            display: block;
            padding: 10px;
            border: 2px dashed var(--border-color);
            border-radius: 6px;
            text-align: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .file-label:hover {
            border-color: var(--primary-color);
            background: #f0f9ff;
        }
        
        .file-label.dragover {
            border-color: var(--primary-color);
            background: #dbeafe;
        }
        
        .stats {
            margin-top: 20px;
            padding: 15px;
            background: #f8fafc;
            border-radius: 6px;
            font-size: 14px;
        }
        
        .stats-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }
        
        .success-message {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: var(--success-color);
            color: white;
            border-radius: 6px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transform: translateX(400px);
            transition: transform 0.3s;
        }
        
        .success-message.show {
            transform: translateX(0);
        }
        
        @media (max-width: 1024px) {
            .main-content {
                grid-template-columns: 1fr;
                grid-template-rows: 1fr auto 1fr;
                height: auto;
            }
            
            .control-panel {
                order: 2;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Markdown转公众号排版工具</h1>
            <p>简洁高效的Markdown转公众号排版解决方案</p>
        </div>
        
        <div class="main-content">
            <!-- 编辑面板 -->
            <div class="editor-panel">
                <div class="panel-header">
                    <span>Markdown编辑器</span>
                </div>
                <div class="panel-content">
                    <textarea class="editor-textarea" placeholder="在这里输入Markdown内容，或上传.md文件..."></textarea>
                </div>
            </div>
            
            <!-- 控制面板 -->
            <div class="control-panel">
                <div class="file-upload">
                    <input type="file" id="file-input" class="file-input" accept=".md,.txt">
                    <label for="file-input" class="file-label">
                        📁 点击或拖拽上传.md文件
                    </label>
                </div>
                
                <div class="template-selector">
                    <h3>选择排版风格</h3>
                    <div class="template-buttons">
                        <button class="template-btn active" data-template="investment">
                            内资风
                        </button>
                        <button class="template-btn" data-template="tech">
                            科技感
                        </button>
                        <button class="template-btn" data-template="minimal">
                            简约风
                        </button>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button class="action-btn primary-btn" id="copy-btn">
                        📋 一键复制HTML
                    </button>
                    <button class="action-btn secondary-btn" id="clear-btn">
                        🗑️ 清空内容
                    </button>
                </div>
                
                <div class="stats">
                    <div class="stats-item">
                        <span>字符数：</span>
                        <span id="char-count">0</span>
                    </div>
                    <div class="stats-item">
                        <span>预计阅读时间：</span>
                        <span id="reading-time">0分钟</span>
                    </div>
                </div>
            </div>
            
            <!-- 预览面板 -->
            <div class="preview-panel">
                <div class="panel-header">
                    <span>预览效果</span>
                </div>
                <div class="panel-content">
                    <div class="preview-content" id="preview">
                        <!-- 预览内容将在这里显示 -->
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div class="success-message" id="success-message">
        HTML已复制到剪贴板！
    </div>
    
    <!-- 引入marked.js -->
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
    
    <!-- 应用逻辑 -->
    <script>
        // 这里将放置应用的主要JavaScript代码
    </script>
</body>
</html>
```

### 4.2 CSS模板设计

#### 4.2.1 内资风模板
```css
/* 内资风模板 - 专业、稳重、适合金融报告 */
.investment-theme {
    font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: #333;
    line-height: 1.8;
}

.investment-theme h1 {
    font-size: 28px;
    color: #1a1a1a;
    border-bottom: 3px solid #2c5aa0;
    padding-bottom: 10px;
    margin-bottom: 20px;
}

.investment-theme h2 {
    font-size: 22px;
    color: #2c5aa0;
    margin-top: 30px;
    margin-bottom: 15px;
}

.investment-theme h3 {
    font-size: 18px;
    color: #4a4a4a;
    margin-top: 25px;
    margin-bottom: 12px;
}

.investment-theme p {
    margin-bottom: 16px;
    text-align: justify;
}

.investment-theme ul, .investment-theme ol {
    margin-bottom: 16px;
    padding-left: 25px;
}

.investment-theme li {
    margin-bottom: 8px;
}

.investment-theme blockquote {
    border-left: 4px solid #2c5aa0;
    padding-left: 20px;
    margin: 20px 0;
    background: #f8f9fa;
    padding: 15px 20px;
}

.investment-theme code {
    background: #f5f5f5;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: 'Consolas', 'Monaco', monospace;
}

.investment-theme pre {
    background: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 5px;
    padding: 15px;
    overflow-x: auto;
}

.investment-theme a {
    color: #2c5aa0;
    text-decoration: none;
}

.investment-theme a:hover {
    text-decoration: underline;
}

.investment-theme table {
    width: 100%;
    border-collapse: collapse;
    margin: 20px 0;
}

.investment-theme th, .investment-theme td {
    border: 1px solid #ddd;
    padding: 12px;
    text-align: left;
}

.investment-theme th {
    background: #f8f9fa;
    font-weight: 600;
}
```

#### 4.2.2 科技感模板
```css
/* 科技感模板 - 现代、简洁、适合技术内容 */
.tech-theme {
    font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: #e0e0e0;
    line-height: 1.7;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;
    border-radius: 10px;
}

.tech-theme h1 {
    font-size: 32px;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
    margin-bottom: 25px;
    font-weight: 700;
}

.tech-theme h2 {
    font-size: 24px;
    color: #a8dadc;
    margin-top: 35px;
    margin-bottom: 18px;
    border-left: 4px solid #457b9d;
    padding-left: 15px;
}

.tech-theme h3 {
    font-size: 20px;
    color: #f1faee;
    margin-top: 28px;
    margin-bottom: 15px;
}

.tech-theme p {
    margin-bottom: 18px;
    text-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

.tech-theme ul, .tech-theme ol {
    margin-bottom: 18px;
    padding-left: 30px;
}

.tech-theme li {
    margin-bottom: 10px;
}

.tech-theme blockquote {
    border-left: 4px solid #457b9d;
    padding-left: 20px;
    margin: 25px 0;
    background: rgba(255,255,255,0.1);
    padding: 18px 25px;
    border-radius: 8px;
    backdrop-filter: blur(10px);
}

.tech-theme code {
    background: rgba(255,255,255,0.2);
    padding: 4px 8px;
    border-radius: 4px;
    font-family: 'SF Mono', 'Monaco', monospace;
    color: #fff;
}

.tech-theme pre {
    background: rgba(0,0,0,0.3);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 8px;
    padding: 20px;
    overflow-x: auto;
    backdrop-filter: blur(5px);
}

.tech-theme a {
    color: #a8dadc;
    text-decoration: none;
    border-bottom: 1px dashed transparent;
    transition: all 0.3s;
}

.tech-theme a:hover {
    border-bottom-color: #a8dadc;
}

.tech-theme table {
    width: 100%;
    border-collapse: collapse;
    margin: 25px 0;
    background: rgba(255,255,255,0.1);
    border-radius: 8px;
    overflow: hidden;
}

.tech-theme th, .tech-theme td {
    border: 1px solid rgba(255,255,255,0.2);
    padding: 15px;
    text-align: left;
}

.tech-theme th {
    background: rgba(255,255,255,0.2);
    font-weight: 600;
    color: #fff;
}
```

#### 4.2.3 简约风模板
```css
/* 简约风模板 - 清爽、优雅、适合日常内容 */
.minimal-theme {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    color: #374151;
    line-height: 1.7;
    font-size: 16px;
}

.minimal-theme h1 {
    font-size: 32px;
    color: #111827;
    font-weight: 800;
    margin-bottom: 24px;
    letter-spacing: -0.025em;
}

.minimal-theme h2 {
    font-size: 24px;
    color: #1f2937;
    margin-top: 40px;
    margin-bottom: 20px;
    font-weight: 700;
    letter-spacing: -0.025em;
}

.minimal-theme h3 {
    font-size: 20px;
    color: #374151;
    margin-top: 32px;
    margin-bottom: 16px;
    font-weight: 600;
}

.minimal-theme p {
    margin-bottom: 20px;
    color: #4b5563;
}

.minimal-theme ul, .minimal-theme ol {
    margin-bottom: 20px;
    padding-left: 30px;
}

.minimal-theme li {
    margin-bottom: 12px;
    color: #4b5563;
}

.minimal-theme blockquote {
    border-left: 3px solid #d1d5db;
    padding-left: 20px;
    margin: 30px 0;
    color: #6b7280;
    font-style: italic;
}

.minimal-theme code {
    background: #f3f4f6;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: 'SF Mono', 'Monaco', monospace;
    font-size: 0.9em;
}

.minimal-theme pre {
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 20px;
    overflow-x: auto;
    font-family: 'SF Mono', 'Monaco', monospace;
}

.minimal-theme a {
    color: #3b82f6;
    text-decoration: none;
}

.minimal-theme a:hover {
    text-decoration: underline;
}

.minimal-theme table {
    width: 100%;
    border-collapse: collapse;
    margin: 30px 0;
}

.minimal-theme th, .minimal-theme td {
    border: 1px solid #e5e7eb;
    padding: 12px;
    text-align: left;
}

.minimal-theme th {
    background: #f9fafb;
    font-weight: 600;
    color: #374151;
}
```

## 5. 核心算法实现

### 5.1 CSS内联算法
```javascript
/**
 * CSS内联算法实现
 * 将CSS样式规则转换为内联style属性
 */
class CSSInliner {
    constructor() {
        this.cssRules = [];
        this specificityCache = new Map();
    }

    /**
     * 解析CSS文本为规则对象
     * @param {string} cssText - CSS文本
     * @returns {Array} 规则对象数组
     */
    parseCSS(cssText) {
        const rules = [];
        const rulePattern = /([^{]+)\{([^}]*)\}/g;
        let match;

        while ((match = rulePattern.exec(cssText)) !== null) {
            const selectors = match[1].trim();
            const declarations = match[2].trim();
            
            const rule = {
                selectors: selectors.split(',').map(s => s.trim()),
                declarations: this.parseDeclarations(declarations),
                specificity: this.calculateSpecificity(selectors)
            };
            
            rules.push(rule);
        }
        
        return rules;
    }

    /**
     * 解析CSS声明
     * @param {string} declarationsText - 声明文本
     * @returns {Object} 声明对象
     */
    parseDeclarations(declarationsText) {
        const declarations = {};
        const declarationPattern = /([^:]+):\s*([^;]+);?/g;
        let match;

        while ((match = declarationPattern.exec(declarationsText)) !== null) {
            const property = match[1].trim();
            const value = match[2].trim();
            declarations[property] = value;
        }
        
        return declarations;
    }

    /**
     * 计算CSS选择器特异性
     * @param {string} selector - CSS选择器
     * @returns {Object} 特异性对象
     */
    calculateSpecificity(selector) {
        const specificity = { a: 0, b: 0, c: 0 };
        
        // 移除伪类和伪元素
        const cleanSelector = selector.replace(/::?[a-zA-Z-]+/g, '');
        
        // 计算ID选择器
        specificity.a = (cleanSelector.match(/#[a-zA-Z0-9_-]+/g) || []).length;
        
        // 计算类选择器、属性选择器、伪类
        specificity.b = (cleanSelector.match(/\.[a-zA-Z0-9_-]+/g) || []).length +
                       (cleanSelector.match(/\[[^\]]+\]/g) || []).length;
        
        // 计算元素选择器、伪元素
        specificity.c = (cleanSelector.match(/^[a-zA-Z0-9_-]+|[^\\]([a-zA-Z0-9_-]+)/g) || []).length;
        
        return specificity;
    }

    /**
     * 检查元素是否匹配选择器
     * @param {Element} element - DOM元素
     * @param {string} selector - CSS选择器
     * @returns {boolean} 是否匹配
     */
    matchesSelector(element, selector) {
        try {
            return element.matches(selector);
        } catch (e) {
            // 处理复杂选择器
            return this.matchesComplexSelector(element, selector);
        }
    }

    /**
     * 处理复杂选择器匹配
     * @param {Element} element - DOM元素
     * @param {string} selector - CSS选择器
     * @returns {boolean} 是否匹配
     */
    matchesComplexSelector(element, selector) {
        // 简化实现，实际应用中需要完整的选择器引擎
        const parts = selector.split(' ');
        let currentElement = element;
        
        for (let i = parts.length - 1; i >= 0; i--) {
            const part = parts[i].trim();
            if (!currentElement) return false;
            
            if (!this.matchesSimpleSelector(currentElement, part)) {
                return false;
            }
            
            currentElement = currentElement.parentElement;
        }
        
        return true;
    }

    /**
     * 简单选择器匹配
     * @param {Element} element - DOM元素
     * @param {string} selector - CSS选择器
     * @returns {boolean} 是否匹配
     */
    matchesSimpleSelector(element, selector) {
        // 处理ID选择器
        if (selector.startsWith('#')) {
            return element.id === selector.substring(1);
        }
        
        // 处理类选择器
        if (selector.startsWith('.')) {
            return element.classList.contains(selector.substring(1));
        }
        
        // 处理元素选择器
        if (selector === element.tagName.toLowerCase()) {
            return true;
        }
        
        return false;
    }

    /**
     * 获取元素匹配的所有样式声明
     * @param {Element} element - DOM元素
     * @returns {Object} 样式声明对象
     */
    getMatchedStyles(element) {
        const matchedDeclarations = {};
        
        for (const rule of this.cssRules) {
            for (const selector of rule.selectors) {
                if (this.matchesSelector(element, selector)) {
                    // 合并声明，考虑特异性
                    for (const [property, value] of Object.entries(rule.declarations)) {
                        const existingSpecificity = matchedDeclarations[property]?.specificity || { a: 0, b: 0, c: 0 };
                        
                        if (this.compareSpecificity(rule.specificity, existingSpecificity) > 0) {
                            matchedDeclarations[property] = {
                                value: value,
                                specificity: rule.specificity
                            };
                        }
                    }
                }
            }
        }
        
        // 转换为CSS文本
        return Object.entries(matchedDeclarations)
            .map(([property, data]) => `${property}: ${data.value}`)
            .join('; ');
    }

    /**
     * 比较特异性
     * @param {Object} spec1 - 特异性1
     * @param {Object} spec2 - 特异性2
     * @returns {number} 比较结果
     */
    compareSpecificity(spec1, spec2) {
        if (spec1.a !== spec2.a) return spec1.a - spec2.a;
        if (spec1.b !== spec2.b) return spec1.b - spec2.b;
        return spec1.c - spec2.c;
    }

    /**
     * 将内联样式应用到HTML
     * @param {string} html - HTML字符串
     * @returns {string} 处理后的HTML
     */
    inlineStyles(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const container = doc.createElement('div');
        container.innerHTML = html;
        
        this.processElement(container);
        
        return container.innerHTML;
    }

    /**
     * 递归处理元素
     * @param {Element} element - DOM元素
     */
    processElement(element) {
        // 应用内联样式
        const styles = this.getMatchedStyles(element);
        if (styles) {
            const existingStyles = element.getAttribute('style') || '';
            element.setAttribute('style', existingStyles + (existingStyles ? '; ' : '') + styles);
        }
        
        // 递归处理子元素
        for (const child of element.children) {
            this.processElement(child);
        }
    }
}
```

### 5.2 Markdown处理算法
```javascript
/**
 * Markdown处理引擎
 * 扩展marked.js功能，添加自定义处理
 */
class MarkdownProcessor {
    constructor() {
        this.customRenderer = this.createCustomRenderer();
        this.setupMarked();
    }

    /**
     * 设置marked.js
     */
    setupMarked() {
        marked.setOptions({
            renderer: this.customRenderer,
            breaks: true,
            gfm: true,
            headerIds: false,
            mangle: false,
            sanitize: false,
            smartLists: true,
            smartypants: true
        });
    }

    /**
     * 创建自定义渲染器
     * @returns {Object} 自定义渲染器
     */
    createCustomRenderer() {
        const renderer = new marked.Renderer();
        
        // 自定义标题渲染
        renderer.heading = function(text, level) {
            const anchor = text.toLowerCase().replace(/[^\w]+/g, '-');
            return `<h${level} id="${anchor}">${text}</h${level}>`;
        };
        
        // 自定义链接渲染
        renderer.link = function(href, title, text) {
            const titleAttr = title ? ` title="${title}"` : '';
            return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`;
        };
        
        // 自定义图片渲染
        renderer.image = function(href, title, text) {
            const titleAttr = title ? ` title="${title}"` : '';
            return `<img src="${href}" alt="${text}"${titleAttr} style="max-width: 100%; height: auto; border-radius: 4px;">`;
        };
        
        // 自定义代码块渲染
        renderer.code = function(code, language) {
            const lang = language || 'text';
            return `<pre><code class="language-${lang}">${this.escape(code)}</code></pre>`;
        };
        
        // 自定义表格渲染
        renderer.table = function(header, body) {
            return `<table class="custom-table">
                <thead>${header}</thead>
                <tbody>${body}</tbody>
            </table>`;
        };
        
        return renderer;
    }

    /**
     * 处理Markdown文本
     * @param {string} markdown - Markdown文本
     * @returns {string} HTML字符串
     */
    process(markdown) {
        if (!markdown || typeof markdown !== 'string') {
            return '<p>请输入有效的Markdown内容</p>';
        }
        
        try {
            // 预处理：修复常见的Markdown格式问题
            const processed = this.preprocessMarkdown(markdown);
            
            // 转换为HTML
            let html = marked.parse(processed);
            
            // 后处理：添加额外的样式和结构
            html = this.postprocessHTML(html);
            
            return html;
        } catch (error) {
            console.error('Markdown处理错误:', error);
            return `<p>Markdown处理错误: ${error.message}</p>`;
        }
    }

    /**
     * 预处理Markdown文本
     * @param {string} markdown - Markdown文本
     * @returns {string} 处理后的文本
     */
    preprocessMarkdown(markdown) {
        return markdown
            // 修复空行问题
            .replace(/\n{3,}/g, '\n\n')
            // 修复列表格式
            .replace(/^(\s*\d+\.\s+[^\n]+)\n(?!\s*\d+\.)/gm, '$1\n')
            // 添加表格边框
            .replace(/\|(.+)\|\n\|\s*[-:]+\s*\|\s*[-:]+\s*\|/g, (match) => {
                return match.replace(/\|/g, '|').replace(/\s*-\s*/g, '---');
            });
    }

    /**
     * 后处理HTML
     * @param {string} html - HTML字符串
     * @returns {string} 处理后的HTML
     */
    postprocessHTML(html) {
        return html
            // 为段落添加类名
            .replace(/<p>/g, '<p class="markdown-paragraph">')
            // 为代码块添加语法高亮
            .replace(/<pre><code class="language-([^"]+)">/g, '<pre><code class="language-$1 highlight">')
            // 为表格添加响应式容器
            .replace(/<table>/g, '<div class="table-container"><table>')
            .replace(/<\/table>/g, '</table></div>')
            // 为链接添加安全属性
            .replace(/<a href=/g, '<a rel="noopener noreferrer" href=');
    }

    /**
     * HTML转义
     * @param {string} html - HTML字符串
     * @returns {string} 转义后的字符串
     */
    escape(html) {
        return html
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
}
```

## 6. 性能优化策略

### 6.1 渲染性能优化
```javascript
/**
 * 渲染性能优化器
 */
class PerformanceOptimizer {
    constructor() {
        this.debounceTimers = new Map();
        this.renderCache = new Map();
        this.maxCacheSize = 50;
    }

    /**
     * 防抖函数
     * @param {Function} func - 要防抖的函数
     * @param {number} delay - 延迟时间
     * @returns {Function} 防抖后的函数
     */
    debounce(func, delay) {
        return (...args) => {
            const key = func.name || 'anonymous';
            
            if (this.debounceTimers.has(key)) {
                clearTimeout(this.debounceTimers.get(key));
            }
            
            const timer = setTimeout(() => {
                func.apply(this, args);
                this.debounceTimers.delete(key);
            }, delay);
            
            this.debounceTimers.set(key, timer);
        };
    }

    /**
     * 节流函数
     * @param {Function} func - 要节流的函数
     * @param {number} limit - 限制时间
     * @returns {Function} 节流后的函数
     */
    throttle(func, limit) {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * 缓存渲染结果
     * @param {string} key - 缓存键
     * @param {Function} renderFunc - 渲染函数
     * @returns {string} 渲染结果
     */
    cacheRender(key, renderFunc) {
        if (this.renderCache.has(key)) {
            return this.renderCache.get(key);
        }
        
        const result = renderFunc();
        
        // 管理缓存大小
        if (this.renderCache.size >= this.maxCacheSize) {
            const firstKey = this.renderCache.keys().next().value;
            this.renderCache.delete(firstKey);
        }
        
        this.renderCache.set(key, result);
        return result;
    }

    /**
     * 清空缓存
     */
    clearCache() {
        this.renderCache.clear();
    }

    /**
     * 批量DOM操作
     * @param {Function} operation - DOM操作函数
     */
    batchDOMOperation(operation) {
        // 创建文档片段
        const fragment = document.createDocumentFragment();
        
        // 暂停DOM更新
        document.body.style.display = 'none';
        
        try {
            operation(fragment);
        } finally {
            // 恢复DOM更新
            document.body.style.display = '';
        }
    }

    /**
     * 虚拟滚动实现
     * @param {Element} container - 容器元素
     * @param {Array} items - 数据项
     * @param {Function} renderItem - 渲染函数
     */
    implementVirtualScroll(container, items, renderItem) {
        const itemHeight = 50; // 预估项高度
        const containerHeight = container.clientHeight;
        const visibleItems = Math.ceil(containerHeight / itemHeight) + 2;
        
        let scrollTop = 0;
        let startIndex = 0;
        
        const updateVisibleItems = () => {
            startIndex = Math.floor(scrollTop / itemHeight);
            const endIndex = Math.min(startIndex + visibleItems, items.length);
            
            const visibleData = items.slice(startIndex, endIndex);
            
            // 清空容器
            container.innerHTML = '';
            
            // 添加占位空间
            const spacer = document.createElement('div');
            spacer.style.height = `${startIndex * itemHeight}px`;
            container.appendChild(spacer);
            
            // 渲染可见项
            visibleData.forEach((item, index) => {
                const element = renderItem(item, startIndex + index);
                element.style.position = 'absolute';
                element.style.top = `${(startIndex + index) * itemHeight}px`;
                element.style.width = '100%';
                container.appendChild(element);
            });
        };
        
        // 监听滚动事件
        container.addEventListener('scroll', this.throttle(() => {
            scrollTop = container.scrollTop;
            updateVisibleItems();
        }, 16));
        
        // 初始渲染
        updateVisibleItems();
    }
}
```

### 6.2 内存管理
```javascript
/**
 * 内存管理器
 */
class MemoryManager {
    constructor() {
        this.allocatedObjects = new Set();
        this.memoryThreshold = 50 * 1024 * 1024; // 50MB
        this.gcInterval = 30000; // 30秒
        this.startGC();
    }

    /**
     * 分配对象
     * @param {Object} obj - 要分配的对象
     * @param {string} tag - 对象标签
     */
    allocate(obj, tag = 'default') {
        const wrappedObj = {
            data: obj,
            tag: tag,
            timestamp: Date.now(),
            size: this.estimateObjectSize(obj)
        };
        
        this.allocatedObjects.add(wrappedObj);
        
        // 检查内存使用情况
        if (this.getTotalMemoryUsage() > this.memoryThreshold) {
            this.forceGC();
        }
        
        return wrappedObj;
    }

    /**
     * 释放对象
     * @param {Object} wrappedObj - 包装的对象
     */
    deallocate(wrappedObj) {
        this.allocatedObjects.delete(wrappedObj);
    }

    /**
     * 估算对象大小
     * @param {Object} obj - 对象
     * @returns {number} 估算大小（字节）
     */
    estimateObjectSize(obj) {
        const json = JSON.stringify(obj);
        return new Blob([json]).size;
    }

    /**
     * 获取总内存使用量
     * @returns {number} 总使用量
     */
    getTotalMemoryUsage() {
        let total = 0;
        for (const wrappedObj of this.allocatedObjects) {
            total += wrappedObj.size;
        }
        return total;
    }

    /**
     * 强制垃圾回收
     */
    forceGC() {
        const now = Date.now();
        const oldObjects = [];
        
        // 找出旧对象
        for (const wrappedObj of this.allocatedObjects) {
            if (now - wrappedObj.timestamp > this.gcInterval) {
                oldObjects.push(wrappedObj);
            }
        }
        
        // 释放旧对象
        oldObjects.forEach(obj => this.deallocate(obj));
        
        console.log(`GC完成: 释放了 ${oldObjects.length} 个对象`);
    }

    /**
     * 启动定时GC
     */
    startGC() {
        setInterval(() => {
            this.forceGC();
        }, this.gcInterval);
    }

    /**
     * 清空所有对象
     */
    clearAll() {
        this.allocatedObjects.clear();
    }
}
```

## 7. 安全性考虑

### 7.1 输入验证和清理
```javascript
/**
 * 安全处理器
 */
class SecurityProcessor {
    constructor() {
        this.allowedTags = new Set([
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'p', 'br', 'hr',
            'strong', 'em', 'del', 'ins',
            'ul', 'ol', 'li', 'dl', 'dt', 'dd',
            'blockquote', 'pre', 'code',
            'a', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
            'div', 'span'
        ]);
        
        this.allowedAttributes = new Set([
            'href', 'src', 'alt', 'title', 'style', 'class', 'id'
        ]);
        
        this.dangerousPatterns = [
            /javascript:/gi,
            /data:text\/html/gi,
            /on\w+\s*=/gi,
            /expression\s*\(/gi,
            /import\s*\(.*?\)/gi,
            /eval\s*\(/gi,
            /setTimeout\s*\(/gi,
            /setInterval\s*\(/gi
        ];
    }

    /**
     * 清理HTML
     * @param {string} html - HTML字符串
     * @returns {string} 清理后的HTML
     */
    sanitizeHTML(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const container = doc.createElement('div');
        container.innerHTML = html;
        
        this.cleanNode(container);
        
        return container.innerHTML;
    }

    /**
     * 清理节点
     * @param {Node} node - DOM节点
     */
    cleanNode(node) {
        if (node.nodeType === 1) { // 元素节点
            // 检查标签是否允许
            if (!this.allowedTags.has(node.tagName.toLowerCase())) {
                node.remove();
                return;
            }
            
            // 清理属性
            const attributes = Array.from(node.attributes);
            for (const attr of attributes) {
                if (!this.allowedAttributes.has(attr.name)) {
                    node.removeAttribute(attr.name);
                    continue;
                }
                
                // 检查属性值是否安全
                if (this.isDangerousAttributeValue(attr.value)) {
                    node.removeAttribute(attr.name);
                }
            }
        }
        
        // 递归清理子节点
        const children = Array.from(node.childNodes);
        for (const child of children) {
            this.cleanNode(child);
        }
    }

    /**
     * 检查是否为危险的属性值
     * @param {string} value - 属性值
     * @returns {boolean} 是否危险
     */
    isDangerousAttributeValue(value) {
        return this.dangerousPatterns.some(pattern => pattern.test(value));
    }

    /**
     * 验证文件上传
     * @param {File} file - 文件对象
     * @returns {boolean} 是否安全
     */
    validateFile(file) {
        // 检查文件类型
        const allowedTypes = ['text/markdown', 'text/plain'];
        if (!allowedTypes.includes(file.type)) {
            return false;
        }
        
        // 检查文件大小
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            return false;
        }
        
        // 检查文件名
        const fileName = file.name.toLowerCase();
        if (!fileName.endsWith('.md') && !fileName.endsWith('.txt')) {
            return false;
        }
        
        return true;
    }

    /**
     * 内容安全策略
     * @returns {Object} CSP配置
     */
    getCSPConfig() {
        return {
            'default-src': "'self'",
            'script-src': "'self' 'unsafe-inline' https://cdn.jsdelivr.net",
            'style-src': "'self' 'unsafe-inline'",
            'img-src': "'self' data: https: http:",
            'font-src': "'self' data:",
            'connect-src': "'self'"
        };
    }
}
```

## 8. 测试策略

### 8.1 单元测试框架
```javascript
/**
 * 简单的测试框架
 */
class SimpleTest {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
    }

    /**
     * 添加测试
     * @param {string} name - 测试名称
     * @param {Function} testFn - 测试函数
     */
    test(name, testFn) {
        this.tests.push({ name, testFn });
    }

    /**
     * 断言
     * @param {*} actual - 实际值
     * @param {*} expected - 期望值
     * @param {string} message - 错误消息
     */
    assert(actual, expected, message) {
        if (actual === expected) {
            this.passed++;
            return true;
        } else {
            this.failed++;
            console.error(`❌ ${message}: 期望 ${expected}, 得到 ${actual}`);
            return false;
        }
    }

    /**
     * 运行所有测试
     */
    run() {
        console.log('🧪 开始运行测试...');
        
        for (const test of this.tests) {
            try {
                test.testFn();
                console.log(`✅ ${test.name}`);
            } catch (error) {
                console.error(`❌ ${test.name}: ${error.message}`);
                this.failed++;
            }
        }
        
        console.log(`\n测试完成: ${this.passed} 通过, ${this.failed} 失败`);
    }
}

// 使用示例
const test = new SimpleTest();

// 测试Markdown处理器
test.test('Markdown处理器基础功能', () => {
    const processor = new MarkdownProcessor();
    const result = processor.process('# 标题\n\n这是一个段落');
    test.assert(result.includes('<h1'), true, '标题转换正确');
    test.assert(result.includes('<p>'), true, '段落转换正确');
});

// 测试CSS内联器
test.test('CSS内联器基础功能', () => {
    const inliner = new CSSInliner();
    const css = 'h1 { color: red; }';
    inliner.loadCSS(css);
    
    const html = '<h1>标题</h1>';
    const result = inliner.inlineStyles(html);
    test.assert(result.includes('style="color: red"'), true, '样式内联正确');
});

// 运行测试
test.run();
```

### 8.2 集成测试
```javascript
/**
 * 集成测试套件
 */
class IntegrationTest {
    constructor() {
        this.testCases = [];
    }

    /**
     * 添加测试用例
     * @param {Object} testCase - 测试用例
     */
    addTestCase(testCase) {
        this.testCases.push(testCase);
    }

    /**
     * 运行集成测试
     */
    async run() {
        console.log('🔧 开始集成测试...');
        
        for (const testCase of this.testCases) {
            try {
                await testCase.execute();
                console.log(`✅ ${testCase.name}`);
            } catch (error) {
                console.error(`❌ ${testCase.name}: ${error.message}`);
            }
        }
        
        console.log('集成测试完成');
    }
}

// 完整工作流测试
const integrationTest = new IntegrationTest();

integrationTest.addTestCase({
    name: '完整Markdown到公众号HTML转换流程',
    execute: async () => {
        // 创建测试环境
        const processor = new MarkdownProcessor();
        const inliner = new CSSInliner();
        const templateManager = new TemplateManager();
        
        // 测试数据
        const markdown = `# 测试标题

## 二级标题

这是一个**测试**段落，包含*斜体*和`代码`。

- 列表项1
- 列表项2

[链接](https://example.com)`;
        
        // 执行转换流程
        const html = processor.process(markdown);
        const template = templateManager.applyTemplate('investment');
        inliner.loadCSS(template);
        const finalHTML = inliner.inlineStyles(html);
        
        // 验证结果
        if (!finalHTML.includes('内资风')) {
            throw new Error('模板应用失败');
        }
        
        if (!finalHTML.includes('style=')) {
            throw new Error('样式内联失败');
        }
    }
});
```

## 9. 部署和发布

### 9.1 构建脚本
```javascript
/**
 * 构建脚本
 */
const fs = require('fs');
const path = require('path');

class Builder {
    constructor() {
        this.sourceDir = './src';
        this.outputDir = './dist';
        this.assetsDir = './assets';
    }

    /**
     * 构建项目
     */
    build() {
        console.log('🔨 开始构建...');
        
        // 创建输出目录
        this.createDirectories();
        
        // 合并文件
        this.mergeFiles();
        
        // 压缩资源
        this.minifyAssets();
        
        // 生成版本信息
        this.generateVersionInfo();
        
        console.log('✅ 构建完成');
    }

    /**
     * 创建目录结构
     */
    createDirectories() {
        const dirs = [this.outputDir, this.assetsDir];
        
        for (const dir of dirs) {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
        }
    }

    /**
     * 合并文件
     */
    mergeFiles() {
        // 读取HTML模板
        let html = fs.readFileSync(path.join(this.sourceDir, 'index.html'), 'utf8');
        
        // 读取CSS文件
        const cssFiles = ['main.css', 'themes.css'];
        let css = '';
        
        for (const file of cssFiles) {
            const filePath = path.join(this.sourceDir, 'css', file);
            if (fs.existsSync(filePath)) {
                css += fs.readFileSync(filePath, 'utf8') + '\n';
            }
        }
        
        // 读取JavaScript文件
        const jsFiles = ['main.js', 'parser.js', 'inliner.js'];
        let js = '';
        
        for (const file of jsFiles) {
            const filePath = path.join(this.sourceDir, 'js', file);
            if (fs.existsSync(filePath)) {
                js += fs.readFileSync(filePath, 'utf8') + '\n';
            }
        }
        
        // 合并到HTML中
        html = html.replace('<!-- CSS will be injected here -->', 
            `<style>${css}</style>`);
        html = html.replace('<!-- JavaScript will be injected here -->', 
            `<script>${js}</script>`);
        
        // 写入输出文件
        fs.writeFileSync(path.join(this.outputDir, 'index.html'), html);
    }

    /**
     * 压缩资源
     */
    minifyAssets() {
        // 这里可以添加压缩逻辑
        // 由于是简单项目，可以跳过压缩
    }

    /**
     * 生成版本信息
     */
    generateVersionInfo() {
        const version = {
            version: '1.0.0',
            buildDate: new Date().toISOString(),
            description: 'Markdown转公众号排版工具'
        };
        
        fs.writeFileSync(
            path.join(this.outputDir, 'version.json'),
            JSON.stringify(version, null, 2)
        );
    }
}

// 运行构建
if (require.main === module) {
    const builder = new Builder();
    builder.build();
}
```

### 9.2 部署指南
```markdown
# 部署指南

## 本地部署

1. 克隆项目
```bash
git clone <repository-url>
cd markdown-to-wechat
```

2. 安装依赖
```bash
npm install
```

3. 构建项目
```bash
npm run build
```

4. 启动本地服务器
```bash
npm run serve
```

5. 打开浏览器访问 `http://localhost:3000`

## 静态部署

### GitHub Pages
1. 构建项目
2. 将 `dist/index.html` 推送到 `gh-pages` 分支
3. 在仓库设置中启用 GitHub Pages

### Netlify
1. 构建项目
2. 将 `dist` 文件夹上传到 Netlify
3. 配置重定向规则

### 自有服务器
1. 构建项目
2. 将 `dist/index.html` 上传到服务器
3. 配置 Web 服务器（Nginx/Apache）

## CDN部署

1. 构建项目
2. 上传到 CDN 服务商
3. 配置缓存策略

## 版本管理

- 使用语义化版本号 (Major.Minor.Patch)
- 每次发布前运行完整测试
- 保持向后兼容性
```

## 10. 项目总结

### 10.1 技术特点
- **零依赖**：除了marked.js CDN，无其他外部依赖
- **单文件**：所有功能集成在一个HTML文件中
- **高性能**：优化的渲染算法和内存管理
- **安全可靠**：完善的输入验证和清理机制
- **微信兼容**：专门针对公众号编辑器优化

### 10.2 开发优势
- **快速开发**：简洁的架构，易于理解和维护
- **易于部署**：无需构建工具，直接打开即可使用
- **扩展性强**：模块化设计，便于添加新功能
- **性能可控**：轻量级，加载速度快

### 10.3 用户价值
- **操作简单**：拖拽上传，一键复制
- **样式丰富**：多种预设模板，一键切换
- **输出专业**：完全兼容公众号编辑器
- **隐私保护**：所有处理在本地完成

### 10.4 技术选型决策分析

**为什么选择现代原生技术栈？**

1. **符合MVP理念**：
   - 快速原型开发，无需复杂配置
   - 专注于核心功能实现
   - 降低技术复杂度和维护成本

2. **技术趋势契合**：
   - 2024年Web开发回归简洁的趋势
   - 浏览器原生API已经足够强大
   - 避免框架锁定的风险

3. **长期维护考虑**：
   - 标准Web技术的长期稳定性
   - 较少的依赖更新和维护负担
   - 更容易的代码交接和团队协作

4. **性能优势**：
   - 零构建时间，开发体验更佳
   - 更小的最终文件体积
   - 更快的首屏加载速度

**技术演进路径**

本项目的技术选择为未来的技术演进提供了清晰的路径：

1. **当前阶段**：原生HTML/CSS/JavaScript
   - 优点：简单、快速、零配置
   - 适用：MVP验证和早期用户

2. **扩展阶段**：引入Web Components
   - 优点：组件化、可复用、原生支持
   - 适用：功能模块增多时

3. **优化阶段**：考虑现代框架
   - 优点：更丰富的生态系统
   - 适用：大规模应用和团队开发

4. **部署阶段**：静态站点生成器
   - 优点：SEO优化、更好的性能
   - 适用：需要更好的用户访问体验

**风险控制**

采用现代原生技术栈的风险控制策略：

1. **技术风险**：
   - 使用标准Web技术，避免框架锁定
   - 渐进式增强，确保基础功能可用
   - 兼容性测试，覆盖主流浏览器

2. **维护风险**：
   - 代码结构清晰，便于理解
   - 模块化设计，便于扩展
   - 完善的测试覆盖，确保质量

3. **性能风险**：
   - 性能监控和优化
   - 内存管理机制
   - 渲染性能优化

这个技术方案提供了一个完整的、可实现的MVP版本，涵盖了从核心功能到高级特性的各个方面，为项目的成功实施奠定了坚实基础。同时，技术选择也考虑了长期演进和风险控制，确保项目能够可持续发展。