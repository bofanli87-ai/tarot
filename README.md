# MysticTarot 神秘塔罗 ✦

深紫星空风格的塔罗占卜网站，集成 DeepSeek AI 实时解牌。

## 功能特色

- **通用占卜**：单张指引、三张牌阵（过去·现在·未来）
- **爱情专区**：今日爱情、爱情三张牌、缘分合盘（双人姓名）、前任/复合专题
- **AI 实时解牌**：DeepSeek 流式输出，打字机效果，爱情专属 Prompt
- **翻牌动画**：CSS 3D 翻转，纯 CSS/SVG 绘制 78 张塔罗牌
- **历史记录**：LocalStorage 保存，支持通用/爱情分类筛选
- **分享功能**：截图下载、复制链接

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

```bash
cp .env.example .env
```

编辑 `.env`，填入你的 DeepSeek API Key：

```
VITE_DEEPSEEK_API_KEY=sk-your-key-here
```

> 获取 DeepSeek API Key：https://platform.deepseek.com/api_keys

### 3. 本地运行

```bash
npm run dev
```

访问 http://localhost:5173

### 4. 构建生产版本

```bash
npm run build
```

## 部署到 Vercel

1. 将项目推送到 GitHub
2. 在 Vercel 导入仓库
3. 在 Environment Variables 中添加 `VITE_DEEPSEEK_API_KEY`
4. 部署即可

## 技术栈

- Vue 3 + Vite + TypeScript
- Vue Router 4 + Pinia
- OpenAI SDK（兼容 DeepSeek API）
- html2canvas（截图分享）
- 纯 CSS + SVG 牌面设计

## 注意事项

- DeepSeek API Key 直接暴露在前端，建议生产环境通过后端代理调用
- 塔罗解读仅供娱乐参考，请理性看待
