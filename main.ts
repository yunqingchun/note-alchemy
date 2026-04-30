// ============================================================
// NoteAlchemy v4.0.0
// AI 对话 → 结构化知识 · 智能炼金术
// ============================================================

import {
  App,
  Editor,
  MarkdownView,
  Modal,
  Notice,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  TFolder,
} from "obsidian";

// ============================================================
// 类型定义
// ============================================================

type WorkMode = "rule" | "hybrid" | "ai";
type Lang = "zh" | "en";
type NoteAction = "create" | "update" | "merge" | "ignore";
type NoteAction2 = "create" | "append" | "merge" | "improve" | "ignore";

interface NoteProperty {
  field: string;
  label: string;
  enabled: boolean;
  requireAI: boolean;
}

interface RuleTopic {
  keywords: string[];
  folder: string;
  template: string;
  color: string;
}

interface RuleConfig {
  version: string;
  name: string;
  description: string;
  author: string;
  topics: Record<string, RuleTopic>;
  parsing: {
    splitPattern: string;
    minChunkLength: number;
    maxChunks: number;
  };
  links: {
    tagMatch: boolean;
    keywordOverlap: number;
    maxLinksPerNote: number;
  };
  noteProperties: NoteProperty[];
}

interface RecognizedChunk {
  id: string;
  content: string;
  title: string;
  primaryTopic: string;
  secondaryTopics: string[];
  keywords: string[];
  summary: string;
  knowledgeLevel: string;
  importance: number;
  relatedConcepts: string[];
  questions: string[];
  action: NoteAction2;
  actionReason: string;
  confidence: number;
  candidates: CandidateNote[];
  targetFolder: string;
  targetPath: string;
  template: string;
  newFrontmatter: Record<string, any>;
  newBody: string;
  autoLinks: { target: string; reason: string }[];
  originalPath?: string; // 改进模式：原始文件路径
  improveMeta?: { warnings: string[]; tips: string[]; corrections: string[]; additions: string[] }; // 改进元数据
  suggestions?: ImproveSuggestion[]; // 改进建议列表
}

// 改进建议类型
type SuggestionType = "correction" | "warning" | "tip" | "addition" | "polish" | "format";

// 单条改进建议
interface ImproveSuggestion {
  id: string;
  type: SuggestionType;
  title: string;           // 建议标题
  original: string;        // 原文
  suggested: string;       // 建议修改后的内容
  reason: string;          // 建议理由
  location: string;        // 在原文中的位置描述
  accepted?: boolean;      // 用户是否采纳（undefined = 未决定）
}

interface CandidateNote {
  path: string;
  similarity: number;
  matchReason: string;
  tags: string[];
}

interface Settings {
  apiKey: string;
  baseUrl: string;
  model: string;
  embeddingModel: string;
  apiProvider: string;
  workMode: WorkMode;
  language: Lang;
  folderMapping: Record<string, string>;
  customPrompt: string;
  openAfterCreate: boolean;
  ruleModeFallback: boolean;
  vaultScanEnabled: boolean;
  clipboardMonitor: boolean;
  autoLinkOnSave: boolean;
  autoLinkOutOnly: boolean;
  autoLinkInOnly: boolean;
  checkSimilarBeforeCreate: boolean;
  similarityThreshold: number;
  templaterTriggerOnCreate: boolean;
  templaterTriggerOnUpdate: boolean;
  templaterTemplateName: string;
  previewBeforeSave: boolean;
  previewAutoExpand: boolean;
  autoAnalyzeAfterImport: boolean;
  defaultFolder: string;
  monitorEnabled: boolean;
  monitorDelay: number;
  monitorNotify: boolean;
  noteProperties: NoteProperty[];
  shortcuts: Record<string, string>;
  ruleConfig: RuleConfig;
  scratchContent: string;
  // Modal 大小配置
  modalWidth: number;
  modalHeight: number;
  modalMinWidth: number;
  modalMinHeight: number;
}

// 笔记属性配置（中文）
const NOTE_PROPERTIES_ZH: Array<{field: string; label_zh: string; enabled: boolean; requireAI: boolean}> = [
  {field: "tags", label_zh: "标签", enabled: true, requireAI: false},
  {field: "summary", label_zh: "摘要", enabled: true, requireAI: false},
  {field: "aliases", label_zh: "别名", enabled: true, requireAI: false},
  {field: "knowledge-level", label_zh: "知识级别", enabled: true, requireAI: true},
  {field: "difficulty", label_zh: "难度", enabled: false, requireAI: true},
  {field: "importance", label_zh: "重要性", enabled: true, requireAI: true},
  {field: "related-concepts", label_zh: "相关概念", enabled: true, requireAI: true},
  {field: "questions", label_zh: "思考问题", enabled: true, requireAI: true},
  {field: "practice", label_zh: "实践", enabled: false, requireAI: true},
  {field: "source-platform", label_zh: "来源平台", enabled: true, requireAI: false},
  {field: "clipboard-source", label_zh: "剪贴板来源", enabled: false, requireAI: false},
];

// 笔记属性配置（英文）
const NOTE_PROPERTIES_EN: Array<{field: string; label_en: string; enabled: boolean; requireAI: boolean}> = [
  {field: "tags", label_en: "Tags", enabled: true, requireAI: false},
  {field: "summary", label_en: "Summary", enabled: true, requireAI: false},
  {field: "aliases", label_en: "Aliases", enabled: true, requireAI: false},
  {field: "knowledge-level", label_en: "Knowledge Level", enabled: true, requireAI: true},
  {field: "difficulty", label_en: "Difficulty", enabled: false, requireAI: true},
  {field: "importance", label_en: "Importance", enabled: true, requireAI: true},
  {field: "related-concepts", label_en: "Related Concepts", enabled: true, requireAI: true},
  {field: "questions", label_en: "Questions", enabled: true, requireAI: true},
  {field: "practice", label_en: "Practice", enabled: false, requireAI: true},
  {field: "source-platform", label_en: "Source Platform", enabled: true, requireAI: false},
  {field: "clipboard-source", label_en: "Clipboard Source", enabled: false, requireAI: false},
];

// 获取指定语言的笔记属性
function getNoteProperties(lang: Lang): NoteProperty[] {
  if (lang === "zh") {
    return NOTE_PROPERTIES_ZH.map(p => ({
      field: p.field,
      label: p.label_zh,
      enabled: p.enabled,
      requireAI: p.requireAI,
    }));
  } else {
    return NOTE_PROPERTIES_EN.map(p => ({
      field: p.field,
      label: (p as any).label_en,
      enabled: p.enabled,
      requireAI: p.requireAI,
    }));
  }
}

// 兼容旧代码的默认属性
const DEFAULT_NOTE_PROPERTIES = (): NoteProperty[] => getNoteProperties("zh");

const DEFAULT_SHORTCUTS = (): Record<string, string> => ({
  analyze: "Ctrl+Shift+A",
  quickCreate: "Ctrl+Shift+N",
  openPanel: "Ctrl+Shift+V",
  openDashboard: "Ctrl+Shift+D",
  globalMonitor: "Ctrl+Shift+L",
});

// 快捷键预设方案
const SHORTCUT_PRESETS: Record<string, { label_zh: string; label_en: string; shortcuts: Record<string, string> }> = {
  recommended: {
    label_zh: "推荐方案",
    label_en: "Recommended",
    shortcuts: {
      analyze: "Ctrl+Shift+A",
      quickCreate: "Ctrl+Shift+N",
      openPanel: "Ctrl+Shift+V",
      openDashboard: "Ctrl+Shift+D",
      globalMonitor: "Ctrl+Shift+L",
    },
  },
  minimal: {
    label_zh: "极简方案",
    label_en: "Minimal",
    shortcuts: {
      analyze: "Ctrl+Shift+1",
      quickCreate: "Ctrl+Shift+2",
      openPanel: "Ctrl+Shift+3",
      openDashboard: "Ctrl+Shift+4",
      globalMonitor: "Ctrl+Shift+5",
    },
  },
};

// Windows 系统保留快捷键（必须避开）
const WINDOWS_RESERVED: string[] = [
  "Ctrl+Alt+Delete", "Ctrl+Alt+Del",
  "Alt+Tab", "Alt+F4", "Alt+Enter", "Alt+Space", "Alt+Esc",
  "Alt+PrintScreen", "PrintScreen",
  "Win", "Win+E", "Win+D", "Win+M", "Win+Shift+M", "Win+L",
  "Win+R", "Win+F", "Win+I", "Win+Tab", "Win+Ctrl+F",
  "Ctrl+Esc", "Ctrl+Shift+Esc",
  "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12",
];

const DEFAULT_RULE_CONFIG = (): RuleConfig => ({
  version: "4.0",
  name: "超级规则-通用版",
  description: "适合技术学习者，覆盖 Python/网络运维/AI 等 12 大领域，开箱即用",
  author: "NoteAlchemy 内置",
  topics: {
    Python: {
      keywords: ["python", "pip", "venv", "装饰器", "列表推导", "迭代器", "生成器", "上下文管理器", "类型提示", "异步编程", "asyncio", "装饰器 @property", " dataclass"],
      folder: "AI学习笔记/Python",
      template: "technical",
      color: "#3572A4",
    },
    网络运维: {
      keywords: ["netmiko", "paramiko", "ssh", "交换机", "路由器", "vlan", "ospf", "bgp", "acl", "防火墙", "VPN", "SD-WAN", "网络协议", "TCP/IP", "ARP", "DNS", "HTTP", "负载均衡"],
      folder: "AI学习笔记/网络运维",
      template: "technical",
      color: "#00875A",
    },
    自动化运维: {
      keywords: ["ansible", "saltstack", "puppet", "chef", "自动化运维", "批量管理", "配置管理", "编排", "CI/CD", "jenkins", "gitlab ci", "github actions", "持续集成", "持续部署"],
      folder: "AI学习笔记/自动化运维",
      template: "technical",
      color: "#DE350B",
    },
    Linux系统: {
      keywords: ["linux", "bash", "shell", "awk", "sed", "systemd", "nginx", "apache", "docker", "k8s", "kubernetes", "容器", "pod", "svc", "ingress", "helm", "镜像"],
      folder: "AI学习笔记/系统运维/Linux",
      template: "technical",
      color: "#0052CC",
    },
    数据库: {
      keywords: ["mysql", "postgresql", "mongodb", "redis", "elasticsearch", "sql", "nosql", "主从复制", "读写分离", "分库分表", "索引优化", "慢查询", "事务", "锁机制"],
      folder: "AI学习笔记/数据库",
      template: "technical",
      color: "#6554C0",
    },
    Git版本控制: {
      keywords: ["git", "github", "gitlab", "gitee", "分支", "merge", "rebase", "cherry-pick", "stash", "hook", " submodule", "权限管理", "PR", "MR", "code review"],
      folder: "AI学习笔记/开发工具/Git",
      template: "technical",
      color: "#FF5630",
    },
    前端开发: {
      keywords: ["javascript", "typescript", "vue", "react", "angular", "html", "css", "sass", "webpack", "vite", "node", "npm", "yarn", "pnpm", "前端工程化", "组件化"],
      folder: "AI学习笔记/前端开发",
      template: "technical",
      color: "#FFAB00",
    },
    AI机器学习: {
      keywords: ["机器学习", "深度学习", "神经网络", "transformer", "大模型", "LLM", "GPT", "pytorch", "tensorflow", "训练", "推理", "微调", "RAG", "向量数据库", "embedding", "prompt", "提示词", "AI agent"],
      folder: "AI学习笔记/AI技术",
      template: "technical",
      color: "#BF2600",
    },
    网络安全: {
      keywords: ["安全", "渗透测试", "漏洞", "XSS", "CSRF", "SQL注入", "加密", "SSL", "TLS", "证书", "WAF", "IDS", "IPS", "日志审计", "等保", "零信任"],
      folder: "AI学习笔记/网络安全",
      template: "technical",
      color: "#FF5630",
    },
    云计算: {
      keywords: ["云计算", "AWS", "阿里云", "腾讯云", "华为云", "ECS", "S3", "VPC", "CDN", "对象存储", "函数计算", "Serverless", "K8s", "云原生", "DevOps"],
      folder: "AI学习笔记/云计算",
      template: "technical",
      color: "#00B8D9",
    },
    数据结构与算法: {
      keywords: ["算法", "数据结构", "排序", "搜索", "树", "图", "链表", "栈", "队列", "哈希表", "动态规划", "贪心", "回溯", "二分查找", "复杂度分析", "LeetCode"],
      folder: "AI学习笔记/计算机基础/算法",
      template: "technical",
      color: "#36B37E",
    },
    摄影艺术: {
      keywords: ["光圈", "快门", "ISO", "构图", "焦距", "曝光", "白平衡", "RAW", "后期", "LR", "PS", " Lightroom", "Photoshop", "调色", "风光摄影", "人像"],
      folder: "兴趣/摄影",
      template: "general",
      color: "#FF8B00",
    },
  },
  parsing: {
    splitPattern: "\n\n",
    minChunkLength: 200,
    maxChunks: 15,
  },
  links: {
    tagMatch: true,
    keywordOverlap: 0.3,
    maxLinksPerNote: 5,
  },
  noteProperties: DEFAULT_NOTE_PROPERTIES(),
});

// AI 提供商预设配置
const API_PRESETS: Record<string, {baseUrl: string; model: string; embeddingModel: string; label_zh: string; label_en: string; placeholder: string}> = {
  deepseek: {
    baseUrl: "https://api.deepseek.com",
    model: "deepseek-chat",
    embeddingModel: "text-embedding-3-small",
    label_zh: "DeepSeek（推荐）",
    label_en: "DeepSeek (Recommended)",
    placeholder: "sk-xxxxxxxxxxxxxxxx",
  },
  openai: {
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    embeddingModel: "text-embedding-3-small",
    label_zh: "OpenAI（GPT-4）",
    label_en: "OpenAI (GPT-4)",
    placeholder: "sk-proj-xxxxxxxxxxxxxxxx",
  },
  groq: {
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.1-8b-instant",
    embeddingModel: "embed-english-v3.0",
    label_zh: "Groq（免费高速）",
    label_en: "Groq (Free & Fast)",
    placeholder: "gsk_xxxxxxxxxxxxxxxx",
  },
  ollama: {
    baseUrl: "http://localhost:11434/v1",
    model: "llama3.2",
    embeddingModel: "",
    label_zh: "Ollama（本地模型）",
    label_en: "Ollama (Local)",
    placeholder: "不需要 Key",
  },
  custom: {
    baseUrl: "",
    model: "",
    embeddingModel: "",
    label_zh: "自定义",
    label_en: "Custom",
    placeholder: "",
  },
};

const DEFAULT_SETTINGS = (): Settings => ({
  apiKey: "",
  baseUrl: "https://api.deepseek.com",
  model: "deepseek-chat",
  embeddingModel: "text-embedding-3-small",
  apiProvider: "deepseek",
  workMode: "hybrid",
  language: "zh",
  folderMapping: {},
  customPrompt: "",
  openAfterCreate: true,
  ruleModeFallback: true,
  vaultScanEnabled: true,
  clipboardMonitor: false,
  autoLinkOnSave: true,
  autoLinkOutOnly: false,
  autoLinkInOnly: false,
  checkSimilarBeforeCreate: true,
  similarityThreshold: 0.7,
  templaterTriggerOnCreate: true,
  templaterTriggerOnUpdate: true,
  templaterTemplateName: "",
  previewBeforeSave: true,
  previewAutoExpand: true,
  autoAnalyzeAfterImport: false,
  defaultFolder: "",
  monitorEnabled: false,
  monitorDelay: 3,
  monitorNotify: false,
  noteProperties: DEFAULT_NOTE_PROPERTIES(),
  shortcuts: DEFAULT_SHORTCUTS(),
  ruleConfig: DEFAULT_RULE_CONFIG(),
  scratchContent: "",
  // Modal 大小配置（单位：px）
  modalWidth: 600,
  modalHeight: 700,
  modalMinWidth: 400,
  modalMinHeight: 500,
});

// ============================================================
// 翻译文本
// ============================================================

