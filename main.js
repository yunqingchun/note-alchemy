var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __reflectGet = Reflect.get;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b ||= {})
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __superGet = (cls, obj, key) => __reflectGet(__getProtoOf(cls), key, obj);
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => NoteAlchemyPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var NOTE_PROPERTIES_ZH = [
  { field: "tags", label_zh: "\u6807\u7B7E", enabled: true, requireAI: false },
  { field: "summary", label_zh: "\u6458\u8981", enabled: true, requireAI: false },
  { field: "aliases", label_zh: "\u522B\u540D", enabled: true, requireAI: false },
  { field: "knowledge-level", label_zh: "\u77E5\u8BC6\u7EA7\u522B", enabled: true, requireAI: true },
  { field: "difficulty", label_zh: "\u96BE\u5EA6", enabled: false, requireAI: true },
  { field: "importance", label_zh: "\u91CD\u8981\u6027", enabled: true, requireAI: true },
  { field: "related-concepts", label_zh: "\u76F8\u5173\u6982\u5FF5", enabled: true, requireAI: true },
  { field: "questions", label_zh: "\u601D\u8003\u95EE\u9898", enabled: true, requireAI: true },
  { field: "practice", label_zh: "\u5B9E\u8DF5", enabled: false, requireAI: true },
  { field: "source-platform", label_zh: "\u6765\u6E90\u5E73\u53F0", enabled: true, requireAI: false },
  { field: "clipboard-source", label_zh: "\u526A\u8D34\u677F\u6765\u6E90", enabled: false, requireAI: false }
];
var NOTE_PROPERTIES_EN = [
  { field: "tags", label_en: "Tags", enabled: true, requireAI: false },
  { field: "summary", label_en: "Summary", enabled: true, requireAI: false },
  { field: "aliases", label_en: "Aliases", enabled: true, requireAI: false },
  { field: "knowledge-level", label_en: "Knowledge Level", enabled: true, requireAI: true },
  { field: "difficulty", label_en: "Difficulty", enabled: false, requireAI: true },
  { field: "importance", label_en: "Importance", enabled: true, requireAI: true },
  { field: "related-concepts", label_en: "Related Concepts", enabled: true, requireAI: true },
  { field: "questions", label_en: "Questions", enabled: true, requireAI: true },
  { field: "practice", label_en: "Practice", enabled: false, requireAI: true },
  { field: "source-platform", label_en: "Source Platform", enabled: true, requireAI: false },
  { field: "clipboard-source", label_en: "Clipboard Source", enabled: false, requireAI: false }
];
function getNoteProperties(lang) {
  if (lang === "zh") {
    return NOTE_PROPERTIES_ZH.map((p) => ({
      field: p.field,
      label: p.label_zh,
      enabled: p.enabled,
      requireAI: p.requireAI
    }));
  } else {
    return NOTE_PROPERTIES_EN.map((p) => ({
      field: p.field,
      label: p.label_en,
      enabled: p.enabled,
      requireAI: p.requireAI
    }));
  }
}
var DEFAULT_NOTE_PROPERTIES = () => getNoteProperties("zh");
var DEFAULT_SHORTCUTS = () => ({
  analyze: "Ctrl+Shift+A",
  quickCreate: "Ctrl+Shift+N",
  openPanel: "Ctrl+Shift+V",
  openDashboard: "Ctrl+Shift+D",
  globalMonitor: "Ctrl+Shift+L"
});
var SHORTCUT_PRESETS = {
  recommended: {
    label_zh: "\u63A8\u8350\u65B9\u6848",
    label_en: "Recommended",
    shortcuts: {
      analyze: "Ctrl+Shift+A",
      quickCreate: "Ctrl+Shift+N",
      openPanel: "Ctrl+Shift+V",
      openDashboard: "Ctrl+Shift+D",
      globalMonitor: "Ctrl+Shift+L"
    }
  },
  minimal: {
    label_zh: "\u6781\u7B80\u65B9\u6848",
    label_en: "Minimal",
    shortcuts: {
      analyze: "Ctrl+Shift+1",
      quickCreate: "Ctrl+Shift+2",
      openPanel: "Ctrl+Shift+3",
      openDashboard: "Ctrl+Shift+4",
      globalMonitor: "Ctrl+Shift+5"
    }
  }
};
var WINDOWS_RESERVED = [
  "Ctrl+Alt+Delete",
  "Ctrl+Alt+Del",
  "Alt+Tab",
  "Alt+F4",
  "Alt+Enter",
  "Alt+Space",
  "Alt+Esc",
  "Alt+PrintScreen",
  "PrintScreen",
  "Win",
  "Win+E",
  "Win+D",
  "Win+M",
  "Win+Shift+M",
  "Win+L",
  "Win+R",
  "Win+F",
  "Win+I",
  "Win+Tab",
  "Win+Ctrl+F",
  "Ctrl+Esc",
  "Ctrl+Shift+Esc",
  "F1",
  "F2",
  "F3",
  "F4",
  "F5",
  "F6",
  "F7",
  "F8",
  "F9",
  "F10",
  "F11",
  "F12"
];
var DEFAULT_RULE_CONFIG = () => ({
  version: "4.0",
  name: "\u8D85\u7EA7\u89C4\u5219-\u901A\u7528\u7248",
  description: "\u9002\u5408\u6280\u672F\u5B66\u4E60\u8005\uFF0C\u8986\u76D6 Python/\u7F51\u7EDC\u8FD0\u7EF4/AI \u7B49 12 \u5927\u9886\u57DF\uFF0C\u5F00\u7BB1\u5373\u7528",
  author: "NoteAlchemy \u5185\u7F6E",
  topics: {
    Python: {
      keywords: ["python", "pip", "venv", "\u88C5\u9970\u5668", "\u5217\u8868\u63A8\u5BFC", "\u8FED\u4EE3\u5668", "\u751F\u6210\u5668", "\u4E0A\u4E0B\u6587\u7BA1\u7406\u5668", "\u7C7B\u578B\u63D0\u793A", "\u5F02\u6B65\u7F16\u7A0B", "asyncio", "\u88C5\u9970\u5668 @property", " dataclass"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/Python",
      template: "technical",
      color: "#3572A4"
    },
    \u7F51\u7EDC\u8FD0\u7EF4: {
      keywords: ["netmiko", "paramiko", "ssh", "\u4EA4\u6362\u673A", "\u8DEF\u7531\u5668", "vlan", "ospf", "bgp", "acl", "\u9632\u706B\u5899", "VPN", "SD-WAN", "\u7F51\u7EDC\u534F\u8BAE", "TCP/IP", "ARP", "DNS", "HTTP", "\u8D1F\u8F7D\u5747\u8861"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u7F51\u7EDC\u8FD0\u7EF4",
      template: "technical",
      color: "#00875A"
    },
    \u81EA\u52A8\u5316\u8FD0\u7EF4: {
      keywords: ["ansible", "saltstack", "puppet", "chef", "\u81EA\u52A8\u5316\u8FD0\u7EF4", "\u6279\u91CF\u7BA1\u7406", "\u914D\u7F6E\u7BA1\u7406", "\u7F16\u6392", "CI/CD", "jenkins", "gitlab ci", "github actions", "\u6301\u7EED\u96C6\u6210", "\u6301\u7EED\u90E8\u7F72"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u81EA\u52A8\u5316\u8FD0\u7EF4",
      template: "technical",
      color: "#DE350B"
    },
    Linux\u7CFB\u7EDF: {
      keywords: ["linux", "bash", "shell", "awk", "sed", "systemd", "nginx", "apache", "docker", "k8s", "kubernetes", "\u5BB9\u5668", "pod", "svc", "ingress", "helm", "\u955C\u50CF"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u7CFB\u7EDF\u8FD0\u7EF4/Linux",
      template: "technical",
      color: "#0052CC"
    },
    \u6570\u636E\u5E93: {
      keywords: ["mysql", "postgresql", "mongodb", "redis", "elasticsearch", "sql", "nosql", "\u4E3B\u4ECE\u590D\u5236", "\u8BFB\u5199\u5206\u79BB", "\u5206\u5E93\u5206\u8868", "\u7D22\u5F15\u4F18\u5316", "\u6162\u67E5\u8BE2", "\u4E8B\u52A1", "\u9501\u673A\u5236"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u6570\u636E\u5E93",
      template: "technical",
      color: "#6554C0"
    },
    Git\u7248\u672C\u63A7\u5236: {
      keywords: ["git", "github", "gitlab", "gitee", "\u5206\u652F", "merge", "rebase", "cherry-pick", "stash", "hook", " submodule", "\u6743\u9650\u7BA1\u7406", "PR", "MR", "code review"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u5F00\u53D1\u5DE5\u5177/Git",
      template: "technical",
      color: "#FF5630"
    },
    \u524D\u7AEF\u5F00\u53D1: {
      keywords: ["javascript", "typescript", "vue", "react", "angular", "html", "css", "sass", "webpack", "vite", "node", "npm", "yarn", "pnpm", "\u524D\u7AEF\u5DE5\u7A0B\u5316", "\u7EC4\u4EF6\u5316"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u524D\u7AEF\u5F00\u53D1",
      template: "technical",
      color: "#FFAB00"
    },
    AI\u673A\u5668\u5B66\u4E60: {
      keywords: ["\u673A\u5668\u5B66\u4E60", "\u6DF1\u5EA6\u5B66\u4E60", "\u795E\u7ECF\u7F51\u7EDC", "transformer", "\u5927\u6A21\u578B", "LLM", "GPT", "pytorch", "tensorflow", "\u8BAD\u7EC3", "\u63A8\u7406", "\u5FAE\u8C03", "RAG", "\u5411\u91CF\u6570\u636E\u5E93", "embedding", "prompt", "\u63D0\u793A\u8BCD", "AI agent"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/AI\u6280\u672F",
      template: "technical",
      color: "#BF2600"
    },
    \u7F51\u7EDC\u5B89\u5168: {
      keywords: ["\u5B89\u5168", "\u6E17\u900F\u6D4B\u8BD5", "\u6F0F\u6D1E", "XSS", "CSRF", "SQL\u6CE8\u5165", "\u52A0\u5BC6", "SSL", "TLS", "\u8BC1\u4E66", "WAF", "IDS", "IPS", "\u65E5\u5FD7\u5BA1\u8BA1", "\u7B49\u4FDD", "\u96F6\u4FE1\u4EFB"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u7F51\u7EDC\u5B89\u5168",
      template: "technical",
      color: "#FF5630"
    },
    \u4E91\u8BA1\u7B97: {
      keywords: ["\u4E91\u8BA1\u7B97", "AWS", "\u963F\u91CC\u4E91", "\u817E\u8BAF\u4E91", "\u534E\u4E3A\u4E91", "ECS", "S3", "VPC", "CDN", "\u5BF9\u8C61\u5B58\u50A8", "\u51FD\u6570\u8BA1\u7B97", "Serverless", "K8s", "\u4E91\u539F\u751F", "DevOps"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u4E91\u8BA1\u7B97",
      template: "technical",
      color: "#00B8D9"
    },
    \u6570\u636E\u7ED3\u6784\u4E0E\u7B97\u6CD5: {
      keywords: ["\u7B97\u6CD5", "\u6570\u636E\u7ED3\u6784", "\u6392\u5E8F", "\u641C\u7D22", "\u6811", "\u56FE", "\u94FE\u8868", "\u6808", "\u961F\u5217", "\u54C8\u5E0C\u8868", "\u52A8\u6001\u89C4\u5212", "\u8D2A\u5FC3", "\u56DE\u6EAF", "\u4E8C\u5206\u67E5\u627E", "\u590D\u6742\u5EA6\u5206\u6790", "LeetCode"],
      folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u8BA1\u7B97\u673A\u57FA\u7840/\u7B97\u6CD5",
      template: "technical",
      color: "#36B37E"
    },
    \u6444\u5F71\u827A\u672F: {
      keywords: ["\u5149\u5708", "\u5FEB\u95E8", "ISO", "\u6784\u56FE", "\u7126\u8DDD", "\u66DD\u5149", "\u767D\u5E73\u8861", "RAW", "\u540E\u671F", "LR", "PS", " Lightroom", "Photoshop", "\u8C03\u8272", "\u98CE\u5149\u6444\u5F71", "\u4EBA\u50CF"],
      folder: "\u5174\u8DA3/\u6444\u5F71",
      template: "general",
      color: "#FF8B00"
    }
  },
  parsing: {
    splitPattern: "\n\n",
    minChunkLength: 200,
    maxChunks: 15
  },
  links: {
    tagMatch: true,
    keywordOverlap: 0.3,
    maxLinksPerNote: 5
  },
  noteProperties: DEFAULT_NOTE_PROPERTIES()
});
var API_PRESETS = {
  deepseek: {
    baseUrl: "https://api.deepseek.com",
    model: "deepseek-chat",
    embeddingModel: "text-embedding-3-small",
    label_zh: "DeepSeek\uFF08\u63A8\u8350\uFF09",
    label_en: "DeepSeek (Recommended)",
    placeholder: "sk-xxxxxxxxxxxxxxxx"
  },
  openai: {
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    embeddingModel: "text-embedding-3-small",
    label_zh: "OpenAI\uFF08GPT-4\uFF09",
    label_en: "OpenAI (GPT-4)",
    placeholder: "sk-proj-xxxxxxxxxxxxxxxx"
  },
  groq: {
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.1-8b-instant",
    embeddingModel: "embed-english-v3.0",
    label_zh: "Groq\uFF08\u514D\u8D39\u9AD8\u901F\uFF09",
    label_en: "Groq (Free & Fast)",
    placeholder: "gsk_xxxxxxxxxxxxxxxx"
  },
  ollama: {
    baseUrl: "http://localhost:11434/v1",
    model: "llama3.2",
    embeddingModel: "",
    label_zh: "Ollama\uFF08\u672C\u5730\u6A21\u578B\uFF09",
    label_en: "Ollama (Local)",
    placeholder: "\u4E0D\u9700\u8981 Key"
  },
  custom: {
    baseUrl: "",
    model: "",
    embeddingModel: "",
    label_zh: "\u81EA\u5B9A\u4E49",
    label_en: "Custom",
    placeholder: ""
  }
};
var DEFAULT_SETTINGS = () => ({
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
  modalMinHeight: 500
});
var T = {
  zh: {
    pluginName: "NoteAlchemy",
    panelTitle: "NoteAlchemy \xB7 \u667A\u80FD\u70BC\u91D1",
    modeRule: "\u89C4\u5219",
    modeHybrid: "\u6DF7\u5408",
    modeAI: "AI\u589E\u5F3A",
    scratchPlaceholder: "\u5728\u6B64\u7C98\u8D34 AI \u5BF9\u8BDD\u5185\u5BB9...\n\u652F\u6301\u591A\u6B21\u7C98\u8D34\uFF0C\u81EA\u52A8\u62FC\u63A5\u3002\n\u7C98\u8D34\u5B8C\u6210\u540E\u70B9\u51FB\u4E0B\u65B9\u300C\u667A\u80FD\u5206\u6790\u300D\u6309\u94AE\u3002",
    scratchLabel: "\u526A\u8D34\u677F\u7F13\u51B2\u533A",
    analyzeBtn: "\u667A\u80FD\u5206\u6790",
    clearBtn: "\u6E05\u7A7A",
    saveBtn: "\u4FDD\u5B58\u5168\u90E8",
    fromClipboard: "\u4ECE\u526A\u8D34\u677F",
    ctrlEnterHint: "Ctrl+Enter = {action}  |  {shortcut} = \u667A\u80FD\u5206\u6790",
    analyzing: "\u5206\u6790\u4E2D\uFF0C\u8BF7\u7A0D\u5019...",
    analysisComplete: "\u5206\u6790\u5B8C\u6210\uFF1A\u8BC6\u522B\u51FA {n} \u4E2A\u77E5\u8BC6\u6A21\u5757",
    noContent: "\u8BF7\u5148\u7C98\u8D34\u5185\u5BB9",
    noAPIMode: "AI\u589E\u5F3A\u6A21\u5F0F\u9700\u8981\u914D\u7F6E API Key\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u586B\u5199",
    // Analysis card
    recommendCreate: "\u65B0\u5EFA",
    recommendAppend: "\u8FFD\u52A0",
    recommendMerge: "\u5408\u5E76",
    recommendIgnore: "\u5FFD\u7565",
    confidence: "\u7F6E\u4FE1\u5EA6",
    reason: "\u7406\u7531",
    targetFolder: "\u5B58\u653E",
    candidateNotes: "\u5019\u9009\u7B14\u8BB0",
    similarity: "\u76F8\u4F3C\u5EA6",
    tags: "\u6807\u7B7E",
    preview: "\u9884\u89C8",
    saveNote: "\u4FDD\u5B58",
    // Preview tabs
    tabPreview: "\u7B14\u8BB0\u9884\u89C8",
    tabDiff: "\u53D8\u66F4\u5BF9\u6BD4",
    tabLinks: "\u53CC\u94FE\u9884\u89C8",
    previewTitle: "\u7B14\u8BB0\u9884\u89C8",
    diffTitle: "\u53D8\u66F4\u5BF9\u6BD4",
    linksTitle: "\u53CC\u94FE\u9884\u89C8",
    diffKeep: "\u4FDD\u7559",
    diffAdd: "\u65B0\u589E",
    diffRemove: "\u79FB\u9664",
    confirmAppend: "\u786E\u8BA4\u8FFD\u52A0",
    adjustPosition: "\u8C03\u6574\u4F4D\u7F6E",
    // Improve feature
    improveNote: "\u6539\u8FDB\u7B14\u8BB0",
    improveTitle: "AI \u6539\u8FDB\u7B14\u8BB0",
    improveOriginal: "\u539F\u6587",
    improveImproved: "\u6539\u8FDB\u540E",
    improveWarnings: "\u8B66\u544A",
    improveTips: "\u63D0\u793A",
    improveCorrections: "\u7EA0\u6B63",
    improveAdditions: "\u8865\u5145",
    improveApply: "\u5E94\u7528\u6539\u8FDB",
    improveSkip: "\u8DF3\u8FC7",
    improveLoading: "AI \u6B63\u5728\u5206\u6790\u7B14\u8BB0\uFF0C\u8BF7\u7A0D\u5019...",
    improveSuccess: "\u7B14\u8BB0\u6539\u8FDB\u6210\u529F\uFF01",
    improveFailed: "\u6539\u8FDB\u5931\u8D25",
    improveNoChanges: "\u5185\u5BB9\u65E0\u660E\u663E\u53D8\u5316",
    // Settings
    settingsTab: "\u8BBE\u7F6E",
    apiSection: "API \u914D\u7F6E",
    apiProvider: "AI \u63D0\u4F9B\u5546",
    apiProviderDesc: "\u9009\u62E9\u4E00\u4E2A\u9884\u8BBE\u914D\u7F6E\uFF0C\u6216\u9009\u62E9\u81EA\u5B9A\u4E49\u624B\u52A8\u586B\u5199",
    apiKey: "API Key",
    apiKeyPlaceholder: "\u8F93\u5165\u4F60\u7684 API Key\uFF08DeepSeek/OpenAI \u7B49\uFF09",
    baseUrl: "Base URL",
    model: "\u6A21\u578B",
    modelPlaceholder: "\u5982 deepseek-chat\u3001gpt-4o-mini\u3001llama3.2",
    embeddingModel: "Embedding \u6A21\u578B",
    testConnection: "\u6D4B\u8BD5\u8FDE\u63A5",
    connSuccess: "\u8FDE\u63A5\u6210\u529F\uFF01",
    connFailed: "\u8FDE\u63A5\u5931\u8D25\uFF1A{msg}",
    autoAnalyzeAfterImport: "\u5BFC\u5165\u540E\u81EA\u52A8\u5206\u6790",
    autoAnalyzeAfterImportDesc: "\u4ECE\u526A\u8D34\u677F\u5BFC\u5165\u5185\u5BB9\u540E\u81EA\u52A8\u89E6\u53D1 AI \u5206\u6790",
    defaultFolder: "\u9ED8\u8BA4\u4FDD\u5B58\u8DEF\u5F84",
    defaultFolderPlaceholder: "\u7559\u7A7A\u5219\u4F7F\u7528 AI \u5224\u65AD\u7684\u8DEF\u5F84",
    scanVaultTitle: "\u626B\u63CF\u5386\u53F2\u7B14\u8BB0",
    scanVaultDesc: "\u6279\u91CF\u626B\u63CF vault \u4E2D\u7684\u5386\u53F2\u7B14\u8BB0\uFF0C\u8865\u5145\u53CC\u94FE\u5173\u7CFB",
    scanVaultRunning: "\u626B\u63CF\u4E2D...",
    scanVaultComplete: "\u626B\u63CF\u5B8C\u6210\uFF0C\u5DF2\u8865\u5145 {n} \u4E2A\u53CC\u94FE",
    scanVaultNoLinks: "\u626B\u63CF\u5B8C\u6210\uFF0C\u672A\u53D1\u73B0\u53EF\u8865\u5145\u7684\u53CC\u94FE",
    modeSection: "\u5DE5\u4F5C\u6A21\u5F0F",
    modeDesc: "\u89C4\u5219\u6A21\u5F0F\uFF1A\u7EAF\u5173\u952E\u8BCD\u5339\u914D\uFF0C\u65E0\u9700 API\n\u6DF7\u5408\u6A21\u5F0F\uFF1A\u89C4\u5219+AI\u8F85\u52A9\u5224\u65AD\uFF08\u63A8\u8350\uFF09\nAI\u589E\u5F3A\uFF1A\u5168\u529F\u80FD\u8BED\u4E49\u5206\u6790\uFF0C\u9700 API Key",
    behaviorSection: "\u884C\u4E3A\u9009\u9879",
    autoLink: "\u4FDD\u5B58\u65F6\u81EA\u52A8\u751F\u6210\u53CC\u94FE",
    autoLinkOutOnly: "\u4EC5\u751F\u6210\u5916\u94FE\uFF08links-out\uFF09",
    autoLinkInOnly: "\u4EC5\u751F\u6210\u53CD\u94FE\uFF08links-in\uFF09",
    checkSimilar: "\u521B\u5EFA\u524D\u68C0\u67E5\u76F8\u4F3C\u7B14\u8BB0",
    similarThreshold: "\u76F8\u4F3C\u5EA6\u9608\u503C",
    templaterOnCreate: "\u65B0\u5EFA\u65F6\u89E6\u53D1 Templater",
    templaterOnUpdate: "\u66F4\u65B0\u65F6\u89E6\u53D1 Templater",
    templaterName: "Templater \u6A21\u677F\u540D",
    previewBeforeSave: "\u4FDD\u5B58\u524D\u663E\u793A\u9884\u89C8",
    previewAutoExpand: "\u9884\u89C8\u65F6\u81EA\u52A8\u5C55\u5F00",
    openAfterCreate: "\u4FDD\u5B58\u540E\u81EA\u52A8\u6253\u5F00\u7B14\u8BB0",
    monitorSection: "\u76D1\u542C\u6A21\u5F0F",
    monitorEnabled: "\u5F00\u542F\u526A\u8D34\u677F\u76D1\u542C",
    monitorDelay: "\u76D1\u542C\u89E6\u53D1\u5EF6\u8FDF\uFF08\u79D2\uFF09",
    monitorNotify: "\u76D1\u542C\u65F6\u663E\u793A\u901A\u77E5",
    shortcutSection: "\u5FEB\u6377\u952E",
    shortcutAnalyze: "\u667A\u80FD\u5206\u6790",
    shortcutCreate: "\u5FEB\u901F\u521B\u5EFA",
    shortcutPanel: "\u6253\u5F00\u9762\u677F",
    shortcutDashboard: "\u6253\u5F00\u4EEA\u8868\u76D8",
    shortcutMonitor: "\u5168\u5C40\u76D1\u542C",
    shortcutPreset: "\u5FEB\u6377\u952E\u65B9\u6848",
    shortcutApplyPreset: "\u5E94\u7528\u65B9\u6848",
    shortcutCheckAll: "\u68C0\u6D4B\u5168\u90E8",
    shortcutNoConflict: "\u65E0\u51B2\u7A81",
    shortcutConflictWin: "\u4E0E\u7CFB\u7EDF\u51B2\u7A81",
    shortcutConflictObsidian: "\u4E0E Obsidian \u51B2\u7A81",
    shortcutConflictBoth: "\u51B2\u7A81\uFF08\u7CFB\u7EDF + Obsidian\uFF09",
    shortcutCheckTip: "\u68C0\u6D4B\u5355\u4E2A\u5FEB\u6377\u952E\u662F\u5426\u4E0E\u7CFB\u7EDF\u6216 Obsidian \u5DF2\u6709\u547D\u4EE4\u51B2\u7A81",
    shortcutHelp: "\u7ED1\u5B9A\u6559\u7A0B",
    clickToEdit: "\u70B9\u51FB\u7F16\u8F91",
    ruleSection: "\u89C4\u5219\u7F16\u8F91\u5668",
    ruleEditor: "\u89C4\u5219\u7F16\u8F91\u5668",
    ruleExport: "\u5BFC\u51FA\u89C4\u5219",
    ruleImport: "\u5BFC\u5165\u89C4\u5219",
    ruleReset: "\u6062\u590D\u9ED8\u8BA4",
    templateSection: "\u6A21\u677F\u7F16\u8F91\u5668",
    templateEditor: "\u6A21\u677F\u7F16\u8F91\u5668",
    fieldFrontmatter: "Frontmatter \u6A21\u677F",
    fieldHeader: "\u6B63\u6587\u5934\u90E8",
    fieldFooter: "\u6B63\u6587\u5C3E\u90E8",
    fieldAppendSeparator: "\u8FFD\u52A0\u5206\u9694\u7B26",
    livePreview: "\u5B9E\u65F6\u9884\u89C8",
    notePropertySection: "\u7B14\u8BB0\u5C5E\u6027",
    notePropertyDesc: "\u5F00\u542F\u7684\u5C5E\u6027\u4F1A\u81EA\u52A8\u6839\u636E\u5185\u5BB9\u751F\u6210\u5230\u7B14\u8BB0\u4E2D\uFF0C\u5E26 AI \u6807\u8BB0\u7684\u9700 AI \u6A21\u5F0F",
    ruleModeFallback: "AI \u4E0D\u53EF\u7528\u65F6\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F",
    vaultScanEnabled: "\u65B0\u7B14\u8BB0\u81EA\u52A8\u4E0E vault \u5DF2\u6709\u7B14\u8BB0\u751F\u6210\u53CC\u94FE",
    i18nSection: "\u8BED\u8A00",
    language: "\u754C\u9762\u8BED\u8A00",
    languageDesc: "\u5207\u6362\u63D2\u4EF6\u754C\u9762\u8BED\u8A00",
    panelSizeSection: "\u9762\u677F\u5927\u5C0F",
    panelWidth: "\u9762\u677F\u5BBD\u5EA6",
    panelHeight: "\u9762\u677F\u9AD8\u5EA6",
    panelMinWidth: "\u6700\u5C0F\u5BBD\u5EA6",
    panelMinHeight: "\u6700\u5C0F\u9AD8\u5EA6",
    panelSizeDesc: "\u8BBE\u7F6E NoteAlchemy \u9762\u677F\u7684\u9ED8\u8BA4\u5927\u5C0F\uFF0C\u5355\u4F4D\uFF1A\u50CF\u7D20\uFF08px\uFF09",
    aboutSection: "\u5173\u4E8E",
    version: "\u7248\u672C",
    github: "GitHub",
    tutorial: "\u89C4\u5219\u6559\u7A0B",
    // Dashboard
    dashboardTitle: "\u7B14\u8BB0\u7EDF\u8BA1",
    totalNotes: "\u603B\u7B14\u8BB0\u6570",
    totalTags: "\u603B\u6807\u7B7E\u6570",
    thisMonth: "\u672C\u6708\u65B0\u589E",
    tagDist: "\u6807\u7B7E\u5206\u5E03",
    monthlyTrend: "\u6708\u4EFD\u8D8B\u52BF",
    recentNotes: "\u6700\u8FD1\u7B14\u8BB0",
    scanVault: "\u626B\u63CF vault \u8865\u5145\u53CC\u94FE",
    scanComplete: "vault \u626B\u63CF\u5B8C\u6210\uFF0C\u65B0\u589E {n} \u6761\u53CC\u94FE",
    // Rule editor
    topicName: "\u8BDD\u9898\u540D\u79F0",
    topicKeywords: "\u5173\u952E\u8BCD\uFF08\u82F1\u6587\u9017\u53F7\u5206\u9694\uFF09",
    topicFolder: "\u5B58\u653E\u6587\u4EF6\u5939",
    topicColor: "\u8BDD\u9898\u989C\u8272",
    addTopic: "+ \u65B0\u589E\u8BDD\u9898",
    deleteTopic: "",
    topicPreset: "\u8D85\u7EA7\u89C4\u5219\uFF08\u5185\u7F6E\uFF09",
    academicPreset: "\u5B66\u672F\u7B14\u8BB0\u89C4\u5219",
    workPreset: "\u5DE5\u4F5C\u77E5\u8BC6\u5E93\u89C4\u5219",
    // Error messages
    errNoAPIKey: "\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API Key",
    errAPIRequest: "API \u8BF7\u6C42\u5931\u8D25\uFF1A{msg}",
    errParse: "\u5185\u5BB9\u89E3\u6790\u5931\u8D25",
    errSave: "\u7B14\u8BB0\u4FDD\u5B58\u5931\u8D25\uFF1A{msg}",
    errTemplater: "Templater \u89E6\u53D1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6A21\u677F\u540D\u79F0",
    // Success messages
    succSave: "\u5DF2\u4FDD\u5B58 {n} \u7BC7\u7B14\u8BB0",
    succCopied: "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F",
    succImported: "\u89C4\u5219\u5BFC\u5165\u6210\u529F",
    succReset: "\u5DF2\u6062\u590D\u9ED8\u8BA4\u89C4\u5219",
    usageTitle: "\u4F7F\u7528\u8BF4\u660E",
    usageSteps: [
      "\u2460 \u6253\u5F00 NoteAlchemy \u9762\u677F\uFF08Ctrl+Shift+V\uFF09",
      "\u2461 \u7C98\u8D34 AI \u5BF9\u8BDD\u5185\u5BB9\uFF0C\u652F\u6301\u591A\u6BB5\u5BF9\u8BDD",
      "\u2462 \u9009\u62E9\u5DE5\u4F5C\u6A21\u5F0F\uFF1A\u89C4\u5219 / \u6DF7\u5408 / AI\u589E\u5F3A",
      "\u2463 \u70B9\u51FB\u300C\u667A\u80FD\u5206\u6790\u300D\u6216\u6309 Ctrl+Shift+A",
      "\u2464 \u67E5\u770B\u5206\u6790\u7ED3\u679C\uFF0C\u70B9\u51FB\u5361\u7247\u53F3\u4E0A\u89D2\u64CD\u4F5C\u6309\u94AE",
      "\u2465 \u786E\u8BA4\u540E\u70B9\u51FB\u300C\u4FDD\u5B58\u5168\u90E8\u300D",
      "\u2466 \u53EF\u9009\uFF1A\u6309 Ctrl+Shift+D \u6253\u5F00\u4EEA\u8868\u76D8\u67E5\u770B\u7EDF\u8BA1",
      "\u2467 \u53EF\u9009\uFF1A\u6309 Ctrl+Shift+L \u5F00\u542F\u526A\u8D34\u677F\u76D1\u542C\u6A21\u5F0F"
    ],
    // Smart suggestions
    autoDetect: "\u81EA\u52A8\u5224\u65AD",
    ruleFallback: "\uFF08\u89C4\u5219\u515C\u5E95\uFF09",
    aiEnhanced: "\uFF08AI\u589E\u5F3A\uFF09",
    // Action buttons
    create: "\u521B\u5EFA",
    append: "\u8FFD\u52A0",
    merge: "\u5408\u5E76",
    ignore: "\u5FFD\u7565",
    cancel: "\u53D6\u6D88",
    confirm: "\u786E\u8BA4",
    // Rule editor specific
    ruleTutorialTitle: "\u{1F4D6} \u89C4\u5219\u7F16\u8F91\u5668\u6559\u7A0B",
    ruleTutorialContent: `## \u4EC0\u4E48\u662F\u89C4\u5219\uFF1F

\u89C4\u5219\u544A\u8BC9 NoteAlchemy \u5982\u4F55\u7406\u89E3\u548C\u5206\u7C7B\u4F60\u7C98\u8D34\u7684 AI \u5BF9\u8BDD\u5185\u5BB9\u3002

## \u89C4\u5219\u7531\u4E09\u90E8\u5206\u7EC4\u6210

### 1. \u8BDD\u9898\uFF08Topics\uFF09
\u6BCF\u4E2A\u8BDD\u9898\u5305\u542B\uFF1A
- **\u8BDD\u9898\u540D\u79F0**\uFF1A\u5982"Python"\u3001"\u7F51\u7EDC\u8FD0\u7EF4"
- **\u5173\u952E\u8BCD**\uFF1A\u8BC6\u522B\u5185\u5BB9\u5C5E\u4E8E\u8BE5\u8BDD\u9898\u7684\u5173\u952E\u8BCD\u5217\u8868
- **\u5B58\u653E\u6587\u4EF6\u5939**\uFF1A\u5C5E\u4E8E\u8BE5\u8BDD\u9898\u7684\u7B14\u8BB0\u5B58\u5230\u54EA\u91CC
- **\u6A21\u677F\u7C7B\u578B**\uFF1Atechnical\uFF08\u6280\u672F\uFF09/ general\uFF08\u901A\u7528\uFF09

### 2. \u89E3\u6790\u7B56\u7565\uFF08Parsing\uFF09
- **splitPattern**\uFF1A\u5982\u4F55\u628A\u4E00\u6BB5\u5BF9\u8BDD\u62C6\u6210\u591A\u4E2A\u77E5\u8BC6\u70B9\uFF08\u9ED8\u8BA4\u6309\u7A7A\u884C\u62C6\u5206\uFF09
- **minChunkLength**\uFF1A\u6BCF\u4E2A\u77E5\u8BC6\u70B9\u6700\u5C11\u591A\u5C11\u5B57\u7B26
- **maxChunks**\uFF1A\u6700\u591A\u62C6\u6210\u591A\u5C11\u7BC7\u7B14\u8BB0

### 3. \u53CC\u94FE\u7B56\u7565\uFF08Links\uFF09
- **tagMatch**\uFF1A\u6807\u7B7E\u76F8\u540C\u65F6\u81EA\u52A8\u751F\u6210\u53CC\u94FE
- **keywordOverlap**\uFF1A\u5173\u952E\u8BCD\u91CD\u53E0\u8D85\u8FC7\u591A\u5C11\u65F6\u751F\u6210\u53CC\u94FE\uFF080-1\uFF09
- **maxLinksPerNote**\uFF1A\u6BCF\u7BC7\u7B14\u8BB0\u6700\u591A\u591A\u5C11\u6761\u81EA\u52A8\u53CC\u94FE

## \u5982\u4F55\u6DFB\u52A0\u81EA\u5B9A\u4E49\u8BDD\u9898\uFF1F

\u793A\u4F8B\uFF1A\u6DFB\u52A0"\u6444\u5F71"\u8BDD\u9898

{
  "\u6444\u5F71": {
    "keywords": ["\u5149\u5708", "\u5FEB\u95E8", "ISO", "\u6784\u56FE", "\u7126\u8DDD", "\u66DD\u5149"],
    "folder": "\u5174\u8DA3/\u6444\u5F71",
    "template": "general",
    "color": "#FF8B00"
  }
}

## \u89C4\u5219\u5BFC\u51FA/\u5BFC\u5165

- \u70B9\u51FB\u300C\u5BFC\u51FA\u89C4\u5219\u300D\u53EF\u4EE5\u628A\u5F53\u524D\u89C4\u5219\u590D\u5236\u4E3A JSON
- \u70B9\u51FB\u300C\u5BFC\u5165\u89C4\u5219\u300D\u53EF\u4EE5\u4ECE\u526A\u8D34\u677F\u7C98\u8D34 JSON \u89C4\u5219
- \u5BFC\u51FA\u7684\u89C4\u5219\u6587\u4EF6\u53EF\u4EE5\u5206\u4EAB\u7ED9\u5176\u4ED6\u7528\u6237`
  },
  en: {
    pluginName: "NoteAlchemy",
    panelTitle: "NoteAlchemy \xB7 Smart Alchemy",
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
      "\u2460 Open NoteAlchemy panel (Ctrl+Shift+V)",
      "\u2461 Paste AI conversation content",
      "\u2462 Choose work mode: Rule / Hybrid / AI Enhanced",
      "\u2463 Click 'Smart Analyze' or press Ctrl+Shift+A",
      "\u2464 Review analysis results, use action buttons",
      "\u2465 Click 'Save All' to confirm",
      "\u2466 Optional: Ctrl+Shift+D to open dashboard",
      "\u2467 Optional: Ctrl+Shift+L to enable clipboard monitor"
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
    ruleTutorialTitle: "\u{1F4D6} Rule Editor Tutorial",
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
- Export to share with other users`
  }
};
var NoteAlchemyPlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.ribbonIcon = null;
    this.monitorInterval = null;
    this._activeModal = null;
    this.lastClipboard = "";
  }
  onload() {
    return __async(this, null, function* () {
      yield this.loadSettings();
      this.addCommand({
        id: "open-panel",
        name: "Open NoteAlchemy Panel",
        callback: () => this.openPanel()
      });
      this.addCommand({
        id: "smart-analyze",
        name: "Smart Analyze from Clipboard",
        callback: () => this.analyzeFromClipboard()
      });
      this.addCommand({
        id: "open-dashboard",
        name: "Open Statistics Dashboard",
        callback: () => this.openDashboard()
      });
      this.addCommand({
        id: "open-settings",
        name: "Open Settings",
        callback: () => this.openSettings()
      });
      this.addCommand({
        id: "scan-vault",
        name: "Scan Vault for Bi-links",
        callback: () => this.scanVaultForLinks()
      });
      this.addSettingTab(new NoteAlchemySettingTab(this.app, this));
      this.ribbonIcon = this.addRibbonIcon("beaker", "NoteAlchemy", () => {
        this.openPanel();
      });
      this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
        if (!(file instanceof import_obsidian.TFile) || !file.path.endsWith(".md"))
          return;
        const lang = this.settings.language === "zh";
        menu.addItem((item) => {
          item.setTitle(lang ? "\u7528 NoteAlchemy \u5206\u6790\u6B64\u7B14\u8BB0" : "Analyze with NoteAlchemy").setIcon("beaker").onClick(() => __async(this, null, function* () {
            try {
              const content = yield this.app.vault.read(file);
              yield this.analyzeExistingNote(file.path, content);
            } catch (err) {
              new import_obsidian.Notice(`${lang ? "\u8BFB\u53D6\u5931\u8D25\uFF1A" : "Read failed: "}${err.message}`);
            }
          }));
        });
      }));
      this.startMonitor();
      console.log("[NoteAlchemy] v4.0.0 loaded");
    });
  }
  onunload() {
    this.stopMonitor();
    console.log("[NoteAlchemy] unloaded");
  }
  loadSettings() {
    return __async(this, null, function* () {
      const loaded = yield this.loadData();
      this.settings = Object.assign({}, DEFAULT_SETTINGS(), loaded);
      if (!this.settings.noteProperties || this.settings.noteProperties.length === 0) {
        this.settings.noteProperties = getNoteProperties(this.settings.language);
      } else {
        const translatedProps = getNoteProperties(this.settings.language);
        this.settings.noteProperties = this.settings.noteProperties.map((savedProp, idx) => {
          const translated = translatedProps.find((t) => t.field === savedProp.field);
          if (translated) {
            return __spreadProps(__spreadValues({}, savedProp), { label: translated.label });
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
    });
  }
  saveSettings() {
    return __async(this, null, function* () {
      yield this.saveData(this.settings);
    });
  }
  // ============================================================
  // 翻译
  // ============================================================
  t(key) {
    return T[this.settings.language][key];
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
  handleOutsideClick(e) {
    if (this.panelEl && !this.panelEl.contains(e.target)) {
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
  runAnalysis(content) {
    return __async(this, null, function* () {
      if (!content.trim())
        return [];
      if (this.settings.workMode === "ai" && !this.settings.apiKey)
        return [];
      try {
        if (this.settings.workMode === "rule") {
          return yield this.ruleAnalysis(content);
        } else if (this.settings.workMode === "hybrid") {
          return this.settings.apiKey ? yield this.hybridAnalysis(content) : yield this.ruleAnalysis(content);
        } else {
          return yield this.aiAnalysis(content);
        }
      } catch (err) {
        new import_obsidian.Notice(`${this.t("errParse")}: ${err.message}`);
        return [];
      }
    });
  }
  // ── 规则分析 ──────────────────────────────────────────────
  ruleAnalysis(content) {
    return __async(this, null, function* () {
      var _a;
      const cfg = this.settings.ruleConfig;
      const parts = content.split(cfg.parsing.splitPattern).filter(
        (p) => p.trim().length >= cfg.parsing.minChunkLength
      ).slice(0, cfg.parsing.maxChunks);
      const chunks = [];
      let id = 1;
      for (const part of parts) {
        const text = part.trim();
        const matchedTopics = this.matchTopics(text);
        if (matchedTopics.length === 0) {
          matchedTopics.push({
            name: "\u901A\u7528",
            folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u5176\u4ED6",
            color: "#888"
          });
        }
        for (const topic of matchedTopics) {
          const title = this.extractTitle(text);
          const keywords = this.extractKeywords(text, topic.name);
          const folder = this.settings.folderMapping[topic.name] || topic.folder;
          const candidates = yield this.findSimilarNotes(text, keywords);
          const action = candidates.length > 0 && candidates[0].similarity > this.settings.similarityThreshold ? "append" : "create";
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
            actionReason: action === "create" ? this.settings.language === "zh" ? "\u5185\u5BB9\u72EC\u7ACB\uFF0C\u65E0\u76F8\u4F3C\u7B14\u8BB0" : "Content is independent, no similar notes" : this.settings.language === "zh" ? `\u4E0E\u300C${candidates[0].path}\u300D\u76F8\u4F3C\u5EA6${Math.round(candidates[0].similarity * 100)}%\uFF0C\u5EFA\u8BAE\u8FFD\u52A0` : `Similar to "${candidates[0].path}" (${Math.round(candidates[0].similarity * 100)}%), recommend append`,
            confidence: action === "create" ? 0.85 : candidates[0].similarity,
            candidates,
            targetFolder: folder,
            targetPath: `${folder}/${title}.md`,
            template: ((_a = cfg.topics[topic.name]) == null ? void 0 : _a.template) || "technical",
            newFrontmatter: this.buildFrontmatter(title, [topic.name], text.slice(0, 150), topic.name),
            newBody: this.buildBody(title, text, [topic.name]),
            autoLinks: []
          });
        }
      }
      if (this.settings.autoLinkOnSave) {
        yield this.enrichAutoLinks(chunks);
      }
      return chunks;
    });
  }
  // ── 混合分析 ──────────────────────────────────────────────
  hybridAnalysis(content) {
    return __async(this, null, function* () {
      const preChunks = yield this.ruleAnalysis(content);
      const aiImproved = yield this.aiRefineChunks(preChunks);
      return aiImproved;
    });
  }
  // ── AI 分析 ───────────────────────────────────────────────
  aiAnalysis(content) {
    return __async(this, null, function* () {
      const cfg = this.settings.ruleConfig;
      const parts = content.split(cfg.parsing.splitPattern).filter(
        (p) => p.trim().length >= cfg.parsing.minChunkLength
      ).slice(0, cfg.parsing.maxChunks);
      const prompt = this.buildAnalysisPrompt(parts);
      const response = yield this.callAI(prompt);
      return this.parseAIResponse(response, parts);
    });
  }
  // ── AI 辅助优化 chunks ─────────────────────────────────────
  aiRefineChunks(chunks) {
    return __async(this, null, function* () {
      if (!this.settings.apiKey || chunks.length === 0)
        return chunks;
      try {
        const prompt = `\u4F60\u662F\u4E00\u4E2A\u77E5\u8BC6\u6574\u7406\u52A9\u624B\u3002\u4EE5\u4E0B\u662F\u4ECE AI \u5BF9\u8BDD\u4E2D\u63D0\u53D6\u7684\u77E5\u8BC6\u6A21\u5757\uFF0C\u8BF7\u4F18\u5316\u6BCF\u4E2A\u6A21\u5757\u7684\u6807\u9898\u3001\u6458\u8981\u548C\u63A8\u8350\u64CD\u4F5C\u3002

\u8F93\u5165\u6A21\u5757\u5217\u8868\uFF1A
${chunks.map((c, i) => `[${i + 1}] \u6807\u9898:${c.title} \u5185\u5BB9\u6458\u8981:${c.summary} \u63A8\u8350:${c.action}`).join("\n")}

\u8BF7\u4EE5 JSON \u6570\u7EC4\u8F93\u51FA\uFF0C\u683C\u5F0F\uFF1A
[{"id":"chunk_N","title":"\u4F18\u5316\u540E\u7684\u6807\u9898","summary":"100\u5B57\u4EE5\u5185\u7684\u6458\u8981","action":"create|append|merge|ignore","reason":"\u63A8\u8350\u7406\u7531","confidence":0.0-1.0}]

\u53EA\u8F93\u51FA JSON\uFF0C\u4E0D\u8981\u5176\u4ED6\u5185\u5BB9\u3002`;
        const response = yield this.callAI(prompt);
        const improved = JSON.parse(response.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim());
        return chunks.map((c) => {
          const imp = improved.find((i) => i.id === c.id);
          if (imp) {
            return __spreadProps(__spreadValues({}, c), {
              title: imp.title || c.title,
              summary: imp.summary || c.summary,
              action: imp.action || c.action,
              actionReason: imp.reason || c.actionReason,
              confidence: imp.confidence || c.confidence
            });
          }
          return c;
        });
      } catch (e) {
        return chunks;
      }
    });
  }
  // ── AI 改进笔记 ─────────────────────────────────────────────
  /**
   * AI 分析笔记并生成改进建议（不直接修改）
   */
  aiAnalyzeSuggestions(filePath, content) {
    return __async(this, null, function* () {
      var _a;
      const lang = this.settings.language === "zh";
      const title = ((_a = filePath.split("/").pop()) == null ? void 0 : _a.replace(".md", "")) || "\u672A\u547D\u540D";
      const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      const frontmatter = frontmatterMatch ? frontmatterMatch[1] : "";
      const body = frontmatterMatch ? frontmatterMatch[2] : content;
      const prompt = this.buildSuggestionPrompt(title, body, lang);
      try {
        const response = yield this.callAI(prompt);
        const parsed = this.parseSuggestionResponse(response, lang);
        return {
          id: "improve_" + Date.now(),
          content: body,
          // 原始正文内容
          title,
          primaryTopic: parsed.topic || "\u901A\u7528",
          secondaryTopics: [],
          keywords: [],
          summary: parsed.summary,
          knowledgeLevel: "unknown",
          importance: 3,
          relatedConcepts: [],
          questions: [],
          action: "improve",
          actionReason: lang ? "\u5206\u6790\u7B14\u8BB0\u5E76\u63D0\u4F9B\u6539\u8FDB\u5EFA\u8BAE" : "Analyze note and provide improvement suggestions",
          confidence: 0.95,
          candidates: [],
          targetFolder: filePath.includes("/") ? filePath.split("/").slice(0, -1).join("/") : "",
          targetPath: filePath,
          template: "technical",
          newFrontmatter: {},
          newBody: body,
          // 原始正文，暂不修改
          autoLinks: [],
          originalPath: filePath,
          improveMeta: parsed.meta,
          suggestions: parsed.suggestions
        };
      } catch (err) {
        throw new Error(`${lang ? "AI \u5206\u6790\u5931\u8D25\uFF1A" : "AI analysis failed: "}${err.message}`);
      }
    });
  }
  /**
   * 构建 AI 生成改进建议的 prompt（不直接修改）
   */
  buildSuggestionPrompt(title, body, lang) {
    const sysLang = lang ? "zh" : "en";
    const prompts = {
      zh: `\u4F60\u662F\u4E13\u4E1A\u7684\u6280\u672F\u6587\u6863\u5BA1\u67E5\u52A9\u624B\u3002\u8BF7\u4ED4\u7EC6\u5206\u6790\u4EE5\u4E0B\u7B14\u8BB0\uFF0C\u627E\u51FA\u9700\u8981\u6539\u8FDB\u7684\u5730\u65B9\uFF0C\u751F\u6210**\u9010\u6761\u6539\u8FDB\u5EFA\u8BAE**\u4F9B\u7528\u6237\u51B3\u5B9A\u662F\u5426\u91C7\u7EB3\u3002

## \u539F\u59CB\u7B14\u8BB0
\u6807\u9898\uFF1A${title}
\u5185\u5BB9\uFF1A
${body}

## \u5206\u6790\u8981\u6C42\uFF1A
1. **\u5185\u5BB9\u68C0\u67E5**\uFF1A\u68C0\u67E5\u662F\u5426\u5B58\u5728\u9519\u8BEF\u3001\u9057\u6F0F\u6216\u4E0D\u51C6\u786E\u7684\u5730\u65B9
2. **\u8865\u5145\u5EFA\u8BAE**\uFF1A\u5EFA\u8BAE\u8865\u5145\u54EA\u4E9B\u7F3A\u5931\u7684\u91CD\u8981\u4FE1\u606F
3. **\u8B66\u544A\u5EFA\u8BAE**\uFF1A\u5EFA\u8BAE\u5728\u54EA\u4E9B\u5730\u65B9\u6DFB\u52A0\u8B66\u544A\u6216\u63D0\u793A
4. **\u6DA6\u8272\u5EFA\u8BAE**\uFF1A\u5EFA\u8BAE\u6DA6\u8272\u54EA\u4E9B\u8868\u8FBE\u4E0D\u591F\u6E05\u6670\u7684\u5730\u65B9
5. **\u683C\u5F0F\u5EFA\u8BAE**\uFF1A\u5EFA\u8BAE\u6539\u8FDB\u54EA\u4E9B\u683C\u5F0F\u95EE\u9898

## \u26A0\uFE0F \u91CD\u8981\u7EA6\u675F\uFF08\u5FC5\u987B\u4E25\u683C\u9075\u5B88\uFF09\uFF1A
1. **\u53EA\u8F93\u51FA\u6700\u7EC8\u4FEE\u6539\u7ED3\u679C**\uFF1A
   - "suggested" \u5B57\u6BB5\u53EA\u5305\u542B\u4FEE\u6539\u540E\u7684\u6700\u7EC8\u5185\u5BB9
   - \u4E0D\u8981\u5305\u542B\u4EFB\u4F55\u5206\u6790\u63A8\u7406\u8FC7\u7A0B
   - \u4E0D\u8981\u5305\u542B "\u2192"\u3001"\u5E94\u8BE5\u6539\u4E3A"\u3001"\u662F\u5426\u9700\u8981"\u3001"\u5EFA\u8BAE" \u7B49\u63A8\u7406\u7B26\u53F7\u6216\u6587\u5B57
   - \u4E0D\u8981\u5305\u542B\u95EE\u53F7\u3001\u7701\u7565\u53F7\u7B49\u4E0D\u786E\u5B9A\u6027\u7684\u8868\u8FBE

2. **original \u548C suggested \u7684\u8981\u6C42**\uFF1A
   - "original" \u5FC5\u987B\u662F\u539F\u6587\u7684\u7CBE\u786E\u590D\u5236\uFF08\u9664\u5FC5\u8981\u7684\u7A7A\u767D\u8C03\u6574\u5916\uFF09
   - "suggested" \u5FC5\u987B\u662F\u53EF\u76F4\u63A5\u66FF\u6362\u539F\u6587\u7684\u6700\u7EC8\u5185\u5BB9

3. **\u793A\u4F8B\u683C\u5F0F**\uFF08\u274C \u9519\u8BEF vs \u2705 \u6B63\u786E\uFF09\uFF1A
   - \u274C suggested: "## \u2463 LSU \u62A5\u6587 \u2192 ## LSU \u62A5\u6587\uFF08Type 4\uFF09"
   - \u2705 suggested: "## LSU \u62A5\u6587\uFF08Link State Update\uFF0CType 4\uFF09"

   - \u274C suggested: "\u662F\u5426\u5E94\u8BE5\u5728 Hello \u95F4\u9694\u540E\u6DFB\u52A0 Dead \u95F4\u9694\u8BF4\u660E..."
   - \u2705 suggested: "> [!tip] Dead \u95F4\u9694\u901A\u5E38\u4E3A Hello \u95F4\u9694\u7684 4 \u500D"

   - \u274C suggested: "## \u2463 LSU...\u6B64\u5904\u53EF\u80FD\u6709\u9519\u8BEF\uFF0C\u5B9E\u9645 LSU \u662F Type 4\uFF1F"
   - \u2705 suggested: "## \u2463 LSU \u62A5\u6587\uFF08Link State Update\uFF0CType 4\uFF09"

## \u8F93\u51FA\u683C\u5F0F\uFF08\u4E25\u683C\u9075\u5FAA JSON\uFF09\uFF1A
{
  "topic": "\u4E3B\u9898\u5206\u7C7B",
  "summary": "\u672C\u6B21\u5206\u6790\u7684\u6574\u4F53\u6458\u8981\uFF0850\u5B57\u4EE5\u5185\uFF09",
  "suggestions": [
    {
      "type": "correction|tip|warning|addition|polish|format",
      "title": "\u5EFA\u8BAE\u6807\u9898\uFF08\u7B80\u6D01\u660E\u4E86\uFF09",
      "original": "\u539F\u6587\u5185\u5BB9\uFF08\u7CBE\u786E\u590D\u5236\uFF0C\u8981\u4FEE\u6539\u7684\u90E8\u5206\uFF0C\u5C3D\u91CF\u5B8C\u6574\uFF09",
      "suggested": "\u5EFA\u8BAE\u4FEE\u6539\u540E\u7684\u6700\u7EC8\u5185\u5BB9\uFF08\u53EF\u76F4\u63A5\u66FF\u6362\u7684\u5B8C\u6574\u6BB5\u843D/\u8868\u683C/Markdown\uFF09",
      "reason": "\u4FEE\u6539\u7406\u7531\uFF08\u7B80\u8981\u8BF4\u660E\u4E3A\u4EC0\u4E48\u8FD9\u6837\u6539\uFF09",
      "location": "\u5728\u539F\u6587\u4E2D\u7684\u4F4D\u7F6E\u63CF\u8FF0\uFF0C\u5982'\u2461 DD\u62A5\u6587\u5173\u952E\u5B57\u6BB5\u8868\u683C\u4E2D\u7684MTU\u8BF4\u660E'"
    }
  ],
  "meta": {
    "warnings": ["\u53D1\u73B0\u7684\u8B66\u544A1", "\u53D1\u73B0\u7684\u8B66\u544A2"],
    "tips": ["\u53D1\u73B0\u7684\u53EF\u6DFB\u52A0\u63D0\u793A1", "\u53D1\u73B0\u7684\u53EF\u6DFB\u52A0\u63D0\u793A2"]
  }
}

\u8BF7\u6700\u591A\u751F\u6210 8 \u6761\u6700\u503C\u5F97\u7684\u5EFA\u8BAE\u3002\u53EA\u8F93\u51FA JSON\uFF0C\u4E0D\u8981\u5176\u4ED6\u5185\u5BB9\u3002`,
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

Generate at most 8 most valuable suggestions. Output JSON only, nothing else.`
    };
    return prompts[sysLang];
  }
  /**
   * 解析 AI 返回的建议
   */
  parseSuggestionResponse(response, lang) {
    var _a, _b;
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          topic: parsed.topic || "\u901A\u7528",
          summary: parsed.summary || (lang ? "\u5206\u6790\u5B8C\u6210" : "Analysis complete"),
          suggestions: (parsed.suggestions || []).map((s, idx) => ({
            id: `suggestion_${idx + 1}`,
            type: s.type || "tip",
            title: s.title || "",
            original: s.original || "",
            suggested: s.suggested || "",
            reason: s.reason || "",
            location: s.location || "",
            accepted: void 0
          })),
          meta: {
            warnings: ((_a = parsed.meta) == null ? void 0 : _a.warnings) || [],
            tips: ((_b = parsed.meta) == null ? void 0 : _b.tips) || []
          }
        };
      }
    } catch (e) {
    }
    return {
      topic: "\u901A\u7528",
      summary: lang ? "\u5206\u6790\u5B8C\u6210\uFF0C\u672A\u53D1\u73B0\u95EE\u9898" : "Analysis complete, no issues found",
      suggestions: [],
      meta: { warnings: [], tips: [] }
    };
  }
  // ── AI 调用 ────────────────────────────────────────────────
  // 友好的 API 错误提示
  friendlyError(status, errBody) {
    var _a;
    const lang = this.settings.language === "zh";
    const errMap = {
      401: { zh: "API Key \u65E0\u6548\u6216\u5DF2\u8FC7\u671F", en: "Invalid or expired API Key" },
      403: { zh: "API Key \u6743\u9650\u4E0D\u8DB3", en: "API Key permission denied" },
      429: { zh: "\u8BF7\u6C42\u9891\u7387\u8D85\u9650\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5", en: "Rate limit exceeded, please try again later" },
      500: { zh: "AI \u670D\u52A1\u7AEF\u5185\u90E8\u9519\u8BEF", en: "AI service internal error" },
      503: { zh: "AI \u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528", en: "AI service temporarily unavailable" }
    };
    if (errMap[status])
      return errMap[status][lang];
    try {
      const json = JSON.parse(errBody);
      if ((_a = json.error) == null ? void 0 : _a.message)
        return json.error.message;
      if (json.message)
        return json.message;
    } catch (e) {
    }
    return errBody.slice(0, 100);
  }
  // ── 快捷键冲突检测 ──────────────────────────────────────────
  /**
   * 标准化快捷键字符串（统一大小写和顺序）
   * 例如: "ctrl+shift+a" → "Ctrl+Shift+A"
   */
  normalizeHotkey(raw) {
    return raw.trim().split(/\s*\+\s*/).map((k) => {
      var _a;
      const lower = k.toLowerCase();
      const map = {
        ctrl: "Ctrl",
        control: "Ctrl",
        shift: "Shift",
        alt: "Alt",
        option: "Alt",
        win: "Win",
        meta: "Win",
        command: "Ctrl"
      };
      return (_a = map[lower]) != null ? _a : k.charAt(0).toUpperCase() + k.slice(1).toLowerCase();
    }).join("+");
  }
  /**
   * 检测快捷键是否与 Windows 系统保留快捷键冲突
   */
  isWindowsReserved(hotkey) {
    const normalized = this.normalizeHotkey(hotkey);
    return WINDOWS_RESERVED.some((r) => this.normalizeHotkey(r) === normalized);
  }
  /**
   * 检测快捷键是否与 Obsidian 已有命令冲突
   */
  isObsidianConflict(hotkey) {
    var _a, _b;
    if (!hotkey.trim())
      return { conflict: false };
    try {
      const normalized = this.normalizeHotkey(hotkey);
      const hm = this.app.hotkeyManager;
      if (!hm || !hm.customKeys)
        return { conflict: false };
      for (const [cmdId, binding] of Object.entries(hm.customKeys)) {
        if (!binding || !binding.keys)
          continue;
        for (const b of binding.keys) {
          if (!b || !b.key)
            continue;
          const bKey = (_a = b.key.display) != null ? _a : "";
          if (this.normalizeHotkey(bKey) === normalized) {
            const cmd = this.app.commands.commands[cmdId];
            return { conflict: true, commandName: (_b = cmd == null ? void 0 : cmd.name) != null ? _b : cmdId };
          }
        }
      }
    } catch (e) {
    }
    return { conflict: false };
  }
  /**
   * 检测单个快捷键冲突状态，返回 i18n 键名
   */
  checkHotkeyConflictStatus(hotkey) {
    if (!hotkey.trim())
      return { statusKey: "shortcutNoConflict" };
    const win = this.isWindowsReserved(hotkey);
    const obs = this.isObsidianConflict(hotkey);
    if (win && obs.conflict)
      return { statusKey: "shortcutConflictBoth", detail: obs.commandName };
    if (win)
      return { statusKey: "shortcutConflictWin" };
    if (obs.conflict)
      return { statusKey: "shortcutConflictObsidian", detail: obs.commandName };
    return { statusKey: "shortcutNoConflict" };
  }
  callAI(prompt, isEmbedding = false, retries = 2) {
    return __async(this, null, function* () {
      var _a, _b, _c, _d, _e;
      const url = `${this.settings.baseUrl}/v1/${isEmbedding ? "embeddings" : "chat/completions"}`;
      const body = isEmbedding ? { input: prompt, model: this.settings.embeddingModel } : {
        model: this.settings.model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3
      };
      let lastError = "";
      for (let attempt = 0; attempt <= retries; attempt++) {
        try {
          const resp = yield fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${this.settings.apiKey}`
            },
            body: JSON.stringify(body)
          });
          if (resp.ok) {
            const data = yield resp.json();
            if (isEmbedding)
              return data.data && ((_a = data.data[0]) == null ? void 0 : _a.embedding) ? JSON.stringify(data.data[0].embedding) : "";
            return (_e = (_d = (_c = (_b = data.choices) == null ? void 0 : _b[0]) == null ? void 0 : _c.message) == null ? void 0 : _d.content) != null ? _e : "";
          }
          lastError = this.friendlyError(resp.status, yield resp.text());
        } catch (err) {
          lastError = err.message || "Network error";
          if (attempt < retries) {
            yield new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 500));
            continue;
          }
        }
      }
      throw new Error(lastError);
    });
  }
  // 测试 API 连接
  testConnection(testPrompt) {
    return __async(this, null, function* () {
      var _a, _b, _c;
      const url = `${this.settings.baseUrl}/v1/chat/completions`;
      const body = {
        model: this.settings.model,
        messages: [{ role: "user", content: testPrompt }],
        max_tokens: 50,
        temperature: 0.3
      };
      const resp = yield fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.settings.apiKey}`
        },
        body: JSON.stringify(body)
      });
      if (!resp.ok) {
        const errBody = yield resp.text();
        throw new Error(this.friendlyError(resp.status, errBody));
      }
      const data = yield resp.json();
      return ((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "";
    });
  }
  // ── 构建分析提示词 ─────────────────────────────────────────
  buildAnalysisPrompt(parts) {
    const lang = this.settings.language === "zh";
    const topics = Object.entries(this.settings.ruleConfig.topics).map(
      ([name, t]) => `\u3010${name}\u3011\u5173\u952E\u8BCD: ${t.keywords.join(", ")} \u2192 \u5B58\u653E: ${t.folder}`
    ).join("\n");
    return `${lang ? "\u4F60\u662F\u77E5\u8BC6\u6574\u7406\u52A9\u624B\u3002" : "You are a knowledge organization assistant."}

${lang ? "\u8BF7\u5206\u6790\u4EE5\u4E0B AI \u5BF9\u8BDD\u5185\u5BB9\uFF0C\u5C06\u5176\u62C6\u5206\u4E3A\u72EC\u7ACB\u7684\u77E5\u8BC6\u70B9\u6A21\u5757\u3002" : "Analyze the following AI conversation and split it into independent knowledge modules."}

\u53EF\u7528\u8BDD\u9898\u5206\u7C7B\uFF1A
${topics}

${lang ? "\u5BF9\u8BDD\u5185\u5BB9\uFF1A" : "Content:"}
${parts.map((p, i) => `[\u6A21\u5757${i + 1}]
${p}`).join("\n\n")}

${lang ? "\u8BF7\u4EE5 JSON \u6570\u7EC4\u8F93\u51FA\u6BCF\u4E2A\u77E5\u8BC6\u6A21\u5757\uFF0C\u683C\u5F0F\uFF1A" : "Output a JSON array for each module:"}
[
  {
    "chunkIndex": 0,
    "title": "${lang ? "\u751F\u6210\u7684\u7B14\u8BB0\u6807\u9898" : "Generated note title"}",
    "primaryTopic": "${lang ? "\u4E3B\u8BDD\u9898\u540D\u79F0" : "Primary topic name"}",
    "keywords": ["${lang ? "\u5173\u952E\u8BCD\u5217\u8868" : "keyword1, keyword2"}"],
    "summary": "${lang ? "100\u5B57\u4EE5\u5185\u7684\u4E2D\u6587\u6458\u8981" : "Summary within 100 chars"}",
    "knowledgeLevel": "${lang ? "\u5165\u95E8|\u8FDB\u9636|\u9AD8\u7EA7" : "beginner|intermediate|advanced"}",
    "importance": 1-5,
    "action": "${lang ? "create(\u65B0\u5EFA)|append(\u8FFD\u52A0\u5230\u5DF2\u6709)|merge(\u5408\u5E76)|ignore(\u5FFD\u7565)" : "create|append|merge|ignore"}",
    "reason": "${lang ? "\u63A8\u8350\u7406\u7531" : "Reason for recommendation"}",
    "confidence": 0.0-1.0,
    "relatedConcepts": ["${lang ? "\u76F8\u5173\u6982\u5FF5" : "related concept 1"}"],
    "questions": ["${lang ? "\u601D\u8003\u95EE\u98981" : "Question 1"}"],
    "body": "${lang ? "\u683C\u5F0F\u5316\u540E\u7684 Markdown \u6B63\u6587\u5185\u5BB9\uFF08\u5982\u8868\u683C\u3001\u5217\u8868\u3001\u4EE3\u7801\u5757\u7B49\uFF09\uFF0C\u8981\u6C42\uFF1A1)\u8868\u683C\u5FC5\u987B\u7528\u6807\u51C6 Markdown \u8868\u683C\u8BED\u6CD5 | \u52171 | \u52172 |\uFF1B2)\u53BB\u9664\u539F\u59CB\u6587\u672C\u4E2D\u7684\u5236\u8868\u7B26\u548C\u591A\u4F59\u7A7A\u767D\uFF1B3)\u4FDD\u7559\u5173\u952E\u672F\u8BED\u548C\u6838\u5FC3\u5BF9\u6BD4\u5185\u5BB9" : "Formatted Markdown body content: 1) Tables must use standard Markdown syntax | col1 | col2 |; 2) Remove tab characters; 3) Preserve key terms and core comparison content"}"
  }
]

${lang ? "\u53EA\u8F93\u51FA JSON\uFF0C\u4E0D\u8981\u89E3\u91CA\u3002" : "Output only JSON, no explanation."}`;
  }
  // ── 解析 AI 响应 ──────────────────────────────────────────
  parseAIResponse(response, parts) {
    try {
      const jsonStr = response.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      const items = JSON.parse(jsonStr);
      return items.map((item, idx) => {
        var _a;
        const part = parts[(_a = item.chunkIndex) != null ? _a : idx] || parts[0];
        const cfg = this.settings.ruleConfig;
        const topic = cfg.topics[item.primaryTopic] || {
          folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u5176\u4ED6",
          template: "general",
          color: "#888"
        };
        const folder = this.settings.folderMapping[item.primaryTopic] || topic.folder;
        const title = item.title || this.extractTitle(part);
        return {
          id: `chunk_${idx + 1}`,
          content: part,
          title,
          primaryTopic: item.primaryTopic || "\u901A\u7528",
          secondaryTopics: item.secondaryTopics || [],
          keywords: item.keywords || [],
          summary: item.summary || part.slice(0, 150),
          knowledgeLevel: item.knowledgeLevel || "unknown",
          importance: item.importance || 3,
          relatedConcepts: item.relatedConcepts || [],
          questions: item.questions || [],
          action: item.action || "create",
          actionReason: item.reason || "",
          confidence: item.confidence || 0.8,
          candidates: [],
          targetFolder: folder,
          targetPath: `${folder}/${title}.md`,
          template: topic.template || "technical",
          newFrontmatter: this.buildFrontmatter(title, [item.primaryTopic], item.summary, item.primaryTopic),
          newBody: item.body ? `# ${title}

${item.body}` : this.buildBody(title, part, [item.primaryTopic]),
          autoLinks: []
        };
      });
    } catch (e) {
      return this.ruleAnalysisFallback(parts);
    }
  }
  ruleAnalysisFallback(parts) {
    return this.ruleAnalysis(parts.join("\n\n"));
  }
  // ============================================================
  // 预览系统
  // ============================================================
  showPreviewModal(chunks, targetChunk) {
    new PreviewModal(this.app, this, targetChunk ? [targetChunk] : chunks).open();
  }
  // ============================================================
  // 保存所有 chunk
  // ============================================================
  saveAllChunks(chunks) {
    return __async(this, null, function* () {
      const toSave = chunks.filter((c) => c.action !== "ignore");
      if (toSave.length === 0) {
        new import_obsidian.Notice(this.settings.language === "zh" ? "\u6CA1\u6709\u9700\u8981\u4FDD\u5B58\u7684\u7B14\u8BB0" : "No notes to save");
        return;
      }
      const saved = [];
      for (const chunk of toSave) {
        try {
          yield this.saveChunk(chunk);
          saved.push(chunk.title);
        } catch (err) {
          new import_obsidian.Notice(`${this.t("errSave").replace("{msg}", err.message)}`);
        }
      }
      new import_obsidian.Notice(this.t("succSave").replace("{n}", String(saved.length)));
      this.settings.scratchContent = "";
      yield this.saveSettings();
      if (this.settings.openAfterCreate) {
        for (const title of saved.slice(0, 3)) {
          const file = this.app.vault.getFiles().find((f) => f.basename === title);
          if (file) {
            yield this.app.workspace.getLeaf().openFile(file);
          }
        }
      }
    });
  }
  // ============================================================
  // 保存改进的笔记（直接覆盖原文件）
  // ============================================================
  saveImproveChunk(chunk) {
    return __async(this, null, function* () {
      if (chunk.action !== "improve" || !chunk.originalPath) {
        throw new Error(this.settings.language === "zh" ? "\u65E0\u6548\u7684\u6539\u8FDB\u64CD\u4F5C" : "Invalid improve action");
      }
      const filePath = chunk.originalPath;
      const file = this.app.metadataCache.getFirstLinkpathDest(filePath, "") || this.app.vault.getAbstractFileByPath(filePath);
      if (!file || !(file instanceof import_obsidian.TFile)) {
        throw new Error(this.settings.language === "zh" ? "\u627E\u4E0D\u5230\u539F\u6587\u4EF6" : "Original file not found");
      }
      const existing = yield this.app.vault.read(file);
      const frontmatterMatch = existing.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      let frontmatter = "";
      let improvedBody = chunk.newBody;
      if (frontmatterMatch) {
        frontmatter = frontmatterMatch[1];
        const updatedFrontmatter = this.updateImproveFrontmatter(frontmatter, chunk);
        improvedBody = `---
${updatedFrontmatter}
---

${chunk.newBody}`;
      } else {
        improvedBody = this.generateImproveFrontmatter(chunk) + "\n\n" + chunk.newBody;
      }
      yield this.app.vault.modify(file, improvedBody);
      if (this.settings.templaterTriggerOnUpdate) {
        this.triggerTemplater(file);
      }
    });
  }
  /**
   * 更新 frontmatter 以包含改进信息
   * 正确保留原有结构，在列表项之后追加新字段
   */
  updateImproveFrontmatter(frontmatter, chunk) {
    const lines = frontmatter.split("\n");
    const improveLine = `improve: ${new Date().toISOString()}`;
    const summaryLine = `summary: "${chunk.summary}"`;
    let hasSummary = false;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("summary:")) {
        lines[i] = summaryLine;
        hasSummary = true;
      }
    }
    if (!hasSummary) {
      let insertIndex = lines.length;
      let inRelatedList = false;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
          inRelatedList = true;
        } else if (line.match(/^\s+-\s+/)) {
          if (inRelatedList) {
            insertIndex = i + 1;
          }
        } else if (line.trim() && !line.match(/^\s/) && !line.match(/^#/) && !line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
          if (inRelatedList) {
          }
          inRelatedList = false;
        } else if (!line.trim() || line.match(/^\s*#/) || line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
          if (inRelatedList && line.match(/^[a-zA-Z_][\w]*:\s*$/)) {
            inRelatedList = false;
          }
        }
      }
      if (insertIndex === lines.length) {
        for (let i = lines.length - 1; i >= 0; i--) {
          const line = lines[i];
          if (line.match(/^\s+-\s+/)) {
            insertIndex = i + 1;
            break;
          }
          if (line.trim() && !line.match(/^\s/) && !line.match(/^#/)) {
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
  generateImproveFrontmatter(chunk) {
    const lines = ["---"];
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
  applySelectedSuggestions(chunk) {
    return __async(this, null, function* () {
      const lang = this.settings.language === "zh";
      const suggestions = chunk.suggestions || [];
      const acceptedSuggestions = suggestions.filter((s) => s.accepted === true);
      if (acceptedSuggestions.length === 0) {
        throw new Error(lang ? "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u6761\u5EFA\u8BAE" : "Please select at least one suggestion");
      }
      const filePath = chunk.originalPath;
      if (!filePath) {
        throw new Error(lang ? "\u7F3A\u5C11\u539F\u6587\u4EF6\u8DEF\u5F84" : "Missing original file path");
      }
      const file = this.app.metadataCache.getFirstLinkpathDest(filePath, "") || this.app.vault.getAbstractFileByPath(filePath);
      if (!file || !(file instanceof import_obsidian.TFile)) {
        throw new Error(lang ? "\u627E\u4E0D\u5230\u539F\u6587\u4EF6" : "Original file not found");
      }
      const existing = yield this.app.vault.read(file);
      const frontmatterMatch = existing.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      let frontmatter = frontmatterMatch ? frontmatterMatch[1] : "";
      let body = frontmatterMatch ? frontmatterMatch[2] : existing;
      let improvedBody = body;
      for (const suggestion of acceptedSuggestions) {
        if (suggestion.original && suggestion.suggested) {
          improvedBody = improvedBody.split(suggestion.original).join(suggestion.suggested);
        } else if (suggestion.suggested && (suggestion.type === "addition" || suggestion.type === "tip" || suggestion.type === "warning")) {
          const marker = suggestion.type === "warning" ? "\n\n> \u26A0\uFE0F **\u8B66\u544A**\uFF1A" : suggestion.type === "tip" ? "\n\n> \u{1F4A1} **\u63D0\u793A**\uFF1A" : "\n\n> \u{1F4DD} **\u8865\u5145**\uFF1A";
          improvedBody += marker + suggestion.suggested;
        }
      }
      let newContent = improvedBody;
      if (frontmatter) {
        const updatedFrontmatter = this.updateImproveFrontmatter(frontmatter, chunk);
        newContent = `---
${updatedFrontmatter}
---

${improvedBody}`;
      } else {
        newContent = this.generateImproveFrontmatter(chunk) + "\n\n" + improvedBody;
      }
      yield this.app.vault.modify(file, newContent);
      if (this.settings.templaterTriggerOnUpdate) {
        this.triggerTemplater(file);
      }
    });
  }
  saveChunk(chunk) {
    return __async(this, null, function* () {
      if (chunk.action === "append" && chunk.candidates.length > 0) {
        const cand = chunk.candidates[0];
        const file = this.app.metadataCache.getFirstLinkpathDest(cand.path, "");
        if (file) {
          const existing = yield this.app.vault.read(file);
          const separator = this.settings.language === "zh" ? "\n\n---\n\n## \u8FFD\u52A0\u5185\u5BB9\n\n" : "\n\n---\n\n## Appended Content\n\n";
          const newContent = existing + separator + chunk.content;
          yield this.app.vault.modify(file, newContent);
          this.updateFrontmatter(file, chunk);
          if (this.settings.templaterTriggerOnUpdate) {
            this.triggerTemplater(file);
          }
          return;
        }
      }
      if (chunk.action === "merge" && chunk.candidates.length > 0) {
        const file = this.app.metadataCache.getFirstLinkpathDest(chunk.candidates[0].path, "");
        if (file) {
          const existing = yield this.app.vault.read(file);
          const combined = `${chunk.content}

---

${existing}`;
          yield this.app.vault.modify(file, combined);
          return;
        }
      }
      const folderPath = chunk.targetFolder;
      const fullPath = `${folderPath}/${chunk.title}.md`;
      const folderExists = this.app.vault.getAbstractFileByPath(folderPath);
      if (!folderExists) {
        yield this.app.vault.createFolder(folderPath);
      }
      const filePath = fullPath;
      const noteContent = this.composeNote(chunk);
      if (this.app.vault.getAbstractFileByPath(filePath)) {
        const existing = yield this.app.vault.read(this.app.vault.getAbstractFileByPath(filePath));
        yield this.app.vault.modify(
          this.app.vault.getAbstractFileByPath(filePath),
          existing + "\n\n" + chunk.content
        );
      } else {
        yield this.app.vault.create(filePath, noteContent);
        const file = this.app.vault.getAbstractFileByPath(filePath);
        if (this.settings.templaterTriggerOnCreate && file) {
          this.triggerTemplater(file);
        }
      }
    });
  }
  composeNote(chunk) {
    const body = chunk.newBody;
    const links = chunk.autoLinks.map((l) => `  - [[${l.target}]]`).join("\n");
    const { title, primaryTopic, summary, knowledgeLevel, importance, relatedConcepts, questions } = chunk;
    let frontmatter = "---\n";
    frontmatter += `title: "${title}"
`;
    frontmatter += `date: ${new Date().toISOString().split("T")[0]}
`;
    frontmatter += `created: ${new Date().toISOString()}
`;
    frontmatter += `source: NoteAlchemy v4.0
`;
    this.settings.noteProperties.filter((p) => p.enabled).forEach((p) => {
      var _a;
      if (p.field === "tags") {
        frontmatter += `tags:
  - ${primaryTopic}
`;
      } else if (p.field === "summary" && summary) {
        frontmatter += `summary: "${summary}"
`;
      } else if (p.field === "aliases") {
        frontmatter += `aliases:
  - ${title}
`;
      } else if (p.field === "source-platform") {
        frontmatter += `source-platform: "AI-Note-Clipper"
`;
      } else if (p.field === "knowledge-level" && knowledgeLevel) {
        frontmatter += `knowledge-level: "${knowledgeLevel}"
`;
      } else if (p.field === "importance" && importance) {
        frontmatter += `importance: ${importance}
`;
      } else if (p.field === "related-concepts" && (relatedConcepts == null ? void 0 : relatedConcepts.length) > 0) {
        frontmatter += `related-concepts:
`;
        relatedConcepts.forEach((v) => frontmatter += `  - ${v}
`);
      } else if (p.field === "questions" && (questions == null ? void 0 : questions.length) > 0) {
        frontmatter += `questions:
`;
        questions.forEach((v) => frontmatter += `  - ${v}
`);
      } else if (p.field === "practice" && ((_a = chunk.practice) == null ? void 0 : _a.length) > 0) {
        frontmatter += `practice:
`;
        chunk.practice.forEach((v) => frontmatter += `  - ${v}
`);
      }
    });
    if (links)
      frontmatter += `links-out:
${links}
`;
    frontmatter += "---\n\n";
    return frontmatter + body;
  }
  // 兼容旧代码的 buildFrontmatter（用于初始化 newFrontmatter）
  buildFrontmatter(title, tags, summary, primaryTopic) {
    const fm = { tags, summary };
    this.settings.noteProperties.filter((p) => p.enabled).forEach((p) => {
      if (p.field === "tags")
        fm.tags = tags;
      else if (p.field === "summary")
        fm.summary = summary;
      else if (p.field === "aliases")
        fm.aliases = [title];
    });
    return fm;
  }
  // 辅助：将 tab/多空格分隔的文本转换为 Markdown 表格
  convertToMarkdownTable(text) {
    const lines = text.split("\n");
    const tableLines = [];
    for (const line of lines) {
      const tabCols = line.split("	").map((c) => c.trim()).filter((c) => c.length > 0);
      const spaceCols = line.split(/\s{2,}/).map((c) => c.trim()).filter((c) => c.length > 0);
      if (tabCols.length >= 2 || spaceCols.length >= 2) {
        const cols = tabCols.length >= spaceCols.length ? tabCols : spaceCols;
        tableLines.push(`| ${cols.join(" | ")} |`);
      } else {
        if (line.trim())
          tableLines.push(line);
      }
    }
    if (tableLines.length >= 2) {
      const firstRowCols = tableLines[0].split("|").filter((c) => c.trim()).length;
      const separator = `| ${Array(firstRowCols).fill("---").join(" | ")} |`;
      tableLines.splice(1, 0, separator);
    }
    return tableLines.join("\n");
  }
  buildBody(title, content, tags) {
    const converted = this.convertToMarkdownTable(content);
    return `# ${title}

> ${content.slice(0, 200)}${content.length > 200 ? "..." : ""}

${converted}`;
  }
  updateFrontmatter(file, chunk) {
    return __async(this, null, function* () {
      const content = yield this.app.vault.read(file);
      if (content.includes("---")) {
        const tagMatch = content.match(/^tags:\s*\n((?:\s*-\s*.+\n)*)/m);
        if (tagMatch && !tagMatch[1].includes(chunk.primaryTopic)) {
          const newContent = content.replace(
            /^(tags:\s*\n((?:\s*-\s*.+\n)*))/m,
            `$1  - ${chunk.primaryTopic}
`
          );
          yield this.app.vault.modify(file, newContent);
        }
      }
    });
  }
  triggerTemplater(file) {
    return __async(this, null, function* () {
      if (!this.settings.templaterTemplateName)
        return;
      try {
        const leaves = this.app.workspace.getLeavesOfType("markdown");
        const leaf = leaves.find((l) => {
          var _a, _b;
          return ((_b = (_a = l.view) == null ? void 0 : _a.file) == null ? void 0 : _b.path) === file.path;
        });
        if (leaf) {
          yield leaf.view.save();
        }
      } catch (e) {
      }
    });
  }
  // ============================================================
  // 工具方法
  // ============================================================
  matchTopics(text) {
    const cfg = this.settings.ruleConfig;
    const lower = text.toLowerCase();
    const matched = [];
    for (const [name, topic] of Object.entries(cfg.topics)) {
      const score = topic.keywords.filter((kw) => lower.includes(kw.toLowerCase())).length;
      if (score > 0) {
        matched.push({ name, folder: topic.folder, color: topic.color, score });
      }
    }
    return matched.sort((a, b) => b.score - a.score).slice(0, 2);
  }
  extractTitle(text) {
    const lines = text.split("\n");
    for (const line of lines) {
      const clean = line.replace(/^#+\s*/, "").trim();
      if (clean.length > 5 && clean.length < 80) {
        return clean.replace(/[\\/*?<>|]/g, "");
      }
    }
    return text.slice(0, 50).replace(/\n/g, " ").trim().replace(/[\\/*?<>|]/g, "") || "\u672A\u547D\u540D\u7B14\u8BB0";
  }
  extractKeywords(text, topic) {
    const topicCfg = this.settings.ruleConfig.topics[topic];
    if (!topicCfg)
      return [];
    return topicCfg.keywords.filter((kw) => text.toLowerCase().includes(kw.toLowerCase()));
  }
  findSimilarNotes(text, keywords) {
    return __async(this, null, function* () {
      if (!this.settings.checkSimilarBeforeCreate)
        return [];
      const files = this.app.vault.getMarkdownFiles();
      const candidates = [];
      for (const file of files.slice(0, 50)) {
        try {
          const cache = this.app.metadataCache.getFileCache(file);
          const tags = ((cache == null ? void 0 : cache.tags) || []).map((t) => t.tag.replace("#", ""));
          const content = yield this.app.vault.read(file);
          const fileKeywords = this.extractKeywords(content, "");
          const overlap = keywords.filter((k) => fileKeywords.includes(k)).length;
          const similarity = keywords.length > 0 ? overlap / keywords.length : 0;
          const tagMatch = keywords.some((k) => tags.some((t) => content.toLowerCase().includes(k.toLowerCase())));
          if (similarity > this.settings.similarityThreshold * 0.5 || tagMatch) {
            candidates.push({
              path: file.path,
              similarity,
              matchReason: `\u5171\u4EAB\u5173\u952E\u8BCD: ${keywords.slice(0, 3).join(", ")}`,
              tags
            });
          }
        } catch (e) {
        }
      }
      return candidates.sort((a, b) => b.similarity - a.similarity).slice(0, 3);
    });
  }
  enrichAutoLinks(chunks) {
    return __async(this, null, function* () {
      const cfg = this.settings.ruleConfig;
      const files = this.app.vault.getMarkdownFiles();
      for (const chunk of chunks) {
        const autoLinks = [];
        for (const file of files) {
          if (chunk.targetPath.includes(file.path))
            continue;
          try {
            const cache = this.app.metadataCache.getFileCache(file);
            const fileTags = ((cache == null ? void 0 : cache.tags) || []).map((t) => t.tag.replace("#", ""));
            if (cfg.links.tagMatch && fileTags.includes(chunk.primaryTopic)) {
              autoLinks.push({
                target: file.basename,
                reason: `\u5171\u4EAB\u6807\u7B7E: ${chunk.primaryTopic}`
              });
            }
          } catch (e) {
          }
        }
        chunk.autoLinks = autoLinks.slice(0, cfg.links.maxLinksPerNote);
      }
    });
  }
  // ============================================================
  // 剪贴板监听
  // ============================================================
  startMonitor() {
    if (!this.settings.monitorEnabled)
      return;
    this.stopMonitor();
    const delay = (this.settings.monitorDelay || 3) * 1e3;
    this.monitorInterval = window.setInterval(() => __async(this, null, function* () {
      try {
        const text = yield navigator.clipboard.readText();
        if (text && text !== this.lastClipboard && text.length > 100) {
          this.lastClipboard = text;
          if (this.settings.monitorNotify) {
            new import_obsidian.Notice(this.settings.language === "zh" ? "\u68C0\u6D4B\u5230\u526A\u8D34\u677F\u53D8\u5316\uFF0C\u662F\u5426\u5206\u6790\uFF1F" : "Clipboard changed, analyze now?");
          }
        }
      } catch (e) {
      }
    }), delay);
  }
  stopMonitor() {
    if (this.monitorInterval !== null) {
      clearInterval(this.monitorInterval);
      this.monitorInterval = null;
    }
  }
  analyzeFromClipboard() {
    return __async(this, null, function* () {
      try {
        const text = yield navigator.clipboard.readText();
        if (!text) {
          new import_obsidian.Notice(this.settings.language === "zh" ? "\u526A\u8D34\u677F\u4E3A\u7A7A" : "Clipboard is empty");
          return;
        }
        this.settings.scratchContent = text;
        yield this.saveSettings();
        this.openPanel();
        if (this.settings.autoAnalyzeAfterImport && this._activeModal) {
          setTimeout(() => {
            if (this._activeModal && this._activeModal.triggerAnalysis) {
              this._activeModal.triggerAnalysis();
            }
          }, 100);
        }
        new import_obsidian.Notice(this.settings.language === "zh" ? "\u5DF2\u4ECE\u526A\u8D34\u677F\u5BFC\u5165\u5185\u5BB9" : "Imported from clipboard");
      } catch (e) {
        new import_obsidian.Notice(this.settings.language === "zh" ? "\u65E0\u6CD5\u8BFB\u53D6\u526A\u8D34\u677F" : "Cannot read clipboard");
      }
    });
  }
  /**
   * 对已存在的笔记使用 NoteAlchemy 分析（右键菜单入口）
   * 调用 AI 分析笔记并生成改进建议，打开建议预览弹窗
   */
  analyzeExistingNote(filePath, content) {
    return __async(this, null, function* () {
      const lang = this.settings.language === "zh";
      if (!content || !content.trim()) {
        new import_obsidian.Notice(lang ? "\u7B14\u8BB0\u5185\u5BB9\u4E3A\u7A7A" : "Note is empty");
        return;
      }
      const loadingNotice = new import_obsidian.Notice(lang ? "\u2728 AI \u6B63\u5728\u5206\u6790\u7B14\u8BB0..." : "\u2728 AI is analyzing the note...", 0);
      try {
        const analyzedChunk = yield this.aiAnalyzeSuggestions(filePath, content);
        loadingNotice.hide();
        new SuggestionPreviewModal(this.app, this, analyzedChunk).open();
      } catch (err) {
        loadingNotice.hide();
        new import_obsidian.Notice(`${lang ? "\u5206\u6790\u5931\u8D25\uFF1A" : "Analysis failed: "}${err.message}`);
      }
    });
  }
  // ============================================================
  // Vault 扫描
  // ============================================================
  scanVaultForLinks(silent = false) {
    return __async(this, null, function* () {
      if (!silent) {
        new import_obsidian.Notice(this.settings.language === "zh" ? "\u5F00\u59CB\u626B\u63CF vault..." : "Scanning vault...");
      }
      let added = 0;
      const files = this.app.vault.getMarkdownFiles();
      for (const file of files) {
        try {
          const cache = this.app.metadataCache.getFileCache(file);
          const tags = ((cache == null ? void 0 : cache.tags) || []).map((t) => t.tag.replace("#", ""));
          const content = yield this.app.vault.read(file);
          for (const otherFile of files) {
            if (otherFile.path === file.path)
              continue;
            const otherCache = this.app.metadataCache.getFileCache(otherFile);
            const otherTags = ((otherCache == null ? void 0 : otherCache.tags) || []).map((t) => t.tag.replace("#", ""));
            const shared = tags.filter((t) => otherTags.includes(t));
            if (shared.length >= 2 && !content.includes(`[[${otherFile.basename}]]`)) {
              const newContent = content + `

<!-- bi-link: ${otherFile.basename} -->
`;
              yield this.app.vault.modify(file, newContent);
              added++;
            }
          }
        } catch (e) {
        }
      }
      if (!silent) {
        new import_obsidian.Notice(this.t("scanComplete").replace("{n}", String(added)));
      }
      return added;
    });
  }
  // ============================================================
  // 渲染面板（改为直接渲染到 Modal，不单独维护 panelEl）
  // ============================================================
  renderPanelInModal(modal) {
    modal.refreshResults();
  }
};
var MainPanelModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.textarea = null;
    this.resultEl = null;
    this.modeButtons = [];
    this.scratchContent = "";
    this.isResizing = false;
    this.resizeHandle = null;
    this.modalContainer = null;
    this.plugin = plugin;
    this.scratchContent = plugin.settings.scratchContent || "";
  }
  onOpen() {
    const { titleEl, contentEl, modalEl } = this;
    titleEl.setText(this.plugin.t("panelTitle"));
    contentEl.style.cssText = "padding:0;display:flex;flex-direction:column;height:100%;box-sizing:border-box;";
    contentEl.style.overflow = "auto";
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
  setupResizeHandle() {
    if (!this.modalContainer)
      return;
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
    this.resizeHandle.title = this.plugin.language === "zh" ? "\u62D6\u52A8\u8C03\u6574\u5927\u5C0F" : "Drag to resize";
    let startX, startY, startWidth, startHeight;
    this.resizeHandle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.isResizing = true;
      startX = e.clientX;
      startY = e.clientY;
      startWidth = this.modalContainer.offsetWidth;
      startHeight = this.modalContainer.offsetHeight;
      document.body.style.userSelect = "none";
      document.body.style.cursor = "se-resize";
    });
    document.addEventListener("mousemove", (e) => {
      if (!this.isResizing || !this.modalContainer)
        return;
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
    document.addEventListener("mouseup", () => __async(this, null, function* () {
      if (!this.isResizing || !this.modalContainer)
        return;
      this.isResizing = false;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      this.plugin.settings.modalWidth = this.modalContainer.offsetWidth;
      this.plugin.settings.modalHeight = this.modalContainer.offsetHeight;
      yield this.plugin.saveSettings();
    }));
  }
  render() {
    const { contentEl } = this;
    contentEl.empty();
    const modeBar = contentEl.createDiv();
    modeBar.style.cssText = "display:flex;align-items:center;padding:14px 16px 0 16px;gap:6px;border-bottom:1px solid var(--border-color);padding-bottom:12px;";
    const modes = [
      { mode: "rule", label: this.plugin.t("modeRule") },
      { mode: "hybrid", label: this.plugin.t("modeHybrid") },
      { mode: "ai", label: this.plugin.t("modeAI") }
    ];
    modes.forEach(({ mode, label }) => {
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
      btn.onclick = () => __async(this, null, function* () {
        this.plugin.settings.workMode = mode;
        yield this.plugin.saveSettings();
        this.render();
      });
      this.modeButtons.push(btn);
    });
    const hint = contentEl.createEl("p", {
      text: this.plugin.language === "zh" ? "\u7C98\u8D34 AI \u5BF9\u8BDD\u5185\u5BB9\uFF0CAI \u81EA\u52A8\u5206\u6790\u5E76\u63A8\u8350\u64CD\u4F5C" : "Paste AI conversation, AI analyzes and recommends actions"
    });
    hint.style.cssText = "font-size:11px;color:var(--text-muted);margin:10px 16px 0 16px;padding:0;flex-shrink:0;";
    const scratchContainer = contentEl.createDiv();
    scratchContainer.style.cssText = "padding:10px 16px;flex-shrink:0;";
    const scratchLabel = scratchContainer.createEl("label", {
      text: this.plugin.t("scratchLabel")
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
      this.scratchContent = this.textarea.value;
      this.plugin.settings.scratchContent = this.textarea.value;
      this.plugin.saveSettings();
    };
    this.textarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        this.runAnalysis();
      }
    });
    const shortcutHintText = this.plugin.t("ctrlEnterHint").replace("{action}", this.plugin.t("analyzeBtn")).replace("{shortcut}", this.plugin.settings.shortcuts.analyze);
    const shortcutHint = scratchContainer.createEl("small", {
      text: shortcutHintText
    });
    shortcutHint.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-top:6px;";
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
    clearBtn.onclick = () => __async(this, null, function* () {
      if (this.textarea)
        this.textarea.value = "";
      this.scratchContent = "";
      this.plugin.settings.scratchContent = "";
      yield this.plugin.saveSettings();
      if (this.resultEl)
        this.resultEl.empty();
    });
    const resultsContainer = contentEl.createDiv("na-results-container");
    resultsContainer.style.cssText = "padding:0 16px 16px 16px;flex:1;overflow-y:auto;";
    this.resultEl = resultsContainer.createDiv("na-results");
    this.resultEl.style.cssText = "";
  }
  importFromClipboard() {
    return __async(this, null, function* () {
      const all = this.plugin.settings.language === "zh";
      try {
        const text = yield navigator.clipboard.readText();
        if (!text) {
          new import_obsidian.Notice(all ? "\u526A\u8D34\u677F\u4E3A\u7A7A" : "Clipboard is empty");
          return;
        }
        if (this.textarea) {
          const existing = this.textarea.value.trim();
          this.textarea.value = existing ? `${existing}

${text}` : text;
          this.scratchContent = this.textarea.value;
          this.plugin.settings.scratchContent = this.textarea.value;
          yield this.plugin.saveSettings();
          new import_obsidian.Notice(all ? "\u5DF2\u4ECE\u526A\u8D34\u677F\u8FFD\u52A0\u5185\u5BB9" : "Appended from clipboard");
        }
      } catch (e) {
        new import_obsidian.Notice(all ? "\u274C \u65E0\u6CD5\u8BFB\u53D6\u526A\u8D34\u677F" : "\u274C Cannot read clipboard");
      }
    });
  }
  // 供外部调用（如自动分析）
  triggerAnalysis() {
    this.runAnalysis();
  }
  runAnalysis() {
    return __async(this, null, function* () {
      if (!this.scratchContent.trim()) {
        new import_obsidian.Notice(this.plugin.t("noContent"));
        return;
      }
      if (this.plugin.settings.workMode === "ai" && !this.plugin.settings.apiKey) {
        new import_obsidian.Notice(this.plugin.t("noAPIMode"));
        return;
      }
      if (!this.resultEl)
        return;
      this.resultEl.empty();
      const loading = this.resultEl.createDiv();
      loading.style.cssText = "text-align:center;padding:24px;color:var(--text-secondary);";
      loading.innerHTML = `<div style="font-size:28px;margin-bottom:8px;animation:pulse 1.5s infinite;">...</div><div style="font-size:13px;">${this.plugin.t("analyzing")}</div>`;
      try {
        let chunks = [];
        const content = this.scratchContent;
        if (this.plugin.settings.workMode === "rule") {
          chunks = yield this.plugin.ruleAnalysis(content);
        } else if (this.plugin.settings.workMode === "hybrid") {
          chunks = this.plugin.settings.apiKey ? yield this.plugin.hybridAnalysis(content) : yield this.plugin.ruleAnalysis(content);
        } else {
          chunks = yield this.plugin.aiAnalysis(content);
        }
        loading.remove();
        new import_obsidian.Notice(this.plugin.t("analysisComplete").replace("{n}", String(chunks.length)));
        this.renderResults(chunks);
      } catch (err) {
        loading.remove();
        new import_obsidian.Notice(`${this.plugin.t("errParse")}: ${err.message}`);
      }
    });
  }
  renderResults(chunks) {
    if (!this.resultEl)
      return;
    this.resultEl.empty();
    const all = this.plugin.settings.language === "zh";
    const creates = chunks.filter((c) => c.action !== "ignore").length;
    const summary = this.resultEl.createDiv();
    summary.style.cssText = "font-size:13px;color:var(--text-secondary);margin-bottom:12px;padding:10px 12px;background:var(--background-secondary);border-radius:8px;";
    summary.innerHTML = `${this.plugin.t("analysisComplete").replace("{n}", String(chunks.length))} \u2014 ${creates} ${all ? "\u7BC7\u5C06\u4FDD\u5B58" : "notes to save"}`;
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
    const cardList = this.resultEl.createDiv();
    cardList.style.cssText = "display:flex;flex-direction:column;gap:10px;";
    chunks.forEach((chunk, idx) => {
      this.renderChunkCard(chunk, idx, cardList, chunks);
    });
  }
  renderChunkCard(chunk, idx, container, allChunks) {
    var _a;
    const card = container.createDiv();
    const isIgnored = chunk.action === "ignore";
    card.style.cssText = `
      border: 1px solid ${isIgnored ? "var(--border-color)" : "#7c3aed44"};
      border-radius: 10px; padding: 14px;
      background: ${isIgnored ? "var(--background-secondary)" : "var(--background-primary)"};
      opacity: ${isIgnored ? 0.55 : 1};
      transition: all 0.2s;
    `;
    const cardHeader = card.createDiv();
    cardHeader.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;";
    const topicTag = cardHeader.createEl("span");
    topicTag.textContent = chunk.primaryTopic;
    const topicColor = ((_a = this.plugin.settings.ruleConfig.topics[chunk.primaryTopic]) == null ? void 0 : _a.color) || "#888";
    topicTag.style.cssText = `font-size:11px;padding:2px 8px;border-radius:12px;background:${topicColor}22;color:${topicColor};font-weight:bold;`;
    const actionBadge = cardHeader.createEl("span");
    const actionLabel = chunk.action === "create" ? this.plugin.t("recommendCreate") : chunk.action === "append" ? this.plugin.t("recommendAppend") : chunk.action === "merge" ? this.plugin.t("recommendMerge") : this.plugin.t("recommendIgnore");
    const actionColor = chunk.action === "create" ? "#16a34a" : chunk.action === "append" ? "#2563eb" : chunk.action === "merge" ? "#d97706" : "#888";
    actionBadge.textContent = `${actionLabel} ${Math.round(chunk.confidence * 100)}%`;
    actionBadge.style.cssText = `font-size:11px;padding:2px 8px;border-radius:12px;background:${actionColor}22;color:${actionColor};font-weight:bold;`;
    const titleEl = card.createEl("h3", { text: chunk.title });
    titleEl.style.cssText = "margin:0 0 6px 0;font-size:14px;font-weight:bold;";
    const summaryEl = card.createEl("p", { text: chunk.summary });
    summaryEl.style.cssText = "margin:0 0 8px 0;font-size:12px;color:var(--text-secondary);line-height:1.5;";
    if (chunk.actionReason) {
      const reasonEl = card.createEl("p", { text: chunk.actionReason });
      reasonEl.style.cssText = "margin:0 0 8px 0;font-size:11px;color:var(--text-muted);font-style:italic;";
    }
    if (chunk.keywords.length > 0) {
      const tagsEl = card.createDiv();
      tagsEl.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;";
      chunk.keywords.slice(0, 5).forEach((kw) => {
        const tag = tagsEl.createEl("span", { text: kw });
        tag.style.cssText = "font-size:10px;padding:1px 6px;border-radius:6px;background:#7c3aed18;color:#7c3aed;";
      });
    }
    if (chunk.candidates.length > 0) {
      const candEl = card.createEl("p", { text: `${this.plugin.t("candidateNotes")}: ${chunk.candidates.map((c) => {
        var _a2;
        return `[[${(_a2 = c.path.split("/").pop()) == null ? void 0 : _a2.replace(".md", "")}]] (${Math.round(c.similarity * 100)}%)`;
      }).join(", ")}` });
      candEl.style.cssText = "font-size:11px;color:var(--text-muted);margin:0 0 8px 0;";
    }
    const btnRow = card.createDiv();
    btnRow.style.cssText = "display:flex;gap:6px;margin-top:10px;";
    const previewBtn = btnRow.createEl("button");
    previewBtn.textContent = this.plugin.t("preview");
    previewBtn.style.cssText = "flex:1;padding:6px;border-radius:6px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:11px;";
    previewBtn.onclick = () => new PreviewModal(this.app, this.plugin, [chunk]).open();
    const mainBtn = btnRow.createEl("button");
    mainBtn.textContent = chunk.action === "ignore" ? this.plugin.t("create") : this.plugin.t("ignore");
    mainBtn.style.cssText = `flex:1;padding:6px;border-radius:6px;border:none;cursor:pointer;font-size:11px;font-weight:bold;background:${chunk.action === "ignore" ? "#16a34a" : "#888"}22;color:${chunk.action === "ignore" ? "#16a34a" : "#888"};`;
    mainBtn.onclick = () => {
      chunk.action = chunk.action === "ignore" ? "create" : "ignore";
      this.renderChunkCard(chunk, idx, container, allChunks);
    };
    const altBtn = btnRow.createEl("button");
    const isCurrentlyCreate = chunk.action === "create";
    altBtn.textContent = isCurrentlyCreate ? `\u{1F517} ${this.plugin.t("recommendAppend")}` : `\u2795 ${this.plugin.t("recommendCreate")}`;
    altBtn.style.cssText = "flex:1;padding:6px;border-radius:6px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:11px;";
    altBtn.onclick = () => {
      chunk.action = isCurrentlyCreate ? "append" : "create";
      chunk.actionReason = isCurrentlyCreate ? this.plugin.language === "zh" ? "\u5DF2\u6539\u4E3A\u8FFD\u52A0\u5230\u5019\u9009\u7B14\u8BB0" : "Changed to append to candidate" : this.plugin.language === "zh" ? "\u5DF2\u6539\u4E3A\u65B0\u5EFA\u7B14\u8BB0" : "Changed to create new note";
      this.renderChunkCard(chunk, idx, container, allChunks);
    };
  }
  doSaveAll(chunks) {
    return __async(this, null, function* () {
      yield this.plugin.saveAllChunks(chunks);
      this.scratchContent = "";
      this.plugin.settings.scratchContent = "";
      yield this.plugin.saveSettings();
      this.render();
    });
  }
  refreshResults() {
  }
  onClose() {
    const { contentEl } = this;
    contentEl.empty();
  }
};
var NoteAlchemySettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.style.cssText = "min-height: 100%; overflow-y: auto; padding-bottom: 40px;";
    containerEl.createEl("h2", { text: "NoteAlchemy \xB7 \u8BBE\u7F6E" });
    const s = this.plugin.settings;
    const t = (key) => this.plugin.t(key);
    containerEl.createEl("h3", { text: t("apiSection") }).style.cssText = "margin-top:20px;";
    new import_obsidian.Setting(containerEl).setName(t("apiProvider")).setDesc(t("apiProviderDesc")).addDropdown((dp) => {
      Object.entries(API_PRESETS).forEach(([key, preset]) => {
        dp.addOption(key, s.language === "zh" ? preset.label_zh : preset.label_en);
      });
      dp.setValue(s.apiProvider);
      dp.onChange((v) => __async(this, null, function* () {
        s.apiProvider = v;
        const preset = API_PRESETS[v];
        if (preset) {
          s.baseUrl = preset.baseUrl;
          s.model = preset.model;
          s.embeddingModel = preset.embeddingModel;
        }
        yield this.plugin.saveSettings();
        this.display();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("apiKey")).setDesc(t("apiKeyPlaceholder")).addText((tc) => {
      tc.setValue(s.apiKey).onChange((v) => __async(this, null, function* () {
        s.apiKey = v;
        yield this.plugin.saveSettings();
      }));
      tc.inputEl.type = "password";
    });
    new import_obsidian.Setting(containerEl).setName(t("baseUrl")).addText((tc) => {
      tc.setValue(s.baseUrl).onChange((v) => __async(this, null, function* () {
        s.baseUrl = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("model")).addText((tc) => {
      tc.setValue(s.model).onChange((v) => __async(this, null, function* () {
        s.model = v;
        yield this.plugin.saveSettings();
      }));
      tc.inputEl.placeholder = t("modelPlaceholder");
    });
    new import_obsidian.Setting(containerEl).setName(t("embeddingModel")).addText((tc) => {
      tc.setValue(s.embeddingModel).onChange((v) => __async(this, null, function* () {
        s.embeddingModel = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("testConnection")).addButton((btn) => {
      btn.setButtonText(t("testConnection"));
      btn.onClick(() => __async(this, null, function* () {
        btn.setButtonText(s.language === "zh" ? "\u6D4B\u8BD5\u4E2D..." : "Testing...");
        btn.setDisabled(true);
        try {
          const testPrompt = s.language === "zh" ? "\u4F60\u597D" : "Hello";
          const response = yield this.plugin.testConnection(testPrompt);
          if (response) {
            new import_obsidian.Notice(s.language === "zh" ? "\u8FDE\u63A5\u6210\u529F\uFF01" : "Connection successful!");
          }
        } catch (err) {
          new import_obsidian.Notice(`${s.language === "zh" ? "\u8FDE\u63A5\u5931\u8D25\uFF1A" : "Connection failed: "}${err.message}`);
        } finally {
          btn.setButtonText(t("testConnection"));
          btn.setDisabled(false);
        }
      }));
    });
    containerEl.createEl("h3", { text: t("notePropertySection") }).style.cssText = "margin-top:24px;";
    containerEl.createEl("p", { text: t("notePropertyDesc") }).style.cssText = "font-size:12px;color:var(--text-muted);margin-bottom:10px;";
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
    containerEl.createEl("h3", { text: t("behaviorSection") }).style.cssText = "margin-top:24px;";
    new import_obsidian.Setting(containerEl).setName(t("autoLink")).addToggle((tg) => {
      tg.setValue(s.autoLinkOnSave);
      tg.onChange((v) => __async(this, null, function* () {
        s.autoLinkOnSave = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("checkSimilar")).addToggle((tg) => {
      tg.setValue(s.checkSimilarBeforeCreate);
      tg.onChange((v) => __async(this, null, function* () {
        s.checkSimilarBeforeCreate = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("similarThreshold")).addSlider((sl) => {
      sl.setLimits(30, 95);
      sl.setValue(s.similarityThreshold * 100);
      sl.onChange((v) => __async(this, null, function* () {
        s.similarityThreshold = v / 100;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("previewBeforeSave")).addToggle((tg) => {
      tg.setValue(s.previewBeforeSave);
      tg.onChange((v) => __async(this, null, function* () {
        s.previewBeforeSave = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("openAfterCreate")).addToggle((tg) => {
      tg.setValue(s.openAfterCreate);
      tg.onChange((v) => __async(this, null, function* () {
        s.openAfterCreate = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("autoAnalyzeAfterImport")).setDesc(t("autoAnalyzeAfterImportDesc")).addToggle((tg) => {
      tg.setValue(s.autoAnalyzeAfterImport);
      tg.onChange((v) => __async(this, null, function* () {
        s.autoAnalyzeAfterImport = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("defaultFolder")).setDesc(t("defaultFolderPlaceholder")).addText((tc) => {
      tc.setValue(s.defaultFolder).onChange((v) => __async(this, null, function* () {
        s.defaultFolder = v.trim();
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("scanVaultTitle")).setDesc(t("scanVaultDesc")).addButton((btn) => {
      btn.setButtonText(s.language === "zh" ? "\u5F00\u59CB\u626B\u63CF" : "Start Scan");
      btn.onClick(() => __async(this, null, function* () {
        btn.setButtonText(t("scanVaultRunning"));
        btn.setDisabled(true);
        try {
          const count = yield this.plugin.scanVaultForLinks(true);
          new import_obsidian.Notice(count > 0 ? `${s.language === "zh" ? "\u626B\u63CF\u5B8C\u6210\uFF0C\u5DF2\u8865\u5145" : "Scan complete. Added"} ${count} ${s.language === "zh" ? "\u4E2A\u53CC\u94FE" : "backlinks"}` : t("scanVaultNoLinks"));
        } catch (err) {
          new import_obsidian.Notice(`${s.language === "zh" ? "\u626B\u63CF\u5931\u8D25\uFF1A" : "Scan failed: "}${err.message}`);
        } finally {
          btn.setButtonText(s.language === "zh" ? "\u5F00\u59CB\u626B\u63CF" : "Start Scan");
          btn.setDisabled(false);
        }
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("vaultScanEnabled")).addToggle((tg) => {
      tg.setValue(s.vaultScanEnabled);
      tg.onChange((v) => __async(this, null, function* () {
        s.vaultScanEnabled = v;
        yield this.plugin.saveSettings();
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("ruleModeFallback")).addToggle((tg) => {
      tg.setValue(s.ruleModeFallback);
      tg.onChange((v) => __async(this, null, function* () {
        s.ruleModeFallback = v;
        yield this.plugin.saveSettings();
      }));
    });
    containerEl.createEl("h3", { text: t("monitorSection") }).style.cssText = "margin-top:24px;";
    new import_obsidian.Setting(containerEl).setName(t("monitorEnabled")).addToggle((tg) => {
      tg.setValue(s.monitorEnabled);
      tg.onChange((v) => __async(this, null, function* () {
        s.monitorEnabled = v;
        yield this.plugin.saveSettings();
        this.plugin.startMonitor();
        new import_obsidian.Notice(v ? "\u76D1\u542C\u5DF2\u5F00\u542F" : "\u76D1\u542C\u5DF2\u5173\u95ED");
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("monitorNotify")).addToggle((tg) => {
      tg.setValue(s.monitorNotify);
      tg.onChange((v) => __async(this, null, function* () {
        s.monitorNotify = v;
        yield this.plugin.saveSettings();
      }));
    });
    containerEl.createEl("h3", { text: t("shortcutSection") }).style.cssText = "margin-top:24px;";
    const shortcutEntries = [
      ["analyze", t("shortcutAnalyze")],
      ["quickCreate", t("shortcutCreate")],
      ["openPanel", t("shortcutPanel")],
      ["openDashboard", t("shortcutDashboard")],
      ["globalMonitor", t("shortcutMonitor")]
    ];
    const presetKeys = Object.keys(SHORTCUT_PRESETS);
    let selectedPreset = "recommended";
    new import_obsidian.Setting(containerEl).setName(t("shortcutPreset")).addDropdown((dp) => {
      for (const k of presetKeys) {
        const label = s.language === "zh" ? SHORTCUT_PRESETS[k].label_zh : SHORTCUT_PRESETS[k].label_en;
        dp.addOption(k, label);
      }
      dp.setValue("recommended");
      dp.onChange((v) => __async(this, null, function* () {
        selectedPreset = v;
      }));
    }).addButton((btn) => {
      btn.setButtonText(t("shortcutApplyPreset"));
      btn.setTooltip(t("shortcutApplyPreset"));
      btn.onClick(() => __async(this, null, function* () {
        const preset = SHORTCUT_PRESETS[selectedPreset];
        if (!preset)
          return;
        const label = s.language === "zh" ? preset.label_zh : preset.label_en;
        for (const [key, value] of Object.entries(preset.shortcuts)) {
          s.shortcuts[key] = value;
        }
        yield this.plugin.saveSettings();
        this.display();
        new import_obsidian.Notice(s.language === "zh" ? `\u5DF2\u5E94\u7528\u300C${label}\u300D\u65B9\u6848\uFF0C\u8BF7\u5728 Obsidian \u5FEB\u6377\u952E\u8BBE\u7F6E\u4E2D\u7ED1\u5B9A` : `${label} scheme applied. Please bind in Obsidian Hotkeys.`);
      }));
    }).addButton((btn) => {
      btn.setButtonText(t("shortcutCheckAll"));
      btn.setTooltip(t("shortcutCheckTip"));
      btn.onClick(() => {
        let hasConflict = false;
        for (const [key, label] of shortcutEntries) {
          const status = this.plugin.checkHotkeyConflictStatus(s.shortcuts[key] || "");
          if (status.statusKey !== "shortcutNoConflict")
            hasConflict = true;
        }
        if (!hasConflict) {
          new import_obsidian.Notice(s.language === "zh" ? "\u5168\u90E8\u5FEB\u6377\u952E\u65E0\u51B2\u7A81 \u2713" : "All shortcuts have no conflict \u2713");
        } else {
          new import_obsidian.Notice(s.language === "zh" ? "\u68C0\u6D4B\u5230\u51B2\u7A81\uFF0C\u8BF7\u68C0\u67E5\u4E0B\u65B9\u72B6\u6001 \u26A0" : "Conflicts detected, please check status below \u26A0");
        }
      });
    }).addButton((btn) => {
      btn.setButtonText(t("shortcutHelp"));
      btn.onClick(() => new ShortcutHelpModal(this.app, this.plugin).open());
    });
    for (const [key, label] of shortcutEntries) {
      const st = new import_obsidian.Setting(containerEl).setName(label).addText((tc) => {
        tc.setValue(s.shortcuts[key] || "").onChange((v) => __async(this, null, function* () {
          s.shortcuts[key] = v;
          yield this.plugin.saveSettings();
          updateStatus(v);
        }));
        tc.inputEl.style.flex = "1";
      });
      const descWrap = st.descEl.createEl("div");
      descWrap.style.cssText = "display:flex;align-items:center;gap:8px;margin-top:4px;";
      const tipEl = descWrap.createEl("small", { text: t("shortcutCheckTip") });
      tipEl.style.cssText = "color:var(--text-muted);font-size:11px;";
      const statusEl = descWrap.createEl("span", { text: "" });
      statusEl.style.cssText = "font-size:12px;font-weight:500;";
      const updateStatus = (hotkey) => {
        if (!hotkey.trim()) {
          statusEl.textContent = "";
          statusEl.style.color = "";
          return;
        }
        const result = this.plugin.checkHotkeyConflictStatus(hotkey);
        const statusText = s.language === "zh" ? { shortcutNoConflict: "\u2713 \u65E0\u51B2\u7A81", shortcutConflictWin: "\u26A0 \u7CFB\u7EDF\u51B2\u7A81", shortcutConflictObsidian: `\u26A0 ${result.detail || "Obsidian \u51B2\u7A81"}`, shortcutConflictBoth: "\u26A0 \u53CC\u91CD\u51B2\u7A81" }[result.statusKey] : { shortcutNoConflict: "\u2713 OK", shortcutConflictWin: "\u26A0 System", shortcutConflictObsidian: `\u26A0 ${result.detail || "Obsidian conflict"}`, shortcutConflictBoth: "\u26A0 Both" }[result.statusKey];
        statusEl.textContent = statusText || "";
        statusEl.style.color = result.statusKey === "shortcutNoConflict" ? "#22863a" : "#e36209";
      };
      updateStatus(s.shortcuts[key] || "");
    }
    containerEl.createEl("h3", { text: t("ruleSection") }).style.cssText = "margin-top:24px;";
    new import_obsidian.Setting(containerEl).setName(t("ruleEditor")).addButton((btn) => {
      btn.setButtonText("\u6253\u5F00\u89C4\u5219\u7F16\u8F91\u5668");
      btn.onClick(() => new RuleEditorModal(this.app, this.plugin).open());
    });
    new import_obsidian.Setting(containerEl).setName(t("ruleExport")).addButton((btn) => {
      btn.setButtonText("\u5BFC\u51FA\u89C4\u5219");
      btn.onClick(() => {
        navigator.clipboard.writeText(JSON.stringify(s.ruleConfig, null, 2));
        new import_obsidian.Notice(t("succCopied"));
      });
    });
    new import_obsidian.Setting(containerEl).setName(t("ruleImport")).addButton((btn) => {
      btn.setButtonText("\u5BFC\u5165\u89C4\u5219");
      btn.onClick(() => new RuleImportModal(this.app, this.plugin).open());
    });
    new import_obsidian.Setting(containerEl).setName(t("ruleReset")).addButton((btn) => {
      btn.setButtonText("\u6062\u590D\u9ED8\u8BA4\u89C4\u5219");
      btn.onClick(() => __async(this, null, function* () {
        s.ruleConfig = DEFAULT_RULE_CONFIG();
        yield this.plugin.saveSettings();
        new import_obsidian.Notice(t("succReset"));
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("tutorial")).addButton((btn) => {
      btn.setButtonText("\u89C4\u5219\u6559\u7A0B");
      btn.onClick(() => new RuleTutorialModal(this.app, this.plugin).open());
    });
    containerEl.createEl("h3", { text: t("i18nSection") }).style.cssText = "margin-top:24px;";
    new import_obsidian.Setting(containerEl).setName(t("language")).addDropdown((dp) => {
      dp.addOption("zh", "\u4E2D\u6587");
      dp.addOption("en", "English");
      dp.setValue(s.language);
      dp.onChange((v) => __async(this, null, function* () {
        s.language = v;
        yield this.plugin.saveSettings();
        this.display();
      }));
    });
    containerEl.createEl("h3", { text: t("panelSizeSection") }).style.cssText = "margin-top:24px;";
    containerEl.createEl("p", { text: t("panelSizeDesc") }).style.cssText = "font-size:12px;color:var(--text-muted);margin-bottom:10px;";
    new import_obsidian.Setting(containerEl).setName(t("panelWidth")).addText((tc) => {
      tc.setValue(String(s.modalWidth)).onChange((v) => __async(this, null, function* () {
        const num = parseInt(v);
        if (!isNaN(num) && num >= s.modalMinWidth) {
          s.modalWidth = num;
          yield this.plugin.saveSettings();
        }
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("panelHeight")).addText((tc) => {
      tc.setValue(String(s.modalHeight)).onChange((v) => __async(this, null, function* () {
        const num = parseInt(v);
        if (!isNaN(num) && num >= s.modalMinHeight) {
          s.modalHeight = num;
          yield this.plugin.saveSettings();
        }
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("panelMinWidth")).addText((tc) => {
      tc.setValue(String(s.modalMinWidth)).onChange((v) => __async(this, null, function* () {
        const num = parseInt(v);
        if (!isNaN(num) && num > 0) {
          s.modalMinWidth = num;
          yield this.plugin.saveSettings();
        }
      }));
    });
    new import_obsidian.Setting(containerEl).setName(t("panelMinHeight")).addText((tc) => {
      tc.setValue(String(s.modalMinHeight)).onChange((v) => __async(this, null, function* () {
        const num = parseInt(v);
        if (!isNaN(num) && num > 0) {
          s.modalMinHeight = num;
          yield this.plugin.saveSettings();
        }
      }));
    });
    containerEl.createEl("h3", { text: t("aboutSection") }).style.cssText = "margin-top:24px;";
    containerEl.createEl("p", { text: `${t("version")}: 4.0.0 | NoteAlchemy \xB7 ${s.language === "zh" ? "AI \u5BF9\u8BDD\u70BC\u6210\u7ED3\u6784\u5316\u77E5\u8BC6" : "Turn AI conversations into structured knowledge"}` }).style.cssText = "font-size:12px;color:var(--text-muted);";
  }
};
var RuleEditorModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  open() {
    super.open();
    const s = this.plugin.settings;
    const t = (key) => this.plugin.t(key);
    this.titleEl.setText(t("ruleEditor"));
    this.contentEl.style.cssText = "padding:20px;max-height:80vh;overflow-y:auto;";
    const presetBar = this.contentEl.createDiv();
    presetBar.style.cssText = "display:flex;gap:8px;margin-bottom:16px;";
    const presets = [
      ["topicPreset", t("topicPreset")],
      ["academicPreset", t("academicPreset")],
      ["workPreset", t("workPreset")]
    ];
    for (const [key, label] of presets) {
      const btn = presetBar.createEl("button", { text: label });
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
  renderContent() {
    const s = this.plugin.settings;
    const t = (key) => this.plugin.t(key);
    const list = this.contentEl.createDiv();
    list.style.cssText = "display:flex;flex-direction:column;gap:12px;";
    for (const [name, topic] of Object.entries(s.ruleConfig.topics)) {
      const card = list.createDiv();
      card.style.cssText = "border:1px solid var(--border-color);border-radius:10px;padding:12px;background:var(--background-secondary);";
      const header = card.createDiv();
      header.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:8px;";
      const colorDot = header.createEl("span", { text: "\u25CF" });
      colorDot.style.cssText = `color:${topic.color};font-size:18px;`;
      const nameInput = header.createEl("input");
      nameInput.value = name;
      nameInput.style.cssText = "border:none;background:transparent;font-size:14px;font-weight:bold;outline:none;flex:1;";
      const delBtn = header.createEl("button", { text: "X" });
      delBtn.style.cssText = "border:none;background:transparent;cursor:pointer;font-size:14px;";
      delBtn.onclick = () => {
        delete s.ruleConfig.topics[name];
        this.plugin.saveSettings();
        card.remove();
      };
      const kwLabel = card.createEl("label", { text: t("topicKeywords") });
      kwLabel.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-bottom:4px;";
      const kwInput = card.createEl("input");
      kwInput.value = topic.keywords.join(", ");
      kwInput.style.cssText = "width:100%;padding:6px;border-radius:6px;border:1px solid var(--border-color);font-size:12px;margin-bottom:6px;box-sizing:border-box;";
      kwInput.onchange = () => {
        s.ruleConfig.topics[name].keywords = kwInput.value.split(",").map((k) => k.trim()).filter(Boolean);
        this.plugin.saveSettings();
      };
      const folderLabel = card.createEl("label", { text: t("topicFolder") });
      folderLabel.style.cssText = "font-size:11px;color:var(--text-muted);display:block;margin-bottom:4px;";
      const folderInput = card.createEl("input");
      folderInput.value = topic.folder;
      folderInput.style.cssText = "width:100%;padding:6px;border-radius:6px;border:1px solid var(--border-color);font-size:12px;box-sizing:border-box;";
      folderInput.onchange = () => {
        s.ruleConfig.topics[name].folder = folderInput.value;
        this.plugin.saveSettings();
      };
      const colorLabel = card.createEl("label", { text: t("topicColor") });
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
    const addBtn = this.contentEl.createEl("button", { text: `\u2795 ${t("addTopic")}` });
    addBtn.style.cssText = "margin-top:8px;padding:8px 16px;border-radius:8px;border:1px dashed var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    addBtn.onclick = () => {
      const newName = "\u65B0\u8BDD\u9898" + Date.now();
      s.ruleConfig.topics[newName] = {
        keywords: [],
        folder: "AI\u5B66\u4E60\u7B14\u8BB0/\u5176\u4ED6",
        template: "general",
        color: "#888888"
      };
      this.plugin.saveSettings();
      this.contentEl.empty();
      this.titleEl.setText(t("ruleEditor"));
      this.renderContent();
    };
  }
};
var RuleImportModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  open() {
    super.open();
    const t = (key) => this.plugin.t(key);
    this.titleEl.setText(t("ruleImport"));
    this.contentEl.style.cssText = "padding:20px;";
    const textarea = this.contentEl.createEl("textarea");
    textarea.style.cssText = "width:100%;height:200px;padding:10px;border-radius:8px;border:1px solid var(--border-color);font-family:inherit;font-size:13px;";
    textarea.placeholder = this.plugin.language === "zh" ? "\u5728\u6B64\u7C98\u8D34 JSON \u89C4\u5219..." : "Paste JSON rules here...";
    const btn = this.contentEl.createEl("button", { text: t("confirm") });
    btn.style.cssText = "margin-top:10px;padding:8px 24px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;";
    btn.onclick = () => __async(this, null, function* () {
      try {
        const imported = JSON.parse(textarea.value);
        this.plugin.settings.ruleConfig = imported;
        yield this.plugin.saveSettings();
        new import_obsidian.Notice(t("succImported"));
        this.close();
      } catch (e) {
        new import_obsidian.Notice("\u274C JSON \u683C\u5F0F\u9519\u8BEF");
      }
    });
  }
};
var RuleTutorialModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  open() {
    super.open();
    const t = (key) => this.plugin.t(key);
    this.titleEl.setText(t("ruleTutorialTitle"));
    this.contentEl.style.cssText = "padding:20px;max-height:80vh;overflow-y:auto;";
    const content = this.plugin.language === "zh" ? T.zh.ruleTutorialContent : T.en.ruleTutorialContent;
    this.contentEl.createEl("div", { cls: "markdown-preview-view" }).innerHTML = `<pre style="white-space:pre-wrap;font-family:inherit;">${content}</pre>`;
  }
};
var ShortcutHelpModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  open() {
    super.open();
    const lang = this.plugin.settings.language;
    const t = (key) => this.plugin.t(key);
    this.titleEl.setText(lang === "zh" ? "\u5FEB\u6377\u952E\u7ED1\u5B9A\u6559\u7A0B" : "Shortcut Binding Guide");
    this.contentEl.style.cssText = "padding:20px;max-height:80vh;overflow-y:auto;line-height:1.7;";
    const intro = this.contentEl.createEl("p");
    intro.style.cssText = "color:var(--text-muted);font-size:13px;margin-bottom:16px;";
    intro.textContent = lang === "zh" ? "\u63D2\u4EF6\u7684\u5FEB\u6377\u952E\u9700\u8981\u901A\u8FC7 Obsidian \u5185\u7F6E\u7684\u5FEB\u6377\u952E\u7CFB\u7EDF\u624B\u52A8\u7ED1\u5B9A\u3002\u6B65\u9AA4\u5982\u4E0B\uFF1A" : "NoteAlchemy shortcuts must be manually bound through Obsidian's built-in Hotkeys system. Steps:";
    const steps = lang === "zh" ? [
      ["1", "\u6253\u5F00 Obsidian \u8BBE\u7F6E", "\u70B9\u51FB\u5DE6\u4E0B\u89D2\u9F7F\u8F6E\u56FE\u6807 \u2699\uFE0F"],
      ["2", "\u8FDB\u5165\u5FEB\u6377\u952E\u8BBE\u7F6E", "\u70B9\u51FB\u300C\u5FEB\u6377\u952E\u300D\u9009\u9879\u5361\uFF08\u6216\u641C\u7D22 hotkeys\uFF09"],
      ["3", "\u641C\u7D22\u63D2\u4EF6\u547D\u4EE4", "\u5728\u641C\u7D22\u6846\u8F93\u5165 NoteAlchemy \u6216\u547D\u4EE4\u5173\u952E\u5B57\uFF08\u5982 analyze\u3001panel\uFF09"],
      ["4", "\u70B9\u51FB\u7ED1\u5B9A", "\u627E\u5230\u5BF9\u5E94\u547D\u4EE4\uFF0C\u70B9\u51FB\u53F3\u4FA7\u8F93\u5165\u6846\uFF0C\u6309\u4E0B\u4F60\u60F3\u8BBE\u7F6E\u7684\u5FEB\u6377\u952E\u7EC4\u5408"],
      ["5", "\u4FDD\u5B58", "\u81EA\u52A8\u4FDD\u5B58\uFF0C\u65E0\u9700\u989D\u5916\u64CD\u4F5C"]
    ] : [
      ["1", "Open Obsidian Settings", "Click the gear icon \u2699\uFE0F at bottom-left"],
      ["2", "Go to Hotkeys", "Click the 'Hotkeys' tab (or search 'hotkeys')"],
      ["3", "Search plugin commands", "Type 'NoteAlchemy' or command name (e.g. analyze, panel) in search box"],
      ["4", "Bind shortcut", "Click the input field next to the command, then press your desired key combo"],
      ["5", "Save", "Auto-saved, no extra action needed"]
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
    const tableTitle = this.contentEl.createEl("h4");
    tableTitle.style.cssText = "margin-top:20px;margin-bottom:10px;font-size:14px;";
    tableTitle.textContent = lang === "zh" ? "\u63A8\u8350\u5FEB\u6377\u952E\u65B9\u6848\uFF08\u53EF\u5728\u63D2\u4EF6\u8BBE\u7F6E\u9875\u4E00\u952E\u5E94\u7528\uFF09" : "Recommended Schemes (apply in plugin settings)";
    const shortcuts = [
      ["\u667A\u80FD\u5206\u6790 / Smart Analyze", "Ctrl+Shift+A"],
      ["\u5FEB\u901F\u521B\u5EFA / Quick Create", "Ctrl+Shift+N"],
      ["\u6253\u5F00\u9762\u677F / Open Panel", "Ctrl+Shift+V"],
      ["\u6253\u5F00\u4EEA\u8868\u76D8 / Open Dashboard", "Ctrl+Shift+D"],
      ["\u5168\u5C40\u76D1\u542C / Global Monitor", "Ctrl+Shift+L"]
    ];
    const table = this.contentEl.createEl("table");
    table.style.cssText = "width:100%;border-collapse:collapse;font-size:13px;";
    const thStyle = "background:var(--background-secondary);padding:8px 12px;text-align:left;border-bottom:1px solid var(--border-color);";
    const tdStyle = "padding:8px 12px;border-bottom:1px solid var(--border-color);";
    table.innerHTML = `
      <tr>
        <th style="${thStyle}">${lang === "zh" ? "\u529F\u80FD" : "Command"}</th>
        <th style="${thStyle}">${lang === "zh" ? "\u5FEB\u6377\u952E" : "Shortcut"}</th>
      </tr>
      ${shortcuts.map(([cmd, key]) => `
        <tr>
          <td style="${tdStyle}">${cmd}</td>
          <td style="${tdStyle};font-family:monospace;background:var(--background-secondary);border-radius:4px;display:inline-block;">${key}</td>
        </tr>
      `).join("")}
    `;
    const tip = this.contentEl.createEl("p");
    tip.style.cssText = "margin-top:16px;padding:12px;background:#fef3c7;border-radius:8px;font-size:12px;color:#92400e;";
    tip.textContent = lang === "zh" ? "\u{1F4A1} \u63D0\u793A\uFF1AObsidian \u7684\u5FEB\u6377\u952E\u8BBE\u7F6E\u754C\u9762\u652F\u6301\u6A21\u7CCA\u641C\u7D22\uFF0C\u641C\u7D22\u300CSmart\u300D\u6216\u300CPanel\u300D\u4E5F\u80FD\u627E\u5230\u5BF9\u5E94\u547D\u4EE4\u3002" : "\u{1F4A1} Tip: Obsidian's Hotkeys UI supports fuzzy search \u2014 try searching 'Smart' or 'Panel' to find commands.";
  }
};
var SuggestionPreviewModal = class extends import_obsidian.Modal {
  constructor(app, plugin, chunk) {
    super(app);
    this.plugin = plugin;
    this.chunk = chunk;
  }
  open() {
    super.open();
    this.modalEl.style.width = "95vw";
    this.modalEl.style.maxWidth = "1400px";
    this.modalEl.style.maxHeight = "90vh";
    this.modalEl.style.resize = "both";
    this.modalEl.style.overflow = "auto";
    this.modalEl.style.left = "50%";
    this.modalEl.style.top = "5vh";
    this.modalEl.style.transform = "translateX(-50%)";
    this.render();
    this.setupDraggable();
  }
  setupDraggable() {
    const modal = this.modalEl;
    const titleBar = this.titleEl;
    let isDragging = false;
    let startX = 0, startY = 0, startLeft = 0, startTop = 0;
    titleBar.style.cssText += ";cursor:move;user-select:none;";
    titleBar.addEventListener("mousedown", (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = modal.offsetLeft;
      startTop = modal.offsetTop;
      modal.style.transform = "none";
    });
    document.addEventListener("mousemove", (e) => {
      if (!isDragging)
        return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      modal.style.left = startLeft + dx + "px";
      modal.style.top = startTop + dy + "px";
    });
    document.addEventListener("mouseup", () => {
      isDragging = false;
    });
  }
  getTypeLabel(type) {
    const typeMap = {
      correction: { label: "\u7EA0\u6B63", color: "#3b82f6" },
      warning: { label: "\u8B66\u544A", color: "#f59e0b" },
      tip: { label: "\u63D0\u793A", color: "#10b981" },
      addition: { label: "\u8865\u5145", color: "#ec4899" },
      polish: { label: "\u6DA6\u8272", color: "#8b5cf6" },
      format: { label: "\u683C\u5F0F", color: "#64748b" }
    };
    return typeMap[type] || { label: type, color: "#64748b" };
  }
  render() {
    var _a;
    const { contentEl } = this;
    contentEl.empty();
    const lang = this.plugin.settings.language === "zh";
    this.titleEl.setText(lang ? "AI \u6539\u8FDB\u5EFA\u8BAE" : "AI Improvement Suggestions");
    contentEl.style.cssText = "padding:20px;max-height:90vh;overflow-y:auto;width:95vw;max-width:1400px;";
    const hintEl = contentEl.createDiv();
    hintEl.style.cssText = "font-size:11px;color:var(--text-muted);margin-bottom:12px;";
    hintEl.textContent = lang ? "\u{1F4A1} \u63D0\u793A\uFF1A\u70B9\u51FB\u6BCF\u6761\u5EFA\u8BAE\u53F3\u4FA7\u7684 \u2713 \u6216 \u2717 \u6309\u94AE\u6765\u91C7\u7EB3\u6216\u62D2\u7EDD\uFF0C\u6700\u540E\u70B9\u51FB\u5E95\u90E8\u6309\u94AE\u5E94\u7528\u60A8\u7684\u9009\u62E9" : "\u{1F4A1} Tip: Click \u2713 or \u2717 on each suggestion to accept or reject, then apply your choices with the bottom buttons";
    const fileInfo = contentEl.createDiv();
    fileInfo.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;padding:12px;background:var(--background-secondary);border-radius:8px;";
    const fileName = fileInfo.createDiv();
    fileName.style.cssText = "display:flex;align-items:center;gap:8px;";
    fileName.createEl("span", { text: "\u{1F4C4} " + (((_a = this.chunk.originalPath) == null ? void 0 : _a.split("/").pop()) || this.chunk.title) }).style.cssText = "font-size:14px;font-weight:bold;";
    const summaryTag = fileInfo.createEl("span", { text: this.chunk.summary });
    summaryTag.style.cssText = "font-size:11px;padding:3px 10px;background:#7c3aed22;color:#7c3aed;border-radius:12px;";
    const suggestions = this.chunk.suggestions || [];
    const statsEl = contentEl.createDiv();
    statsEl.style.cssText = "display:flex;gap:8px;margin-bottom:16px;";
    const accepted = suggestions.filter((s) => s.accepted === true).length;
    const rejected = suggestions.filter((s) => s.accepted === false).length;
    const pending = suggestions.filter((s) => s.accepted === void 0).length;
    const stat = (text, color) => {
      const el = statsEl.createEl("span", { text });
      el.style.cssText = `font-size:11px;padding:3px 10px;background:${color}22;color:${color};border-radius:12px;`;
    };
    stat(`${lang ? "\u5F85\u51B3\u5B9A" : "Pending"}: ${pending}`, "#64748b");
    stat(`${lang ? "\u91C7\u7EB3" : "Accept"}: ${accepted}`, "#10b981");
    stat(`${lang ? "\u62D2\u7EDD" : "Reject"}: ${rejected}`, "#ef4444");
    if (suggestions.length === 0) {
      const emptyEl = contentEl.createDiv();
      emptyEl.style.cssText = "text-align:center;padding:40px;color:var(--text-muted);";
      emptyEl.textContent = lang ? "AI \u672A\u53D1\u73B0\u95EE\u9898\uFF0C\u7B14\u8BB0\u5DF2\u7ECF\u5F88\u5B8C\u5584\u4E86\uFF01" : "AI found no issues, the note looks great!";
    } else {
      suggestions.forEach((suggestion, idx) => {
        this.renderSuggestionCard(contentEl, suggestion, idx);
      });
    }
    const footer = contentEl.createDiv();
    footer.style.cssText = "display:flex;gap:8px;padding-top:16px;border-top:1px solid var(--border-color);";
    const applyBtn = footer.createEl("button", { text: lang ? "\u5E94\u7528\u5DF2\u9009\u5EFA\u8BAE" : "Apply Selected" });
    applyBtn.style.cssText = "flex:2;padding:10px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;font-size:13px;font-weight:bold;";
    applyBtn.onclick = () => __async(this, null, function* () {
      try {
        yield this.plugin.applySelectedSuggestions(this.chunk);
        new import_obsidian.Notice(lang ? "\u5DF2\u5E94\u7528\u6539\u8FDB\u5EFA\u8BAE\uFF01" : "Improvements applied!");
        this.close();
      } catch (err) {
        new import_obsidian.Notice(`${lang ? "\u5E94\u7528\u5931\u8D25\uFF1A" : "Apply failed: "}${err.message}`);
      }
    });
    const selectAllBtn = footer.createEl("button", { text: lang ? "\u5168\u90E8\u91C7\u7EB3" : "Accept All" });
    selectAllBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    selectAllBtn.onclick = () => {
      var _a2;
      (_a2 = this.chunk.suggestions) == null ? void 0 : _a2.forEach((s) => s.accepted = true);
      this.render();
    };
    const rejectAllBtn = footer.createEl("button", { text: lang ? "\u5168\u90E8\u62D2\u7EDD" : "Reject All" });
    rejectAllBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    rejectAllBtn.onclick = () => {
      var _a2;
      (_a2 = this.chunk.suggestions) == null ? void 0 : _a2.forEach((s) => s.accepted = false);
      this.render();
    };
    const skipBtn = footer.createEl("button", { text: lang ? "\u53D6\u6D88" : "Cancel" });
    skipBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    skipBtn.onclick = () => this.close();
  }
  renderSuggestionCard(parent, suggestion, idx) {
    const lang = this.plugin.settings.language === "zh";
    const typeInfo = this.getTypeLabel(suggestion.type);
    const card = parent.createDiv();
    card.style.cssText = "border:1px solid var(--border-color);border-radius:10px;margin-bottom:12px;overflow:hidden;";
    const header = card.createDiv();
    header.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--background-secondary);";
    const headerLeft = header.createDiv();
    headerLeft.style.cssText = "display:flex;align-items:center;gap:10px;";
    const num = headerLeft.createEl("span", { text: `#${idx + 1}` });
    num.style.cssText = "font-size:12px;font-weight:bold;color:var(--text-muted);";
    const tag = headerLeft.createEl("span", { text: typeInfo.label });
    tag.style.cssText = `font-size:11px;padding:2px 8px;background:${typeInfo.color}22;color:${typeInfo.color};border-radius:10px;`;
    const title = headerLeft.createEl("span", { text: suggestion.title });
    title.style.cssText = "font-size:13px;font-weight:bold;";
    const btnGroup = header.createDiv();
    btnGroup.style.cssText = "display:flex;gap:6px;";
    const acceptBtn = btnGroup.createEl("button", { text: "\u2713" });
    acceptBtn.style.cssText = `padding:4px 12px;border-radius:6px;border:none;cursor:pointer;font-size:12px;background:${suggestion.accepted === true ? "#10b981" : "var(--background-primary)"};color:${suggestion.accepted === true ? "white" : "#10b981"};`;
    acceptBtn.onclick = () => {
      suggestion.accepted = true;
      this.render();
    };
    const rejectBtn = btnGroup.createEl("button", { text: "\u2717" });
    rejectBtn.style.cssText = `padding:4px 12px;border-radius:6px;border:none;cursor:pointer;font-size:12px;background:${suggestion.accepted === false ? "#ef4444" : "var(--background-primary)"};color:${suggestion.accepted === false ? "white" : "#ef4444"};`;
    rejectBtn.onclick = () => {
      suggestion.accepted = false;
      this.render();
    };
    const body = card.createDiv();
    body.style.cssText = "padding:14px;";
    const reasonEl = body.createDiv();
    reasonEl.style.cssText = "font-size:12px;color:var(--text-secondary);margin-bottom:10px;";
    reasonEl.textContent = `\u{1F4AC} ${suggestion.reason}`;
    if (suggestion.location) {
      const locationEl = body.createDiv();
      locationEl.style.cssText = "font-size:11px;color:var(--text-muted);margin-bottom:10px;";
      locationEl.textContent = `\u{1F4CD} ${suggestion.location}`;
    }
    const compareContainer = body.createDiv();
    compareContainer.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;";
    const originalPanel = compareContainer.createDiv();
    originalPanel.style.cssText = "border:1px solid #ef444422;border-radius:8px;overflow:hidden;";
    const originalHeader = originalPanel.createDiv();
    originalHeader.style.cssText = "padding:6px 10px;background:#ef444411;font-size:11px;color:#ef4444;";
    originalHeader.textContent = lang ? "\u{1F4DD} \u539F\u6587" : "\u{1F4DD} Original";
    const originalContent = originalPanel.createEl("pre");
    originalContent.textContent = suggestion.original || (lang ? "\uFF08\u65E0\uFF09" : "(none)");
    originalContent.style.cssText = "padding:10px;font-size:11px;line-height:1.5;max-height:300px;overflow-y:auto;margin:0;white-space:pre-wrap;word-break:break-all;";
    const suggestedPanel = compareContainer.createDiv();
    suggestedPanel.style.cssText = "border:1px solid #10b98122;border-radius:8px;overflow:hidden;";
    const suggestedHeader = suggestedPanel.createDiv();
    suggestedHeader.style.cssText = "padding:6px 10px;background:#10b98111;font-size:11px;color:#10b981;";
    suggestedHeader.textContent = lang ? "\u2728 \u5EFA\u8BAE" : "\u2728 Suggested";
    const suggestedContent = suggestedPanel.createEl("pre");
    suggestedContent.textContent = suggestion.suggested || (lang ? "\uFF08\u65E0\uFF09" : "(none)");
    suggestedContent.style.cssText = "padding:10px;font-size:11px;line-height:1.5;max-height:300px;overflow-y:auto;margin:0;white-space:pre-wrap;word-break:break-all;";
  }
};
var PreviewModal = class extends import_obsidian.Modal {
  constructor(app, plugin, chunks, targetChunk = null) {
    super(app);
    this.plugin = plugin;
    this.chunks = chunks;
    this.targetChunk = targetChunk;
  }
  open() {
    super.open();
    const t = (key) => this.plugin.t(key);
    this.titleEl.setText(t("previewTitle"));
    this.contentEl.style.cssText = "padding:20px;max-height:85vh;overflow-y:auto;width:800px;";
    const tabs = this.contentEl.createDiv();
    tabs.style.cssText = "display:flex;gap:4px;margin-bottom:16px;";
    const tabs_data = [
      ["tabPreview", t("tabPreview")],
      ["tabDiff", t("tabDiff")],
      ["tabLinks", t("tabLinks")]
    ];
    let activeTab = "tabPreview";
    const tabContents = {};
    for (const [tabId, label] of tabs_data) {
      const btn = tabs.createEl("button", { text: label });
      btn.style.cssText = `padding:6px 14px;border-radius:8px;border:none;cursor:pointer;font-size:12px;background:${activeTab === tabId ? "#7c3aed" : "var(--background-secondary)"};color:${activeTab === tabId ? "white" : "var(--text-secondary)"};`;
      btn.onclick = () => {
        activeTab = tabId;
        Object.entries(tabContents).forEach(([k, el]) => {
          el.style.display = k === tabId ? "block" : "none";
        });
        tabs.querySelectorAll("button").forEach((b, i) => {
          const isActive = ["tabPreview", "tabDiff", "tabLinks"][i] === tabId;
          b.style.background = isActive ? "#7c3aed" : "var(--background-secondary)";
          b.style.color = isActive ? "white" : "var(--text-secondary)";
        });
      };
      tabContents[tabId] = this.contentEl.createDiv();
      tabContents[tabId].style.cssText = "display:none;";
    }
    tabContents["tabPreview"].style.display = "block";
    const previewContent = tabContents["tabPreview"];
    for (const chunk of this.chunks) {
      const notePreview = previewContent.createDiv();
      notePreview.style.cssText = "border:1px solid var(--border-color);border-radius:10px;padding:16px;margin-bottom:12px;";
      const noteHeader = notePreview.createDiv();
      noteHeader.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;";
      noteHeader.createEl("h3", { text: chunk.title }).style.cssText = "margin:0;font-size:15px;";
      const folder = noteHeader.createEl("span", { text: `\u{1F4C2} ${chunk.targetFolder}` });
      folder.style.cssText = "font-size:11px;color:var(--text-muted);";
      const fmEl = notePreview.createEl("pre");
      const fm = this.plugin.composeNote(chunk).split("---")[1] || "";
      fmEl.textContent = `---
${fm}`;
      fmEl.style.cssText = "background:var(--background-secondary);padding:10px;border-radius:6px;font-size:12px;overflow-x:auto;margin-bottom:10px;";
      const bodyEl = notePreview.createEl("div");
      bodyEl.innerHTML = chunk.newBody.replace(/\n/g, "<br>");
      bodyEl.style.cssText = "font-size:13px;line-height:1.6;max-height:200px;overflow:hidden;position:relative;";
      bodyEl.style.setProperty("mask-image", "linear-gradient(to bottom, black 60%, transparent 100%)");
    }
    const diffContent = tabContents["tabDiff"];
    for (const chunk of this.chunks.filter((c) => c.action === "append" || c.action === "merge")) {
      if (chunk.candidates.length > 0) {
        const diffEl = diffContent.createDiv();
        diffEl.style.cssText = "border:1px solid var(--border-color);border-radius:10px;padding:14px;margin-bottom:10px;";
        diffEl.createEl("h4", { text: chunk.candidates[0].path.split("/").pop() || "" }).style.cssText = "margin:0 0 8px 0;font-size:13px;";
        const diffTable = diffEl.createEl("table");
        diffTable.style.cssText = "width:100%;font-size:12px;border-collapse:collapse;";
        diffTable.innerHTML = `
          <tr style="background:var(--background-secondary);">
            <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border-color);">\u7C7B\u578B</th>
            <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border-color);">\u5185\u5BB9</th>
          </tr>
          <tr>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);color:#16a34a;">${t("diffAdd")}</td>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);font-size:12px;">${chunk.content.slice(0, 200)}...</td>
          </tr>
          <tr>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);color:#7c3aed;">\u6807\u7B7E</td>
            <td style="padding:6px 10px;border-bottom:1px solid var(--border-color);font-size:12px;">+ ${chunk.primaryTopic}</td>
          </tr>
        `;
      }
    }
    if (diffContent.children.length === 0) {
      diffContent.createEl("p", { text: this.plugin.language === "zh" ? "\u6682\u65E0\u53D8\u66F4\u5BF9\u6BD4\u5185\u5BB9\uFF08\u4EC5\u8FFD\u52A0/\u5408\u5E76\u64CD\u4F5C\u6709\u5BF9\u6BD4\uFF09" : "No diff content (only for append/merge actions)" }).style.cssText = "color:var(--text-muted);font-size:13px;text-align:center;padding:20px;";
    }
    const linksContent = tabContents["tabLinks"];
    for (const chunk of this.chunks) {
      if (chunk.autoLinks.length > 0) {
        const linkEl = linksContent.createDiv();
        linkEl.style.cssText = "padding:10px 0;border-bottom:1px solid var(--border-color);";
        linkEl.createEl("strong", { text: chunk.title }).style.cssText = "font-size:13px;display:block;margin-bottom:6px;";
        const linkList = linkEl.createDiv();
        for (const link of chunk.autoLinks) {
          const linkTag = linkList.createEl("span", { text: `[[${link.target}]]` });
          linkTag.style.cssText = "display:inline-block;padding:2px 8px;background:#7c3aed22;color:#7c3aed;border-radius:6px;font-size:12px;margin:2px;";
          linkTag.title = link.reason;
        }
      }
    }
    if (linksContent.children.length === 0) {
      linksContent.createEl("p", { text: this.plugin.language === "zh" ? "\u6682\u65E0\u81EA\u52A8\u53CC\u94FE\uFF08\u5206\u6790\u540E\u81EA\u52A8\u751F\u6210\uFF09" : "No auto bi-links yet (generated after analysis)" }).style.cssText = "color:var(--text-muted);font-size:13px;text-align:center;padding:20px;";
    }
    const footer = this.contentEl.createDiv();
    footer.style.cssText = "display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid var(--border-color);";
    const saveBtn = footer.createEl("button", { text: t("saveBtn") });
    saveBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:none;background:#7c3aed;color:white;cursor:pointer;font-size:13px;font-weight:bold;";
    saveBtn.onclick = () => {
      this.plugin.saveAllChunks(this.chunks);
      this.close();
    };
    const closeBtn = footer.createEl("button", { text: t("cancel") });
    closeBtn.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
    closeBtn.onclick = () => this.close();
  }
};
var DashboardModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  open() {
    return __async(this, null, function* () {
      var _a;
      __superGet(DashboardModal.prototype, this, "open").call(this);
      const t = (key) => this.plugin.t(key);
      this.titleEl.setText(t("dashboardTitle"));
      this.contentEl.style.cssText = "padding:20px;max-height:85vh;overflow-y:auto;width:700px;";
      const files = this.app.vault.getMarkdownFiles();
      const tagMap = {};
      const monthMap = {};
      let recentFiles = [...files].sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 10);
      for (const file of files) {
        const cache = this.app.metadataCache.getFileCache(file);
        ((cache == null ? void 0 : cache.tags) || []).forEach((t2) => {
          const tag = t2.tag.replace("#", "");
          tagMap[tag] = (tagMap[tag] || 0) + 1;
        });
        const month = new Date(file.stat.mtime).toISOString().slice(0, 7);
        monthMap[month] = (monthMap[month] || 0) + 1;
      }
      const thisMonth = new Date().toISOString().slice(0, 7);
      const monthCount = monthMap[thisMonth] || 0;
      const stats = this.contentEl.createDiv();
      stats.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;";
      const statCards = [
        [t("totalNotes"), String(files.length), ""],
        [t("totalTags"), String(Object.keys(tagMap).length), ""],
        [t("thisMonth"), String(monthCount), "\u{1F4C5}"]
      ];
      for (const [label, value, icon] of statCards) {
        const card = stats.createDiv();
        card.style.cssText = "background:var(--background-secondary);border-radius:10px;padding:16px;text-align:center;";
        card.createEl("div", { text: icon }).style.cssText = "font-size:24px;margin-bottom:6px;";
        card.createEl("div", { text: value }).style.cssText = "font-size:24px;font-weight:bold;";
        card.createEl("div", { text: label }).style.cssText = "font-size:12px;color:var(--text-muted);";
      }
      const tagSection = this.contentEl.createDiv();
      tagSection.style.cssText = "margin-bottom:20px;";
      tagSection.createEl("h3", { text: t("tagDist") }).style.cssText = "font-size:14px;margin-bottom:10px;";
      const sortedTags = Object.entries(tagMap).sort((a, b) => b[1] - a[1]).slice(0, 15);
      const maxCount = ((_a = sortedTags[0]) == null ? void 0 : _a[1]) || 1;
      for (const [tag, count] of sortedTags) {
        const bar = tagSection.createDiv();
        bar.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:4px;";
        const tagLabel = bar.createEl("span", { text: tag });
        tagLabel.style.cssText = "font-size:12px;min-width:80px;";
        const barFill = bar.createDiv();
        barFill.style.cssText = `flex:1;height:16px;background:#7c3aed;border-radius:4px;width:${count / maxCount * 100}%;`;
        const countLabel = bar.createEl("span", { text: String(count) });
        countLabel.style.cssText = "font-size:11px;color:var(--text-muted);min-width:20px;text-align:right;";
      }
      const recentSection = this.contentEl.createDiv();
      recentSection.style.cssText = "margin-bottom:20px;";
      recentSection.createEl("h3", { text: t("recentNotes") }).style.cssText = "font-size:14px;margin-bottom:10px;";
      for (const file of recentFiles) {
        const row = recentSection.createDiv();
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-color);";
        const fileName = row.createEl("span", { text: file.basename });
        fileName.style.cssText = "font-size:13px;cursor:pointer;";
        fileName.onclick = () => this.app.workspace.getLeaf().openFile(file);
        const date = row.createEl("span", { text: new Date(file.stat.mtime).toLocaleDateString() });
        date.style.cssText = "font-size:11px;color:var(--text-muted);";
      }
      const scanBtn = this.contentEl.createEl("button", { text: t("scanVault") });
      scanBtn.style.cssText = "width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-color);background:transparent;cursor:pointer;font-size:13px;";
      scanBtn.onclick = () => {
        this.plugin.scanVaultForLinks();
        this.close();
      };
    });
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {});
