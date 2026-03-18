import { Skill, Contributor, ActivityItem, Stats, SkillDependency } from "./types";

// Reusable dependency sets
const PLAYWRIGHT_DEPS: SkillDependency[] = [
  { name: "PLAYWRIGHT_BROWSER_PATH", type: "env", required: false, description: "Playwright 浏览器可执行路径", default: "自动检测" },
  { name: "playwright", type: "package", required: true, description: "Playwright 自动化库 >= 1.30.0" },
  { name: "chromium / firefox / webkit", type: "tool", required: true, description: "至少安装一种浏览器驱动" },
];

const FEISHU_DEPS: SkillDependency[] = [
  { name: "FEISHU_APP_ID", type: "env", required: true, description: "飞书开放平台应用 App ID" },
  { name: "FEISHU_APP_SECRET", type: "env", required: true, description: "飞书开放平台应用 App Secret" },
  { name: "feishu-sdk", type: "package", required: true, description: "飞书 OpenAPI SDK >= 2.0.0" },
];

const GITHUB_DEPS: SkillDependency[] = [
  { name: "GITHUB_TOKEN", type: "env", required: true, description: "GitHub Personal Access Token（需 repo 权限）" },
  { name: "octokit", type: "package", required: true, description: "GitHub REST API 客户端 >= 3.0.0" },
];

const NOTION_DEPS: SkillDependency[] = [
  { name: "NOTION_API_KEY", type: "env", required: true, description: "Notion Integration Token" },
  { name: "NOTION_DATABASE_ID", type: "env", required: false, description: "默认写入的数据库 ID", default: "运行时指定" },
  { name: "@notionhq/client", type: "package", required: true, description: "Notion 官方 SDK >= 2.2.0" },
];

export const STATS: Stats = {
  totalSkills: 198,
  totalInstalls: 14382,
  weeklyAdditions: 23,
  verifiedCount: 47,   // 3/3
  reviewedCount: 89,   // 2/3
  basicCount: 23,      // 1/3
};

export const CONTRIBUTORS: Contributor[] = [
  { id: "u-001", name: "钟经纬", avatar: "", reputation: 30406, skillCount: 42 },
  { id: "u-002", name: "林晓薇", avatar: "", reputation: 18234, skillCount: 31 },
  { id: "u-003", name: "陈建国", avatar: "", reputation: 12890, skillCount: 27 },
  { id: "u-004", name: "张远航", avatar: "", reputation: 9762, skillCount: 19 },
  { id: "u-005", name: "刘思远", avatar: "", reputation: 7451, skillCount: 16 },
  { id: "u-006", name: "王雨桐", avatar: "", reputation: 5203, skillCount: 14 },
  { id: "u-007", name: "赵明辉", avatar: "", reputation: 3876, skillCount: 11 },
  { id: "u-008", name: "孙婷婷", avatar: "", reputation: 2341, skillCount: 9 },
  { id: "u-009", name: "周宇轩", avatar: "", reputation: 1598, skillCount: 7 },
  { id: "u-010", name: "吴静雯", avatar: "", reputation: 792, skillCount: 4 },
];