const T = {
  zh: {
    pluginName: "NoteAlchemy",
    panelTitle: "NoteAlchemy · 智能炼金",
    modeRule: "规则",
    modeHybrid: "混合",
    modeAI: "AI增强",
    scratchPlaceholder: "在此粘贴 AI 对话内容...\n支持多次粘贴，自动拼接。\n粘贴完成后点击下方「智能分析」按钮。",
    scratchLabel: "剪贴板缓冲区",
    analyzeBtn: "智能分析",
    clearBtn: "清空",
    saveBtn: "保存全部",
    fromClipboard: "从剪贴板",
    ctrlEnterHint: "Ctrl+Enter = {action}  |  {shortcut} = 智能分析",
    analyzing: "分析中，请稍候...",
    analysisComplete: "分析完成：识别出 {n} 个知识模块",
    noContent: "请先粘贴内容",
    noAPIMode: "AI增强模式需要配置 API Key，请在设置中填写",
    // Analysis card
    recommendCreate: "新建",
    recommendAppend: "追加",
    recommendMerge: "合并",
    recommendIgnore: "忽略",
    confidence: "置信度",
    reason: "理由",
    targetFolder: "存放",
    candidateNotes: "候选笔记",
    similarity: "相似度",
    tags: "标签",
    preview: "预览",
    saveNote: "保存",
    // Preview tabs
    tabPreview: "笔记预览",
    tabDiff: "变更对比",
    tabLinks: "双链预览",
    previewTitle: "笔记预览",
    diffTitle: "变更对比",
    linksTitle: "双链预览",
    diffKeep: "保留",
    diffAdd: "新增",
    diffRemove: "移除",
    confirmAppend: "确认追加",
    adjustPosition: "调整位置",
    // Improve feature
    improveNote: "改进笔记",
    improveTitle: "AI 改进笔记",
    improveOriginal: "原文",
    improveImproved: "改进后",
    improveWarnings: "警告",
    improveTips: "提示",
    improveCorrections: "纠正",
    improveAdditions: "补充",
    improveApply: "应用改进",
    improveSkip: "跳过",
    improveLoading: "AI 正在分析笔记，请稍候...",
    improveSuccess: "笔记改进成功！",
    improveFailed: "改进失败",
    improveNoChanges: "内容无明显变化",
    // Settings
    settingsTab: "设置",
    apiSection: "API 配置",
    apiProvider: "AI 提供商",
    apiProviderDesc: "选择一个预设配置，或选择自定义手动填写",
    apiKey: "API Key",
    apiKeyPlaceholder: "输入你的 API Key（DeepSeek/OpenAI 等）",
    baseUrl: "Base URL",
    model: "模型",
    modelPlaceholder: "如 deepseek-chat、gpt-4o-mini、llama3.2",
    embeddingModel: "Embedding 模型",
    testConnection: "测试连接",
    connSuccess: "连接成功！",
    connFailed: "连接失败：{msg}",
    autoAnalyzeAfterImport: "导入后自动分析",
    autoAnalyzeAfterImportDesc: "从剪贴板导入内容后自动触发 AI 分析",
    defaultFolder: "默认保存路径",
    defaultFolderPlaceholder: "留空则使用 AI 判断的路径",
    scanVaultTitle: "扫描历史笔记",
    scanVaultDesc: "批量扫描 vault 中的历史笔记，补充双链关系",
    scanVaultRunning: "扫描中...",
    scanVaultComplete: "扫描完成，已补充 {n} 个双链",
    scanVaultNoLinks: "扫描完成，未发现可补充的双链",
    modeSection: "工作模式",
    modeDesc: "规则模式：纯关键词匹配，无需 API\n混合模式：规则+AI辅助判断（推荐）\nAI增强：全功能语义分析，需 API Key",
    behaviorSection: "行为选项",
    autoLink: "保存时自动生成双链",
    autoLinkOutOnly: "仅生成外链（links-out）",
    autoLinkInOnly: "仅生成反链（links-in）",
    checkSimilar: "创建前检查相似笔记",
    similarThreshold: "相似度阈值",
    templaterOnCreate: "新建时触发 Templater",
    templaterOnUpdate: "更新时触发 Templater",
    templaterName: "Templater 模板名",
    previewBeforeSave: "保存前显示预览",
    previewAutoExpand: "预览时自动展开",
    openAfterCreate: "保存后自动打开笔记",
    monitorSection: "监听模式",
    monitorEnabled: "开启剪贴板监听",
    monitorDelay: "监听触发延迟（秒）",
    monitorNotify: "监听时显示通知",
    shortcutSection: "快捷键",
    shortcutAnalyze: "智能分析",
    shortcutCreate: "快速创建",
    shortcutPanel: "打开面板",
    shortcutDashboard: "打开仪表盘",
    shortcutMonitor: "全局监听",
    shortcutPreset: "快捷键方案",
    shortcutApplyPreset: "应用方案",
    shortcutCheckAll: "检测全部",
    shortcutNoConflict: "无冲突",
    shortcutConflictWin: "与系统冲突",
    shortcutConflictObsidian: "与 Obsidian 冲突",
    shortcutConflictBoth: "冲突（系统 + Obsidian）",
    shortcutCheckTip: "检测单个快捷键是否与系统或 Obsidian 已有命令冲突",
    shortcutHelp: "绑定教程",
    clickToEdit: "点击编辑",
    ruleSection: "规则编辑器",
    ruleEditor: "规则编辑器",
    ruleExport: "导出规则",
    ruleImport: "导入规则",
    ruleReset: "恢复默认",
    templateSection: "模板编辑器",
    templateEditor: "模板编辑器",
    fieldFrontmatter: "Frontmatter 模板",
    fieldHeader: "正文头部",
    fieldFooter: "正文尾部",
    fieldAppendSeparator: "追加分隔符",
    livePreview: "实时预览",
    notePropertySection: "笔记属性",
    notePropertyDesc: "开启的属性会自动根据内容生成到笔记中，带 AI 标记的需 AI 模式",
    ruleModeFallback: "AI 不可用时降级为规则模式",
    vaultScanEnabled: "新笔记自动与 vault 已有笔记生成双链",
    i18nSection: "语言",
    language: "界面语言",
    languageDesc: "切换插件界面语言",
    panelSizeSection: "面板大小",
    panelWidth: "面板宽度",
    panelHeight: "面板高度",
    panelMinWidth: "最小宽度",
    panelMinHeight: "最小高度",
    panelSizeDesc: "设置 NoteAlchemy 面板的默认大小，单位：像素（px）",
    aboutSection: "关于",
    version: "版本",
    github: "GitHub",
    tutorial: "规则教程",
    // Dashboard
    dashboardTitle: "笔记统计",
    totalNotes: "总笔记数",
    totalTags: "总标签数",
    thisMonth: "本月新增",
    tagDist: "标签分布",
    monthlyTrend: "月份趋势",
    recentNotes: "最近笔记",
    scanVault: "扫描 vault 补充双链",
    scanComplete: "vault 扫描完成，新增 {n} 条双链",
    // Rule editor
    topicName: "话题名称",
    topicKeywords: "关键词（英文逗号分隔）",
    topicFolder: "存放文件夹",
    topicColor: "话题颜色",
    addTopic: "+ 新增话题",
    deleteTopic: "",
    topicPreset: "超级规则（内置）",
    academicPreset: "学术笔记规则",
    workPreset: "工作知识库规则",
    // Error messages
    errNoAPIKey: "请先在设置中配置 API Key",
    errAPIRequest: "API 请求失败：{msg}",
    errParse: "内容解析失败",
    errSave: "笔记保存失败：{msg}",
    errTemplater: "Templater 触发失败，请检查模板名称",
    // Success messages
    succSave: "已保存 {n} 篇笔记",
    succCopied: "已复制到剪贴板",
    succImported: "规则导入成功",
    succReset: "已恢复默认规则",
    usageTitle: "使用说明",
    usageSteps: [
      "① 打开 NoteAlchemy 面板（Ctrl+Shift+V）",
      "② 粘贴 AI 对话内容，支持多段对话",
      "③ 选择工作模式：规则 / 混合 / AI增强",
      "④ 点击「智能分析」或按 Ctrl+Shift+A",
      "⑤ 查看分析结果，点击卡片右上角操作按钮",
      "⑥ 确认后点击「保存全部」",
      "⑦ 可选：按 Ctrl+Shift+D 打开仪表盘查看统计",
      "⑧ 可选：按 Ctrl+Shift+L 开启剪贴板监听模式",
    ],
    // Smart suggestions
    autoDetect: "自动判断",
    ruleFallback: "（规则兜底）",
    aiEnhanced: "（AI增强）",
    // Action buttons
    create: "创建",
    append: "追加",
    merge: "合并",
    ignore: "忽略",
    cancel: "取消",
    confirm: "确认",
    // Rule editor specific
    ruleTutorialTitle: "📖 规则编辑器教程",
    ruleTutorialContent: `## 什么是规则？

规则告诉 NoteAlchemy 如何理解和分类你粘贴的 AI 对话内容。

## 规则由三部分组成

### 1. 话题（Topics）
每个话题包含：
- **话题名称**：如"Python"、"网络运维"
- **关键词**：识别内容属于该话题的关键词列表
- **存放文件夹**：属于该话题的笔记存到哪里
- **模板类型**：technical（技术）/ general（通用）

### 2. 解析策略（Parsing）
- **splitPattern**：如何把一段对话拆成多个知识点（默认按空行拆分）
- **minChunkLength**：每个知识点最少多少字符
- **maxChunks**：最多拆成多少篇笔记

### 3. 双链策略（Links）
- **tagMatch**：标签相同时自动生成双链
- **keywordOverlap**：关键词重叠超过多少时生成双链（0-1）
- **maxLinksPerNote**：每篇笔记最多多少条自动双链

## 如何添加自定义话题？

示例：添加"摄影"话题

{
  "摄影": {
    "keywords": ["光圈", "快门", "ISO", "构图", "焦距", "曝光"],
    "folder": "兴趣/摄影",
    "template": "general",
    "color": "#FF8B00"
  }
}

## 规则导出/导入

- 点击「导出规则」可以把当前规则复制为 JSON
- 点击「导入规则」可以从剪贴板粘贴 JSON 规则
- 导出的规则文件可以分享给其他用户`,
  },

  en: {
    pluginName: "NoteAlchemy",
    panelTitle: "NoteAlchemy · Smart Alchemy",
    modeRule: "Rule",
    modeHybrid: "Hybrid",
    modeAI: "AI Enhanced",
    scratchPlaceholder: "Paste AI conversation content here...\nSupports multiple pastes, auto-concatenated.\nClick 'Smart Analyze' when done.",
    scratchLabel: "Scratch Pad",
    analyzeBtn: "Smart Analyze",
    clearBtn: "Clear",
    saveBtn: "Save All",
    fromClipboard: "From Clipboard",
    ctrlEnterHint: "Ctrl+Enter = {action}  |  {shortcut} = Smart Analyze",
    analyzing: "Analyzing, please wait...",
    analysisComplete: "Analysis complete: {n} knowledge modules found",
    noContent: "Please paste content first",
    noAPIMode: "AI Enhanced mode requires API Key. Please configure in Settings.",
    recommendCreate: "Create",
    recommendAppend: "Append",
    recommendMerge: "Merge",
    recommendIgnore: "Ignore",
    confidence: "Confidence",
    reason: "Reason",
    targetFolder: "Folder",
    candidateNotes: "Candidates",
    similarity: "Similarity",
    tags: "Tags",
    preview: "Preview",
    saveNote: "Save",
    tabPreview: "Note Preview",
    tabDiff: "Change Diff",
    tabLinks: "Links Preview",
    previewTitle: "Note Preview",
    diffTitle: "Change Diff",
    linksTitle: "Links Preview",
    diffKeep: "Keep",
    diffAdd: "Add",
    diffRemove: "Remove",
    confirmAppend: "Confirm Append",
    adjustPosition: "Adjust Position",
    // Improve feature
    improveNote: "Improve Note",
    improveTitle: "AI Improve Note",
    improveOriginal: "Original",
    improveImproved: "Improved",
    improveWarnings: "Warnings",
    improveTips: "Tips",
    improveCorrections: "Corrections",
    improveAdditions: "Additions",
    improveApply: "Apply Improvement",
    improveSkip: "Skip",
    improveLoading: "AI is analyzing the note, please wait...",
    improveSuccess: "Note improved successfully!",
    improveFailed: "Improve failed",
    improveNoChanges: "No significant changes detected",
    settingsTab: "Settings",
    apiSection: "API Config",
    apiProvider: "AI Provider",
    apiProviderDesc: "Select a preset or choose Custom to enter manually",
    apiKey: "API Key",
    apiKeyPlaceholder: "Enter your API Key (DeepSeek/OpenAI/etc.)",
    baseUrl: "Base URL",
    model: "Model",
    modelPlaceholder: "e.g. deepseek-chat, gpt-4o-mini, llama3.2",
    embeddingModel: "Embedding Model",
    testConnection: "Test Connection",
    connSuccess: "Connection successful!",
    connFailed: "Connection failed: {msg}",
    autoAnalyzeAfterImport: "Auto-analyze After Import",
    autoAnalyzeAfterImportDesc: "Automatically trigger AI analysis after importing from clipboard",
    defaultFolder: "Default Save Path",
    defaultFolderPlaceholder: "Leave empty to use AI-determined path",
    scanVaultTitle: "Scan Historical Notes",
    scanVaultDesc: "Batch scan vault notes and add missing backlinks",
    scanVaultRunning: "Scanning...",
    scanVaultComplete: "Scan complete. Added {n} backlinks.",
    scanVaultNoLinks: "Scan complete. No new links found.",
    modeSection: "Work Mode",
    modeDesc: "Rule: Keyword matching, no API needed\nHybrid: Rules + AI assistance (recommended)\nAI Enhanced: Full semantic analysis, requires API Key",
    behaviorSection: "Behavior",
    autoLink: "Auto-generate bi-links on save",
    autoLinkOutOnly: "Outgoing links only (links-out)",
    autoLinkInOnly: "Incoming links only (links-in)",
    checkSimilar: "Check similar notes before creating",
    similarThreshold: "Similarity threshold",
    templaterOnCreate: "Trigger Templater on create",
    templaterOnUpdate: "Trigger Templater on update",
    templaterName: "Templater template name",
    previewBeforeSave: "Show preview before save",
    previewAutoExpand: "Auto-expand first note in preview",
    openAfterCreate: "Auto open notes after save",
    monitorSection: "Monitor Mode",
    monitorEnabled: "Enable clipboard monitor",
    monitorDelay: "Monitor trigger delay (seconds)",
    monitorNotify: "Show notification on monitor trigger",
    shortcutSection: "Shortcuts",
    shortcutAnalyze: "Smart Analyze",
    shortcutCreate: "Quick Create",
    shortcutPanel: "Open Panel",
    shortcutDashboard: "Open Dashboard",
    shortcutMonitor: "Global Monitor",
    shortcutPreset: "Shortcut Scheme",
    shortcutApplyPreset: "Apply Scheme",
    shortcutCheckAll: "Check All",
    shortcutNoConflict: "No conflict",
    shortcutConflictWin: "Conflicts with system",
    shortcutConflictObsidian: "Conflicts with Obsidian",
    shortcutConflictBoth: "Conflicts (system + Obsidian)",
    shortcutCheckTip: "Check if a shortcut conflicts with system or Obsidian commands",
    shortcutHelp: "Binding Guide",
    clickToEdit: "Click to edit",
    ruleSection: "Rule Editor",
    ruleEditor: "Rule Editor",
    ruleExport: "Export Rules",
    ruleImport: "Import Rules",
    ruleReset: "Reset to Default",
    templateSection: "Template Editor",
    templateEditor: "Template Editor",
    fieldFrontmatter: "Frontmatter Template",
    fieldHeader: "Body Header",
    fieldFooter: "Body Footer",
    fieldAppendSeparator: "Append Separator",
    livePreview: "Live Preview",
    notePropertySection: "Note Properties",
    notePropertyDesc: "Enabled properties are auto-generated in notes. AI indicates AI mode required.",
    ruleModeFallback: "Fallback to rule mode when AI unavailable",
    vaultScanEnabled: "Auto-link new notes with existing vault notes",
    i18nSection: "Language",
    language: "Interface Language",
    languageDesc: "Switch plugin interface language",
    panelSizeSection: "Panel Size",
    panelWidth: "Panel Width",
    panelHeight: "Panel Height",
    panelMinWidth: "Min Width",
    panelMinHeight: "Min Height",
    panelSizeDesc: "Set default size for NoteAlchemy panel (in pixels)",
    aboutSection: "About",
    version: "Version",
    github: "GitHub",
    tutorial: "Rule Tutorial",
    dashboardTitle: "Note Statistics",
    totalNotes: "Total Notes",
    totalTags: "Total Tags",
    thisMonth: "Added This Month",
    tagDist: "Tag Distribution",
    monthlyTrend: "Monthly Trend",
    recentNotes: "Recent Notes",
    scanVault: "Scan vault to add bi-links",
    scanComplete: "Vault scan complete: {n} new bi-links added",
    topicName: "Topic Name",
    topicKeywords: "Keywords (comma-separated)",
    topicFolder: "Target Folder",
    topicColor: "Color",
    addTopic: "+ Add Topic",
    deleteTopic: "",
    topicPreset: "Super Rules (Built-in)",
    academicPreset: "Academic Notes Rule",
    workPreset: "Work Knowledge Base Rule",
    errNoAPIKey: "Please configure API Key in Settings",
    errAPIRequest: "API request failed: {msg}",
    errParse: "Content parsing failed",
    errSave: "Failed to save: {msg}",
    errTemplater: "Templater trigger failed. Check template name.",
    succSave: "Saved {n} notes",
    succCopied: "Copied to clipboard",
    succImported: "Rules imported successfully",
    succReset: "Reset to default rules",
    usageTitle: "Usage Guide",
    usageSteps: [
      "① Open NoteAlchemy panel (Ctrl+Shift+V)",
      "② Paste AI conversation content",
      "③ Choose work mode: Rule / Hybrid / AI Enhanced",
      "④ Click 'Smart Analyze' or press Ctrl+Shift+A",
      "⑤ Review analysis results, use action buttons",
      "⑥ Click 'Save All' to confirm",
      "⑦ Optional: Ctrl+Shift+D to open dashboard",
      "⑧ Optional: Ctrl+Shift+L to enable clipboard monitor",
    ],
    autoDetect: "Auto-detect",
    ruleFallback: "(Rule fallback)",
    aiEnhanced: "(AI Enhanced)",
    create: "Create",
    append: "Append",
    merge: "Merge",
    ignore: "Ignore",
    cancel: "Cancel",
    confirm: "Confirm",
    ruleTutorialTitle: "📖 Rule Editor Tutorial",
    ruleTutorialContent: `## What are Rules?

Rules tell NoteAlchemy how to understand and categorize your pasted AI conversation content.

## Rules consist of 3 parts

### 1. Topics
Each topic contains:
- **Topic Name**: e.g. "Python", "Network Ops"
- **Keywords**: Keywords that identify content as belonging to this topic
- **Folder**: Where notes of this topic are stored
- **Template**: technical / general

### 2. Parsing Strategy
- **splitPattern**: How to split content into multiple knowledge modules (default: by blank lines)
- **minChunkLength**: Minimum chars per module
- **maxChunks**: Max number of notes to create

### 3. Bi-link Strategy
- **tagMatch**: Auto-link when tags match
- **keywordOverlap**: Generate link when keyword overlap exceeds threshold (0-1)
- **maxLinksPerNote**: Max auto-links per note

## How to Add Custom Topics?

Example: Add "Photography" topic

{
  "Photography": {
    "keywords": ["aperture", "shutter", "ISO", "composition", "focal length"],
    "folder": "Interests/Photography",
    "template": "general",
    "color": "#FF8B00"
  }
}

## Export/Import Rules

- Click "Export Rules" to copy rules as JSON
- Click "Import Rules" to paste JSON rules from clipboard
- Export to share with other users`,
  },
};

// ============================================================
// 主插件类
// ============================================================

export default class NoteAlchemyPlugin extends Plugin {
  settings!: Settings;
  private ribbonIcon: HTMLElement | null = null;
  private monitorInterval: number | null = null;
  private _activeModal: MainPanelModal | null = null;
  private lastClipboard: string = "";

