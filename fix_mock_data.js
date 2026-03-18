/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const file = './src/lib/mock-data.ts';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(
`    ecosystems: ["高德开放平台", "小红书", "美团"],
    dependencies: [
      { name: "AMAP_WEB_KEY", type: "env", required: true, description: "高德 Web 服务 API Key（用于抓取 POI 数据）" },
      { name: "requests", type: "package", required: true, description: "HTTP 请求库" }
    ],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },`,
`    ecosystems: ["高德开放平台", "小红书", "美团"],
    dependencies: [
      { name: "AMAP_WEB_KEY", type: "env", required: true, description: "高德 Web 服务 API Key（用于抓取 POI 数据）" },
      { name: "requests", type: "package", required: true, description: "HTTP 请求库" }
    ],
    comboRecipe: [
      { name: "地段画像抓取", type: "script", icon: "🌐", description: "抓取商圈宏观客群、地铁距离与消费基本盘" },
      { name: "高德 Web 服务 API", type: "api", icon: "🔑", description: "深挖底层 LBS 物理距离，锁定最近死磕竞品" },
      { name: "红海排雷阵引擎", type: "script", icon: "🛡️", description: "推算周边存活网格密度与平均客单价预警" },
      { name: "专业雷达图组件", type: "tool", icon: "📊", description: "将多维数据渲染为暗黑交互式研报大屏" }
    ],
    certifiedSteps: { safety: "passed", completeness: "passed", executability: "passed" },`
);
fs.writeFileSync(file, content, 'utf8');
