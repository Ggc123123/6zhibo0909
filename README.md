# Markdown 一键转公众号排版工具

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.2.1-green.svg)
![Status](https://img.shields.io/badge/status-active-brightgreen.svg)

一个简单易用的在线工具，将 Markdown 文档转换为适用于微信公众号编辑器的格式化 HTML，支持多种排版风格和数学公式。

## ✨ 主要特性

### 🎯 核心功能
- **实时预览**：输入 Markdown 即时查看转换效果
- **一键复制**：复制格式化 HTML 直接粘贴到公众号编辑器
- **多种风格**：4 种预设排版风格（内资风、科技感、简约风、学术风）
- **文件上传**：支持拖拽或点击上传 .md 文件
- **数学公式**：支持 LaTeX 数学公式渲染

### 🎨 排版风格
- **内资风**：传统商务风格，适合正式文章
- **科技感**：现代科技风格，蓝色调设计
- **简约风**：极简主义设计，突出内容
- **学术风**：专业学术论文风格

### 🔧 高级功能
- **代码高亮**：支持多种编程语言语法高亮
- **表格增强**：自动美化表格样式
- **样式自定义**：可调节字体大小、行间距等
- **响应式设计**：支持桌面和移动设备

## 🚀 快速开始

### 在线使用
1. 打开浏览器访问工具页面
2. 在左侧编辑器输入 Markdown 内容
3. 右侧实时预览转换效果
4. 选择喜欢的排版风格
5. 点击"Copy HTML"按钮复制格式化内容
6. 粘贴到微信公众号编辑器

### 本地运行
```bash
# 克隆项目（如果需要）
git clone <repository-url>

# 进入项目目录
cd markdown-to-wechat-formatter

# 启动本地服务器（Python 3）
python -m http.server 8000

# 或使用 Node.js
npx http-server

# 打开浏览器访问
http://localhost:8000
```

## 📖 详细使用指南

### 基础操作

#### 1. 编辑内容
- 在左侧编辑器输入 Markdown 语法
- 支持常用 Markdown 语法：标题、列表、粗体、斜体、链接等
- 实时字符统计显示

#### 2. 预览效果
- 右侧显示实时预览
- 支持 HTML 源码查看
- 预览/编辑模式切换

#### 3. 选择风格
- 使用下拉菜单选择排版风格
- 实时切换，即时预览效果
- 每种风格针对不同内容类型优化

#### 4. 复制使用
- 点击"Copy HTML"按钮
- 自动复制格式化 HTML 到剪贴板
- 直接粘贴到微信公众号编辑器

### 文件操作

#### 上传文件
- 拖拽 .md 文件到上传区域
- 或点击上传按钮选择文件
- 文件大小限制：1MB

#### 键盘快捷键
- `Ctrl/Cmd + S`：复制 HTML
- `Ctrl/Cmd + O`：导入文件
- `Ctrl/Cmd + D`：切换焦点

### 高级功能

#### 数学公式
支持 LaTeX 数学公式语法：

```latex
行内公式：$E=mc^2$
块级公式：
$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$
```

#### 代码高亮
```markdown
```javascript
function hello() {
    console.log("Hello, World!");
}
```
```

#### 表格美化
自动将 Markdown 表格转换为美观的样式：

```markdown
| 姓名 | 年龄 | 职业 |
|------|------|------|
| 张三 | 25   | 工程师 |
| 李四 | 30   | 设计师 |
```

## 🛠️ 技术架构

### 前端技术栈
- **纯静态站点**：无需后端服务器
- **原生 JavaScript**：无框架依赖，轻量高效
- **marked.js**：Markdown 解析器
- **highlight.js**：代码语法高亮
- **MathJax 3.x**：数学公式渲染
- **CSS 内联引擎**：样式自动内联，兼容微信公众号

### 核心模块
- **MarkdownFormatter**：核心格式化引擎
- **TemplateManager**：模板管理系统
- **CSSInlineEngine**：CSS 样式内联处理器
- **TableEnhancer**：表格美化工具
- **MathFormulaSupport**：数学公式支持
- **StyleCustomizer**：样式自定义工具

### 浏览器兼容性
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ 微信内置浏览器

## 📦 项目结构

```
markdown-to-wechat-formatter/
├── index.html                 # 主页面
├── css/
│   ├── main.css               # 主样式文件
│   ├── themes/                # 主题样式
│   │   ├── anthropic.css      # Anthropic 风格
│   │   ├── neizi.css         # 内资风
│   │   ├── tech.css          # 科技感
│   │   └── academic.css      # 学术风
│   ├── table-enhancement.css  # 表格增强
│   ├── math-formula.css      # 数学公式
│   └── style-customizer.css  # 样式自定义
├── js/
│   ├── main.js               # 主应用逻辑
│   ├── template-manager.js   # 模板管理
│   ├── css-inline-engine.js  # CSS 内联引擎
│   ├── table-enhancer.js     # 表格增强
│   ├── math-formula-support.js # 数学公式支持
│   ├── style-customizer.js   # 样式自定义
│   └── error-detector.js     # 错误检测
├── docs/
│   ├── task-checklist.md     # 开发任务清单
│   ├── technical-specification.md # 技术规格
│   └── error.md             # 错误日志
└── README.md                 # 项目说明文档
```

## 🎯 适用场景

### 内容创作者
- 技术博客文章发布
- 学术论文分享
- 产品介绍文案
- 活动通知公告

### 企业用户
- 企业公众号内容排版
- 产品文档发布
- 新闻稿发布
- 培训资料整理

### 教育机构
- 课程内容发布
- 学术论文分享
- 教学资料整理
- 学生作品展示

## 🔧 自定义开发

### 添加新主题
1. 在 `css/themes/` 目录创建新的 CSS 文件
2. 在 `js/template-manager.js` 中注册新主题
3. 重启应用即可使用

### 修改样式
- 编辑 `css/main.css` 修改全局样式
- 编辑对应主题文件修改特定风格
- 使用样式自定义工具实时调整

### 扩展功能
项目采用模块化设计，可轻松扩展：
- 添加新的 Markdown 解析器
- 集成更多第三方服务
- 添加导出格式支持

## 🐛 故障排除

### 常见问题

#### 1. 复制功能不工作
- 确保浏览器支持 Clipboard API
- 尝试使用手动复制选项
- 检查浏览器安全设置

#### 2. 数学公式不显示
- 确保网络连接正常（MathJax CDN）
- 检查公式语法是否正确
- 尝试刷新页面

#### 3. 样式不生效
- 检查 CSS 文件是否正确加载
- 确认选择的主题样式文件存在
- 查看浏览器控制台错误信息

### 开发者工具
使用内置的诊断工具检查问题：
```javascript
// 在浏览器控制台运行
window.errorDetector.runDiagnostics()
window.errorDetector.showDiagnostics()
```

## 🤝 贡献指南

我们欢迎社区贡献！请遵循以下步骤：

1. **Fork 项目**
2. **创建功能分支** (`git checkout -b feature/AmazingFeature`)
3. **提交更改** (`git commit -m 'Add some AmazingFeature'`)
4. **推送分支** (`git push origin feature/AmazingFeature`)
5. **创建 Pull Request**

### 开发规范
- 使用 ES6+ 语法
- 遵循现有代码风格
- 添加必要的注释
- 确保功能测试通过

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

感谢以下开源项目：
- [marked.js](https://marked.js.org/) - Markdown 解析器
- [highlight.js](https://highlightjs.org/) - 语法高亮
- [MathJax](https://www.mathjax.org/) - 数学公式渲染
- [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API) - 剪贴板操作

## 📞 联系我们

- 📧 邮箱：[your-email@example.com](mailto:your-email@example.com)
- 🐛 问题反馈：[GitHub Issues](https://github.com/your-username/markdown-to-wechat-formatter/issues)
- 💬 讨论：[GitHub Discussions](https://github.com/your-username/markdown-to-wechat-formatter/discussions)

## 🎉 更新日志

### v1.2.1 (2025-01-22)
- ✅ 修复 HTML 复制功能兼容性问题
- ✅ 优化错误诊断工具显示方式
- ✅ 增强多种复制方法支持

### v1.2.0 (2025-01-21)
- ✅ 新增数学公式支持
- ✅ 添加样式自定义功能
- ✅ 完善错误处理机制

### v1.1.0 (2025-01-20)
- ✅ 实现代码语法高亮
- ✅ 增强表格样式
- ✅ 添加响应式设计

### v1.0.1 (2025-01-19)
- ✅ 完成 MVP 核心功能
- ✅ 实现四种基础模板风格
- ✅ 文件上传和复制功能

---

**如果这个项目对你有帮助，请给我们一个 ⭐️ Star**