  async onload() {
    await this.loadSettings();

    // 注册命令
    this.addCommand({
      id: "open-panel",
      name: "Open NoteAlchemy Panel",
      callback: () => this.openPanel(),
    });
    this.addCommand({
      id: "smart-analyze",
      name: "Smart Analyze from Clipboard",
      callback: () => this.analyzeFromClipboard(),
    });
    this.addCommand({
      id: "open-dashboard",
      name: "Open Statistics Dashboard",
      callback: () => this.openDashboard(),
    });
    this.addCommand({
      id: "open-settings",
      name: "Open Settings",
      callback: () => this.openSettings(),
    });
    this.addCommand({
      id: "scan-vault",
      name: "Scan Vault for Bi-links",
      callback: () => this.scanVaultForLinks(),
    });

    // 注册设置面板
    this.addSettingTab(new NoteAlchemySettingTab(this.app, this));


    // 注册 Ribbon 图标
    this.ribbonIcon = this.addRibbonIcon("beaker", "NoteAlchemy", () => {
      this.openPanel();
    });

    // 文件右键菜单：支持对单个笔记文件使用 NoteAlchemy 分析
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (!(file instanceof TFile) || !file.path.endsWith(".md")) return;
      const lang = this.settings.language === "zh";
      menu.addItem((item) => {
        item.setTitle(lang ? "用 NoteAlchemy 分析此笔记" : "Analyze with NoteAlchemy")
          .setIcon("beaker")
          .onClick(async () => {
            try {
              const content = await this.app.vault.read(file);
              await this.analyzeExistingNote(file.path, content);
            } catch (err: any) {
              new Notice(`${lang ? "读取失败：" : "Read failed: "}${err.message}`);
            }
          });
      });
    }));

    // 启动监听
    this.startMonitor();

    console.log("[NoteAlchemy] v4.0.0 loaded");
  }

  onunload() {
    this.stopMonitor();
    console.log("[NoteAlchemy] unloaded");
  }

  async loadSettings() {
    const loaded = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS(), loaded);
    // 确保 noteProperties 有默认值（使用当前语言）
    if (!this.settings.noteProperties || this.settings.noteProperties.length === 0) {
      this.settings.noteProperties = getNoteProperties(this.settings.language);
    } else {
      // 更新已有属性 label 以匹配当前语言
      const translatedProps = getNoteProperties(this.settings.language);
      this.settings.noteProperties = this.settings.noteProperties.map((savedProp, idx) => {
        const translated = translatedProps.find(t => t.field === savedProp.field);
        if (translated) {
          return { ...savedProp, label: translated.label };
        }
        return savedProp;
      });
    }
    if (!this.settings.ruleConfig) {
      this.settings.ruleConfig = DEFAULT_RULE_CONFIG();
    }
    if (!this.settings.shortcuts) {
      this.settings.shortcuts = DEFAULT_SHORTCUTS();
    }
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  // ============================================================
  // 翻译
  // ============================================================

  t(key: keyof typeof T.zh): string {
    return T[this.settings.language][key] as string;
  }

  // ============================================================
  // 面板管理
  // ============================================================

  openPanel() {
    const modal = new MainPanelModal(this.app, this);
    this._activeModal = modal;
    modal.open();
  }

  openModalPanel() {
    new MainPanelModal(this.app, this).open();
  }

  private handleOutsideClick(e: MouseEvent) {
    if (this.panelEl && !this.panelEl.contains(e.target as Node)) {
      this.panelEl.remove();
      this.panelEl = null;
    }
  }

  openDashboard() {
    new DashboardModal(this.app, this).open();
  }

  openSettings() {
    this.openModalPanel();
  }

  // ============================================================
  // 面板渲染（核心 UI）
  // ============================================================
  // 智能分析引擎
  // ============================================================

  async runAnalysis(content: string): Promise<RecognizedChunk[]> {
    if (!content.trim()) return [];
    if (this.settings.workMode === "ai" && !this.settings.apiKey) return [];

    try {
      if (this.settings.workMode === "rule") {
        return await this.ruleAnalysis(content);
      } else if (this.settings.workMode === "hybrid") {
        return this.settings.apiKey
          ? await this.hybridAnalysis(content)
          : await this.ruleAnalysis(content);
      } else {
        return await this.aiAnalysis(content);
      }
    } catch (err: any) {
      new Notice(`${this.t("errParse")}: ${err.message}`);
      return [];
    }
  }

  // ── 规则分析 ──────────────────────────────────────────────

  private async ruleAnalysis(content: string): Promise<RecognizedChunk[]> {
    const cfg = this.settings.ruleConfig;
    const parts = content.split(cfg.parsing.splitPattern).filter(
      (p: string) => p.trim().length >= cfg.parsing.minChunkLength
    ).slice(0, cfg.parsing.maxChunks);

    const chunks: RecognizedChunk[] = [];
    let id = 1;

    for (const part of parts) {
      const text = part.trim();
      const matchedTopics = this.matchTopics(text);

      if (matchedTopics.length === 0) {
        matchedTopics.push({
          name: "通用",
          folder: "AI学习笔记/其他",
          color: "#888",
        });
      }

      for (const topic of matchedTopics) {
        const title = this.extractTitle(text);
        const keywords = this.extractKeywords(text, topic.name);
        const folder = this.settings.folderMapping[topic.name] || topic.folder;
        const candidates = await this.findSimilarNotes(text, keywords);

        const action: NoteAction2 = candidates.length > 0 && candidates[0].similarity > this.settings.similarityThreshold
          ? "append"
          : "create";

        chunks.push({
          id: `chunk_${id++}`,
          content: text,
          title,
          primaryTopic: topic.name,
          secondaryTopics: [],
          keywords,
          summary: text.slice(0, 150) + (text.length > 150 ? "..." : ""),
          knowledgeLevel: "unknown",
          importance: 3,
          relatedConcepts: [],
          questions: [],
          action,
          actionReason: action === "create"
            ? (this.settings.language === "zh" ? "内容独立，无相似笔记" : "Content is independent, no similar notes")
            : (this.settings.language === "zh" ? `与「${candidates[0].path}」相似度${Math.round(candidates[0].similarity * 100)}%，建议追加` : `Similar to "${candidates[0].path}" (${Math.round(candidates[0].similarity * 100)}%), recommend append`),
          confidence: action === "create" ? 0.85 : candidates[0].similarity,
          candidates,
          targetFolder: folder,
          targetPath: `${folder}/${title}.md`,
          template: cfg.topics[topic.name]?.template || "technical",
          newFrontmatter: this.buildFrontmatter(title, [topic.name], text.slice(0, 150), topic.name),
          newBody: this.buildBody(title, text, [topic.name]),
          autoLinks: [],
        });
      }
    }

    // 双链
    if (this.settings.autoLinkOnSave) {
      await this.enrichAutoLinks(chunks);
    }

    return chunks;
  }

  // ── 混合分析 ──────────────────────────────────────────────

  private async hybridAnalysis(content: string): Promise<RecognizedChunk[]> {
    // 先规则预处理，再 AI 辅助判断
    const preChunks = await this.ruleAnalysis(content);
    const aiImproved = await this.aiRefineChunks(preChunks);
    return aiImproved;
  }

  // ── AI 分析 ───────────────────────────────────────────────

  private async aiAnalysis(content: string): Promise<RecognizedChunk[]> {
    const cfg = this.settings.ruleConfig;
    const parts = content.split(cfg.parsing.splitPattern).filter(
      (p: string) => p.trim().length >= cfg.parsing.minChunkLength
    ).slice(0, cfg.parsing.maxChunks);

    const prompt = this.buildAnalysisPrompt(parts);

    const response = await this.callAI(prompt);
    return this.parseAIResponse(response, parts);
  }

  // ── AI 辅助优化 chunks ─────────────────────────────────────

  private async aiRefineChunks(chunks: RecognizedChunk[]): Promise<RecognizedChunk[]> {
    if (!this.settings.apiKey || chunks.length === 0) return chunks;

    try {
      const prompt = `你是一个知识整理助手。以下是从 AI 对话中提取的知识模块，请优化每个模块的标题、摘要和推荐操作。

输入模块列表：
${chunks.map((c, i) => `[${i + 1}] 标题:${c.title} 内容摘要:${c.summary} 推荐:${c.action}`).join("\n")}

请以 JSON 数组输出，格式：
[{"id":"chunk_N","title":"优化后的标题","summary":"100字以内的摘要","action":"create|append|merge|ignore","reason":"推荐理由","confidence":0.0-1.0}]

只输出 JSON，不要其他内容。`;

      const response = await this.callAI(prompt);
      const improved = JSON.parse(response.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim());

      return chunks.map((c) => {
        const imp = improved.find((i: any) => i.id === c.id);
        if (imp) {
          return {
            ...c,
            title: imp.title || c.title,
            summary: imp.summary || c.summary,
            action: imp.action || c.action,
            actionReason: imp.reason || c.actionReason,
            confidence: imp.confidence || c.confidence,
          };
        }
        return c;
      });
    } catch {
      return chunks; // AI 失败则降级为规则结果
    }
  }

  // ── AI 改进笔记 ─────────────────────────────────────────────

  /**
   * AI 分析笔记并生成改进建议（不直接修改）
   */
  async aiAnalyzeSuggestions(filePath: string, content: string): Promise<RecognizedChunk> {
    const lang = this.settings.language === "zh";
    
    // 提取标题
    const title = filePath.split("/").pop()?.replace(".md", "") || "未命名";
    
    // 分离 frontmatter 和正文
    const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const frontmatter = frontmatterMatch ? frontmatterMatch[1] : "";
    const body = frontmatterMatch ? frontmatterMatch[2] : content;

    const prompt = this.buildSuggestionPrompt(title, body, lang);

    try {
      const response = await this.callAI(prompt);
      
      // 解析 AI 返回的建议
      const parsed = this.parseSuggestionResponse(response, lang);
      
      return {
        id: "improve_" + Date.now(),
        content: body, // 原始正文内容
        title: title,
        primaryTopic: parsed.topic || "通用",
        secondaryTopics: [],
        keywords: [],
        summary: parsed.summary,
        knowledgeLevel: "unknown",
        importance: 3,
        relatedConcepts: [],
        questions: [],
        action: "improve",
        actionReason: lang ? "分析笔记并提供改进建议" : "Analyze note and provide improvement suggestions",
        confidence: 0.95,
        candidates: [],
        targetFolder: filePath.includes("/") ? filePath.split("/").slice(0, -1).join("/") : "",
        targetPath: filePath,
        template: "technical",
        newFrontmatter: {},
        newBody: body, // 原始正文，暂不修改
        autoLinks: [],
        originalPath: filePath,
        improveMeta: parsed.meta,
        suggestions: parsed.suggestions,
      };
    } catch (err: any) {
      throw new Error(`${lang ? "AI 分析失败：" : "AI analysis failed: "}${err.message}`);
    }
  }

  /**
   * 构建 AI 生成改进建议的 prompt（不直接修改）
   */
  private buildSuggestionPrompt(title: string, body: string, lang: boolean): string {
    const sysLang = lang ? "zh" : "en";
    const prompts: Record<string, string> = {
      zh: `你是专业的技术文档审查助手。请仔细分析以下笔记，找出需要改进的地方，生成**逐条改进建议**供用户决定是否采纳。

## 原始笔记
标题：${title}
内容：
${body}

## 分析要求：
1. **内容检查**：检查是否存在错误、遗漏或不准确的地方
2. **补充建议**：建议补充哪些缺失的重要信息
3. **警告建议**：建议在哪些地方添加警告或提示
4. **润色建议**：建议润色哪些表达不够清晰的地方
5. **格式建议**：建议改进哪些格式问题

## ⚠️ 重要约束（必须严格遵守）：
1. **只输出最终修改结果**：
   - "suggested" 字段只包含修改后的最终内容
   - 不要包含任何分析推理过程
   - 不要包含 "→"、"应该改为"、"是否需要"、"建议" 等推理符号或文字
   - 不要包含问号、省略号等不确定性的表达

2. **original 和 suggested 的要求**：
   - "original" 必须是原文的精确复制（除必要的空白调整外）
   - "suggested" 必须是可直接替换原文的最终内容

3. **示例格式**（❌ 错误 vs ✅ 正确）：
   - ❌ suggested: "## ④ LSU 报文 → ## LSU 报文（Type 4）"
   - ✅ suggested: "## LSU 报文（Link State Update，Type 4）"

   - ❌ suggested: "是否应该在 Hello 间隔后添加 Dead 间隔说明..."
   - ✅ suggested: "> [!tip] Dead 间隔通常为 Hello 间隔的 4 倍"

   - ❌ suggested: "## ④ LSU...此处可能有错误，实际 LSU 是 Type 4？"
   - ✅ suggested: "## ④ LSU 报文（Link State Update，Type 4）"

## 输出格式（严格遵循 JSON）：
{
  "topic": "主题分类",
  "summary": "本次分析的整体摘要（50字以内）",
  "suggestions": [
    {
      "type": "correction|tip|warning|addition|polish|format",
      "title": "建议标题（简洁明了）",
      "original": "原文内容（精确复制，要修改的部分，尽量完整）",
      "suggested": "建议修改后的最终内容（可直接替换的完整段落/表格/Markdown）",
      "reason": "修改理由（简要说明为什么这样改）",
      "location": "在原文中的位置描述，如'② DD报文关键字段表格中的MTU说明'"
    }
  ],
  "meta": {
    "warnings": ["发现的警告1", "发现的警告2"],
    "tips": ["发现的可添加提示1", "发现的可添加提示2"]
  }
}

请最多生成 8 条最值得的建议。只输出 JSON，不要其他内容。`,

      en: `You are a professional technical documentation review assistant. Analyze the following note and generate **itemized improvement suggestions** for the user to decide whether to accept.

## Original Note
Title: ${title}
Content:
${body}

## Analysis Requirements:
1. **Content Check**: Check for errors, omissions, or inaccuracies
2. **Supplement Suggestions**: What missing information should be added
3. **Warning Suggestions**: Where to add warnings or tips
4. **Polish Suggestions**: Where expressions need to be clearer
5. **Format Suggestions**: What format issues should be improved

## Important: Generate itemized suggestions, each containing:
- Original text (part to modify)
- Suggested modified content
- Reason for the change

## Output Format (strict JSON):
{
  "topic": "topic classification",
  "summary": "Overall analysis summary (within 50 characters)",
  "suggestions": [
    {
      "type": "correction|tip|warning|addition|polish|format",
      "title": "Suggestion title",
      "original": "Original content (part to modify, try to be complete)",
      "suggested": "Suggested modified content",
      "reason": "Reason for the change",
      "location": "Location description in original, e.g. 'DD packet MTU description in table'"
    }
  ],
  "meta": {
    "warnings": ["warning found 1", "warning found 2"],
    "tips": ["tip to add 1", "tip to add 2"]
  }
}

Generate at most 8 most valuable suggestions. Output JSON only, nothing else.`,
    };
    return prompts[sysLang];
  }

  /**
   * 解析 AI 返回的建议
   */
  private parseSuggestionResponse(response: string, lang: boolean): {
    topic: string;
    summary: string;
    suggestions: ImproveSuggestion[];
    meta: { warnings: string[]; tips: string[] };
  } {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          topic: parsed.topic || "通用",
          summary: parsed.summary || (lang ? "分析完成" : "Analysis complete"),
          suggestions: (parsed.suggestions || []).map((s: any, idx: number) => ({
            id: `suggestion_${idx + 1}`,
            type: s.type || "tip",
            title: s.title || "",
            original: s.original || "",
            suggested: s.suggested || "",
            reason: s.reason || "",
            location: s.location || "",
            accepted: undefined,
          })),
          meta: {
            warnings: parsed.meta?.warnings || [],
            tips: parsed.meta?.tips || [],
          },
        };
      }
    } catch {
      // 解析失败
    }
    
    return {
      topic: "通用",
      summary: lang ? "分析完成，未发现问题" : "Analysis complete, no issues found",
      suggestions: [],
      meta: { warnings: [], tips: [] },
    };
  }

  // ── AI 调用 ────────────────────────────────────────────────

  // 友好的 API 错误提示
  private friendlyError(status: number, errBody: string): string {
    const lang = this.settings.language === "zh";
    const errMap: Record<number, {zh: string; en: string}> = {
      401: {zh: "API Key 无效或已过期", en: "Invalid or expired API Key"},
      403: {zh: "API Key 权限不足", en: "API Key permission denied"},
      429: {zh: "请求频率超限，请稍后再试", en: "Rate limit exceeded, please try again later"},
      500: {zh: "AI 服务端内部错误", en: "AI service internal error"},
      503: {zh: "AI 服务暂时不可用", en: "AI service temporarily unavailable"},
    };
    if (errMap[status]) return errMap[status][lang];

    // 尝试从错误体提取 message
    try {
      const json = JSON.parse(errBody);
      if (json.error?.message) return json.error.message;
      if (json.message) return json.message;
    } catch {}
    return errBody.slice(0, 100);
  }

  // ── 快捷键冲突检测 ──────────────────────────────────────────

  /**
   * 标准化快捷键字符串（统一大小写和顺序）
   * 例如: "ctrl+shift+a" → "Ctrl+Shift+A"
   */
  private normalizeHotkey(raw: string): string {
    return raw.trim().split(/\s*\+\s*/).map(k => {
      const lower = k.toLowerCase();
      const map: Record<string, string> = {
        ctrl: "Ctrl", control: "Ctrl",
        shift: "Shift",
        alt: "Alt", option: "Alt",
        win: "Win", meta: "Win", command: "Ctrl",
      };
      return map[lower] ?? (k.charAt(0).toUpperCase() + k.slice(1).toLowerCase());
    }).join("+");
  }

  /**
   * 检测快捷键是否与 Windows 系统保留快捷键冲突
   */
  private isWindowsReserved(hotkey: string): boolean {
    const normalized = this.normalizeHotkey(hotkey);
    return WINDOWS_RESERVED.some(r => this.normalizeHotkey(r) === normalized);
  }

  /**
   * 检测快捷键是否与 Obsidian 已有命令冲突
   */
  private isObsidianConflict(hotkey: string): { conflict: boolean; commandName?: string } {
    if (!hotkey.trim()) return { conflict: false };
    try {
      const normalized = this.normalizeHotkey(hotkey);
      const hm = (this.app as any).hotkeyManager;
      if (!hm || !hm.customKeys) return { conflict: false };
      for (const [cmdId, binding] of Object.entries(hm.customKeys as Record<string, any>)) {
        if (!binding || !binding.keys) continue;
        for (const b of binding.keys) {
          if (!b || !b.key) continue;
          const bKey = (b.key as any).display ?? "";
          if (this.normalizeHotkey(bKey) === normalized) {
            const cmd = this.app.commands.commands[cmdId];
            return { conflict: true, commandName: cmd?.name ?? cmdId };
          }
        }
      }
    } catch {}
    return { conflict: false };
  }

  /**
   * 检测单个快捷键冲突状态，返回 i18n 键名
   */
  private checkHotkeyConflictStatus(hotkey: string): {
    statusKey: "shortcutNoConflict" | "shortcutConflictWin" | "shortcutConflictObsidian" | "shortcutConflictBoth";
    detail?: string;
  } {
    if (!hotkey.trim()) return { statusKey: "shortcutNoConflict" };
    const win = this.isWindowsReserved(hotkey);
    const obs = this.isObsidianConflict(hotkey);
    if (win && obs.conflict) return { statusKey: "shortcutConflictBoth", detail: obs.commandName };
    if (win) return { statusKey: "shortcutConflictWin" };
    if (obs.conflict) return { statusKey: "shortcutConflictObsidian", detail: obs.commandName };
    return { statusKey: "shortcutNoConflict" };
  }

  private async callAI(prompt: string, isEmbedding = false, retries = 2): Promise<string> {
    const url = `${this.settings.baseUrl}/v1/${isEmbedding ? "embeddings" : "chat/completions"}`;
    const body: any = isEmbedding
      ? {input: prompt, model: this.settings.embeddingModel}
      : {
        model: this.settings.model,
        messages: [{role: "user", content: prompt}],
        temperature: 0.3,
      };

    let lastError = "";

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const resp = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.settings.apiKey}`,
          },
          body: JSON.stringify(body),
        });

        if (resp.ok) {
          const data = await resp.json();
          if (isEmbedding) return (data.data && data.data[0]?.embedding) ? JSON.stringify(data.data[0].embedding) : "";
          return data.choices?.[0]?.message?.content ?? "";
        }

        lastError = this.friendlyError(resp.status, await resp.text());
      } catch (err: any) {
        // 网络错误，计入 lastError 并继续重试
        lastError = err.message || "Network error";
        if (attempt < retries) {
          // 等待一小段时间后重试（指数退避）
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 500));
          continue;
        }
      }
    }

    throw new Error(lastError);
  }

  // 测试 API 连接
  async testConnection(testPrompt: string): Promise<string> {
    const url = `${this.settings.baseUrl}/v1/chat/completions`;
    const body = {
      model: this.settings.model,
      messages: [{role: "user", content: testPrompt}],
      max_tokens: 50,
      temperature: 0.3,
    };

    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.settings.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!resp.ok) {
      const errBody = await resp.text();
      throw new Error(this.friendlyError(resp.status, errBody));
    }

    const data = await resp.json();
    return data.choices?.[0]?.message?.content || "";
  }

  // ── 构建分析提示词 ─────────────────────────────────────────

  private buildAnalysisPrompt(parts: string[]): string {
    const lang = this.settings.language === "zh";
    const topics = Object.entries(this.settings.ruleConfig.topics).map(
      ([name, t]) => `【${name}】关键词: ${t.keywords.join(", ")} → 存放: ${t.folder}`
    ).join("\n");

    return `${lang ? "你是知识整理助手。" : "You are a knowledge organization assistant."}