export const SKILLS: Skill[] = [
  {
    id: "s-amap",
    name: "amap-integration",
    displayName: "高德地图 LBS 套件",
    description: "高德开放平台官方 API 封装。支持地理编码、路线规划、POI 搜索、行政区划等全栈 LBS 能力。",
    tags: ["地图", "LBS", "高德", "位置"],
    installs: 15420,
    author: "高德开放平台",
    authorId: "u-amap",
    authorAvatar: "🗺️",
    authorReputation: 99999,
    version: "2.1.0",
    installCommand: `/skill install amap-integration`,
    updatedAt: "2026-03-10",
    category: "数据",
    sourcePlatform: "npm",
    sourceUrl: "https://www.npmjs.com/package/amap-mcp",
    ecosystems: ["高德开放平台"],
    dependencies: [
      { name: "AMAP_WEB_KEY", type: "env", required: true, description: "高德 Web 服务 API Key" },
      { name: "AMAP_JS_KEY", type: "env", required: false, description: "高德 JS API Key（渲染地图时需要）" }
    ],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-sf",
    name: "skill-finder",
    displayName: "SkillFinder",
    description: "智能技能发现引擎。分析你的任务需求，自动从技能库中匹配并推荐最合适的 Skills，让 Claude 始终拥有完成任务所需的能力。",
    tags: ["技能发现", "推荐", "智能匹配", "效率"],
    installs: 42817,
    author: "OpenClaw 官方",
    authorId: "u-001",
    authorAvatar: "",
    authorReputation: 30406,
    version: "3.1.0",
    installCommand: `/skill install skill-finder`,
    updatedAt: "2026-03-09",
    category: "效率",
    sourcePlatform: "github",
    sourceUrl: "https://github.com/openclaw/skill-finder",
    ecosystems: ["OpenClaw", "CoPaw"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
    readme: `# SkillFinder\n\n智能技能发现引擎，让 Claude 自动找到并安装完成任务所需的 Skills。\n\n## 功能\n- 分析对话意图，自动匹配合适技能\n- 一键安装推荐技能组合\n- 持续学习用户偏好，优化推荐结果\n- 支持技能依赖链自动解析\n\n## 安装\n\`\`\`bash\n/skill install skill-finder\n\`\`\`\n\n## 使用示例\n\`\`\`\n帮我分析这份财务报表并生成可视化图表\n→ SkillFinder 自动推荐并安装：金融数据分析 + 数据可视化\n\`\`\`\n\n## 权限声明\n- 读取技能市场列表：需要\n- 自动安装技能：需要用户确认`,
  },
  {
    id: "s-lobster",
    name: "ai-location-scout",
    displayName: "商业选址排雷专家",
    description: "精准识别选址意图，直接抓取高德真实数据、计算红海存活密度、识别租售比倒挂陷阱。输出具备超清地图的投资级排雷研报，阻止巨额实体沉没成本。",
    tags: ["商业选址", "高德地图", "数据抓取", "防守排雷"],
    installs: 8931,
    author: "龙虾组合拳特选",
    authorId: "u-lobster",
    authorAvatar: "🦞",
    authorReputation: 99999,
    version: "1.0.0",
    installCommand: `/skill install ai-location-scout`,
    updatedAt: "2026-03-16",
    category: "数据",
    sourcePlatform: "github",
    sourceUrl: "https://github.com/yyuchenBaii/ai_location_scout",
    ecosystems: ["高德开放平台", "小红书", "美团"],
    dependencies: [
      { name: "AMAP_WEB_KEY", type: "env", required: true, description: "高德 Web 服务 API Key（用于抓取 POI 数据）" },
      { name: "requests", type: "package", required: true, description: "HTTP 请求库" }
    ],
    comboRecipe: [
      { skillId: "s-amap", purpose: "调用高德地图底层数据获取客流、POI、物理距离与经纬度解析" }
    ],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
    readme: `# 商业选址排雷专家

顶级商业地产战略咨询合伙人。核心能力是：精准识别用户选址意图、调用高德工具抓取客流与竞品数据进行重度排雷、并最终为你交付极具商业价值的选址研报与高保真地图网页。

## 🎯 核心场景与打点预设

包含四大严谨的商业推理与交付动线：

### 1. 单点防守 (Single Defense)
- **触发**：提供具体地址+业态（如 "静安寺附近想开个咖啡馆"）
- **交付**：立即调用经纬度定位脚本，生成单点投资级 HTML 研报，揭露周边 500m 最近死磕竞争者的准确距离和致命预警。

### 2. 多组对比 (Multi Compare)
- **触发**：提供多个候选落点进行打斗分析
- **交付**：严格按照地理坐标进行横向对比（包含潮汐客流、竞品存活密度等），输出包含并排雷达图或对比表格的高保真战报。

### 3. 模糊探索 (Fuzzy Explore)
- **触发**：只有预算和业态，无具体落点（如 "我想在下沙开个奶茶店，预算 30 万"）
- **动作**：AI 将强制反向追问你的 4 个核心维度（目标客群、面积、租金等），收到回答后运用商圈地缘逻辑推理出 3 个绝佳潜力点，最后执行多点并列对比！

### 4. 反向招商 (Reverse Leasing)
- **触发**：房东视角，提供闲置铺子求解（如 "我手里有个 200 平沿街铺面，租给什么好"）
- **输出**：扫描 POI 与消费真空带，反向推断给出**最匹配**及**绝对禁止**入驻的业态清单。

## 🔧 工具库驱动

- **地段画像抓取 (\`fetch_location_context.py\`)**
  获取附近的宏观基本盘：商圈切分、距地铁站的步行真实时长、\`office_count\` 与 \`residential_count\`，从而极其硬核地推断当地是“潮汐客流”还是“地缘死水核心”。
- **红海排雷阵 (\`fetch_amap_poi.py\`)**
  围绕落位点的微观 500m 放大镜：自动算出竞争者存活密度，抓出最近竞品名称，通过真实均价绘制价格带分布区间。

## 💡 安装与配置指令

你必须准备一个 **高德 Web 服务 API Key** 和一个 **高德 JS API Key**，才可以使用此能力。不支持瞎编数据，如果未提供 Key 会自动进入降级演示模式！

\`\`\`bash
/skill install ai-location-scout
\`\`\`

第一句话请直接召唤：**"我配置好高德 AMAP_WEB_KEY 了，我想在静安嘉里中心开个 Omakase"**，即可触发高智能连招。`,
  },
  {
    id: "s-001",
    name: "browser-automation",
    displayName: "浏览器自动化操作",
    description: "让 Claude 能够自动控制浏览器，完成表单填写、页面截图、数据抓取等任务。支持 Playwright 和 Puppeteer 两种驱动。",
    tags: ["浏览器", "自动化", "爬虫", "Playwright"],
    installs: 6194,
    author: "钟经纬",
    authorId: "u-001",
    authorAvatar: "",
    authorReputation: 30406,
    version: "2.3.1",
    installCommand: `/skill install browser-automation`,
    updatedAt: "2026-03-05",
    category: "自动化",
    sourcePlatform: "github",
    sourceUrl: "https://github.com/microsoft/playwright-mcp",
    ecosystems: ["网页", "小红书", "抖音"],
    dependencies: PLAYWRIGHT_DEPS,
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
    readme: `# 浏览器自动化操作\n\n让 Claude 能够自动控制浏览器完成复杂任务。\n\n## 功能\n- 打开/关闭标签页\n- 点击、输入、滚动\n- 截图和录屏\n- 数据抓取\n\n## 安装\n\`\`\`bash\n/skill install browser-automation\n\`\`\`\n\n## 使用示例\n\`\`\`\n帮我打开百度，搜索"今日天气"，截图保存\n\`\`\`\n\n## 权限声明\n- 网络访问：需要（访问目标网页）\n- 文件写入：可选（保存截图/数据）\n- 无系统命令执行权限`,
  },
  {
    id: "s-002",
    name: "feishu-integration",
    displayName: "飞书集成套件",
    description: "完整的飞书 OpenAPI 集成，支持发送消息、创建文档、管理日历、机器人交互等全场景飞书操作。",
    tags: ["飞书", "办公", "消息", "文档"],
    installs: 4821,
    author: "林晓薇",
    authorId: "u-002",
    authorAvatar: "",
    authorReputation: 18234,
    version: "1.8.0",
    installCommand: `/skill install feishu-integration`,
    updatedAt: "2026-03-01",
    category: "协作",
    sourcePlatform: "npm",
    sourceUrl: "https://www.npmjs.com/package/feishu-mcp",
    ecosystems: ["飞书"],
    dependencies: FEISHU_DEPS,
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-003",
    name: "financial-analysis",
    displayName: "金融数据分析",
    description: "接入多个金融数据源，支持股票行情查询、K 线分析、财报解读、市场情绪分析。内置 A 股、港股、美股数据。",
    tags: ["金融", "股票", "数据分析", "A股"],
    installs: 3912,
    author: "陈建国",
    authorId: "u-003",
    authorAvatar: "",
    authorReputation: 12890,
    version: "1.5.2",
    installCommand: `/skill install financial-analysis`,
    updatedAt: "2026-02-28",
    category: "金融",
    sourcePlatform: "pypi",
    sourceUrl: "https://pypi.org/project/financial-analysis-mcp/",
    ecosystems: ["东方财富", "同花顺"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-004",
    name: "xiaohongshu-publisher",
    displayName: "小红书自动发布",
    description: "自动将内容格式化为小红书风格，添加话题标签，选择最佳发布时间，并自动发布图文笔记。",
    tags: ["小红书", "自动发布", "社交媒体", "内容"],
    installs: 2341,
    author: "王雨桐",
    authorId: "u-006",
    authorAvatar: "",
    authorReputation: 5203,
    version: "1.2.0",
    installCommand: `/skill install xiaohongshu-publisher`,
    updatedAt: "2026-02-25",
    category: "社交媒体",
    sourcePlatform: "smithery",
    sourceUrl: "https://smithery.ai/server/xiaohongshu-publisher",
    ecosystems: ["小红书", "抖音"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "pending" },
    safetyStatus: "reviewed",
  },
  {
    id: "s-005",
    name: "code-reviewer",
    displayName: "代码审查助手",
    description: "自动审查 PR 代码，识别 Bug、安全漏洞、性能问题，生成详细审查报告并发表评论。支持 GitHub 和 GitLab。",
    tags: ["代码审查", "GitHub", "安全", "DevOps"],
    installs: 1987,
    author: "刘思远",
    authorId: "u-005",
    authorAvatar: "",
    authorReputation: 7451,
    version: "1.4.1",
    installCommand: `/skill install code-reviewer`,
    updatedAt: "2026-02-20",
    category: "开发",
    sourcePlatform: "github",
    sourceUrl: "https://github.com/liu-sy/claude-code-reviewer",
    ecosystems: ["GitHub", "GitLab"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-006",
    name: "email-skill",
    displayName: "邮件收发",
    description: "支持 Gmail、Outlook、163 等主流邮箱，实现邮件阅读、分类、回复、发送附件等完整邮件操作。",
    tags: ["邮件", "Gmail", "自动化"],
    installs: 2109,
    author: "周宇轩",
    authorId: "u-009",
    authorAvatar: "",
    authorReputation: 1598,
    version: "1.1.3",
    installCommand: `/skill install email-skill`,
    updatedAt: "2026-02-22",
    category: "效率",
    sourcePlatform: "npm",
    sourceUrl: "https://www.npmjs.com/package/email-mcp",
    ecosystems: ["Gmail", "Outlook", "163邮箱"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "failed" },
    safetyStatus: "reviewed",
  },
  {
    id: "s-007",
    name: "image-generator",
    displayName: "AI 图像生成",
    description: "集成 Flux、SD、DALL-E 等主流图像生成模型，支持文生图、图生图、局部重绘，自动保存到指定位置。",
    tags: ["AI绘图", "Flux", "DALL-E", "图像"],
    installs: 1876,
    author: "吴静雯",
    authorId: "u-010",
    authorAvatar: "",
    authorReputation: 792,
    version: "1.0.2",
    installCommand: `/skill install image-generator`,
    updatedAt: "2026-03-06",
    category: "创意",
    sourcePlatform: "huggingface",
    sourceUrl: "https://huggingface.co/spaces/multimodal-art-projection/image-gen-mcp",
    ecosystems: ["Flux", "DALL-E", "Stable Diffusion"],
    certifiedSteps: { safety: "passed", completeness: "pending", executability: "pending" },
    safetyStatus: "basic",
  },
  {
    id: "s-008",
    name: "data-scraper",
    displayName: "智能数据抓取",
    description: "支持结构化和非结构化数据抓取，自动识别页面内容结构，输出 JSON/CSV/Excel 格式，内置反反爬策略。",
    tags: ["爬虫", "数据抓取", "自动化", "数据"],
    installs: 2765,
    author: "陈建国",
    authorId: "u-003",
    authorAvatar: "",
    authorReputation: 12890,
    version: "3.1.0",
    installCommand: `/skill install data-scraper`,
    updatedAt: "2026-02-26",
    category: "数据",
    sourcePlatform: "pypi",
    sourceUrl: "https://pypi.org/project/data-scraper-mcp/",
    ecosystems: ["网页", "飞书"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "pending" },
    safetyStatus: "reviewed",
  },
  {
    id: "s-009",
    name: "notion-skill",
    displayName: "Notion 操作",
    description: "完整的 Notion API 封装，支持页面创建、数据库操作、块级编辑，让 Claude 成为你的 Notion 助手。",
    tags: ["Notion", "效率", "文档", "数据库"],
    installs: 2234,
    author: "林晓薇",
    authorId: "u-002",
    authorAvatar: "",
    authorReputation: 18234,
    version: "1.7.0",
    installCommand: `/skill install notion-skill`,
    updatedAt: "2026-03-01",
    category: "效率",
    sourcePlatform: "npm",
    sourceUrl: "https://www.npmjs.com/package/notion-mcp",
    ecosystems: ["Notion"],
    dependencies: NOTION_DEPS,
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-010",
    name: "meeting-summary",
    displayName: "会议纪要自动生成",
    description: "实时转录会议语音，自动提炼关键决策、行动项、截止日期，生成结构化纪要并同步到飞书/Notion。",
    tags: ["会议", "转录", "总结", "效率"],
    installs: 1654,
    author: "钟经纬",
    authorId: "u-001",
    authorAvatar: "",
    authorReputation: 30406,
    version: "1.1.0",
    installCommand: `/skill install meeting-summary`,
    updatedAt: "2026-03-06",
    category: "效率",
    sourcePlatform: "huggingface",
    sourceUrl: "https://huggingface.co/spaces/openai/whisper-meeting-mcp",
    ecosystems: ["飞书", "Notion"],
    certifiedSteps: { safety: "pending", completeness: "pending", executability: "pending" },
    safetyStatus: "pending",
  },
  {
    id: "s-011",
    name: "github-skill",
    displayName: "GitHub 操作",
    description: "管理仓库、Issue、PR，自动化 CI/CD 流程，查询代码变更历史，支持 GitHub Actions 触发。",
    tags: ["GitHub", "DevOps", "代码", "CI/CD"],
    installs: 3102,
    author: "张远航",
    authorId: "u-004",
    authorAvatar: "",
    authorReputation: 9762,
    version: "2.0.1",
    installCommand: `/skill install github-skill`,
    updatedAt: "2026-03-03",
    category: "开发",
    sourcePlatform: "github",
    sourceUrl: "https://github.com/github/github-mcp-server",
    ecosystems: ["GitHub", "GitHub Actions"],
    dependencies: GITHUB_DEPS,
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-013",
    name: "douyin-publisher",
    displayName: "抖音内容发布",
    description: "将脚本自动转化为抖音竖屏视频草稿，支持封面生成、字幕烧录、话题打标、定时发布，适配抖音创作者服务平台。",
    tags: ["抖音", "视频", "自动发布", "内容创作"],
    installs: 1543,
    author: "赵明辉",
    authorId: "u-007",
    authorAvatar: "",
    authorReputation: 3876,
    version: "1.0.5",
    installCommand: `/skill install douyin-publisher`,
    updatedAt: "2026-03-04",
    category: "社交媒体",
    sourcePlatform: "smithery",
    sourceUrl: "https://smithery.ai/server/douyin-publisher",
    ecosystems: ["抖音", "小红书"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "failed" },
    safetyStatus: "reviewed",
  },
  {
    id: "s-014",
    name: "calendar-scheduler",
    displayName: "智能日程管理",
    description: "接入 Google Calendar、飞书日历，自动识别消息中的时间意图，一键创建会议、发送邀请、设置提醒，支持多时区协调。",
    tags: ["日历", "效率", "飞书", "Google"],
    installs: 1378,
    author: "孙婷婷",
    authorId: "u-008",
    authorAvatar: "",
    authorReputation: 2341,
    version: "1.2.3",
    installCommand: `/skill install calendar-scheduler`,
    updatedAt: "2026-03-02",
    category: "效率",
    sourcePlatform: "npm",
    sourceUrl: "https://www.npmjs.com/package/calendar-mcp",
    ecosystems: ["飞书", "Google Calendar"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
  {
    id: "s-012",
    name: "web-search",
    displayName: "联网搜索增强",
    description: "集成多搜索引擎，支持实时信息检索、深度网页内容提取、来源可信度评估，自动去重聚合。",
    tags: ["搜索", "联网", "实时信息", "研究"],
    installs: 5431,
    author: "刘思远",
    authorId: "u-005",
    authorAvatar: "",
    authorReputation: 7451,
    version: "1.3.0",
    installCommand: `/skill install web-search`,
    updatedAt: "2026-03-07",
    category: "信息",
    sourcePlatform: "smithery",
    sourceUrl: "https://smithery.ai/server/brave-search",
    ecosystems: ["Google", "Bing", "知乎"],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },
    safetyStatus: "verified",
  },
];

export const ACTIVITY: ActivityItem[] = [
  { id: "a-001", type: "publish", skillName: "会议纪要自动生成", skillId: "s-010", author: "钟经纬", authorAvatar: "", time: "2分钟前", version: "1.1.0" },
  { id: "a-002", type: "update", skillName: "浏览器自动化操作", skillId: "s-001", author: "钟经纬", authorAvatar: "", time: "15分钟前", version: "2.3.1" },
  { id: "a-003", type: "publish", skillName: "AI 图像生成", skillId: "s-007", author: "吴静雯", authorAvatar: "", time: "1小时前", version: "1.0.2" },
  { id: "a-004", type: "update", skillName: "联网搜索增强", skillId: "s-012", author: "刘思远", authorAvatar: "", time: "3小时前", version: "1.3.0" },
  { id: "a-005", type: "publish", skillName: "GitHub 操作", skillId: "s-011", author: "张远航", authorAvatar: "", time: "5小时前", version: "2.0.1" },
  { id: "a-006", type: "update", skillName: "飞书集成套件", skillId: "s-002", author: "林晓薇", authorAvatar: "", time: "8小时前", version: "1.8.0" },
  { id: "a-007", type: "publish", skillName: "Notion 操作", skillId: "s-009", author: "林晓薇", authorAvatar: "", time: "1天前", version: "1.7.0" },
  { id: "a-008", type: "update", skillName: "金融数据分析", skillId: "s-003", author: "陈建国", authorAvatar: "", time: "2天前", version: "1.5.2" },
];

export const FEATURED_SKILL_IDS = ["s-012", "s-001", "s-011", "s-002"];

export const CATEGORIES = ["全部", "自动化", "协作", "金融", "社交媒体", "开发", "数据", "效率", "创意", "信息"];

// 只有安全性通过才可上架
export const VISIBLE_SKILLS = SKILLS.filter((skill) => skill.certifiedSteps.safety === "passed");

export const ECOSYSTEMS = [
  "全部",
  ...Array.from(new Set(VISIBLE_SKILLS.flatMap((skill) => skill.ecosystems))),
];
