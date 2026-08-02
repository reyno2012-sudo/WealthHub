import { Holding, InvestmentGoal, FinancialProfile, RiskQuestion, AlertSignal, MarketNews, ScenarioPlan, AgentRunHistory, DecisionRecord, DeepReport, VibeResearchNote } from '../types';

export const INITIAL_HOLDINGS: Holding[] = [
  {
    id: 'h-1',
    name: '中青旅',
    code: '600138.SH',
    category: '股票',
    industry: '非必需消费品',
    quantity: 5000,
    currentUnitPrice: 7.16,
    costPrice: 10.00,
    lastUpdated: '07/30 11:50'
  },
  {
    id: 'h-2',
    name: '贵州茅台',
    code: '600519.SH',
    category: '股票',
    industry: '主要消费品',
    quantity: 100,
    currentUnitPrice: 1420.00,
    costPrice: 1550.00,
    lastUpdated: '07/30 11:50'
  },
  {
    id: 'h-3',
    name: '沪深300ETF',
    code: '510300.SH',
    category: '基金',
    industry: '宽基指数',
    quantity: 10000,
    currentUnitPrice: 3.65,
    costPrice: 3.50,
    lastUpdated: '07/30 11:50'
  },
  {
    id: 'h-4',
    name: '英伟达',
    code: 'NVDA',
    category: '股票',
    industry: '美股科技/AI算力',
    quantity: 200,
    currentUnitPrice: 118.50,
    costPrice: 95.00,
    lastUpdated: '07/30 11:50'
  },
  {
    id: 'h-5',
    name: '苹果公司',
    code: 'AAPL',
    category: '股票',
    industry: '美股科技/消费电子',
    quantity: 120,
    currentUnitPrice: 222.00,
    costPrice: 198.00,
    lastUpdated: '07/30 11:50'
  },
  {
    id: 'h-6',
    name: '比特币',
    code: 'BTC/USDT',
    category: '加密资产',
    industry: '加密货币/数字黄金',
    quantity: 0.8,
    currentUnitPrice: 66000.00,
    costPrice: 58000.00,
    lastUpdated: '07/30 11:50'
  },
  {
    id: 'h-7',
    name: '以太坊',
    code: 'ETH/USDT',
    category: '加密资产',
    industry: '智能合约生态',
    quantity: 6.5,
    currentUnitPrice: 3450.00,
    costPrice: 3100.00,
    lastUpdated: '07/30 11:50'
  }
];

export const INITIAL_GOAL: InvestmentGoal = {
  name: '我的首要投资目标',
  targetAmount: 400000,
  currentAmount: 35800,
  targetDate: '2027-01-11',
  priority: '最高优先级',
  preferredDirection: '宽基指数'
};

export const INITIAL_PROFILE: FinancialProfile = {
  nickname: 'reyno',
  age: 33,
  familyStatus: '已婚，有房贷',
  emergencyFundMonths: 6,
  monthlyIncome: 20000,
  monthlyEssentialExpenses: 10000,
  debtBalance: 800000,
  plannedInvestmentAmount: 50000,
  riskToleranceLevel: '平衡型',
  score: 65
};