${lang ? "请分析以下 AI 对话内容，将其拆分为独立的知识点模块。" : "Analyze the following AI conversation and split it into independent knowledge modules."}

可用话题分类：
${topics}

${lang ? "对话内容：" : "Content:"}
${parts.map((p, i) => `[模块${i + 1}]\n${p}`).join("\n\n")}

${lang ? "请以 JSON 数组输出每个知识模块，格式：" : "Output a JSON array for each module:"}
[
  {
    "chunkIndex": 0,
    "title": "${lang ? "生成的笔记标题" : "Generated note title"}",
    "primaryTopic": "${lang ? "主话题名称" : "Primary topic name"}",
    "keywords": ["${lang ? "关键词列表" : "keyword1, keyword2"}"],
    "summary": "${lang ? "100字以内的中文摘要" : "Summary within 100 chars"}",
    "knowledgeLevel": "${lang ? "入门|进阶|高级" : "beginner|intermediate|advanced"}",
    "importance": 1-5,
    "action": "${lang ? "create(新建)|append(追加到已有)|merge(合并)|ignore(忽略)" : "create|append|merge|ignore"}",
    "reason": "${lang ? "推荐理由" : "Reason for recommendation"}",
    "confidence": 0.0-1.0,
    "relatedConcepts": ["${lang ? "相关概念" : "related concept 1"}"],
    "questions": ["${lang ? "思考问题1" : "Question 1"}"],
    "body": "${lang ? "格式化后的 Markdown 正文内容（如表格、列表、代码块等），要求：1)表格必须用标准 Markdown 表格语法 | 列1 | 列2 |；2)去除原始文本中的制表符和多余空白；3)保留关键术语和核心对比内容" : "Formatted Markdown body content: 1) Tables must use standard Markdown syntax | col1 | col2 |; 2) Remove tab characters; 3) Preserve key terms and core comparison content"}"
  }
]

