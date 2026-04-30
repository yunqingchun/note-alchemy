# NoteAlchemy v4.0

> **把 AI 对话炼成结构化知识**

一个 Obsidian 插件，通过智能分析将零散的 AI 对话内容自动提炼为结构化的 Obsidian 笔记，支持自动分类、双链生成、多笔记拆分和智能追加。

[English README](./README_EN.md) | [中文文档](#)

---

## 核心特性

### ⚡ 智能分析引擎（三种工作模式）

| 模式 | 所需条件 | 分析能力 |
|------|---------|---------|
| **📋 规则模式** | 无需 API Key | 关键词匹配话题，自动分类 |
| **⚡ 混合模式**（推荐） | API Key 可选 | 规则预处理 + AI 辅助判断 |
| **🤖 AI 增强模式** | API Key 必填 | 全量语义分析，深度理解 |

### 📋 统一工作流

```
粘贴内容 → 智能分析 → AI 判断 → 用户选择 → 保存笔记
     ↓
  分析结果卡片
  ├── 每篇笔记独立操作：创建 / 追加 / 合并 / 忽略
  ├── 推荐理由：AI 自动判断并说明原因
  ├── 预览：对生成效果一目了然
  └── 置信度：量化判断准确程度
```

### 🏷️ 可配置笔记属性

每篇笔记自动生成（可在设置中开关）：

```yaml
---
title: "Python 装饰器详解"
date: 2026-04-24
tags: [Python, 编程基础]
summary: "Python装饰器的基本用法和高阶技巧..."
knowledge-level: 进阶  # 🤖 AI模式
difficulty: intermediate  # 🤖 AI模式
importance: 4  # 🤖 AI模式
links-out: [[Python入门]]  # 自动双链
---
```

### 📐 可视化规则编辑器

- 树形 UI，分话题编辑关键词、存放文件夹、颜色
- 内置 **⚡ 超级规则**（12 大领域，Python/网络运维/AI/安全等）
- 一键导入/导出 JSON，分享规则给其他用户
- 内置完整规则教程，小白也能编辑

### 🔗 智能双链

- 保存时自动为笔记生成双向链接
- 分析 vault 中已有笔记，找出关联关系
- 支持按标签 / 关键词重叠自动生成双链

### 📊 笔记统计仪表盘

- 标签分布图（Top 15 标签可视化）
- 月份趋势统计
- 最近笔记列表（可点击打开）
- 一键扫描 vault 补充全库双链

### ✨ AI 改进笔记

右键点击已有笔记，选择「改进笔记」，AI 将：
- 检查内容正确性
- 补充不完善的地方
- 添加警告、提示、建议
- 润色内容，让内容更容易读懂
- 格式规范化

改进建议以卡片形式展示，逐条采纳/拒绝，完全由您掌控。

---

## 安装

### 方法一：手动安装（推荐）

1. 下载本仓库的 `main.js`、`manifest.json` 和 `styles.css`
2. 在你的 Obsidian vault 中创建文件夹 `.obsidian/plugins/note-alchemy/`
3. 将下载的 3 个文件复制到该文件夹
4. 重启 Obsidian 或刷新插件列表
5. 设置 → 第三方插件 → 关闭安全模式
6. 找到 NoteAlchemy，启用

### 方法二：BRAT（测试版）

1. 安装 [BRAT](https://github.com/TfTHacker/obsidian42-brat) 插件
2. 打开 BRAT 设置 → Add Beta plugin
3. 输入：`yunqingchun/note-alchemy`
4. 点击 Add Plugin

### 方法三：从源码构建

```bash
# 克隆仓库
git clone https://github.com/yunqingchun/note-alchemy.git

# 进入目录
cd note-alchemy

# 安装依赖
npm install

# 构建
npm run build

# 复制到 vault
cp main.js manifest.json styles.css ~/.obsidian/plugins/note-alchemy/
```

---

## 使用方法

### 快速上手

1. **打开面板**：`Ctrl+Shift+V` 或点击侧边栏图标
2. **粘贴内容**：将 AI 对话内容粘贴到缓冲区
3. **选择模式**：规则 / 混合（推荐）/ AI增强
4. **智能分析**：点击「智能分析」或按 `Ctrl+Shift+A`
5. **查看结果**：每篇笔记显示推荐操作和置信度
6. **确认保存**：点击「保存全部」

### 快捷键

| 操作 | 默认快捷键 | 说明 |
|------|-----------|------|
| 智能分析 | `Ctrl+Shift+A` | 分析剪贴板内容 |
| 快速创建 | `Ctrl+Shift+N` | 直接创建笔记 |
| 打开面板 | `Ctrl+Shift+V` | 打开主面板 |
| 打开仪表盘 | `Ctrl+Shift+D` | 查看笔记统计 |
| 全局监听 | `Ctrl+Shift+L` | 切换剪贴板监听 |

快捷键可在设置中自定义，支持预设方案和冲突检测。

### 剪贴板监听模式

设置中开启「监听模式」后，复制 AI 对话内容时自动弹出提示。

### 追加到已有笔记

分析结果中，如果检测到 vault 中有相似笔记，会推荐「追加」操作，点击即可将内容追加到已有笔记，而不是重复创建。

### 改进已有笔记

在文件列表中右键点击任意 `.md` 文件 → 选择「改进笔记」，AI 会分析内容并提供改进建议：
- 纠正错误
- 补充缺失内容
- 添加警告提示
- 润色表达
- 规范格式

---

## 配置说明

### API Key（可选，推荐配置）

推荐使用 **DeepSeek**（费用极低）或 **OpenAI**：

```json
{
  "baseUrl": "https://api.deepseek.com",
  "model": "deepseek-chat",
  "embeddingModel": "text-embedding-3-small"
}
```

免费方案：**Groq**（完全免费）
```json
{
  "baseUrl": "https://api.groq.com/openai/v1",
  "model": "llama-3.1-8b-instant"
}
```

本地方案：**Ollama**
```json
{
  "baseUrl": "http://localhost:11434/v1",
  "model": "qwen2.5"
}
```

### 规则编辑器

内置超级规则覆盖 12 大领域：

| 领域 | 存放位置 | 关键词示例 |
|------|---------|-----------|
| Python | AI学习笔记/Python | 装饰器、列表推导、异步编程 |
| 网络运维 | AI学习笔记/网络运维 | netmiko、SSH、VLAN、OSPF |
| AI机器学习 | AI学习笔记/AI技术 | LLM、RAG、embedding、Prompt |
| 网络安全 | AI学习笔记/网络安全 | 渗透测试、XSS、加密 |
| Linux运维 | AI学习笔记/Linux | shell、systemd、Docker |
| 数据库 | AI学习笔记/数据库 | SQL、索引、事务、优化 |
| Git版本控制 | AI学习笔记/Git | commit、branch、rebase |
| 前端开发 | AI学习笔记/前端 | React、Vue、CSS、TypeScript |
| 云计算 | AI学习笔记/云计算 | AWS、K8s、Serverless |
| DevOps | AI学习笔记/DevOps | CI/CD、监控、自动化 |

添加自定义话题：

```json
{
  "摄影": {
    "keywords": ["光圈", "快门", "ISO", "构图"],
    "folder": "兴趣/摄影",
    "template": "general",
    "color": "#FF8B00"
  }
}
```

---

## 开发者

- **作者**：[@yunqingchun](https://github.com/yunqingchun)
- **版本**：v4.0.0
- **许可证**：MIT
- **仓库**：[github.com/yunqingchun/note-alchemy](https://github.com/yunqingchun/note-alchemy)

---

## 更新日志

### v4.0.0（2026-04-24）

- ✨ 重命名为 **NoteAlchemy**（智能炼金）
- ⚡ 统一工作流：粘贴 → 分析 → 判断 → 选择 → 保存
- 🔄 三模式切换：规则 / 混合 / AI增强
- 📝 分析结果卡片：推荐理由 + 置信度 + 操作按钮
- 🏷️ 可配置笔记属性（11 种属性可选开关）
- 📐 可视化规则编辑器 + 超级默认规则
- 📖 内置规则教程，小白也能编辑
- 📊 笔记统计仪表盘
- 📋 预览系统（Tab 切换：笔记预览 / 变更对比 / 双链预览）
- ⌨️ 快捷键自定义 + 预设方案 + 冲突检测
- 🔔 剪贴板监听模式
- 🔗 智能追加（检测相似笔记，自动推荐追加而非新建）
- ✨ AI 改进笔记功能（右键菜单）
- 🎯 逐条建议采纳/拒绝机制
- 📱 弹窗可拖动、可调整大小

### v3.0.0（2026-04-24）

- 可视化规则编辑器
- 超级默认规则（12 大话题）
- 规则导入/导出
- 可视化模板编辑器
- vault 已有笔记检测
- Templater 插件联动
- 笔记统计仪表盘
- AI 增强模式
- 剪贴板监听模式
- 语义去重

### v2.0.0（2026-04-24）

- 剪贴板缓冲区面板
- 多模型 API 支持
- 规则模式兜底
- 多笔记智能拆分
- 预览 + 用户确认
- 自动双链引擎
- Vault 全局扫描
- 中英双语

### v1.0.0（2026-04-24）

- 初始版本发布
- 基础剪贴板分析
- AI 内容生成