export const RISK_QUESTIONS: RiskQuestion[] = [
  {
    id: 1,
    question: '目前你的收入与现金流情况更接近哪一种？',
    description: '请选择最近一年大多数时间的真实情况。',
    options: [
      { label: '收入稳定，扣除日常支出后仍有明显结余', score: 10 },
      { label: '收入稳定，基本能够覆盖日常支出', score: 7 },
      { label: '收入波动较大，结余情况视月份而定', score: 4 },
      { label: '收入不稳定，日常支出偶有压力', score: 1 }
    ]
  },
  {
    id: 2,
    question: '你目前的应急资金，大约可以覆盖几个月的必要支出？',
    description: '不含股票、基金等需要波动卖出的资产。',
    options: [
      { label: '12 个月以上', score: 10 },
      { label: '6-12 个月', score: 8 },
      { label: '3-6 个月', score: 5 },
      { label: '3 个月以下', score: 2 }
    ]
  },
  {
    id: 3,
    question: '你的负债和还款压力情况如何？',
    options: [
      { label: '没有负债，或还款压力很低', score: 10 },
      { label: '有房贷等长期负债，但月供压力可控', score: 7 },
      { label: '负债较多，月供会明显影响投资安排', score: 4 },
      { label: '存在逾期、借贷周转或较大的短期还款压力', score: 1 }
    ]
  },
  {
    id: 4,
    question: '你的投资经验更接近哪一种？',
    options: [
      { label: '投资过股票、行业基金或衍生品，能独立理解风险', score: 10 },
      { label: '投资过股票或基金，了解基本波动和回撤', score: 7 },
      { label: '主要买过存款、货币基金或低波动理财', score: 4 },
      { label: '几乎没有投资经验', score: 1 }
    ]
  },
  {
    id: 5,
    question: '你对投资产品和风险指标的了解程度如何？',
    options: [
      { label: '能看懂估值、波动、回撤，并能比较不同产品', score: 10 },
      { label: '了解基金、股票的基本概念，但需要解释专业指标', score: 7 },
      { label: '只了解少量基础知识，通常依赖他人建议', score: 4 },
      { label: '基本不了解，希望从简单的方案开始', score: 1 }
    ]
  },
  {
    id: 6,
    question: '这笔准备投资的钱，最早什么时候可能需要使用？',
    options: [
      { label: '5 年以后，期间基本不需要动用', score: 10 },
      { label: '3-5 年内可能使用', score: 7 },
      { label: '1-3 年内可能使用', score: 4 },
      { label: '一年内就可能需要使用', score: 1 }
    ]
  },
  {
    id: 7,
    question: '如果投资组合短期下跌 20%，你更可能怎么做？',
    options: [
      { label: '确认基本面没有变化后，考虑分批增加', score: 10 },
      { label: '继续持有，等待市场恢复', score: 7 },
      { label: '先减仓一部分，降低心理压力', score: 4 },
      { label: '大部分或全部卖出，避免继续下跌', score: 1 }
    ]
  }
];

export const INITIAL_ALERTS: AlertSignal[] = [
  {
    id: 'alt-1',
    type: '紧急',
    category: '持仓风险',
    title: '中青旅 持仓亏损已进入高风险区',
    targetCode: '600138.SH',
    description: '当前相对持仓收益率为 -28.2%。请先核对原投资逻辑、仓位占比和可承受回撤，再决定是否调整。',
    createdAt: '07/30 09:50',
    read: false,
    repeatCount: 5
  },
  {
    id: 'alt-2',
    type: '紧急',
    category: '集中度',
    title: '中青旅 单一持仓占比过高',
    targetCode: '600138.SH',
    description: '该标的占当前投资资产比例较高，组合对单一标的波动较敏感。建议先做减仓情景模拟，再考虑真实决策。',
    createdAt: '07/30 09:50',
    read: false,
    repeatCount: 5
  },
  {
    id: 'alt-3',
    type: '紧急',
    category: '组合健康',
    title: '组合风险评分进入重点复核区',
    description: '当前风险评分为 86/100。建议优先检查集中度、回撤和压力测试结果。',
    createdAt: '07/30 09:50',
    read: false,
    repeatCount: 5
  }
];