${lang ? "只输出 JSON，不要解释。" : "Output only JSON, no explanation."}`;
  }

  // ── 解析 AI 响应 ──────────────────────────────────────────

  private parseAIResponse(response: string, parts: string[]): RecognizedChunk[] {
    try {
      const jsonStr = response.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      const items = JSON.parse(jsonStr);

      return items.map((item: any, idx: number) => {
        const part = parts[item.chunkIndex ?? idx] || parts[0];
        const cfg = this.settings.ruleConfig;
        const topic = cfg.topics[item.primaryTopic] || {
          folder: "AI学习笔记/其他",
          template: "general",
          color: "#888",
        };
        const folder = this.settings.folderMapping[item.primaryTopic] || topic.folder;
        const title = item.title || this.extractTitle(part);

        return {
          id: `chunk_${idx + 1}`,
          content: part,
          title,
          primaryTopic: item.primaryTopic || "通用",
          secondaryTopics: item.secondaryTopics || [],
          keywords: item.keywords || [],
          summary: item.summary || part.slice(0, 150),
          knowledgeLevel: item.knowledgeLevel || "unknown",
          importance: item.importance || 3,
          relatedConcepts: item.relatedConcepts || [],
          questions: item.questions || [],
          action: (item.action as NoteAction2) || "create",
          actionReason: item.reason || "",
          confidence: item.confidence || 0.8,
          candidates: [],
          targetFolder: folder,
          targetPath: `${folder}/${title}.md`,
          template: topic.template || "technical",
          newFrontmatter: this.buildFrontmatter(title, [item.primaryTopic], item.summary, item.primaryTopic),
          newBody: item.body ? `# ${title}\n\n${item.body}` : this.buildBody(title, part, [item.primaryTopic]),
          autoLinks: [],
        };
      });
    } catch {
      // 解析失败，降级为规则分析
      return this.ruleAnalysisFallback(parts);
    }
  }

  private ruleAnalysisFallback(parts: string[]): Promise<RecognizedChunk[]> {
    return this.ruleAnalysis(parts.join("\n\n"));
  }

  // ============================================================
  // 预览系统
  // ============================================================

  private showPreviewModal(chunks: RecognizedChunk[], targetChunk: RecognizedChunk | null) {
    new PreviewModal(this.app, this, targetChunk ? [targetChunk] : chunks).open();
  }

  // ============================================================
  // 保存所有 chunk
  // ============================================================

  private async saveAllChunks(chunks: RecognizedChunk[]) {
    const toSave = chunks.filter(c => c.action !== "ignore");
    if (toSave.length === 0) {
      new Notice(this.settings.language === "zh" ? "没有需要保存的笔记" : "No notes to save");
      return;
    }

    const saved: string[] = [];
    for (const chunk of toSave) {
      try {
        await this.saveChunk(chunk);
        saved.push(chunk.title);
      } catch (err: any) {
        new Notice(`${this.t("errSave").replace("{msg}", err.message)}`);
      }
    }

    new Notice(this.t("succSave").replace("{n}", String(saved.length)));

    // 清空缓冲区
    this.settings.scratchContent = "";
    await this.saveSettings();

    // 自动打开
    if (this.settings.openAfterCreate) {
      for (const title of saved.slice(0, 3)) {
        const file = this.app.vault.getFiles().find(f => f.basename === title);
        if (file) {
          await this.app.workspace.getLeaf().openFile(file);
        }
      }
    }
  }

  // ============================================================
  // 保存改进的笔记（直接覆盖原文件）
  // ============================================================

  async saveImproveChunk(chunk: RecognizedChunk): Promise<void> {
    if (chunk.action !== "improve" || !chunk.originalPath) {
      throw new Error(this.settings.language === "zh" ? "无效的改进操作" : "Invalid improve action");
    }

    const filePath = chunk.originalPath;
    const file = this.app.metadataCache.getFirstLinkpathDest(filePath, "") 
      || this.app.vault.getAbstractFileByPath(filePath);

    if (!file || !(file instanceof TFile)) {
      throw new Error(this.settings.language === "zh" ? "找不到原文件" : "Original file not found");
    }

    // 读取原文件内容
    const existing = await this.app.vault.read(file);
    
    // 保留原有的 frontmatter
    const frontmatterMatch = existing.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    let frontmatter = "";
    let improvedBody = chunk.newBody;

    if (frontmatterMatch) {
      frontmatter = frontmatterMatch[1];
      // 保留原有 frontmatter，追加改进信息
      const updatedFrontmatter = this.updateImproveFrontmatter(frontmatter, chunk);
      improvedBody = `---\n${updatedFrontmatter}\n---\n\n${chunk.newBody}`;
    } else {
      // 原文件没有 frontmatter，添加新的
      improvedBody = this.generateImproveFrontmatter(chunk) + "\n\n" + chunk.newBody;
    }

    // 覆盖原文件
    await this.app.vault.modify(file, improvedBody);

    // 触发 Templater 钩子
    if (this.settings.templaterTriggerOnUpdate) {
      this.triggerTemplater(file);
    }
  }

  /**
   * 更新 frontmatter 以包含改进信息
   * 正确保留原有结构，在列表项之后追加新字段
   */
  private updateImproveFrontmatter(frontmatter: string, chunk: RecognizedChunk): string {
    const lines = frontmatter.split("\n");
    
    // 添加改进标记
    const improveLine = `improve: ${new Date().toISOString()}`;
    const summaryLine = `summary: "${chunk.summary}"`;
    
    // 检查是否已有 summary 行，有则替换
    let hasSummary = false;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("summary:")) {
        lines[i] = summaryLine;
        hasSummary = true;
      }
    }
    
    if (!hasSummary) {
      // 正确找到 related 列表的末尾位置
      let insertIndex = lines.length;
      let inRelatedList = false;
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // 检测 related: 行（无缩进，以 related: 开头）
        if (line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
          inRelatedList = true;
        }
        // 检测列表项（缩进 + - 开头）
        else if (line.match(/^\s+-\s+/)) {
          if (inRelatedList) {
            // 在 related 列表中，继续记录最后一个列表项的位置
            insertIndex = i + 1;
          }
        }
        // 检测顶级键值对（非缩进的非空行，且不是 related:）
        else if (line.trim() && !line.match(/^\s/) && !line.match(/^#/) && !line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
          // 遇到非缩进的键值对内容
          // 如果之前在列表中，说明列表已结束
          if (inRelatedList) {
            // insertIndex 已经指向列表最后一项之后
          }
          inRelatedList = false;
        }
        // 遇到完全空的行或注释，检查是否应该在这里插入
        else if (!line.trim() || line.match(/^\s*#/) || line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
          if (inRelatedList && line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
            // 遇到新的顶级键（如 improve: 已存在但被标记为替换的情况）
            inRelatedList = false;
          }
        }
      }
      
      // 如果 insertIndex 仍然是 lines.length，说明没有找到 related 列表
      // 在最后一项之后插入（反向遍历找列表末尾）
      if (insertIndex === lines.length) {
        for (let i = lines.length - 1; i >= 0; i--) {
          const line = lines[i];
          if (line.match(/^\s+-\s+/)) {
            insertIndex = i + 1;
            break;
          }
          // 遇到非缩进非空行（不是列表延续），则在此之前插入
          if (line.trim() && !line.match(/^\s/) && !line.match(/^#/)) {
            // 在它之前插入
            break;
          }
        }
      }
      
      lines.splice(insertIndex, 0, improveLine, summaryLine);
    }
    
    return lines.join("\n");
  }

  /**
   * 生成改进后的 frontmatter
   */
  private generateImproveFrontmatter(chunk: RecognizedChunk): string {
    const lines: string[] = ["---"];
    lines.push(`title: "${chunk.title}"`);
    lines.push(`date: ${new Date().toISOString().split("T")[0]}`);
    lines.push(`improve: ${new Date().toISOString()}`);
    lines.push(`summary: "${chunk.summary}"`);
    lines.push("---");
    return lines.join("\n");
  }

  // ── 应用用户选择的建议 ──────────────────────────────────────

  /**
   * 根据用户选择的应用建议，生成改进后的笔记内容并保存
   */
  async applySelectedSuggestions(chunk: RecognizedChunk): Promise<void> {
    const lang = this.settings.language === "zh";
    const suggestions = chunk.suggestions || [];
    
    // 过滤出用户采纳的建议
    const acceptedSuggestions = suggestions.filter(s => s.accepted === true);
    
    if (acceptedSuggestions.length === 0) {
      throw new Error(lang ? "请至少选择一条建议" : "Please select at least one suggestion");
    }

    const filePath = chunk.originalPath;
    if (!filePath) {
      throw new Error(lang ? "缺少原文件路径" : "Missing original file path");
    }

    const file = this.app.metadataCache.getFirstLinkpathDest(filePath, "")
      || this.app.vault.getAbstractFileByPath(filePath);

    if (!file || !(file instanceof TFile)) {
      throw new Error(lang ? "找不到原文件" : "Original file not found");
    }

    // 读取原文件内容
    const existing = await this.app.vault.read(file);
    
    // 分离 frontmatter 和正文
    const frontmatterMatch = existing.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    let frontmatter = frontmatterMatch ? frontmatterMatch[1] : "";
    let body = frontmatterMatch ? frontmatterMatch[2] : existing;

    // 按建议类型分组处理
    let improvedBody = body;
    
    for (const suggestion of acceptedSuggestions) {
      if (suggestion.original && suggestion.suggested) {
        // 替换原文为建议内容
        improvedBody = improvedBody.split(suggestion.original).join(suggestion.suggested);
      } else if (suggestion.suggested && (suggestion.type === "addition" || suggestion.type === "tip" || suggestion.type === "warning")) {
        // 对于补充类建议，追加到正文末尾或相关位置
        const marker = suggestion.type === "warning" ? "\n\n> ⚠️ **警告**：" 
                     : suggestion.type === "tip" ? "\n\n> 💡 **提示**："
                     : "\n\n> 📝 **补充**：";
        improvedBody += marker + suggestion.suggested;
      }
    }

    // 组合新内容
    let newContent = improvedBody;
    if (frontmatter) {
      // 更新 frontmatter
      const updatedFrontmatter = this.updateImproveFrontmatter(frontmatter, chunk);
      newContent = `---\n${updatedFrontmatter}\n---\n\n${improvedBody}`;
    } else {
      // 添加新的 frontmatter
      newContent = this.generateImproveFrontmatter(chunk) + "\n\n" + improvedBody;
    }

    // 保存文件
    await this.app.vault.modify(file, newContent);

    // 触发 Templater 钩子
    if (this.settings.templaterTriggerOnUpdate) {
      this.triggerTemplater(file);
    }
  }

  private async saveChunk(chunk: RecognizedChunk) {
    // 处理追加
    if (chunk.action === "append" && chunk.candidates.length > 0) {
      const cand = chunk.candidates[0];
      const file = this.app.metadataCache.getFirstLinkpathDest(cand.path, "");
      if (file) {
        const existing = await this.app.vault.read(file);
        const separator = this.settings.language === "zh" ? "\n\n---\n\n## 追加内容\n\n" : "\n\n---\n\n## Appended Content\n\n";
        const newContent = existing + separator + chunk.content;
        await this.app.vault.modify(file, newContent);

        // 更新 frontmatter
        this.updateFrontmatter(file, chunk);

        // Templater 钩子
        if (this.settings.templaterTriggerOnUpdate) {
          this.triggerTemplater(file);
        }
        return;
      }
    }

    // 处理合并
    if (chunk.action === "merge" && chunk.candidates.length > 0) {
      const file = this.app.metadataCache.getFirstLinkpathDest(chunk.candidates[0].path, "");
      if (file) {
        const existing = await this.app.vault.read(file);
        const combined = `${chunk.content}\n\n---\n\n${existing}`;
        await this.app.vault.modify(file, combined);
        return;
      }
    }

    // 处理新建
    const folderPath = chunk.targetFolder;
    const fullPath = `${folderPath}/${chunk.title}.md`;

    // 确保文件夹存在
    const folderExists = this.app.vault.getAbstractFileByPath(folderPath);
    if (!folderExists) {
      await this.app.vault.createFolder(folderPath);
    }

    const filePath = fullPath;
    const noteContent = this.composeNote(chunk);

    if (this.app.vault.getAbstractFileByPath(filePath)) {
      // 文件已存在，追加
      const existing = await this.app.vault.read(this.app.vault.getAbstractFileByPath(filePath) as TFile);
      await this.app.vault.modify(
        this.app.vault.getAbstractFileByPath(filePath) as TFile,
        existing + "\n\n" + chunk.content
      );
    } else {
      await this.app.vault.create(filePath, noteContent);
      const file = this.app.vault.getAbstractFileByPath(filePath) as TFile;
      if (this.settings.templaterTriggerOnCreate && file) {
        this.triggerTemplater(file);
      }
    }
  }

  private composeNote(chunk: RecognizedChunk): string {
    const body = chunk.newBody;
    const links = chunk.autoLinks.map(l => `  - [[${l.target}]]`).join("\n");
    const { title, primaryTopic, summary, knowledgeLevel, importance, relatedConcepts, questions } = chunk;

    let frontmatter = "---\n";
    frontmatter += `title: "${title}"\n`;
    frontmatter += `date: ${new Date().toISOString().split("T")[0]}\n`;
    frontmatter += `created: ${new Date().toISOString()}\n`;
    frontmatter += `source: NoteAlchemy v4.0\n`;

    // 写入所有启用的属性
    this.settings.noteProperties.filter(p => p.enabled).forEach(p => {
      if (p.field === "tags") {
        frontmatter += `tags:\n  - ${primaryTopic}\n`;
      } else if (p.field === "summary" && summary) {
        frontmatter += `summary: "${summary}"\n`;
      } else if (p.field === "aliases") {
        frontmatter += `aliases:\n  - ${title}\n`;
      } else if (p.field === "source-platform") {
        frontmatter += `source-platform: "AI-Note-Clipper"\n`;
      } else if (p.field === "knowledge-level" && knowledgeLevel) {
        frontmatter += `knowledge-level: "${knowledgeLevel}"\n`;
      } else if (p.field === "importance" && importance) {
        frontmatter += `importance: ${importance}\n`;
      } else if (p.field === "related-concepts" && relatedConcepts?.length > 0) {
        frontmatter += `related-concepts:\n`;
        relatedConcepts.forEach((v: string) => frontmatter += `  - ${v}\n`);
      } else if (p.field === "questions" && questions?.length > 0) {
        frontmatter += `questions:\n`;
        questions.forEach((v: string) => frontmatter += `  - ${v}\n`);
      } else if (p.field === "practice" && chunk.practice?.length > 0) {
        frontmatter += `practice:\n`;
        (chunk.practice as string[]).forEach((v: string) => frontmatter += `  - ${v}\n`);
      }
    });

    if (links) frontmatter += `links-out:\n${links}\n`;
    frontmatter += "---\n\n";

    return frontmatter + body;
  }

  // 兼容旧代码的 buildFrontmatter（用于初始化 newFrontmatter）
  private buildFrontmatter(title: string, tags: string[], summary: string, primaryTopic: string): Record<string, any> {
    const fm: Record<string, any> = { tags, summary };
    this.settings.noteProperties.filter(p => p.enabled).forEach(p => {
      if (p.field === "tags") fm.tags = tags;
      else if (p.field === "summary") fm.summary = summary;
      else if (p.field === "aliases") fm.aliases = [title];
    });
    return fm;
  }

  // 辅助：将 tab/多空格分隔的文本转换为 Markdown 表格
  private convertToMarkdownTable(text: string): string {
    const lines = text.split("\n");
    const tableLines: string[] = [];

    for (const line of lines) {
      // 判断是否是表格行：包含 2 个以上 \t 或连续 2+ 空格分隔的列
      const tabCols = line.split("\t").map(c => c.trim()).filter(c => c.length > 0);
      const spaceCols = line.split(/\s{2,}/).map(c => c.trim()).filter(c => c.length > 0);

      if (tabCols.length >= 2 || spaceCols.length >= 2) {
        const cols = tabCols.length >= spaceCols.length ? tabCols : spaceCols;
        tableLines.push(`| ${cols.join(" | ")} |`);
      } else {
        // 非表格行，直接输出
        if (line.trim()) tableLines.push(line);
      }
    }

    // 如果检测到有表格（至少 2 行），在第一行后加表头分隔符
    if (tableLines.length >= 2) {
      const firstRowCols = tableLines[0].split("|").filter(c => c.trim()).length;
      const separator = `| ${Array(firstRowCols).fill("---").join(" | ")} |`;
      tableLines.splice(1, 0, separator);
    }

    return tableLines.join("\n");
  }

  private buildBody(title: string, content: string, tags: string[]): string {
    const converted = this.convertToMarkdownTable(content);
    return `# ${title}\n\n> ${content.slice(0, 200)}${content.length > 200 ? "..." : ""}\n\n${converted}`;
  }

  private async updateFrontmatter(file: TFile, chunk: RecognizedChunk) {
    const content = await this.app.vault.read(file);
    // 简单追加关键词到 tags
    if (content.includes("---")) {
      const tagMatch = content.match(/^tags:\s*\n((?:\s*-\s*.+\n)*)/m);
      if (tagMatch && !tagMatch[1].includes(chunk.primaryTopic)) {
        const newContent = content.replace(
          /^(tags:\s*\n((?:\s*-\s*.+\n)*))/m,
          `$1  - ${chunk.primaryTopic}\n`
        );
        await this.app.vault.modify(file, newContent);
      }
    }
  }

  private async triggerTemplater(file: TFile) {
    if (!this.settings.templaterTemplateName) return;
    try {
      // 触发 Templater 的模板渲染
      const leaves = this.app.workspace.getLeavesOfType("markdown");
      const leaf = leaves.find(l => (l.view as any)?.file?.path === file.path);
      if (leaf) {
        await (leaf.view as Editor).save();
      }
    } catch {
      // Templater 可能未安装，静默失败
    }
  }

  // ============================================================
  // 工具方法
  // ============================================================

  private matchTopics(text: string): {name: string; folder: string; color: string}[] {
    const cfg = this.settings.ruleConfig;
    const lower = text.toLowerCase();
    const matched: {name: string; folder: string; color: string; score: number}[] = [];

    for (const [name, topic] of Object.entries(cfg.topics)) {
      const score = topic.keywords.filter(kw => lower.includes(kw.toLowerCase())).length;
      if (score > 0) {
        matched.push({name, folder: topic.folder, color: topic.color, score});
      }
    }

    return matched.sort((a, b) => b.score - a.score).slice(0, 2);
  }

  private extractTitle(text: string): string {
    // 取第一行或第一个 # 标题
    const lines = text.split("\n");
    for (const line of lines) {
      const clean = line.replace(/^#+\s*/, "").trim();
      if (clean.length > 5 && clean.length < 80) {
        return clean.replace(/[\\/*?<>|]/g, "");
      }
    }
    // 取前 50 个字符
    return text.slice(0, 50).replace(/\n/g, " ").trim().replace(/[\\/*?<>|]/g, "") || "未命名笔记";
  }

  private extractKeywords(text: string, topic: string): string[] {
    const topicCfg = this.settings.ruleConfig.topics[topic];
    if (!topicCfg) return [];
    return topicCfg.keywords.filter(kw => text.toLowerCase().includes(kw.toLowerCase()));
  }

  private async findSimilarNotes(text: string, keywords: string[]): Promise<CandidateNote[]> {
    if (!this.settings.checkSimilarBeforeCreate) return [];

    const files = this.app.vault.getMarkdownFiles();
    const candidates: CandidateNote[] = [];

    for (const file of files.slice(0, 50)) {
      try {
        const cache = this.app.metadataCache.getFileCache(file);
        const tags = (cache?.tags || []).map((t: any) => t.tag.replace("#", ""));
        const content = await this.app.vault.read(file);

        // 关键词重叠
        const fileKeywords = this.extractKeywords(content, "");
        const overlap = keywords.filter(k => fileKeywords.includes(k)).length;
        const similarity = keywords.length > 0 ? overlap / keywords.length : 0;

        // 也检查标签
        const tagMatch = keywords.some(k => tags.some((t: string) => content.toLowerCase().includes(k.toLowerCase())));

        if (similarity > this.settings.similarityThreshold * 0.5 || tagMatch) {
          candidates.push({
            path: file.path,
            similarity: similarity,
            matchReason: `共享关键词: ${keywords.slice(0, 3).join(", ")}`,
            tags,
          });
        }
      } catch {}
    }

    return candidates.sort((a, b) => b.similarity - a.similarity).slice(0, 3);
  }

  private async enrichAutoLinks(chunks: RecognizedChunk[]) {
    const cfg = this.settings.ruleConfig;
    const files = this.app.vault.getMarkdownFiles();

    for (const chunk of chunks) {
      const autoLinks: {target: string; reason: string}[] = [];

      for (const file of files) {
        if (chunk.targetPath.includes(file.path)) continue;
        try {
          const cache = this.app.metadataCache.getFileCache(file);
          const fileTags = (cache?.tags || []).map((t: any) => t.tag.replace("#", ""));

          // 标签匹配
          if (cfg.links.tagMatch && fileTags.includes(chunk.primaryTopic)) {
            autoLinks.push({
              target: file.basename,
              reason: `共享标签: ${chunk.primaryTopic}`,
            });
          }
        } catch {}
      }

      chunk.autoLinks = autoLinks.slice(0, cfg.links.maxLinksPerNote);
    }
  }

  // ============================================================
  // 剪贴板监听
  // ============================================================

  private startMonitor() {
    if (!this.settings.monitorEnabled) return;
    this.stopMonitor();

    const delay = (this.settings.monitorDelay || 3) * 1000;
    this.monitorInterval = window.setInterval(async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text && text !== this.lastClipboard && text.length > 100) {
          this.lastClipboard = text;
          if (this.settings.monitorNotify) {
            new Notice(this.settings.language === "zh" ? "检测到剪贴板变化，是否分析？" : "Clipboard changed, analyze now?");
          }
        }
      } catch {}
    }, delay);
  }

  private stopMonitor() {
    if (this.monitorInterval !== null) {
      clearInterval(this.monitorInterval);
      this.monitorInterval = null;
    }
  }

  private async analyzeFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        new Notice(this.settings.language === "zh" ? "剪贴板为空" : "Clipboard is empty");
        return;
      }
      this.settings.scratchContent = text;
      await this.saveSettings();
      this.openPanel();

      if (this.settings.autoAnalyzeAfterImport && this._activeModal) {
        setTimeout(() => {
          if (this._activeModal && (this._activeModal as any).triggerAnalysis) {
            (this._activeModal as any).triggerAnalysis();
          }
        }, 100);
      }
      new Notice(this.settings.language === "zh" ? "已从剪贴板导入内容" : "Imported from clipboard");
    } catch {
      new Notice(this.settings.language === "zh" ? "无法读取剪贴板" : "Cannot read clipboard");
    }
  }

  /**
   * 对已存在的笔记使用 NoteAlchemy 分析（右键菜单入口）
   * 调用 AI 分析笔记并生成改进建议，打开建议预览弹窗
   */
  async analyzeExistingNote(filePath: string, content: string): Promise<void> {
    const lang = this.settings.language === "zh";
    if (!content || !content.trim()) {
      new Notice(lang ? "笔记内容为空" : "Note is empty");
      return;
    }

    // 显示加载提示
    const loadingNotice = new Notice(lang ? "✨ AI 正在分析笔记..." : "✨ AI is analyzing the note...", 0);

    try {
      // 调用 AI 分析并生成建议
      const analyzedChunk = await this.aiAnalyzeSuggestions(filePath, content);
      
      // 关闭加载提示
      loadingNotice.hide();

      // 打开建议预览弹窗
      new SuggestionPreviewModal(this.app, this, analyzedChunk).open();
      
    } catch (err: any) {
      loadingNotice.hide();
      new Notice(`${lang ? "分析失败：" : "Analysis failed: "}${err.message}`);
    }
  }

  // ============================================================
  // Vault 扫描
  // ============================================================

  async scanVaultForLinks(silent = false): Promise<number> {
    if (!silent) {
      new Notice(this.settings.language === "zh" ? "开始扫描 vault..." : "Scanning vault...");
    }
    let added = 0;

    const files = this.app.vault.getMarkdownFiles();
    for (const file of files) {
      try {
        const cache = this.app.metadataCache.getFileCache(file);
        const tags = (cache?.tags || []).map((t: any) => t.tag.replace("#", ""));
        const content = await this.app.vault.read(file);

        // 查找可以添加双链的候选
        for (const otherFile of files) {
          if (otherFile.path === file.path) continue;
          const otherCache = this.app.metadataCache.getFileCache(otherFile);
          const otherTags = (otherCache?.tags || []).map((t: any) => t.tag.replace("#", ""));
          const shared = tags.filter((t: string) => otherTags.includes(t));

          if (shared.length >= 2 && !content.includes(`[[${otherFile.basename}]]`)) {
            // 添加双向链接
            const newContent = content + `\n\n<!-- bi-link: ${otherFile.basename} -->\n`;
            await this.app.vault.modify(file, newContent);
            added++;
          }
        }
      } catch {}
    }

    if (!silent) {
      new Notice(this.t("scanComplete").replace("{n}", String(added)));
    }
    return added;
  }

  // ============================================================
  // 渲染面板（改为直接渲染到 Modal，不单独维护 panelEl）
  // ============================================================

  renderPanelInModal(modal: MainPanelModal) {
    // 分析完成后刷新 Modal 内容
    modal.refreshResults();
  }
}

// ============================================================
// 主面板弹窗（替换原来的浮动面板）
// ============================================================

class MainPanelModal extends Modal {
  plugin: NoteAlchemyPlugin;
  private textarea: HTMLTextAreaElement | null = null;
  private resultEl: HTMLElement | null = null;
  private modeButtons: HTMLButtonElement[] = [];
  private scratchContent: string = "";
  private isResizing: boolean = false;
  private resizeHandle: HTMLElement | null = null;
  private modalContainer: HTMLElement | null = null;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app);
    this.plugin = plugin;
    this.scratchContent = plugin.settings.scratchContent || "";
  }

  onOpen() {
    const {titleEl, contentEl, modalEl} = this;
    titleEl.setText(this.plugin.t("panelTitle"));
    // 使用 flex 布局，让 contentEl 自动分配高度
    contentEl.style.cssText = "padding:0;display:flex;flex-direction:column;height:100%;box-sizing:border-box;";
    contentEl.style.overflow = "auto";

    // 设置 Modal 容器大小
    this.modalContainer = modalEl;
    const { modalWidth, modalHeight } = this.plugin.settings;
    modalEl.style.width = `${modalWidth}px`;
    modalEl.style.height = `${modalHeight}px`;
    modalEl.style.maxWidth = "90vw";
    modalEl.style.maxHeight = "90vh";
    modalEl.style.minWidth = `${this.plugin.settings.modalMinWidth}px`;
    modalEl.style.minHeight = `${this.plugin.settings.modalMinHeight}px`;
    modalEl.style.resize = "none";
    modalEl.style.overflow = "hidden";

    this.render();
    this.setupResizeHandle();
  }

  private setupResizeHandle() {
    if (!this.modalContainer) return;

    // 创建拖动调整大小的手柄
    this.resizeHandle = this.modalContainer.createDiv();
    this.resizeHandle.style.cssText = `
      position: absolute;
      bottom: 0;
      right: 0;
      width: 20px;
      height: 20px;
      cursor: se-resize;
      background: linear-gradient(135deg, transparent 50%, var(--text-muted) 50%);
      opacity: 0.5;
      z-index: 100;
    `;
    this.resizeHandle.title = this.plugin.language === "zh" ? "拖动调整大小" : "Drag to resize";

    let startX: number, startY: number, startWidth: number, startHeight: number;

    this.resizeHandle.addEventListener("mousedown", (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      this.isResizing = true;

      startX = e.clientX;
      startY = e.clientY;
      startWidth = this.modalContainer!.offsetWidth;
      startHeight = this.modalContainer!.offsetHeight;

      // 添加全局样式防止选中
      document.body.style.userSelect = "none";
      document.body.style.cursor = "se-resize";
    });

    document.addEventListener("mousemove", (e: MouseEvent) => {
      if (!this.isResizing || !this.modalContainer) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      const newWidth = Math.max(
        this.plugin.settings.modalMinWidth,
        startWidth + dx
      );
      const newHeight = Math.max(
        this.plugin.settings.modalMinHeight,
        startHeight + dy
      );

      this.modalContainer.style.width = `${newWidth}px`;
      this.modalContainer.style.height = `${newHeight}px`;
    });

    document.addEventListener("mouseup", async () => {
      if (!this.isResizing || !this.modalContainer) return;

      this.isResizing = false;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";

      // 保存当前大小到设置
      this.plugin.settings.modalWidth = this.modalContainer.offsetWidth;
      this.plugin.settings.modalHeight = this.modalContainer.offsetHeight;
      await this.plugin.saveSettings();
    });
  }

  private render() {
    const {contentEl} = this;
    contentEl.empty();

    // ── 模式切换栏 ──────────────────────────────────
    const modeBar = contentEl.createDiv();
    modeBar.style.cssText = "display:flex;align-items:center;padding:14px 16px 0 16px;gap:6px;border-bottom:1px solid var(--border-color);padding-bottom:12px;";

    const modes: Array<{mode: WorkMode; label: string}> = [
      {mode: "rule", label: this.plugin.t("modeRule")},
      {mode: "hybrid", label: this.plugin.t("modeHybrid")},
      {mode: "ai", label: this.plugin.t("modeAI")},
    ];

    modes.forEach(({mode, label}) => {
      const btn = modeBar.createEl("button");
      btn.textContent = label;
      const isActive = this.plugin.settings.workMode === mode;
      btn.style.cssText = `
        flex:1;padding:7px 4px;border-radius:8px 8px 0 0;
        border: ${isActive ? "2px solid #7c3aed" : "1px solid var(--border-color)"};
        border-bottom: ${isActive ? "2px solid var(--background-primary)" : "1px solid var(--border-color)"};
        background: ${isActive ? "rgba(124,58,237,0.08)" : "transparent"};
        color: ${isActive ? "#7c3aed" : "var(--text-secondary)"};
        cursor:pointer;font-size:12px;font-weight:${isActive ? "bold" : "normal"};
      `;
      btn.onclick = async () => {
        this.plugin.settings.workMode = mode;
        await this.plugin.saveSettings();
        this.render();
      };
      this.modeButtons.push(btn);
    });

    // ── 说明文字 ──────────────────────────────────
    const hint = contentEl.createEl("p", {
      text: this.plugin.language === "zh"
        ? "粘贴 AI 对话内容，AI 自动分析并推荐操作"
        : "Paste AI conversation, AI analyzes and recommends actions",
    });
    hint.style.cssText = "font-size:11px;color:var(--text-muted);margin:10px 16px 0 16px;padding:0;flex-shrink:0;";

    // ── 剪贴板缓冲区（核心区域）────────────────────
    const scratchContainer = contentEl.createDiv();
    scratchContainer.style.cssText = "padding:10px 16px;flex-shrink:0;";

    const scratchLabel = scratchContainer.createEl("label", {
      text: this.plugin.t("scratchLabel"),
    });
    scratchLabel.style.cssText = "font-size:12px;font-weight:bold;display:block;margin-bottom:6px;";

    this.textarea = scratchContainer.createEl("textarea");
    this.textarea.value = this.scratchContent;
    this.textarea.placeholder = this.plugin.t("scratchPlaceholder");
    this.textarea.style.cssText = `
      width:100%;min-height:200px;padding:12px;border-radius:10px;
      border:1px solid var(--border-color);
      background:var(--background-secondary);
      color:var(--text-primary);
      font-family:inherit;font-size:13px;resize:vertical;
      outline:none;line-height:1.6;
      box-sizing:border-box;
    `;
    this.textarea.oninput = () => {
      this.scratchContent = this.textarea!.value;
      this.plugin.settings.scratchContent = this.textarea!.value;
      this.plugin.saveSettings();
    };

    // Ctrl+Enter 分析快捷键
    this.textarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        this.runAnalysis();
      }
    });

    // ── 快捷键提示 ─────────────────────────────────
    const shortcutHintText = this.plugin.t("ctrlEnterHint")
      .replace("{action}", this.plugin.t("analyzeBtn"))
      .replace("{shortcut}", this.plugin.settings.shortcuts.analyze);
    const shortcutHint = scratchContainer.createEl("small", {
      text: shortcutHintText,
    });
    shortcutHint.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-top:6px;";

    // ── 操作按钮行 ─────────────────────────────────
    const actionBar = contentEl.createDiv();
    actionBar.style.cssText = "display:flex;gap:8px;padding:0 16px 12px 16px;";

    const analyzeBtn = actionBar.createEl("button");
    analyzeBtn.textContent = this.plugin.t("analyzeBtn");
    analyzeBtn.style.cssText = `
      flex:2;padding:10px 16px;border-radius:10px;border:none;cursor:pointer;
      background:linear-gradient(135deg,#7c3aed,#6d28d9);
      color:white;font-size:13px;font-weight:bold;letter-spacing:0.3px;
    `;
    analyzeBtn.onclick = () => this.runAnalysis();

    const fromClipboardBtn = actionBar.createEl("button");
    fromClipboardBtn.textContent = this.plugin.t("fromClipboard");
    fromClipboardBtn.style.cssText = `
      flex:1;padding:10px 8px;border-radius:10px;
      border:1px solid var(--border-color);background:transparent;
      cursor:pointer;font-size:12px;color:var(--text-secondary);
    `;
    fromClipboardBtn.onclick = () => this.importFromClipboard();

    const clearBtn = actionBar.createEl("button");
    clearBtn.textContent = this.plugin.t("clearBtn");
    clearBtn.style.cssText = `
      flex:0.6;padding:10px 8px;border-radius:10px;
      border:1px solid var(--border-color);background:transparent;
      cursor:pointer;font-size:12px;color:var(--text-muted);
    `;
    clearBtn.onclick = async () => {
      if (this.textarea) this.textarea.value = "";
      this.scratchContent = "";
      this.plugin.settings.scratchContent = "";
      await this.plugin.saveSettings();
      if (this.resultEl) this.resultEl.empty();
    };

    // ── 分析结果区域 ─────────────────────────────
    const resultsContainer = contentEl.createDiv("na-results-container");
    resultsContainer.style.cssText = "padding:0 16px 16px 16px;flex:1;overflow-y:auto;";
    this.resultEl = resultsContainer.createDiv("na-results");
    this.resultEl.style.cssText = "";
  }

  private async importFromClipboard() {
    const all = this.plugin.settings.language === "zh";
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        new Notice(all ? "剪贴板为空" : "Clipboard is empty");
        return;
      }
      if (this.textarea) {
        // 追加到现有内容
        const existing = this.textarea.value.trim();
        this.textarea.value = existing ? `${existing}\n\n${text}` : text;
        this.scratchContent = this.textarea.value;
        this.plugin.settings.scratchContent = this.textarea.value;
        await this.plugin.saveSettings();
        new Notice(all ? "已从剪贴板追加内容" : "Appended from clipboard");
      }
    } catch {
      new Notice(all ? "❌ 无法读取剪贴板" : "❌ Cannot read clipboard");
    }
  }

  // 供外部调用（如自动分析）
  triggerAnalysis() {
    this.runAnalysis();
  }

  private async runAnalysis() {
    if (!this.scratchContent.trim()) {
      new Notice(this.plugin.t("noContent"));
      return;
    }

    if (this.plugin.settings.workMode === "ai" && !this.plugin.settings.apiKey) {
      new Notice(this.plugin.t("noAPIMode"));
      return;
    }

    if (!this.resultEl) return;

    // 显示加载
    this.resultEl.empty();
    const loading = this.resultEl.createDiv();
    loading.style.cssText = "text-align:center;padding:24px;color:var(--text-secondary);";
    loading.innerHTML = `<div style="font-size:28px;margin-bottom:8px;animation:pulse 1.5s infinite;">...</div><div style="font-size:13px;">${this.plugin.t("analyzing")}</div>`;

    try {
      let chunks: RecognizedChunk[] = [];
      const content = this.scratchContent;

      if (this.plugin.settings.workMode === "rule") {
        chunks = await this.plugin.ruleAnalysis(content);
      } else if (this.plugin.settings.workMode === "hybrid") {
        chunks = this.plugin.settings.apiKey
          ? await this.plugin.hybridAnalysis(content)
          : await this.plugin.ruleAnalysis(content);
      } else {
        chunks = await this.plugin.aiAnalysis(content);
      }

      loading.remove();
      new Notice(this.plugin.t("analysisComplete").replace("{n}", String(chunks.length)));
      this.renderResults(chunks);
    } catch (err: any) {
      loading.remove();
      new Notice(`${this.plugin.t("errParse")}: ${err.message}`);
    }
  }

  private renderResults(chunks: RecognizedChunk[]) {
    if (!this.resultEl) return;
    this.resultEl.empty();

    const all = this.plugin.settings.language === "zh";
    const creates = chunks.filter(c => c.action !== "ignore").length;

    // 统计摘要
    const summary = this.resultEl.createDiv();
    summary.style.cssText = "font-size:13px;color:var(--text-secondary);margin-bottom:12px;padding:10px 12px;background:var(--background-secondary);border-radius:8px;";
    summary.innerHTML = `${this.plugin.t("analysisComplete").replace("{n}", String(chunks.length))} — ${creates} ${all ? "篇将保存" : "notes to save"}`;

    // 批量操作
    const batchBar = this.resultEl.createDiv();
    batchBar.style.cssText = "display:flex;gap:8px;margin-bottom:14px;";

    const previewAllBtn = batchBar.createEl("button");
    previewAllBtn.textContent = this.plugin.t("tabPreview");
    previewAllBtn.style.cssText = "flex:1;padding:8px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:12px;";
    previewAllBtn.onclick = () => new PreviewModal(this.app, this.plugin, chunks).open();

    const saveAllBtn = batchBar.createEl("button");
    saveAllBtn.textContent = this.plugin.t("saveBtn");
    saveAllBtn.style.cssText = "flex:1;padding:8px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;font-size:12px;font-weight:bold;";
    saveAllBtn.onclick = () => this.doSaveAll(chunks);

    // 逐个渲染卡片
    const cardList = this.resultEl.createDiv();
    cardList.style.cssText = "display:flex;flex-direction:column;gap:10px;";

    chunks.forEach((chunk, idx) => {
      this.renderChunkCard(chunk, idx, cardList, chunks);
    });
  }

  private renderChunkCard(chunk: RecognizedChunk, idx: number, container: HTMLElement, allChunks: RecognizedChunk[]) {
    const card = container.createDiv();
    const isIgnored = chunk.action === "ignore";
    card.style.cssText = `
      border: 1px solid ${isIgnored ? "var(--border-color)" : "#7c3aed44"};
      border-radius: 10px; padding: 14px;
      background: ${isIgnored ? "var(--background-secondary)" : "var(--background-primary)"};
      opacity: ${isIgnored ? 0.55 : 1};
      transition: all 0.2s;
    `;

    // 头部
    const cardHeader = card.createDiv();
    cardHeader.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;";

    const topicTag = cardHeader.createEl("span");
    topicTag.textContent = chunk.primaryTopic;
    const topicColor = this.plugin.settings.ruleConfig.topics[chunk.primaryTopic]?.color || "#888";
    topicTag.style.cssText = `font-size:11px;padding:2px 8px;border-radius:12px;background:${topicColor}22;color:${topicColor};font-weight:bold;`;

    const actionBadge = cardHeader.createEl("span");
    const actionLabel = chunk.action === "create" ? this.plugin.t("recommendCreate")
      : chunk.action === "append" ? this.plugin.t("recommendAppend")
      : chunk.action === "merge" ? this.plugin.t("recommendMerge")
      : this.plugin.t("recommendIgnore");
    const actionColor = chunk.action === "create" ? "#16a34a"
      : chunk.action === "append" ? "#2563eb"
      : chunk.action === "merge" ? "#d97706"
      : "#888";
    actionBadge.textContent = `${actionLabel} ${Math.round(chunk.confidence * 100)}%`;
    actionBadge.style.cssText = `font-size:11px;padding:2px 8px;border-radius:12px;background:${actionColor}22;color:${actionColor};font-weight:bold;`;

    // 标题
    const titleEl = card.createEl("h3", {text: chunk.title});
    titleEl.style.cssText = "margin:0 0 6px 0;font-size:14px;font-weight:bold;";

    // 摘要
    const summaryEl = card.createEl("p", {text: chunk.summary});
    summaryEl.style.cssText = "margin:0 0 8px 0;font-size:12px;color:var(--text-secondary);line-height:1.5;";

    // 理由
    if (chunk.actionReason) {
      const reasonEl = card.createEl("p", {text: chunk.actionReason});
      reasonEl.style.cssText = "margin:0 0 8px 0;font-size:11px;color:var(--text-muted);font-style:italic;";
    }

    // 关键词标签
    if (chunk.keywords.length > 0) {
      const tagsEl = card.createDiv();
      tagsEl.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;";
      chunk.keywords.slice(0, 5).forEach((kw: string) => {
        const tag = tagsEl.createEl("span", {text: kw});
        tag.style.cssText = "font-size:10px;padding:1px 6px;border-radius:6px;background:#7c3aed18;color:#7c3aed;";
      });
    }

    // 候选笔记
    if (chunk.candidates.length > 0) {
      const candEl = card.createEl("p", {text: `${this.plugin.t("candidateNotes")}: ${chunk.candidates.map(c => `[[${c.path.split("/").pop()?.replace(".md", "")}]] (${Math.round(c.similarity * 100)}%)`).join(", ")}`});
      candEl.style.cssText = "font-size:11px;color:var(--text-muted);margin:0 0 8px 0;";
    }

    // 操作按钮行
    const btnRow = card.createDiv();
    btnRow.style.cssText = "display:flex;gap:6px;margin-top:10px;";

    const previewBtn = btnRow.createEl("button");
    previewBtn.textContent = this.plugin.t("preview");
    previewBtn.style.cssText = "flex:1;padding:6px;border-radius:6px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:11px;";
    previewBtn.onclick = () => new PreviewModal(this.app, this.plugin, [chunk]).open();

    const mainBtn = btnRow.createEl("button");
    mainBtn.textContent = chunk.action === "ignore" ? this.plugin.t("create")
      : this.plugin.t("ignore");
    mainBtn.style.cssText = `flex:1;padding:6px;border-radius:6px;border:none;cursor:pointer;font-size:11px;font-weight:bold;background:${chunk.action === "ignore" ? "#16a34a" : "#888"}22;color:${chunk.action === "ignore" ? "#16a34a" : "#888"};`;
    mainBtn.onclick = () => {
      chunk.action = chunk.action === "ignore" ? "create" : "ignore";
      this.renderChunkCard(chunk, idx, container, allChunks);
    };

    const altBtn = btnRow.createEl("button");
    const isCurrentlyCreate = chunk.action === "create";
    altBtn.textContent = isCurrentlyCreate ? `🔗 ${this.plugin.t("recommendAppend")}` : `➕ ${this.plugin.t("recommendCreate")}`;
    altBtn.style.cssText = "flex:1;padding:6px;border-radius:6px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:11px;";
    altBtn.onclick = () => {
      chunk.action = isCurrentlyCreate ? "append" : "create";
      chunk.actionReason = isCurrentlyCreate
        ? (this.plugin.language === "zh" ? "已改为追加到候选笔记" : "Changed to append to candidate")
        : (this.plugin.language === "zh" ? "已改为新建笔记" : "Changed to create new note");
      this.renderChunkCard(chunk, idx, container, allChunks);
    };
  }

  private async doSaveAll(chunks: RecognizedChunk[]) {
    await this.plugin.saveAllChunks(chunks);
    // 清空并重新渲染
    this.scratchContent = "";
    this.plugin.settings.scratchContent = "";
    await this.plugin.saveSettings();
    this.render();
  }

  refreshResults() {
    // 分析完成后刷新（如果需要）
  }

  onClose() {
    const {contentEl} = this;
    contentEl.empty();
  }
}

