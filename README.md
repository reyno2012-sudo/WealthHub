# WealthOS 目标理财管家 (WealthHub)

**跨平台资产自动汇总、智能财务防线评估与多 Agent 目标理财系统**
<img width="2073" height="1626" alt="image" src="https://github.com/user-attachments/assets/05798a6f-7177-4408-ba99-e47c458b4817" />

[![Live Demo](https://img.shields.io/badge/Live%20Demo-wealthapp.ai.studio-4F46E5?style=flat-square)](https://wealthapp.ai.studio/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Gemini API](https://img.shields.io/badge/Gemini-2.5%20Flash-8E75B2?style=flat-square)](https://ai.google.dev/)

> **在线体验**：[https://wealthapp.ai.studio/](https://wealthapp.ai.studio/)（支持使用演示账号 `reyno` 一键体验）

---

## 项目简介

**WealthOS 目标理财管家**面向个人与家庭投资者，围绕“**先看目标，再看市场**”的财务防线理念构建。系统采用统一的**浅色新拟态（Neumorphism）**视觉体系，将跨市场资产汇总、AI 深度研报、多空 Agent 辩论圆桌、持仓观测预警与情景分支模拟整合为一体，帮助用户在做出调仓决策前量化收益、回撤与目标达成路径。

## 核心功能

- **首页防线总览**：展示理财目标进度、防线健康度环形仪表盘、多市场资产配置比例与核心风险诊断指标。
- **跨平台资产管理**：统一管理 A股、港股、美股、宽基/红利 ETF、国债与加密资产持仓；支持 CSV 文本/表格智能解析导入与 AI 标的检索补全。
- **Vibe 研报**：基于 Gemini 2.5 Flash 结合实时持仓与市场资讯流生成结构化深度研报与情绪洞察。
- **智能理财顾问**：围绕当前真实组合结构提供对话式财务问答与可执行调仓建议，未配置 API Key 时自动降级至演示模式。
- **多空博弈圆桌**：多头、空头与风控审计官多 Agent 同台质询，揭示组合潜在下行风险、集中度隐患与核心失效条件。
- **持仓观测**：跟踪重点标的异动、行情刷新与风控触发规则。
- **情景分支模拟（Scenario Lab）**：平行对比“保持现状”“稳健再平衡”“深度防御”等不同路线下的预期年化、最大回撤、组合风险指数与目标达成时间。
- **更多专业模块**：
  - **证据实验室**：历史推演与假设验证。
  - **决策日志 & 存证网络**：记录每次调仓模拟与研报结论，支持可复盘的投资轨迹留痕。
  - **系统健康**：实时查看后端服务与 Gemini API 配置状态。

## 技术栈

| 层级 | 技术选型 |
| --- | --- |
| **前端框架** | React 19, TypeScript 5.8, Vite 6 |
| **样式与动效** | Tailwind CSS v4 (浅色新拟态主题), Motion, Lucide React |
| **数据可视化** | Recharts |
| **服务端与 AI** | Express 4, `@google/genai` (`gemini-2.5-flash`), 同花顺 [Financial-API](https://github.com/Hithink-Tech-Org/Financial-API) (REST + 自动降级), tsx, esbuild |
| **部署托管** | Google AI Studio / Cloud Run |

## 目录结构

```text
├── server.ts                  # Express 服务端、Gemini AI 接口与 Vite 中间件
├── server/
│   ├── hithinkClient.ts       # 同花顺 Financial-API 封装（TTL缓存、429熔断、A股/ETF/基金/快讯路由）
│   └── fallbackNews.ts        # 无 Key 或限流时的内置演示快讯兜底数据
├── metadata.json              # Google AI Studio 应用元信息
├── index.html                 # 前端入口页面
├── public/assets/aistudio/    # 静态资源
└── src/
    ├── App.tsx                # 应用主路由与全局状态协调
    ├── index.css              # 全局样式与浅色新拟态设计 tokens
    ├── types.ts               # 核心领域类型定义
    ├── components/            # 各业务视图（首页/资产/Vibe研报/顾问/多空博弈/观测/分支模拟等）
    ├── data/                  # 初始演示资产、研报与决策数据
    └── utils/                 # 财务指标计算、标的库与资讯拉取工具
```

## 服务端 API 概览

所有敏感密钥仅在服务端环境变量中读取，不暴露到浏览器端：

- `GET  /api/health` — 服务、Gemini API 与同花顺数据源健康检查
- `POST /api/advisor/chat` — 智能理财顾问对话
- `POST /api/agent/generate-recommendation` — 组合诊断与调仓建议生成
- `POST /api/agent/parse-csv` — CSV 持仓文本智能解析与容错回退
- `POST /api/agent/generate-report` — Vibe 深度研报生成
- `POST /api/stock/search-ai` — 股票/ETF/基金标的检索（优先同花顺公开检索，未命中或无 Key 时回退 Gemini / 本地规则）
- `POST /api/stock/refresh-quotes` — 持仓行情批量刷新（A股/ETF/公募基金优先同花顺快照，港美股/加密及无 Key 时自动降级）
- `POST /api/stock/update-catalog` — 标的目录更新
- `GET  /api/news/stream` — 市场 7×24 实时快讯流（优先同花顺 A股/港股/美股快讯，无 Key 时自动降级）

## 本地运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，按需填入环境变量（两项 Key 未配置时后端均自动降级为演示模式运行）：

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
# 可选：同花顺金融数据 API Key（https://fuyao.aicubes.cn/admin/ 扫码获取），留空自动降级为演示行情与快讯
HITHINK_FINANCE_API_KEY=""
PORT=3000
```

### 3. 启动开发环境

```bash
npm run dev
```

启动后访问 [http://localhost:3000](http://localhost:3000)。

### 4. 生产构建与启动

```bash
npm run build
NODE_ENV=production npm start
```

## 免责声明

本项目内置的演示数据、AI 研报与情景模拟结果仅用于投资研究与产品演示，不构成任何形式的投资建议。