export const INITIAL_NEWS: MarketNews[] = [
  {
    id: 'axdata-1',
    title: '【AxData 7x24】央行公开市场净投放 1200 亿元 资金面维持平稳充裕',
    source: 'AxData · 央行动态',
    date: '07月30日 09:30',
    summary: '央行今日开展 1500 亿元 7 天期逆回购操作，中标利率维持 1.70% 不变。今日有 300 亿元逆回购到期，实现净投放 1200 亿元。银行间质押式回购利率适度回落，流动性保持平稳充裕。',
    tags: ['流动性', '货币政策', '央行'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-2',
    title: '【AxData 7x24】A股科技与高股息分化：半导体 ETF 领涨 2.8%，沪深300指数窄幅震荡',
    source: 'AxData · 证券时报',
    date: '07月30日 10:15',
    summary: 'A 股三大指数早盘分化，半导体、芯片产业链大涨，科创50指数放量上攻。高股息红利板块（水电、煤炭）呈现温和休整。北向资金与机构定投资金持续流入沪深300指数 ETF。',
    tags: ['A股', '半导体', '沪深300'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-3',
    title: '【AxData 7x24】巨潮资讯：贵州茅台与多家白酒龙头发布年中财报预告 现金流稳健',
    source: 'AxData · 巨潮公告',
    date: '07月30日 11:00',
    summary: '巨潮资讯网最新披露，消费龙头业绩稳健，账上货币资金充足，分红比例进一步提升。分析师建议关注消费板块在回调后的防御属性与红利复利价值。',
    tags: ['白酒', '高股息', '上市公司财报'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-4',
    title: '【AxData 7x24】华尔街见闻：美联储降息预期升温，港股科技股与中概股反弹',
    source: 'AxData · 华尔街见闻',
    date: '07月30日 11:45',
    summary: '海外通胀数据放缓，市场对下半年降息预期达到 90%。恒生科技指数反弹 1.9%，腾讯控股、美团等互联网头部标的获外资净增持。',
    tags: ['美联储', '港股通', '全球宏观'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-5',
    title: '【AxData 7x24】财联社：理财资金防线配置趋向“股债平衡” 国债ETF规模创新高',
    source: 'AxData · 财联社',
    date: '07月30日 12:20',
    summary: '银行业理财登记中心报告显示，个人理财投资者风控意识显著增强，组合中应急现金与短债 ETF 占比较去年提升 4.2 个百分点，盲目追涨杀跌行为减少。',
    tags: ['理财风控', '国债ETF', '资产配置'],
    url: 'https://github.com/electkismet/AxData'
  }
];

export const SCENARIO_PLANS: ScenarioPlan[] = [
  {
    id: 'sp-1',
    name: '方案 A：保持不动 (现仓观察)',
    description: '维持当前持仓结构，不进行买卖调仓，密切监控回撤与企业基本面表现。',
    expectedReturn: 5.2,
    maxDrawdown: -28.0,
    riskScore: 82,
    assetAllocation: [
      { category: '股票', percentage: 80 },
      { category: '基金', percentage: 20 }
    ],
    actions: ['设定 -30% 止损预警', '对中青旅做每周财报跟测']
  },
  {
    id: 'sp-2',
    name: '方案 B：谨慎调整 (降低集中度)',
    description: '适当减持高波动单一个股，将 30% 资金分散配置至宽基指数 ETF 及货币基金，降低组合整体最大回撤。',
    expectedReturn: 7.8,
    maxDrawdown: -14.5,
    riskScore: 55,
    assetAllocation: [
      { category: '股票', percentage: 45 },
      { category: '基金', percentage: 35 },
      { category: '现金/货币基金', percentage: 20 }
    ],
    actions: ['分 3 期减持部分高权重个股', '按月定投沪深300与红利ETF']
  },
  {
    id: 'sp-3',
    name: '方案 C：积极重构 (目标导向)',
    description: '全面重构为“高股息 + 宽基 + 现金缓冲”三元组合，加速锁定长期复合收益，以期按期达成¥40,0000投资目标。',
    expectedReturn: 11.4,
    maxDrawdown: -18.2,
    riskScore: 68,
    assetAllocation: [
      { category: '股票', percentage: 35 },
      { category: '基金', percentage: 50 },
      { category: '现金/货币基金', percentage: 15 }
    ],
    actions: ['一键导入标准化均衡比例', '配置 15% 应急金隔离账户']
  }
];

export const INITIAL_RUN_HISTORY: AgentRunHistory[] = [
  {
    id: 'run-1',
    timestamp: '07/30 11:50',
    action: 'PORTFOLIO_REFRESH',
    status: '已完成',
    evidenceCount: 0,
    skillCalls: 1,
    skillsUsed: ['PandaData 数据技能', 'get stock rt daily'],
    summary: '执行专业分析任务，刷新实时行情与估值数据',
    details: {
      runStatus: '已完成',
      freshness: '本次无需行情',
      bullBearRatio: '0 / 0',
      missingInfoCount: 5
    }
  },
  {
    id: 'run-2',
    timestamp: '07/30 09:50',
    action: 'PORTFOLIO_REFRESH',
    status: '已完成',
    evidenceCount: 0,
    skillCalls: 1,
    skillsUsed: ['QuantSkills 组合模型'],
    summary: '自动估算最大回撤与集中度告警规则检测',
    details: {
      runStatus: '已完成',
      freshness: '最新',
      bullBearRatio: '1 / 2',
      missingInfoCount: 2
    }
  },
  {
    id: 'run-3',
    timestamp: '07/30 08:50',
    action: 'PORTFOLIO_REFRESH',
    status: '失败',
    evidenceCount: 0,
    skillCalls: 2,
    skillsUsed: ['PandaData 行情数据'],
    summary: '外部行情接口响应超时，降级为上次有效快照',
    details: {
      runStatus: '已降级',
      freshness: '使用快照',
      bullBearRatio: '0 / 0',
      missingInfoCount: 1
    }
  }
];

export const INITIAL_DECISION_RECORDS: DecisionRecord[] = [
  {
    id: 'dec-1',
    date: '2026-07-29',
    targetName: '中青旅 (600138.SH) [A股]',
    suggestion: '建立 -25% 止损观测线，补录行业逻辑',
    status: '模拟采纳',
    reason: '认可集中度风险提示，暂不急于杀跌，先通过分支实验室观察'
  },
  {
    id: 'dec-2',
    date: '2026-07-28',
    targetName: '英伟达 (NVDA) [美股]',
    suggestion: '突破历史高点后减持 10% 锁定收益，保留核心仓位',
    status: '模拟采纳',
    reason: 'Blackwell 芯片量产信号确认，分批锁定 AI 算力龙头收益'
  },
  {
    id: 'dec-3',
    date: '2026-07-27',
    targetName: '比特币 (BTC) [加密资产]',
    suggestion: '突破 $65,000 后开启按月定投再平衡策略',
    status: '模拟采纳',
    reason: '现货 ETF 机构净流入创季度新高，控制加密资产占总资产比重在 15% 以内'
  }
];

export const INITIAL_REPORTS: DeepReport[] = [
  {
    id: 'rep-1',
    title: '全量持仓健康度与风险防线诊断报告',
    createdAt: '2026-07-30 11:50',
    summary: '当前资产主要集中于股票类（100%），估算最大回撤达 -28%，触及集中度与流动性警报线。',
    exposure: '股票 100%',
    estMaxDrawdown: '-28%',
    goalCoverage: '8.95%',
    contentMarkdown: `### 财务健康诊断摘要

1. **组合分布与集中度**: 
   - 当前总持仓价值：**¥35,800**
   - 股票暴露：**100%**，处于单类资产高度集中状态。
   
2. **风险防线评估**:
   - 应急金覆盖：**0.0 个月**（低于建议防线 6 个月）。建议将每月结余优先补足应急现金库。
   - 组合估算最大回撤：**-28%**，触发系统“集中度与回撤重点关注线”。

3. **目标达成路径 (目标 ¥400,000)**:
   - 当前完成度约 **8.95%**，距离 2027/01/11 目标日尚需要按月分批投入或优化资产收益结构。`,
    fingerprintSha256: 'a5134c3ba1042dcac1b760510ff6bfd7a22915001'
  }
];

export const INITIAL_VIBE_RESEARCH_NOTES: VibeResearchNote[] = [
  {
    id: 'vibe-1',
    title: '英伟达 (NVDA) AI推理计算与Blackwell集群产能深度调研',
    tickerCode: 'NVDA.US',
    category: 'AI/科技',
    vibeScore: 88,
    vibeStatus: '极度FOMO',
    bullThesis: '数据中心推理需求暴增，Blackwell 架构交付周期缩短，云厂商资本支出维持 40%+ 年增长。',
    bearThesis: 'ASIC 自研芯片替代加速，供应链 CoWoS 封装瓶颈，客户资本开支投资回报率 (ROI) 质询声音放大。',
    valuationRange: '目标估值区间 $135 - $165',
    targetPriceEstimate: '$150.00',
    keyCatalysts: ['GTC 开发者大会', 'Blackwell 芯片批量出货', '大模型推理成本下降'],
    contentMarkdown: `### 英伟达 (NVDA) 算力产业链深度研究报告

#### 1. 基本面与算力需求趋势
- **Blackwell B200 / GB200 系统**：随着超级计算机与云厂商大模型推理与多模态模型训练落地，单集群 GPU 部署规模由 10k 提升至 100k。
- **毛利率与盈利质量**：预计 FY2027 数据中心业务营收增速维持在 35% 以上，非 GAAP 毛利率维持在 73-75% 优秀区间。

#### 2. Vibe 情绪与筹码分布 (Score: 88/100)
- 市场讨论热度处于高位极度 FOMO 区，机构与散户对 Blackwell 芯片产能爬坡高度关注。
- 建议逢低分批配置，避免在爆发性高开日盲目追高。`,
    tags: ['AI芯片', '美股核心', '算力霸主', 'Vibe爆表'],
    createdAt: '2026-08-01 10:30',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x9d2a4e8b3f11c702a4bc0892',
    likesCount: 142
  },
  {
    id: 'vibe-2',
    title: '红利资产与高股息国企: 现金流防御与分红率估值修复研报',
    tickerCode: '510880.SH',
    category: '高股息/消费',
    vibeScore: 74,
    vibeStatus: '多头共振',
    bullThesis: '无风险利率下行背景下 4.8% 以上股息率具备极强确定性，央国企市值管理考核长效驱动。',
    bearThesis: '交易拥挤度处于历史 85% 分位，短期机构有获利了结与向成长股切换的调仓需求。',
    valuationRange: '股息收益率 4.5% - 5.5% 动态防御',
    targetPriceEstimate: '估值溢价 15%',
    keyCatalysts: ['上市公司中报分红预案', '央企市值管理细则落地', '国债收益率变动'],
    contentMarkdown: `### 上证红利与央企高股息资产配置可行性研究

#### 1. 资产防线与现金流优势
- **股息率溢价**：10年期国债收益率维持低位，红利ETF自由现金流收益率与股息分红率保持在 4.5% 以上，安全边际极高。
- **政策避风港**：国资委强化上市公司质量提升与分红考核，红利资产具备长期沉淀价值。

#### 2. 配置与防线建议
- 适合作为组合中的“底仓现金流盾”，可按月定投或在估值回调 3%-5% 时进行筹码补充。`,
    tags: ['红利指数', '避险防御', '稳健现金流', '央国企改革'],
    createdAt: '2026-08-01 09:15',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x1a8b9f3e4c7d02e88a91b2c4',
    likesCount: 98
  },
  {
    id: 'vibe-3',
    title: '文旅与景区复苏: 中青旅 (600138.SH) 乌镇/古北水镇客流与业绩弹性分析',
    tickerCode: '600138.SH',
    category: '高股息/消费',
    vibeScore: 45,
    vibeStatus: '分歧蓄势',
    bullThesis: '暑期旅游旺季与古镇体验升级，客单价修复与出入境旅行社业务减亏。',
    bearThesis: '消费意愿边际放缓，客单价提升受限，前期买入成本偏高导致持仓处于被动套牢区。',
    valuationRange: '目标估值 7.8 - 9.2 元',
    targetPriceEstimate: '8.50 元',
    keyCatalysts: ['暑期景区客流统计', '中报业绩预告', '会展业务订单改善'],
    contentMarkdown: `### 中青旅 (600138.SH) 持仓专项质询研报

#### 1. 当前持仓困境与基本面解剖
- 成本价 10.00 元 vs 当前价 7.16 元（浮亏 -28.4%），主要原因为景区客单价消费弹性不及预期与前期板块高估值消化。
- 乌镇景区经营整体稳定，古北水镇及旅行社业务仍在减亏恢复阶段。

#### 2. 多空博弈与应对策略
- **策略 A（被动持有）**：设 -30% 铁律止损线，等待暑期客流数据验证与估值修复。
- **策略 B（调仓换股）**：分批调仓至沪深300ETF或红利指数，降低单一标的风险集中度。`,
    tags: ['持仓相关', '景区文旅', '估值修复', '消费复苏'],
    createdAt: '2026-07-31 16:20',
    author: 'WealthOS 研报中心',
    verifiedHash: '0x7c3f1e9b2a8d4001c6e5a7b8',
    likesCount: 56
  },
  {
    id: 'vibe-4',
    title: '以太坊 ETF 资金流入与 L2 质押收益率变动深度研报',
    tickerCode: 'ETH.CC',
    category: 'Web3/加密',
    vibeScore: 82,
    vibeStatus: '极度FOMO',
    bullThesis: '现货 ETF 机构净流入持续扩展，Staking 收益率稳定在 3.2%，DeFi 锁仓量 TVL 创新高。',
    bearThesis: 'Gas 费持续走低挤压网络收入，解质押窗口期可能产生短期流动性抛压。',
    valuationRange: '$3,400 - $4,200',
    targetPriceEstimate: '$3,800.00',
    keyCatalysts: ['Pectra 升级', '美联储降息预期', 'Layer2 费用减免'],
    contentMarkdown: `### 以太坊 (Ethereum) 生态与机构资金流深度追踪

#### 1. 现货 ETF 机构持仓与网络质押
- 美股 ETH 现货 ETF 净流入资金持续突破新高，机构投资者将其作为 Smart Contract 基础设施配置。
- 质押率上升锁定了约 28% 的流通量，限制了交易所筹码抛压。

#### 2. Vibe 情绪与风险测算
- 氛围指数 82/100，属于热度升温期。注意美联储货币政策与宏观避险情绪对加密资产波动的传导影响。`,
    tags: ['Web3', 'Ethereum', 'DeFi', 'ETF资金流'],
    createdAt: '2026-07-31 11:00',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x4e5d6c7b8a901f2e3d4c5b6a',
    likesCount: 115
  }
];