// ============================================================
// 设置面板
// ============================================================

class NoteAlchemySettingTab extends PluginSettingTab {
  plugin: NoteAlchemyPlugin;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const {containerEl} = this;
    containerEl.empty();
    containerEl.style.cssText = "min-height: 100%; overflow-y: auto; padding-bottom: 40px;";
    containerEl.createEl("h2", {text: "NoteAlchemy · 设置"});

    const s = this.plugin.settings;
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    // API 配置
    containerEl.createEl("h3", {text: t("apiSection")}).style.cssText = "margin-top:20px;";

    // 提供商预设下拉框
    new Setting(containerEl).setName(t("apiProvider")).setDesc(t("apiProviderDesc")).addDropdown((dp) => {
      Object.entries(API_PRESETS).forEach(([key, preset]) => {
        dp.addOption(key, s.language === "zh" ? preset.label_zh : preset.label_en);
      });
      dp.setValue(s.apiProvider);
      dp.onChange(async (v) => {
        s.apiProvider = v;
        const preset = API_PRESETS[v];
        if (preset) {
          s.baseUrl = preset.baseUrl;
          s.model = preset.model;
          s.embeddingModel = preset.embeddingModel;
        }
        await this.plugin.saveSettings();
        this.display(); // 刷新页面
      });
    });

    new Setting(containerEl).setName(t("apiKey")).setDesc(t("apiKeyPlaceholder")).addText((tc) => {
      tc.setValue(s.apiKey).onChange(async (v) => {
        s.apiKey = v;
        await this.plugin.saveSettings();
      });
      (tc as any).inputEl.type = "password";
    });
    new Setting(containerEl).setName(t("baseUrl")).addText((tc) => {
      tc.setValue(s.baseUrl).onChange(async (v) => {
        s.baseUrl = v;
        await this.plugin.saveSettings();
      });
    });
    new Setting(containerEl).setName(t("model")).addText((tc) => {
      tc.setValue(s.model).onChange(async (v) => {
        s.model = v;
        await this.plugin.saveSettings();
      });
      (tc as any).inputEl.placeholder = t("modelPlaceholder");
    });
    new Setting(containerEl).setName(t("embeddingModel")).addText((tc) => {
      tc.setValue(s.embeddingModel).onChange(async (v) => {
        s.embeddingModel = v;
        await this.plugin.saveSettings();
      });
    });

    // 测试连接按钮
    new Setting(containerEl).setName(t("testConnection")).addButton((btn) => {
      btn.setButtonText(t("testConnection"));
      btn.onClick(async () => {
        btn.setButtonText(s.language === "zh" ? "测试中..." : "Testing...");
        btn.setDisabled(true);
        try {
          const testPrompt = s.language === "zh" ? "你好" : "Hello";
          const response = await this.plugin.testConnection(testPrompt);
          if (response) {
            new Notice(s.language === "zh" ? "连接成功！" : "Connection successful!");
          }
        } catch (err: any) {
          new Notice(`${s.language === "zh" ? "连接失败：" : "Connection failed: "}${err.message}`);
        } finally {
          btn.setButtonText(t("testConnection"));
          btn.setDisabled(false);
        }
      });
    });

    // 笔记属性
    containerEl.createEl("h3", {text: t("notePropertySection")}).style.cssText = "margin-top:24px;";
    containerEl.createEl("p", {text: t("notePropertyDesc")}).style.cssText = "font-size:12px;color:var(--text-muted);margin-bottom:10px;";

    const propContainer = containerEl.createDiv();
    propContainer.style.cssText = "display:flex;flex-direction:column;gap:6px;";

    for (const prop of s.noteProperties) {
      const row = propContainer.createDiv();
      row.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-radius:6px;background:var(--background-secondary);";

      const label = row.createEl("span");
      label.textContent = prop.requireAI ? `[AI] ${prop.label}` : prop.label;
      label.style.cssText = "font-size:13px;";

      const toggle = row.createEl("button");
      toggle.textContent = prop.enabled ? "ON" : "OFF";
      toggle.style.cssText = "border:none;background:none;cursor:pointer;font-size:16px;";
      toggle.onclick = () => {
        prop.enabled = !prop.enabled;
        this.plugin.saveSettings();
        this.display();
      };
    }

    // 行为选项
    containerEl.createEl("h3", {text: t("behaviorSection")}).style.cssText = "margin-top:24px;";
    new Setting(containerEl).setName(t("autoLink")).addToggle((tg) => {
      tg.setValue(s.autoLinkOnSave);
      tg.onChange(async (v) => {s.autoLinkOnSave = v; await this.plugin.saveSettings();});
    });
    new Setting(containerEl).setName(t("checkSimilar")).addToggle((tg) => {
      tg.setValue(s.checkSimilarBeforeCreate);
      tg.onChange(async (v) => {s.checkSimilarBeforeCreate = v; await this.plugin.saveSettings();});
    });
    new Setting(containerEl).setName(t("similarThreshold")).addSlider((sl) => {
      sl.setLimits(30, 95);
      sl.setValue(s.similarityThreshold * 100);
      sl.onChange(async (v) => {
        s.similarityThreshold = v / 100;
        await this.plugin.saveSettings();
      });
    });
    new Setting(containerEl).setName(t("previewBeforeSave")).addToggle((tg) => {
      tg.setValue(s.previewBeforeSave);
      tg.onChange(async (v) => {s.previewBeforeSave = v; await this.plugin.saveSettings();});
    });
    new Setting(containerEl).setName(t("openAfterCreate")).addToggle((tg) => {
      tg.setValue(s.openAfterCreate);
      tg.onChange(async (v) => {s.openAfterCreate = v; await this.plugin.saveSettings();});
    });
    new Setting(containerEl).setName(t("autoAnalyzeAfterImport")).setDesc(t("autoAnalyzeAfterImportDesc")).addToggle((tg) => {
      tg.setValue(s.autoAnalyzeAfterImport);
      tg.onChange(async (v) => {s.autoAnalyzeAfterImport = v; await this.plugin.saveSettings();});
    });
    new Setting(containerEl).setName(t("defaultFolder")).setDesc(t("defaultFolderPlaceholder")).addText((tc) => {
      tc.setValue(s.defaultFolder).onChange(async (v) => {
        s.defaultFolder = v.trim();
        await this.plugin.saveSettings();
      });
    });

    // 批量扫描历史笔记
    new Setting(containerEl).setName(t("scanVaultTitle")).setDesc(t("scanVaultDesc")).addButton((btn) => {
      btn.setButtonText(s.language === "zh" ? "开始扫描" : "Start Scan");
      btn.onClick(async () => {
        btn.setButtonText(t("scanVaultRunning"));
        btn.setDisabled(true);
        try {
          const count = await this.plugin.scanVaultForLinks(true);
          new Notice(count > 0
            ? `${s.language === "zh" ? "扫描完成，已补充" : "Scan complete. Added" } ${count} ${s.language === "zh" ? "个双链" : "backlinks"}`
            : t("scanVaultNoLinks"));
        } catch (err: any) {
          new Notice(`${s.language === "zh" ? "扫描失败：" : "Scan failed: "}${err.message}`);
        } finally {
          btn.setButtonText(s.language === "zh" ? "开始扫描" : "Start Scan");
          btn.setDisabled(false);
        }
      });
    });

    new Setting(containerEl).setName(t("vaultScanEnabled")).addToggle((tg) => {
      tg.setValue(s.vaultScanEnabled);
      tg.onChange(async (v) => {s.vaultScanEnabled = v; await this.plugin.saveSettings();});
    });
    new Setting(containerEl).setName(t("ruleModeFallback")).addToggle((tg) => {
      tg.setValue(s.ruleModeFallback);
      tg.onChange(async (v) => {s.ruleModeFallback = v; await this.plugin.saveSettings();});
    });

    // 监听模式
    containerEl.createEl("h3", {text: t("monitorSection")}).style.cssText = "margin-top:24px;";
    new Setting(containerEl).setName(t("monitorEnabled")).addToggle((tg) => {
      tg.setValue(s.monitorEnabled);
      tg.onChange(async (v) => {
        s.monitorEnabled = v;
        await this.plugin.saveSettings();
        this.plugin.startMonitor();
        new Notice(v ? "监听已开启" : "监听已关闭");
      });
    });
    new Setting(containerEl).setName(t("monitorNotify")).addToggle((tg) => {
      tg.setValue(s.monitorNotify);
      tg.onChange(async (v) => {s.monitorNotify = v; await this.plugin.saveSettings();});
    });

    // 快捷键
    containerEl.createEl("h3", {text: t("shortcutSection")}).style.cssText = "margin-top:24px;";

    // 预设方案 + 操作按钮行
    const shortcutEntries = [
      ["analyze", t("shortcutAnalyze")],
      ["quickCreate", t("shortcutCreate")],
      ["openPanel", t("shortcutPanel")],
      ["openDashboard", t("shortcutDashboard")],
      ["globalMonitor", t("shortcutMonitor")],
    ] as [string, string][];

    // 预设方案下拉
    const presetKeys = Object.keys(SHORTCUT_PRESETS);
    let selectedPreset = "recommended";

    new Setting(containerEl).setName(t("shortcutPreset")).addDropdown((dp) => {
      for (const k of presetKeys) {
        const label = s.language === "zh" ? SHORTCUT_PRESETS[k].label_zh : SHORTCUT_PRESETS[k].label_en;
        dp.addOption(k, label);
      }
      dp.setValue("recommended");
      dp.onChange(async (v) => {
        selectedPreset = v;
      });
    }).addButton((btn) => {
      btn.setButtonText(t("shortcutApplyPreset"));
      btn.setTooltip(t("shortcutApplyPreset"));
      btn.onClick(async () => {
        const preset = SHORTCUT_PRESETS[selectedPreset];
        if (!preset) return;
        const label = s.language === "zh" ? preset.label_zh : preset.label_en;
        for (const [key, value] of Object.entries(preset.shortcuts)) {
          s.shortcuts[key] = value;
        }
        await this.plugin.saveSettings();
        this.display();
        new Notice(s.language === "zh"
          ? `已应用「${label}」方案，请在 Obsidian 快捷键设置中绑定`
          : `${label} scheme applied. Please bind in Obsidian Hotkeys.`);
      });
    }).addButton((btn) => {
      btn.setButtonText(t("shortcutCheckAll"));
      btn.setTooltip(t("shortcutCheckTip"));
      btn.onClick(() => {
        let hasConflict = false;
        for (const [key, label] of shortcutEntries) {
          const status = this.plugin.checkHotkeyConflictStatus(s.shortcuts[key] || "");
          if (status.statusKey !== "shortcutNoConflict") hasConflict = true;
        }
        if (!hasConflict) {
          new Notice(s.language === "zh" ? "全部快捷键无冲突 ✓" : "All shortcuts have no conflict ✓");
        } else {
          new Notice(s.language === "zh" ? "检测到冲突，请检查下方状态 ⚠" : "Conflicts detected, please check status below ⚠");
        }
      });
    }).addButton((btn) => {
      btn.setButtonText(t("shortcutHelp"));
      btn.onClick(() => new ShortcutHelpModal(this.app, this.plugin).open());
    });

    // 快捷键条目（文本框 + 冲突状态）
    for (const [key, label] of shortcutEntries) {
      const st = new Setting(containerEl).setName(label).addText((tc) => {
        tc.setValue(s.shortcuts[key] || "").onChange(async (v) => {
          s.shortcuts[key] = v;
          await this.plugin.saveSettings();
          updateStatus(v);
        });
        tc.inputEl.style.flex = "1";
      });

      // 在 descEl 里显示提示 + 冲突状态
      const descWrap = st.descEl.createEl("div");
      descWrap.style.cssText = "display:flex;align-items:center;gap:8px;margin-top:4px;";
      const tipEl = descWrap.createEl("small", { text: t("shortcutCheckTip") });
      tipEl.style.cssText = "color:var(--text-muted);font-size:11px;";
      const statusEl = descWrap.createEl("span", { text: "" });
      statusEl.style.cssText = "font-size:12px;font-weight:500;";

      const updateStatus = (hotkey: string) => {
        if (!hotkey.trim()) {
          statusEl.textContent = "";
          statusEl.style.color = "";
          return;
        }
        const result = this.plugin.checkHotkeyConflictStatus(hotkey);
        const statusText = s.language === "zh"
          ? { shortcutNoConflict: "✓ 无冲突", shortcutConflictWin: "⚠ 系统冲突", shortcutConflictObsidian: `⚠ ${result.detail || "Obsidian 冲突"}`, shortcutConflictBoth: "⚠ 双重冲突" }[result.statusKey]
          : { shortcutNoConflict: "✓ OK", shortcutConflictWin: "⚠ System", shortcutConflictObsidian: `⚠ ${result.detail || "Obsidian conflict"}`, shortcutConflictBoth: "⚠ Both" }[result.statusKey];
        statusEl.textContent = statusText || "";
        statusEl.style.color = result.statusKey === "shortcutNoConflict" ? "#22863a" : "#e36209";
      };

      updateStatus(s.shortcuts[key] || "");
    }

    // 规则编辑器入口
    containerEl.createEl("h3", {text: t("ruleSection")}).style.cssText = "margin-top:24px;";
    new Setting(containerEl).setName(t("ruleEditor")).addButton((btn) => {
      btn.setButtonText("打开规则编辑器");
      btn.onClick(() => new RuleEditorModal(this.app, this.plugin).open());
    });
    new Setting(containerEl).setName(t("ruleExport")).addButton((btn) => {
      btn.setButtonText("导出规则");
      btn.onClick(() => {
        navigator.clipboard.writeText(JSON.stringify(s.ruleConfig, null, 2));
        new Notice(t("succCopied"));
      });
    });
    new Setting(containerEl).setName(t("ruleImport")).addButton((btn) => {
      btn.setButtonText("导入规则");
      btn.onClick(() => new RuleImportModal(this.app, this.plugin).open());
    });
    new Setting(containerEl).setName(t("ruleReset")).addButton((btn) => {
      btn.setButtonText("恢复默认规则");
      btn.onClick(async () => {
        s.ruleConfig = DEFAULT_RULE_CONFIG();
        await this.plugin.saveSettings();
        new Notice(t("succReset"));
      });
    });
    new Setting(containerEl).setName(t("tutorial")).addButton((btn) => {
      btn.setButtonText("规则教程");
      btn.onClick(() => new RuleTutorialModal(this.app, this.plugin).open());
    });

    // 语言
    containerEl.createEl("h3", {text: t("i18nSection")}).style.cssText = "margin-top:24px;";
    new Setting(containerEl).setName(t("language")).addDropdown((dp) => {
      dp.addOption("zh", "中文");
      dp.addOption("en", "English");
      dp.setValue(s.language);
      dp.onChange(async (v) => {
        s.language = v as Lang;
        await this.plugin.saveSettings();
        this.display();
      });
    });

    // 面板大小设置
    containerEl.createEl("h3", {text: t("panelSizeSection")}).style.cssText = "margin-top:24px;";
    containerEl.createEl("p", {text: t("panelSizeDesc")}).style.cssText = "font-size:12px;color:var(--text-muted);margin-bottom:10px;";

    new Setting(containerEl).setName(t("panelWidth")).addText((tc) => {
      tc.setValue(String(s.modalWidth)).onChange(async (v) => {
        const num = parseInt(v);
        if (!isNaN(num) && num >= s.modalMinWidth) {
          s.modalWidth = num;
          await this.plugin.saveSettings();
        }
      });
    });

    new Setting(containerEl).setName(t("panelHeight")).addText((tc) => {
      tc.setValue(String(s.modalHeight)).onChange(async (v) => {
        const num = parseInt(v);
        if (!isNaN(num) && num >= s.modalMinHeight) {
          s.modalHeight = num;
          await this.plugin.saveSettings();
        }
      });
    });

    new Setting(containerEl).setName(t("panelMinWidth")).addText((tc) => {
      tc.setValue(String(s.modalMinWidth)).onChange(async (v) => {
        const num = parseInt(v);
        if (!isNaN(num) && num > 0) {
          s.modalMinWidth = num;
          await this.plugin.saveSettings();
        }
      });
    });

    new Setting(containerEl).setName(t("panelMinHeight")).addText((tc) => {
      tc.setValue(String(s.modalMinHeight)).onChange(async (v) => {
        const num = parseInt(v);
        if (!isNaN(num) && num > 0) {
          s.modalMinHeight = num;
          await this.plugin.saveSettings();
        }
      });
    });

    // 关于
    containerEl.createEl("h3", {text: t("aboutSection")}).style.cssText = "margin-top:24px;";
    containerEl.createEl("p", {text: `${t("version")}: 4.0.0 | NoteAlchemy · ${s.language === "zh" ? "AI 对话炼成结构化知识" : "Turn AI conversations into structured knowledge"}`}).style.cssText = "font-size:12px;color:var(--text-muted);";
  }
}

// ============================================================
// 规则编辑器弹窗
// ============================================================

class RuleEditorModal extends Modal {
  plugin: NoteAlchemyPlugin;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app);
    this.plugin = plugin;
  }

  open() {
    super.open();
    const s = this.plugin.settings;
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    this.titleEl.setText(t("ruleEditor"));
    this.contentEl.style.cssText = "padding:20px;max-height:80vh;overflow-y:auto;";

    // 预设按钮
    const presetBar = this.contentEl.createDiv();
    presetBar.style.cssText = "display:flex;gap:8px;margin-bottom:16px;";
    const presets = [
      ["topicPreset", t("topicPreset")],
      ["academicPreset", t("academicPreset")],
      ["workPreset", t("workPreset")],
    ];
    for (const [key, label] of presets) {
      const btn = presetBar.createEl("button", {text: label});
      btn.style.cssText = "padding:6px 12px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:12px;";
      btn.onclick = () => {
        s.ruleConfig = key === "topicPreset" ? DEFAULT_RULE_CONFIG() : DEFAULT_RULE_CONFIG();
        this.plugin.saveSettings();
        this.contentEl.empty();
        this.renderContent();
      };
    }

    this.renderContent();
  }

  private renderContent() {
    const s = this.plugin.settings;
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    const list = this.contentEl.createDiv();
    list.style.cssText = "display:flex;flex-direction:column;gap:12px;";

    for (const [name, topic] of Object.entries(s.ruleConfig.topics)) {
      const card = list.createDiv();
      card.style.cssText = "border:1px solid var(--border-color);border-radius:10px;padding:12px;background:var(--background-secondary);";

      // 头部
      const header = card.createDiv();
      header.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:8px;";

      const colorDot = header.createEl("span", {text: "●"});
      colorDot.style.cssText = `color:${topic.color};font-size:18px;`;

      const nameInput = header.createEl("input");
      nameInput.value = name;
      nameInput.style.cssText = "border:none;background:transparent;font-size:14px;font-weight:bold;outline:none;flex:1;";

      const delBtn = header.createEl("button", {text: "X"});
      delBtn.style.cssText = "border:none;background:transparent;cursor:pointer;font-size:14px;";
      delBtn.onclick = () => {
        delete s.ruleConfig.topics[name];
        this.plugin.saveSettings();
        card.remove();
      };

      // 关键词
      const kwLabel = card.createEl("label", {text: t("topicKeywords")});
      kwLabel.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-bottom:4px;";
      const kwInput = card.createEl("input");
      kwInput.value = topic.keywords.join(", ");
      kwInput.style.cssText = "width:100%;padding:6px;border-radius:6px;border:1px solid var(--border-color);font-size:12px;margin-bottom:6px;box-sizing:border-box;";
      kwInput.onchange = () => {
        s.ruleConfig.topics[name].keywords = kwInput.value.split(",").map(k => k.trim()).filter(Boolean);
        this.plugin.saveSettings();
      };

      // 文件夹
      const folderLabel = card.createEl("label", {text: t("topicFolder")});
      folderLabel.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-bottom:4px;";
      const folderInput = card.createEl("input");
      folderInput.value = topic.folder;
      folderInput.style.cssText = "width:100%;padding:6px;border-radius:6px;border:1px solid var(--border-color);font-size:12px;box-sizing:border-box;";
      folderInput.onchange = () => {
        s.ruleConfig.topics[name].folder = folderInput.value;
        this.plugin.saveSettings();
      };

      // 颜色
      const colorLabel = card.createEl("label", {text: t("topicColor")});
      colorLabel.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-bottom:4px;margin-top:4px;";
      const colorInput = card.createEl("input");
      colorInput.type = "color";
      colorInput.value = topic.color;
      colorInput.style.cssText = "width:60px;height:28px;border:none;cursor:pointer;";
      colorInput.onchange = () => {
        s.ruleConfig.topics[name].color = colorInput.value;
        this.plugin.saveSettings();
      };
    }

    // 新增话题
    const addBtn = this.contentEl.createEl("button", {text: `➕ ${t("addTopic")}`});
    addBtn.style.cssText = "margin-top:8px;padding:8px 16px;border-radius:8px;border:1px dashed var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    addBtn.onclick = () => {
      const newName = "新话题" + Date.now();
      s.ruleConfig.topics[newName] = {
        keywords: [],
        folder: "AI学习笔记/其他",
        template: "general",
        color: "#888888",
      };
      this.plugin.saveSettings();
      this.contentEl.empty();
      this.titleEl.setText(t("ruleEditor"));
      this.renderContent();
    };
  }
}

// ============================================================
// 规则导入弹窗
// ============================================================

class RuleImportModal extends Modal {
  plugin: NoteAlchemyPlugin;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app);
    this.plugin = plugin;
  }

  open() {
    super.open();
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    this.titleEl.setText(t("ruleImport"));
    this.contentEl.style.cssText = "padding:20px;";

    const textarea = this.contentEl.createEl("textarea");
    textarea.style.cssText = "width:100%;height:200px;padding:10px;border-radius:8px;border:1px solid var(--border-color);font-family:inherit;font-size:13px;";
    textarea.placeholder = this.plugin.language === "zh" ? "在此粘贴 JSON 规则..." : "Paste JSON rules here...";

    const btn = this.contentEl.createEl("button", {text: t("confirm")});
    btn.style.cssText = "margin-top:10px;padding:8px 24px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;";
    btn.onclick = async () => {
      try {
        const imported = JSON.parse(textarea.value);
        this.plugin.settings.ruleConfig = imported;
        await this.plugin.saveSettings();
        new Notice(t("succImported"));
        this.close();
      } catch {
        new Notice("❌ JSON 格式错误");
      }
    };
  }
}

// ============================================================
// 规则教程弹窗
// ============================================================

class RuleTutorialModal extends Modal {
  plugin: NoteAlchemyPlugin;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app);
    this.plugin = plugin;
  }

  open() {
    super.open();
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);
    this.titleEl.setText(t("ruleTutorialTitle"));
    this.contentEl.style.cssText = "padding:20px;max-height:80vh;overflow-y:auto;";

    const content = this.plugin.language === "zh" ? T.zh.ruleTutorialContent : T.en.ruleTutorialContent;
    this.contentEl.createEl("div", {cls: "markdown-preview-view"}).innerHTML = `<pre style="white-space:pre-wrap;font-family:inherit;">${content}</pre>`;
  }
}

// ============================================================
// 快捷键绑定教程弹窗
// ============================================================

class ShortcutHelpModal extends Modal {
  plugin: NoteAlchemyPlugin;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app);
    this.plugin = plugin;
  }

  open() {
    super.open();
    const lang = this.plugin.settings.language;
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    this.titleEl.setText(lang === "zh" ? "快捷键绑定教程" : "Shortcut Binding Guide");
    this.contentEl.style.cssText = "padding:20px;max-height:80vh;overflow-y:auto;line-height:1.7;";

    // 说明文字
    const intro = this.contentEl.createEl("p");
    intro.style.cssText = "color:var(--text-muted);font-size:13px;margin-bottom:16px;";
    intro.textContent = lang === "zh"
      ? "插件的快捷键需要通过 Obsidian 内置的快捷键系统手动绑定。步骤如下："
      : "NoteAlchemy shortcuts must be manually bound through Obsidian's built-in Hotkeys system. Steps:";

    // 步骤列表
    const steps = lang === "zh" ? [
      ["1", "打开 Obsidian 设置", "点击左下角齿轮图标 ⚙️"],
      ["2", "进入快捷键设置", "点击「快捷键」选项卡（或搜索 hotkeys）"],
      ["3", "搜索插件命令", "在搜索框输入 NoteAlchemy 或命令关键字（如 analyze、panel）"],
      ["4", "点击绑定", "找到对应命令，点击右侧输入框，按下你想设置的快捷键组合"],
      ["5", "保存", "自动保存，无需额外操作"],
    ] : [
      ["1", "Open Obsidian Settings", "Click the gear icon ⚙️ at bottom-left"],
      ["2", "Go to Hotkeys", "Click the 'Hotkeys' tab (or search 'hotkeys')"],
      ["3", "Search plugin commands", "Type 'NoteAlchemy' or command name (e.g. analyze, panel) in search box"],
      ["4", "Bind shortcut", "Click the input field next to the command, then press your desired key combo"],
      ["5", "Save", "Auto-saved, no extra action needed"],
    ];

    for (const [num, title, desc] of steps) {
      const step = this.contentEl.createDiv();
      step.style.cssText = "display:flex;align-items:flex-start;gap:12px;margin-bottom:12px;";
      const badge = step.createEl("span", { text: num });
      badge.style.cssText = "background:#7c3aed;color:white;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;margin-top:1px;";
      const text = step.createDiv();
      text.createEl("strong", { text: title }).style.cssText = "display:block;font-size:13px;";
      text.createEl("span", { text: desc }).style.cssText = "color:var(--text-muted);font-size:12px;";
    }

    // 推荐快捷键表格
    const tableTitle = this.contentEl.createEl("h4");
    tableTitle.style.cssText = "margin-top:20px;margin-bottom:10px;font-size:14px;";
    tableTitle.textContent = lang === "zh" ? "推荐快捷键方案（可在插件设置页一键应用）" : "Recommended Schemes (apply in plugin settings)";

    const shortcuts = [
      ["智能分析 / Smart Analyze", "Ctrl+Shift+A"],
      ["快速创建 / Quick Create", "Ctrl+Shift+N"],
      ["打开面板 / Open Panel", "Ctrl+Shift+V"],
      ["打开仪表盘 / Open Dashboard", "Ctrl+Shift+D"],
      ["全局监听 / Global Monitor", "Ctrl+Shift+L"],
    ];

    const table = this.contentEl.createEl("table");
    table.style.cssText = "width:100%;border-collapse:collapse;font-size:13px;";
    const thStyle = "background:var(--background-secondary);padding:8px 12px;text-align:left;border-bottom:1px solid var(--border-color);";
    const tdStyle = "padding:8px 12px;border-bottom:1px solid var(--border-color);";
    table.innerHTML = `
      <tr>
        <th style="${thStyle}">${lang === "zh" ? "功能" : "Command"}</th>
        <th style="${thStyle}">${lang === "zh" ? "快捷键" : "Shortcut"}</th>
      </tr>
      ${shortcuts.map(([cmd, key]) => `
        <tr>
          <td style="${tdStyle}">${cmd}</td>
          <td style="${tdStyle};font-family:monospace;background:var(--background-secondary);border-radius:4px;display:inline-block;">${key}</td>
        </tr>
      `).join("")}
    `;

    // 底部提示
    const tip = this.contentEl.createEl("p");
    tip.style.cssText = "margin-top:16px;padding:12px;background:#fef3c7;border-radius:8px;font-size:12px;color:#92400e;";
    tip.textContent = lang === "zh"
      ? "💡 提示：Obsidian 的快捷键设置界面支持模糊搜索，搜索「Smart」或「Panel」也能找到对应命令。"
      : "💡 Tip: Obsidian's Hotkeys UI supports fuzzy search — try searching 'Smart' or 'Panel' to find commands.";
  }
}

// ============================================================
// AI 改进建议预览弹窗（逐条显示，用户决定是否采纳）
// ============================================================

class SuggestionPreviewModal extends Modal {
  plugin: NoteAlchemyPlugin;
  chunk: RecognizedChunk;

  constructor(app: App, plugin: NoteAlchemyPlugin, chunk: RecognizedChunk) {
    super(app);
    this.plugin = plugin;
    this.chunk = chunk;
  }

  open() {
    super.open();
    // 设置 Modal 外层容器宽度
    this.modalEl.style.width = "95vw";
    this.modalEl.style.maxWidth = "1400px";
    this.modalEl.style.maxHeight = "90vh";
    this.modalEl.style.resize = "both";
    this.modalEl.style.overflow = "auto";
    this.modalEl.style.left = "50%";
    this.modalEl.style.top = "5vh";
    this.modalEl.style.transform = "translateX(-50%)";
    this.render();
    // 添加拖动功能
    this.setupDraggable();
  }

  private setupDraggable() {
    const modal = this.modalEl;
    const titleBar = this.titleEl;
    
    let isDragging = false;
    let startX = 0, startY = 0, startLeft = 0, startTop = 0;

    titleBar.style.cssText += ";cursor:move;user-select:none;";

    titleBar.addEventListener("mousedown", (e: MouseEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = modal.offsetLeft;
      startTop = modal.offsetTop;
      modal.style.transform = "none";
    });

    document.addEventListener("mousemove", (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      modal.style.left = (startLeft + dx) + "px";
      modal.style.top = (startTop + dy) + "px";
    });

    document.addEventListener("mouseup", () => {
      isDragging = false;
    });
  }

  private getTypeLabel(type: string): { label: string; color: string } {
    const typeMap: Record<string, { label: string; color: string }> = {
      correction: { label: "纠正", color: "#3b82f6" },
      warning: { label: "警告", color: "#f59e0b" },
      tip: { label: "提示", color: "#10b981" },
      addition: { label: "补充", color: "#ec4899" },
      polish: { label: "润色", color: "#8b5cf6" },
      format: { label: "格式", color: "#64748b" },
    };
    return typeMap[type] || { label: type, color: "#64748b" };
  }

  private render() {
    const { contentEl } = this;
    contentEl.empty();
    
    const lang = this.plugin.settings.language === "zh";
    
    this.titleEl.setText(lang ? "AI 改进建议" : "AI Improvement Suggestions");
    // 大幅增加弹窗宽度和高度，允许用户完整查看
    contentEl.style.cssText = "padding:20px;max-height:90vh;overflow-y:auto;width:95vw;max-width:1400px;";
    
    // 添加提示文字
    const hintEl = contentEl.createDiv();
    hintEl.style.cssText = "font-size:11px;color:var(--text-muted);margin-bottom:12px;";
    hintEl.textContent = lang ? "💡 提示：点击每条建议右侧的 ✓ 或 ✗ 按钮来采纳或拒绝，最后点击底部按钮应用您的选择" : "💡 Tip: Click ✓ or ✗ on each suggestion to accept or reject, then apply your choices with the bottom buttons";

    // 文件信息
    const fileInfo = contentEl.createDiv();
    fileInfo.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;padding:12px;background:var(--background-secondary);border-radius:8px;";
    
    const fileName = fileInfo.createDiv();
    fileName.style.cssText = "display:flex;align-items:center;gap:8px;";
    fileName.createEl("span", { text: "📄 " + (this.chunk.originalPath?.split("/").pop() || this.chunk.title) }).style.cssText = "font-size:14px;font-weight:bold;";
    
    // 摘要标签
    const summaryTag = fileInfo.createEl("span", { text: this.chunk.summary });
    summaryTag.style.cssText = "font-size:11px;padding:3px 10px;background:#7c3aed22;color:#7c3aed;border-radius:12px;";

    // 建议统计
    const suggestions = this.chunk.suggestions || [];
    const statsEl = contentEl.createDiv();
    statsEl.style.cssText = "display:flex;gap:8px;margin-bottom:16px;";
    
    const accepted = suggestions.filter(s => s.accepted === true).length;
    const rejected = suggestions.filter(s => s.accepted === false).length;
    const pending = suggestions.filter(s => s.accepted === undefined).length;
    
    const stat = (text: string, color: string) => {
      const el = statsEl.createEl("span", { text });
      el.style.cssText = `font-size:11px;padding:3px 10px;background:${color}22;color:${color};border-radius:12px;`;
    };
    stat(`${lang ? "待决定" : "Pending"}: ${pending}`, "#64748b");
    stat(`${lang ? "采纳" : "Accept"}: ${accepted}`, "#10b981");
    stat(`${lang ? "拒绝" : "Reject"}: ${rejected}`, "#ef4444");

    // 逐条建议
    if (suggestions.length === 0) {
      const emptyEl = contentEl.createDiv();
      emptyEl.style.cssText = "text-align:center;padding:40px;color:var(--text-muted);";
      emptyEl.textContent = lang ? "AI 未发现问题，笔记已经很完善了！" : "AI found no issues, the note looks great!";
    } else {
      suggestions.forEach((suggestion, idx) => {
        this.renderSuggestionCard(contentEl, suggestion, idx);
      });
    }

    // 底部按钮
    const footer = contentEl.createDiv();
    footer.style.cssText = "display:flex;gap:8px;padding-top:16px;border-top:1px solid var(--border-color);";
    
    const applyBtn = footer.createEl("button", { text: lang ? "应用已选建议" : "Apply Selected" });
    applyBtn.style.cssText = "flex:2;padding:10px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;font-size:13px;font-weight:bold;";
    applyBtn.onclick = async () => {
      try {
        await this.plugin.applySelectedSuggestions(this.chunk);
        new Notice(lang ? "已应用改进建议！" : "Improvements applied!");
        this.close();
      } catch (err: any) {
        new Notice(`${lang ? "应用失败：" : "Apply failed: "}${err.message}`);
      }
    };

    const selectAllBtn = footer.createEl("button", { text: lang ? "全部采纳" : "Accept All" });
    selectAllBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    selectAllBtn.onclick = () => {
      this.chunk.suggestions?.forEach(s => s.accepted = true);
      this.render();
    };

    const rejectAllBtn = footer.createEl("button", { text: lang ? "全部拒绝" : "Reject All" });
    rejectAllBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    rejectAllBtn.onclick = () => {
      this.chunk.suggestions?.forEach(s => s.accepted = false);
      this.render();
    };

    const skipBtn = footer.createEl("button", { text: lang ? "取消" : "Cancel" });
    skipBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    skipBtn.onclick = () => this.close();
  }

  private renderSuggestionCard(parent: HTMLElement, suggestion: ImproveSuggestion, idx: number) {
    const lang = this.plugin.settings.language === "zh";
    const typeInfo = this.getTypeLabel(suggestion.type);
    
    const card = parent.createDiv();
    card.style.cssText = "border:1px solid var(--border-color);border-radius:10px;margin-bottom:12px;overflow:hidden;";
    
    // 卡片头部
    const header = card.createDiv();
    header.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--background-secondary);";
    
    const headerLeft = header.createDiv();
    headerLeft.style.cssText = "display:flex;align-items:center;gap:10px;";
    
    // 序号
    const num = headerLeft.createEl("span", { text: `#${idx + 1}` });
    num.style.cssText = "font-size:12px;font-weight:bold;color:var(--text-muted);";
    
    // 类型标签
    const tag = headerLeft.createEl("span", { text: typeInfo.label });
    tag.style.cssText = `font-size:11px;padding:2px 8px;background:${typeInfo.color}22;color:${typeInfo.color};border-radius:10px;`;
    
    // 标题
    const title = headerLeft.createEl("span", { text: suggestion.title });
    title.style.cssText = "font-size:13px;font-weight:bold;";
    
    // 采纳/拒绝按钮
    const btnGroup = header.createDiv();
    btnGroup.style.cssText = "display:flex;gap:6px;";
    
    const acceptBtn = btnGroup.createEl("button", { text: "✓" });
    acceptBtn.style.cssText = `padding:4px 12px;border-radius:6px;border:none;cursor:pointer;font-size:12px;background:${suggestion.accepted === true ? "#10b981" : "var(--background-primary)"};color:${suggestion.accepted === true ? "white" : "#10b981"};`;
    acceptBtn.onclick = () => {
      suggestion.accepted = true;
      this.render();
    };
    
    const rejectBtn = btnGroup.createEl("button", { text: "✗" });
    rejectBtn.style.cssText = `padding:4px 12px;border-radius:6px;border:none;cursor:pointer;font-size:12px;background:${suggestion.accepted === false ? "#ef4444" : "var(--background-primary)"};color:${suggestion.accepted === false ? "white" : "#ef4444"};`;
    rejectBtn.onclick = () => {
      suggestion.accepted = false;
      this.render();
    };

    // 卡片内容
    const body = card.createDiv();
    body.style.cssText = "padding:14px;";

    // 理由
    const reasonEl = body.createDiv();
    reasonEl.style.cssText = "font-size:12px;color:var(--text-secondary);margin-bottom:10px;";
    reasonEl.textContent = `💬 ${suggestion.reason}`;

    // 位置
    if (suggestion.location) {
      const locationEl = body.createDiv();
      locationEl.style.cssText = "font-size:11px;color:var(--text-muted);margin-bottom:10px;";
      locationEl.textContent = `📍 ${suggestion.location}`;
    }

    // 原文 vs 建议修改
    const compareContainer = body.createDiv();
    compareContainer.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;";
    
    // 原文
    const originalPanel = compareContainer.createDiv();
    originalPanel.style.cssText = "border:1px solid #ef444422;border-radius:8px;overflow:hidden;";
    const originalHeader = originalPanel.createDiv();
    originalHeader.style.cssText = "padding:6px 10px;background:#ef444411;font-size:11px;color:#ef4444;";
    originalHeader.textContent = lang ? "📝 原文" : "📝 Original";
    const originalContent = originalPanel.createEl("pre");
    originalContent.textContent = suggestion.original || (lang ? "（无）" : "(none)");
    // 增加最大高度，允许完整查看长内容
    originalContent.style.cssText = "padding:10px;font-size:11px;line-height:1.5;max-height:300px;overflow-y:auto;margin:0;white-space:pre-wrap;word-break:break-all;";

    // 建议
    const suggestedPanel = compareContainer.createDiv();
    suggestedPanel.style.cssText = "border:1px solid #10b98122;border-radius:8px;overflow:hidden;";
    const suggestedHeader = suggestedPanel.createDiv();
    suggestedHeader.style.cssText = "padding:6px 10px;background:#10b98111;font-size:11px;color:#10b981;";
    suggestedHeader.textContent = lang ? "✨ 建议" : "✨ Suggested";
    const suggestedContent = suggestedPanel.createEl("pre");
    suggestedContent.textContent = suggestion.suggested || (lang ? "（无）" : "(none)");
    // 增加最大高度，允许完整查看长内容
    suggestedContent.style.cssText = "padding:10px;font-size:11px;line-height:1.5;max-height:300px;overflow-y:auto;margin:0;white-space:pre-wrap;word-break:break-all;";
  }
}

// ============================================================
// 预览弹窗
// ============================================================

class PreviewModal extends Modal {
  plugin: NoteAlchemyPlugin;
  chunks: RecognizedChunk[];
  targetChunk: RecognizedChunk | null;

  constructor(app: App, plugin: NoteAlchemyPlugin, chunks: RecognizedChunk[], targetChunk: RecognizedChunk | null = null) {
    super(app);
    this.plugin = plugin;
    this.chunks = chunks;
    this.targetChunk = targetChunk;
  }

  open() {
    super.open();
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    this.titleEl.setText(t("previewTitle"));
    this.contentEl.style.cssText = "padding:20px;max-height:85vh;overflow-y:auto;width:800px;";

    const tabs = this.contentEl.createDiv();
    tabs.style.cssText = "display:flex;gap:4px;margin-bottom:16px;";

    const tabs_data = [
      ["tabPreview", t("tabPreview")],
      ["tabDiff", t("tabDiff")],
      ["tabLinks", t("tabLinks")],
    ];

    let activeTab = "tabPreview";
    const tabContents: Record<string, HTMLElement> = {};

    for (const [tabId, label] of tabs_data) {
      const btn = tabs.createEl("button", {text: label});
      btn.style.cssText = `padding:6px 14px;border-radius:8px;border:none;cursor:pointer;font-size:12px;background:${activeTab === tabId ? "#7c3aed" : "var(--background-secondary)"};color:${activeTab === tabId ? "white" : "var(--text-secondary)"};`;
      btn.onclick = () => {
        activeTab = tabId;
        Object.entries(tabContents).forEach(([k, el]) => {
          el.style.display = k === tabId ? "block" : "none";
        });
        tabs.querySelectorAll("button").forEach((b, i) => {
          const isActive = ["tabPreview", "tabDiff", "tabLinks"][i] === tabId;
          (b as HTMLElement).style.background = isActive ? "#7c3aed" : "var(--background-secondary)";
          (b as HTMLElement).style.color = isActive ? "white" : "var(--text-secondary)";
        });
      };

      tabContents[tabId] = this.contentEl.createDiv();
      tabContents[tabId].style.cssText = "display:none;";
    }

    tabContents["tabPreview"].style.display = "block";

    // 笔记预览
    const previewContent = tabContents["tabPreview"];
    for (const chunk of this.chunks) {
      const notePreview = previewContent.createDiv();
      notePreview.style.cssText = "border:1px solid var(--border-color);border-radius:10px;padding:16px;margin-bottom:12px;";

      const noteHeader = notePreview.createDiv();
      noteHeader.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;";
      noteHeader.createEl("h3", {text: chunk.title}).style.cssText = "margin:0;font-size:15px;";
      const folder = noteHeader.createEl("span", {text: `📂 ${chunk.targetFolder}`});
      folder.style.cssText = "font-size:11px;color:var(--text-muted);";

      // Frontmatter 预览
      const fmEl = notePreview.createEl("pre");
      const fm = this.plugin.composeNote(chunk).split("---")[1] || "";
      fmEl.textContent = `---\n${fm}`;
      fmEl.style.cssText = "background:var(--background-secondary);padding:10px;border-radius:6px;font-size:12px;overflow-x:auto;margin-bottom:10px;";

      // 正文预览
      const bodyEl = notePreview.createEl("div");
      bodyEl.innerHTML = chunk.newBody.replace(/\n/g, "<br>");
      bodyEl.style.cssText = "font-size:13px;line-height:1.6;max-height:200px;overflow:hidden;position:relative;";
      bodyEl.style.setProperty("mask-image", "linear-gradient(to bottom, black 60%, transparent 100%)");
    }

    // 变更对比
    const diffContent = tabContents["tabDiff"];
    for (const chunk of this.chunks.filter(c => c.action === "append" || c.action === "merge")) {
      if (chunk.candidates.length > 0) {
        const diffEl = diffContent.createDiv();
        diffEl.style.cssText = "border:1px solid var(--border-color);border-radius:10px;padding:14px;margin-bottom:10px;";
        diffEl.createEl("h4", {text: chunk.candidates[0].path.split("/").pop() || ""}).style.cssText = "margin:0 0 8px 0;font-size:13px;";

        const diffTable = diffEl.createEl("table");
        diffTable.style.cssText = "width:100%;font-size:12px;border-collapse:collapse;";
        diffTable.innerHTML = `
          <tr style="background:var(--background-secondary);">
            <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border-color);">类型</th>
            <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border-color);">内容</th>
          </tr>
          <tr>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);color:#16a34a;">${t("diffAdd")}</td>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);font-size:12px;">${chunk.content.slice(0, 200)}...</td>
          </tr>
          <tr>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);color:#7c3aed;">标签</td>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);font-size:12px;">+ ${chunk.primaryTopic}</td>
          </tr>
        `;
      }
    }
    if (diffContent.children.length === 0) {
      diffContent.createEl("p", {text: this.plugin.language === "zh" ? "暂无变更对比内容（仅追加/合并操作有对比）" : "No diff content (only for append/merge actions)"}).style.cssText = "color:var(--text-muted);font-size:13px;text-align:center;padding:20px;";
    }

    // 双链预览
    const linksContent = tabContents["tabLinks"];
    for (const chunk of this.chunks) {
      if (chunk.autoLinks.length > 0) {
        const linkEl = linksContent.createDiv();
        linkEl.style.cssText = "padding:10px 0;border-bottom:1px solid var(--border-color);";
        linkEl.createEl("strong", {text: chunk.title}).style.cssText = "font-size:13px;display:block;margin-bottom:6px;";
        const linkList = linkEl.createDiv();
        for (const link of chunk.autoLinks) {
          const linkTag = linkList.createEl("span", {text: `[[${link.target}]]`});
          linkTag.style.cssText = "display:inline-block;padding:2px 8px;background:#7c3aed22;color:#7c3aed;border-radius:6px;font-size:12px;margin:2px;";
          linkTag.title = link.reason;
        }
      }
    }
    if (linksContent.children.length === 0) {
      linksContent.createEl("p", {text: this.plugin.language === "zh" ? "暂无自动双链（分析后自动生成）" : "No auto bi-links yet (generated after analysis)"}).style.cssText = "color:var(--text-muted);font-size:13px;text-align:center;padding:20px;";
    }

    // 底部按钮
    const footer = this.contentEl.createDiv();
    footer.style.cssText = "display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid var(--border-color);";
    const saveBtn = footer.createEl("button", {text: t("saveBtn")});
    saveBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;font-size:13px;font-weight:bold;";
    saveBtn.onclick = () => {
      this.plugin.saveAllChunks(this.chunks);
      this.close();
    };
    const closeBtn = footer.createEl("button", {text: t("cancel")});
    closeBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    closeBtn.onclick = () => this.close();
  }
}

// ============================================================
// 仪表盘弹窗
// ============================================================

class DashboardModal extends Modal {
  plugin: NoteAlchemyPlugin;

  constructor(app: App, plugin: NoteAlchemyPlugin) {
    super(app);
    this.plugin = plugin;
  }

  async open() {
    super.open();
    const t = (key: keyof typeof T.zh) => this.plugin.t(key);

    this.titleEl.setText(t("dashboardTitle"));
    this.contentEl.style.cssText = "padding:20px;max-height:85vh;overflow-y:auto;width:700px;";

    const files = this.app.vault.getMarkdownFiles();
    const tagMap: Record<string, number> = {};
    const monthMap: Record<string, number> = {};
    let recentFiles = [...files].sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 10);

    for (const file of files) {
      const cache = this.app.metadataCache.getFileCache(file);
      (cache?.tags || []).forEach((t: any) => {
        const tag = t.tag.replace("#", "");
        tagMap[tag] = (tagMap[tag] || 0) + 1;
      });
      const month = new Date(file.stat.mtime).toISOString().slice(0, 7);
      monthMap[month] = (monthMap[month] || 0) + 1;
    }

    const thisMonth = new Date().toISOString().slice(0, 7);
    const monthCount = monthMap[thisMonth] || 0;

    // 统计卡片
    const stats = this.contentEl.createDiv();
    stats.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;";

    const statCards = [
      [t("totalNotes"), String(files.length), ""],
      [t("totalTags"), String(Object.keys(tagMap).length), ""],
      [t("thisMonth"), String(monthCount), "📅"],
    ];

    for (const [label, value, icon] of statCards) {
      const card = stats.createDiv();
      card.style.cssText = "background:var(--background-secondary);border-radius:10px;padding:16px;text-align:center;";
      card.createEl("div", {text: icon}).style.cssText = "font-size:24px;margin-bottom:6px;";
      card.createEl("div", {text: value}).style.cssText = "font-size:24px;font-weight:bold;";
      card.createEl("div", {text: label}).style.cssText = "font-size:12px;color:var(--text-muted);";
    }

    // 标签分布
    const tagSection = this.contentEl.createDiv();
    tagSection.style.cssText = "margin-bottom:20px;";
    tagSection.createEl("h3", {text: t("tagDist")}).style.cssText = "font-size:14px;margin-bottom:10px;";
    const sortedTags = Object.entries(tagMap).sort((a, b) => b[1] - a[1]).slice(0, 15);
    const maxCount = sortedTags[0]?.[1] || 1;
    for (const [tag, count] of sortedTags) {
      const bar = tagSection.createDiv();
      bar.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:4px;";
      const tagLabel = bar.createEl("span", {text: tag});
      tagLabel.style.cssText = "font-size:12px;min-width:80px;";
      const barFill = bar.createDiv();
      barFill.style.cssText = `flex:1;height:16px;background:#7c3aed;border-radius:4px;width:${(count / maxCount) * 100}%;`;
      const countLabel = bar.createEl("span", {text: String(count)});
      countLabel.style.cssText = "font-size:11px;color:var(--text-muted);min-width:20px;text-align:right;";
    }

    // 最近笔记
    const recentSection = this.contentEl.createDiv();
    recentSection.style.cssText = "margin-bottom:20px;";
    recentSection.createEl("h3", {text: t("recentNotes")}).style.cssText = "font-size:14px;margin-bottom:10px;";
    for (const file of recentFiles) {
      const row = recentSection.createDiv();
      row.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-color);";
      const fileName = row.createEl("span", {text: file.basename});
      fileName.style.cssText = "font-size:13px;cursor:pointer;";
      fileName.onclick = () => this.app.workspace.getLeaf().openFile(file);
      const date = row.createEl("span", {text: new Date(file.stat.mtime).toLocaleDateString()});
      date.style.cssText = "font-size:11px;color:var(--text-muted);";
    }

    // 扫描按钮
    const scanBtn = this.contentEl.createEl("button", {text: t("scanVault")});
    scanBtn.style.cssText = "width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    scanBtn.onclick = () => {
      this.plugin.scanVaultForLinks();
      this.close();
    };
  }
}
