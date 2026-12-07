import {
  Holding,
  InvestmentGoal,
  FinancialProfile,
  RiskQuestion,
  AlertSignal,
  MarketNews,
  ScenarioPlan,
  AgentRunHistory,
  DecisionRecord,
  DeepReport,
  VibeResearchNote
} from '../types';

export const INITIAL_HOLDINGS: Holding[] = [
  {
    id: 'h-1',
    name: '贵州茅台',
    code: '600519.SH',
    category: '股票',
    industry: 'A股 · 白酒消费',
    quantity: 300,
    currentUnitPrice: 1548.0,
    costPrice: 1620.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-2',
    name: '宁德时代',
    code: '300750.SZ',
    category: '股票',
    industry: 'A股 · 新能源储能',
    quantity: 1600,
    currentUnitPrice: 268.5,
    costPrice: 215.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-3',
    name: '中青旅',
    code: '600138.SH',
    category: '股票',
    industry: 'A股 · 景区文旅',
    quantity: 18000,
    currentUnitPrice: 7.42,
    costPrice: 10.2,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-4',
    name: '长江电力',
    code: '600900.SH',
    category: '股票',
    industry: 'A股 · 高股息水电',
    quantity: 9000,
    currentUnitPrice: 29.6,
    costPrice: 26.1,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-5',
    name: '腾讯控股',
    code: '00700.HK',
    category: '股票',
    industry: '港股 · 互联网与AI',
    quantity: 700,
    currentUnitPrice: 418.0,
    costPrice: 352.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-6',
    name: '英伟达',
    code: 'NVDA',
    category: '股票',
    industry: '美股 · AI算力芯片',
    quantity: 500,
    currentUnitPrice: 1042.0,
    costPrice: 785.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-7',
    name: '苹果公司',
    code: 'AAPL',
    category: '股票',
    industry: '美股 · 消费电子',
    quantity: 200,
    currentUnitPrice: 1715.0,
    costPrice: 1480.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-8',
    name: '微软',
    code: 'MSFT',
    category: '股票',
    industry: '美股 · 云计算与AI',
    quantity: 90,
    currentUnitPrice: 3180.0,
    costPrice: 2820.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-9',
    name: '沪深300ETF',
    code: '510300.SH',
    category: '基金',
    industry: 'A股 · 大盘宽基',
    quantity: 95000,
    currentUnitPrice: 4.12,
    costPrice: 3.78,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-10',
    name: '上证红利ETF',
    code: '510880.SH',
    category: '基金',
    industry: 'A股 · 高股息红利',
    quantity: 60000,
    currentUnitPrice: 3.28,
    costPrice: 2.95,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-11',
    name: '国债ETF',
    code: '511010.SH',
    category: '债券',
    industry: '固收 · 利率债防御',
    quantity: 2400,
    currentUnitPrice: 106.5,
    costPrice: 103.2,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-12',
    name: '比特币',
    code: 'BTC/USDT',
    category: '加密资产',
    industry: '加密 · 数字黄金',
    quantity: 0.35,
    currentUnitPrice: 688000.0,
    costPrice: 545000.0,
    lastUpdated: '12/07 14:30'
  },
  {
    id: 'h-13',
    name: '以太坊',
    code: 'ETH/USDT',
    category: '加密资产',
    industry: '加密 · 智能合约生态',
    quantity: 4.5,
    currentUnitPrice: 26400.0,
    costPrice: 22800.0,
    lastUpdated: '12/07 14:30'
  }
];

export const INITIAL_GOAL: InvestmentGoal = {
  name: '家族财富与财务独立储备目标',
  targetAmount: 5000000,
  currentAmount: 3940160,
  targetDate: '2028-12-31',
  priority: '最高优先级',
  preferredDirection: '全球配置'
};

export const INITIAL_PROFILE: FinancialProfile = {
  nickname: 'reyno',
  age: 34,
  familyStatus: '已婚，有改善型房贷',
  emergencyFundMonths: 9.5,
  monthlyIncome: 68000,
  monthlyEssentialExpenses: 24000,
  debtBalance: 1650000,
  plannedInvestmentAmount: 420000,
  riskToleranceLevel: '平衡型',
  score: 76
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
    title: '中青旅 (600138.SH) 持仓回撤进入 -25% 警戒区',
    targetCode: '600138.SH',
    description: '当前相对持仓收益率为 -27.3%，浮亏约 ¥50,040。建议核对文旅消费修复进度，在分支实验室对比换仓至红利 ETF 的效果。',
    createdAt: '12/07 14:20',
    read: false,
    repeatCount: 5
  },
  {
    id: 'alt-2',
    type: '优先',
    category: '行情异动',
    title: '英伟达 (NVDA) 持仓浮盈突破 +32.7%，触及分批再平衡阈值',
    targetCode: 'NVDA',
    description: '英伟达当前市值 ¥521,000（占组合 13.2%），短期情绪指数 Vibe 达 89/100。建议评估减持 10%-15% 锁定超额利润。',
    createdAt: '12/07 13:45',
    read: false,
    repeatCount: 2
  },
  {
    id: 'alt-3',
    type: '优先',
    category: '组合健康',
    title: '权益与加密高波动资产合计占比 78.6%',
    description: '组合估算极端回撤约 -26%。虽应急金覆盖达 9.5 个月，仍建议逐步将国债 ETF 与现金防线占比由 6.5% 提升至 15% 以上。',
    createdAt: '12/07 11:30',
    read: false,
    repeatCount: 3
  },
  {
    id: 'alt-4',
    type: '提醒',
    category: '集中度',
    title: '比特币 (BTC/USDT) 连续放量上行，加密仓位接近 10% 上限',
    targetCode: 'BTC/USDT',
    description: '比特币与以太坊合计市值 ¥359,600（占总资产 9.1%），距离 10% 纪律上限仅剩 0.9%，建议开启自动止盈再平衡监测。',
    createdAt: '12/06 21:15',
    read: true,
    repeatCount: 1
  },
  {
    id: 'alt-5',
    type: '提醒',
    category: '行情异动',
    title: '贵州茅台 (600519.SH) 年度特别分红预案公告追踪',
    targetCode: '600519.SH',
    description: '预计本次分红可为当前 300 股持仓带来约 ¥16,500 现金分红回流，可用于自动定投沪深300ETF。',
    createdAt: '12/06 16:40',
    read: true,
    repeatCount: 1
  }
];

export const INITIAL_NEWS: MarketNews[] = [
  {
    id: 'axdata-1',
    title: '【AxData 7x24】央行开展 2800 亿元逆回购净投放，年底跨季资金面保持宽松充裕',
    source: 'AxData · 央行动态',
    date: '12月07日 14:25',
    summary: '人民银行今日开展 3500 亿元 7 天期逆回购操作，对冲 700 亿元到期量，实现净投放 2800 亿元。银行间 DR007 利率回落至 1.62%，债市短端收益率平稳下行。',
    tags: ['流动性', '货币政策', '央行'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-2',
    title: '【AxData 7x24】全球云厂商 2027 资本开支指引上调，英伟达 Blackwell Ultra 订单排期延续至明年二季度',
    source: 'AxData · 华尔街见闻',
    date: '12月07日 14:10',
    summary: '北美四大超大规模云服务商披露最新 AI 基础设施采购计划，推理集群算力需求同比增幅超 65%，带动算力芯片与高速光模块板块集体走强。',
    tags: ['美股科技', 'AI算力', 'NVDA'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-3',
    title: '【AxData 7x24】A股成交额连续 12 个交易日突破 1.6 万亿元，沪深300与科创50双线放量',
    source: 'AxData · 证券时报',
    date: '12月07日 13:50',
    summary: '宽基 ETF 成为机构增量配置核心通道，本周沪深300ETF 与上证红利ETF 合计获净申购超 185 亿元；半导体设备、储能与高股息水电板块轮动活跃。',
    tags: ['A股', '沪深300', 'ETF资金流'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-4',
    title: '【AxData 7x24】宁德时代海外储能大单落地，欧洲与中东市场装机占比升至 38%',
    source: 'AxData · 财联社',
    date: '12月07日 13:30',
    summary: '最新行业追踪显示，全球数据中心配套储能与电网调峰需求爆发，龙头电池厂高毛利海外订单占比持续抬升，四季度产能利用率维持 90% 以上。',
    tags: ['新能源', '储能出海', '宁德时代'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-5',
    title: '【AxData 7x24】现货比特币与以太坊 ETF 单周净流入达 24.6 亿美元，机构配置比例再创新高',
    source: 'AxData · 链上数据快讯',
    date: '12月07日 13:05',
    summary: '贝莱德与富达旗下加密现货 ETF 持续吸金，主权基金与家族办公室将数字资产作为 5%-10% 非相关配置仓位，BTC 链上长期持有者筹码锁定率升至 74%。',
    tags: ['Web3', '比特币ETF', '机构配置'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-6',
    title: '【AxData 7x24】巨潮公告：贵州茅台拟实施年度特别分红方案，现金分红率稳居行业前列',
    source: 'AxData · 巨潮公告',
    date: '12月07日 12:30',
    summary: '龙头消费股持续强化股东回报机制，账面现金储备充裕，动态股息率升至 3.6% 附近，吸引长线险资与稳健配置资金逢低吸纳。',
    tags: ['白酒消费', '高股息', '现金分红'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-7',
    title: '【AxData 7x24】南向资金单日净买入港股超 92 亿港元，腾讯控股与高股息央企获重点增持',
    source: 'AxData · 港股通观察',
    date: '12月07日 11:55',
    summary: '恒生科技指数估值仍处于历史偏低分位，互联网龙头回购力度加大叠加 AI 广告变现提速，推动港股核心资产盈利预期稳步上修。',
    tags: ['港股通', '腾讯控股', '估值修复'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-8',
    title: '【AxData 7x24】国际现货黄金站稳高位，全球央行连续 14 个月净增持黄金储备',
    source: 'AxData · 宏观商品',
    date: '12月07日 11:15',
    summary: '在地缘局势与实际利率下行预期双重支撑下，黄金 ETF 与利率债 ETF 成为家庭资产组合对冲权益回撤的重要压舱石。',
    tags: ['黄金ETF', '避险资产', '全球宏观'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-9',
    title: '【AxData 7x24】微软与苹果加速端侧 AI Agent 生态升级，软件订阅 ARPU 提升显著',
    source: 'AxData · 全球科技',
    date: '12月07日 10:40',
    summary: '企业级 Copilot 付费席位与端侧智能硬件换机周期共振，科技巨头自由现金流收益率保持稳健，成为美股核心底仓首选。',
    tags: ['美股', 'AAPL', 'MSFT'],
    url: 'https://github.com/electkismet/AxData'
  },
  {
    id: 'axdata-10',
    title: '【AxData 7x24】家庭财富配置白皮书：高净值组合正加速向“多市场权益 + 红利 + 国债 + 少量另类”演进',
    source: 'AxData · 理财风控',
    date: '12月07日 09:50',
    summary: '报告指出，跨 A股/港美股/固收/数字资产的多元分散策略，可在维持 9%-12% 预期年化的同时，将组合最大回撤有效压缩至 -18% 以内。',
    tags: ['资产配置', '国债ETF', '风控防线'],
    url: 'https://github.com/electkismet/AxData'
  }
];

export const SCENARIO_PLANS: ScenarioPlan[] = [
  {
    id: 'sp-1',
    name: '方案 A：保持现状 (高弹性全球权益)',
    description: '维持当前约 ¥394 万多市场持仓结构，保留美股 AI 科技与加密资产高弹性，但承担较高短期净值波动。',
    expectedReturn: 10.6,
    maxDrawdown: -26.0,
    riskScore: 79,
    assetAllocation: [
      { category: '股票', percentage: 70 },
      { category: '基金', percentage: 15 },
      { category: '加密资产', percentage: 15 }
    ],
    actions: ['为中青旅设定 -30% 硬止损线', '对 NVDA 与 BTC 设置移动止盈预警']
  },
  {
    id: 'sp-2',
    name: '方案 B：稳健再平衡 (推荐均衡方案)',
    description: '兑现部分高波动美股与加密超额盈利约 ¥48 万，增配国债 ETF 与上证红利 ETF，大幅压降组合最大回撤。',
    expectedReturn: 9.2,
    maxDrawdown: -14.8,
    riskScore: 54,
    assetAllocation: [
      { category: '股票', percentage: 50 },
      { category: '基金', percentage: 30 },
      { category: '债券', percentage: 20 }
    ],
    actions: ['分 3 批止盈减持 15% 高弹性成长股', '增配 ¥480,000 国债ETF与高股息红利底仓']
  },
  {
    id: 'sp-3',
    name: '方案 C：深度防御 (目标冲刺锁定)',
    description: '距离 ¥500 万目标已达 79%，全面收缩高波动敞口并构建 35% 固收现金护城河，优先锁定 2028 年前稳健达标。',
    expectedReturn: 7.4,
    maxDrawdown: -9.5,
    riskScore: 38,
    assetAllocation: [
      { category: '股票', percentage: 35 },
      { category: '基金', percentage: 30 },
      { category: '债券', percentage: 35 }
    ],
    actions: ['将加密资产权重压降至 5% 以内', '建立 ¥950,000 利率债与短债流动性安全垫']
  }
];

export const INITIAL_RUN_HISTORY: AgentRunHistory[] = [
  {
    id: 'run-1',
    timestamp: '12/07 14:30',
    action: 'PORTFOLIO_REFRESH',
    status: '已完成',
    evidenceCount: 13,
    skillCalls: 4,
    skillsUsed: ['PandaData 行情聚合', 'US/HK Cross-Market Feed', 'Crypto Spot Oracle'],
    summary: '全量同步 13 笔 A股/港美股/债券/加密实时报价与折算市值 (¥3,940,160)',
    details: {
      runStatus: '已完成',
      freshness: '实时 (T+0)',
      bullBearRatio: '9 / 4',
      missingInfoCount: 0
    }
  },
  {
    id: 'run-2',
    timestamp: '12/07 13:45',
    action: 'DEEP_REPORT_GEN',
    status: '已完成',
    evidenceCount: 18,
    skillCalls: 5,
    skillsUsed: ['Vibe Research Engine', 'Injective Notary Signer', 'QuantSkills VaR'],
    summary: '生成四季度全市场持仓健康度诊断报告并完成链上 SHA-256 存证',
    details: {
      runStatus: '已完成',
      freshness: '最新',
      bullBearRatio: '6 / 3',
      missingInfoCount: 0
    }
  },
  {
    id: 'run-3',
    timestamp: '12/07 11:30',
    action: 'SCENARIO_SIMULATION',
    status: '已完成',
    evidenceCount: 9,
    skillCalls: 3,
    skillsUsed: ['Monte Carlo 压力测试', 'Branch Diff 引擎', 'HHI 集中度审计'],
    summary: '执行 3 条资产再平衡分支蒙特卡洛回测（目标 ¥5,000,000 达成概率核算）',
    details: {
      runStatus: '已完成',
      freshness: '最新',
      bullBearRatio: '5 / 2',
      missingInfoCount: 1
    }
  },
  {
    id: 'run-4',
    timestamp: '12/06 21:15',
    action: 'ADVISOR_INFERENCE',
    status: '已完成',
    evidenceCount: 11,
    skillCalls: 3,
    skillsUsed: ['Multi-Agent Debate Tree', 'Risk Auditor', 'ETF Flow Tracker'],
    summary: '完成“美股 AI 算力止盈 vs 增配高股息国债”四席圆桌质询与失效规则设定',
    details: {
      runStatus: '已完成',
      freshness: '最新',
      bullBearRatio: '4 / 4',
      missingInfoCount: 0
    }
  },
  {
    id: 'run-5',
    timestamp: '12/06 16:40',
    action: 'PORTFOLIO_REFRESH',
    status: '已完成',
    evidenceCount: 8,
    skillCalls: 2,
    skillsUsed: ['巨潮公告抓取', 'AxData 7x24 资讯流'],
    summary: '监测贵州茅台年度特别分红预案并测算现金红利再投资收益',
    details: {
      runStatus: '已完成',
      freshness: 'T+0 收盘',
      bullBearRatio: '7 / 1',
      missingInfoCount: 0
    }
  },
  {
    id: 'run-6',
    timestamp: '12/05 09:20',
    action: 'PORTFOLIO_REFRESH',
    status: '失败',
    evidenceCount: 0,
    skillCalls: 2,
    skillsUsed: ['PandaData 盘前接口'],
    summary: '海外盘前数据源短暂超时，已自动降级为最近有效收盘快照并完成补偿重试',
    details: {
      runStatus: '已降级补偿',
      freshness: '使用快照',
      bullBearRatio: '0 / 0',
      missingInfoCount: 1
    }
  }
];

export const INITIAL_DECISION_RECORDS: DecisionRecord[] = [
  {
    id: 'dec-1',
    date: '2026-12-07',
    targetName: '英伟达 (NVDA) [美股]',
    suggestion: '浮盈超 +30% 后分 2 批减持 15% 仓位锁定利润，转入国债 ETF',
    status: '模拟采纳',
    reason: 'Blackwell Ultra 预期已较充分定价，Vibe 情绪升至 89，先兑现部分超额收益降波动'
  },
  {
    id: 'dec-2',
    date: '2026-12-06',
    targetName: '宁德时代 (300750.SZ) [A股]',
    suggestion: '保留 1,600 股核心仓位，跟踪欧洲与中东储能大单毛利率兑现',
    status: '模拟采纳',
    reason: '储能出海逻辑持续验证，估值仍处合理区间，暂不急于止盈'
  },
  {
    id: 'dec-3',
    date: '2026-12-05',
    targetName: '中青旅 (600138.SH) [A股]',
    suggestion: '建立 -30% 硬止损观测线，若冬季客流不及预期则换仓上证红利ETF',
    status: '模拟采纳',
    reason: '单笔浮亏已达 -27.3%，控制总资产敞口在 3.5% 以内并设定明确退出纪律'
  },
  {
    id: 'dec-4',
    date: '2026-12-04',
    targetName: '比特币 (BTC/USDT) [加密资产]',
    suggestion: '将加密资产总权重严格控制在 10% 以内，超额部分自动再平衡至固收',
    status: '模拟采纳',
    reason: '现货 ETF 机构持续净流入，但加密波动率较高，需用纪律仓位防止回撤放大'
  },
  {
    id: 'dec-5',
    date: '2026-12-03',
    targetName: '腾讯控股 (00700.HK) [港股]',
    suggestion: '维持 700 股底仓，随公司持续回购与 AI 广告提效逢回调小幅加仓',
    status: '模拟采纳',
    reason: '港股通资金持续净买入，现金流与回购安全边际突出'
  },
  {
    id: 'dec-6',
    date: '2026-12-01',
    targetName: '国债ETF (511010.SH) [债券]',
    suggestion: '每月新增结余 ¥44,000 中划拨 40% 增配利率债防御仓位',
    status: '模拟采纳',
    reason: '距离 ¥500 万首要目标已达 79%，提升固收缓冲垫锁定复利胜率'
  },
  {
    id: 'dec-7',
    date: '2026-11-28',
    targetName: '特斯拉 (TSLA) [美股]',
    suggestion: '在短期财报波动前追高建仓 200 股作为自动驾驶主题配置',
    status: '拒绝',
    reason: '多空博弈圆桌提示短期估值透支且组合美股科技敞口已超 29%，放弃追高'
  },
  {
    id: 'dec-8',
    date: '2026-11-24',
    targetName: '黄金ETF (518880.SH) [基金]',
    suggestion: '配置 ¥200,000 黄金 ETF 对冲地缘与汇率波动风险',
    status: '稍后',
    reason: '等待国际金价回踩 20 日均线后再分批建仓，当前优先观察'
  },
  {
    id: 'dec-9',
    date: '2026-11-18',
    targetName: '上证红利ETF (510880.SH) [基金]',
    suggestion: '一次性清仓宽基 ETF 全部切换为红利资产',
    status: '撤销',
    reason: '复核发现过度偏离均衡基准会错失科技成长弹性，撤销激进切换指令'
  }
];

export const INITIAL_REPORTS: DeepReport[] = [
  {
    id: 'rep-1',
    title: '2026 Q4 跨市场家庭资产健康度与风险防线深度报告',
    createdAt: '2026-12-07 14:30',
    summary: '当前多市场持仓总估值 ¥3,940,160，距离 ¥5,000,000 目标已完成 78.8%，整体现金流充裕但高波动敞口偏高。',
    exposure: '股票 69% · 加密 9%',
    estMaxDrawdown: '-26%',
    goalCoverage: '78.8%',
    contentMarkdown: `### 1. 资产规模与跨市场结构总览
- **总持仓市值**：**¥3,940,160**（横跨 A股、港股、美股、宽基/红利 ETF、国债与加密资产共 13 笔标的）
- **股票权益敞口**：**69.5%**（¥2,736,760），其中美股科技龙头（NVDA/AAPL/MSFT）合计占比 29.2%，A股核心资产占比 32.8%
- **防御与另类配置**：宽基与红利 ETF 占 14.9%，国债 ETF 占 6.5%，比特币与以太坊占 9.1%

### 2. 财务防线与抗压能力评估
- **应急金储备**：**9.5 个月**必要支出覆盖（月均结余率 65%），现金流安全垫表现优秀。
- **极端行情回撤测算**：组合加权估算最大回撤 **-26%**；主要风险来源为美股科技估值波动及加密资产 Beta。

### 3. 2028 年 ¥500 万目标冲刺建议
- 当前目标完成度 **78.8%**，配合月度净投入 ¥44,000 及稳健年化 8.5%-9.5% 假设，预计可提前 8 个月达成目标。
- 建议将英伟达与加密仓位部分浮盈再平衡至国债 ETF 与上证红利 ETF，把最大回撤压缩至 -15% 舒适区。`,
    fingerprintSha256: 'a5134c3ba1042dcac1b760510ff6bfd7a22915001'
  },
  {
    id: 'rep-2',
    title: '美股 AI 算力与加密资产周期再平衡专项审计',
    createdAt: '2026-12-02 19:15',
    summary: '评估 NVDA、MSFT、BTC、ETH 等高弹性资产对总组合净值的贡献与尾部相关性风险。',
    exposure: '美股 29% · 加密 9%',
    estMaxDrawdown: '-24%',
    goalCoverage: '76.4%',
    contentMarkdown: `### 专项审计结论
1. **收益贡献**：美股科技与比特币合计贡献了过去 12 个月组合超 62% 的绝对收益。
2. **相关性预警**：在宏观流动性紧缩情景下，纳斯达克科技股与加密资产的相关系数可升至 0.72 以上。
3. **风控动作**：建议设定“单标的占比不超过 15%、加密总仓位不超过 10%”的双重再平衡阈值。`,
    fingerprintSha256: 'e82c91f4b03a7d6c5e19a4f8d2b10c93e7a46120'
  },
  {
    id: 'rep-3',
    title: 'A股高股息现金流盾牌与宽基定投复盘简报',
    createdAt: '2026-11-25 16:00',
    summary: '围绕长江电力、贵州茅台、上证红利ETF与沪深300ETF构建的年度分红现金流测算。',
    exposure: 'A股核心 + 宽基 48%',
    estMaxDrawdown: '-18%',
    goalCoverage: '74.1%',
    contentMarkdown: `### 现金流复盘摘要
- 长江电力、贵州茅台与上证红利 ETF 预计年度现金分红合计约 **¥48,600**，为组合提供稳定再投资弹药。
- 建议将每笔股息自动滚存入沪深300ETF或国债ETF，强化长期复利效应。`,
    fingerprintSha256: '71b0d4c2a8f63e5912c7b4a0d9e8f12345ab90cd'
  }
];

export const INITIAL_VIBE_RESEARCH_NOTES: VibeResearchNote[] = [
  {
    id: 'vibe-1',
    title: '英伟达 (NVDA) Blackwell Ultra 推理集群与 2027 云厂商资本开支深度调研',
    tickerCode: 'NVDA.US',
    category: 'AI/科技',
    vibeScore: 89,
    vibeStatus: '极度FOMO',
    bullThesis: '多模态 Agent 推理算力呈指数级爆发，Blackwell Ultra 与 Rubin 路线图锁定头部云厂 45%+ 资本开支增速。',
    bearThesis: '自研 ASIC 芯片在推理端渗透率提升，台积电 CoWoS 先进封装供给紧张，高基数下估值容错率收窄。',
    valuationRange: '目标估值区间 $145 - $175',
    targetPriceEstimate: '$162.00 (+14.8%)',
    keyCatalysts: ['北美云厂 2027 Capex 指引', 'Rubin 架构技术路线发布', '企业级推理 Token 消耗量'],
    contentMarkdown: `### 英伟达 (NVDA) 算力产业链深度研究报告

#### 1. 基本面与推理算力范式迁移
- **推理侧爆发**：随着长思考模型与多 Agent 协同应用全面商用，单次复杂任务的推理算力消耗较传统对话提升 15-40 倍。
- **盈利质量**：数据中心业务毛利率维持在 73%-75% 高位，CUDA 与 NVLink 互联护城河在超大规模集群中依然不可替代。

#### 2. Vibe 情绪与筹码分布 (Score: 89/100)
- 市场氛围处于极度 FOMO 区间，期权隐含波动率偏高。对于浮盈超 30% 的持仓，建议逢高分批止盈 10%-15%，保留核心底仓。`,
    tags: ['AI芯片', '美股核心', '算力霸主', 'Blackwell'],
    createdAt: '2026-12-07 11:20',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x9d2a4e8b3f11c702a4bc0892',
    likesCount: 286
  },
  {
    id: 'vibe-2',
    title: '宁德时代 (300750.SZ) 全球储能出海、数据中心配储与固态电池路线研报',
    tickerCode: '300750.SZ',
    category: '新能源/半导体',
    vibeScore: 81,
    vibeStatus: '多头共振',
    bullThesis: '欧洲与中东大型电网储能及 AI 数据中心配套储能订单爆发，高毛利海外营收占比升至 38%，神行/麒麟超充放量。',
    bearThesis: '欧美关税与本地化产能建设资本开支上升，国内动力电池二线厂商价格竞争仍有阶段性扰动。',
    valuationRange: '目标估值区间 ¥285 - ¥325',
    targetPriceEstimate: '¥308.00 (+14.7%)',
    keyCatalysts: ['海外储能大单交付进度', '全固态电池中试线数据', '年度高比例分红方案'],
    contentMarkdown: `### 宁德时代 (300750.SZ) 储能与全球化竞争力深度分析

#### 1. 储能成为第二增长引擎
- AI 算力中心对稳定绿电与峰谷调节的刚性需求，推动大型储能系统出货同比高增，且储能业务毛利率高于常规动力电池。
- 欧洲匈牙利基地与西班牙合资项目落地，有效对冲贸易壁垒。

#### 2. 配置与风控结论
- 当前 Vibe 得分 81/100，处于健康多头共振区，适合作为 A股核心成长底仓长期持有。`,
    tags: ['新能源', '储能出海', '动力电池', 'A股核心'],
    createdAt: '2026-12-07 09:45',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x6b2f8c4d1e9a3052b7c8e1f0',
    likesCount: 214
  },
  {
    id: 'vibe-3',
    title: '比特币 (BTC) 现货 ETF 机构化配置与全球流动性周期深度研报',
    tickerCode: 'BTC.CC',
    category: 'Web3/加密',
    vibeScore: 86,
    vibeStatus: '极度FOMO',
    bullThesis: '贝莱德等现货 ETF 持续净流入，主权基金与上市企业资产负债表配置常态化，链上长期筹码锁定率创 74% 新高。',
    bearThesis: '短期合约杠杆率抬升，若美联储降息节奏放缓或美元流动性边际收紧，可能引发 15%-25% 剧烈洗盘。',
    valuationRange: '目标区间 $92,000 - $118,000',
    targetPriceEstimate: '$108,000 (+13.6%)',
    keyCatalysts: ['现货 ETF 单周资金净流入', '美联储议息会议点阵图', '机构托管资产规模'],
    contentMarkdown: `### 比特币 (BTC) 机构周期与资产配置定位

#### 1. 筹码结构质变
- 交易所可流通 BTC 余额降至近六年低点，现货 ETF 托管地址成为最大边际买方，波动率中枢较上轮周期明显收敛。

#### 2. 家庭组合仓位纪律
- 建议将加密资产作为组合的“非相关卫星仓位”，权重严格控制在 5%-10% 区间，超额盈利定期回流至固收防线。`,
    tags: ['比特币', '数字黄金', '现货ETF', 'Web3'],
    createdAt: '2026-12-06 20:10',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x3c9e7a1b5d4f2081c6a9e3b2',
    likesCount: 249
  },
  {
    id: 'vibe-4',
    title: '上证红利与央企高股息 (510880.SH): 低利率时代现金流盾牌估值重塑',
    tickerCode: '510880.SH',
    category: '高股息/消费',
    vibeScore: 76,
    vibeStatus: '多头共振',
    bullThesis: '10 年期国债收益率处于低位背景下，5.1% 股息率具备显著配置溢价，险资与社保长线资金持续增配。',
    bearThesis: '部分传统周期成分股受宏观煤价与运价波动影响，短期拥挤度升高时可能出现 5%-8% 风格切换回撤。',
    valuationRange: '股息率锚定 4.6% - 5.4%',
    targetPriceEstimate: '年化综合回报 9.5%',
    keyCatalysts: ['年末险资配置开门红', '央国企市值管理考核', '无风险利率走势'],
    contentMarkdown: `### 上证红利 ETF (510880.SH) 资产防御价值拆解

#### 1. 高确定性现金流压舱石
- 相比高波动科技成长股，红利资产在市场震荡期展现出优异的下行保护能力，与美股科技/加密资产形成天然低相关性互补。

#### 2. 操作建议
- 可作为家庭资产 15%-20% 长期底仓，将分红自动滚存复投。`,
    tags: ['红利指数', '高股息', '防御底仓', '央国企'],
    createdAt: '2026-12-06 15:30',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x1a8b9f3e4c7d02e88a91b2c4',
    likesCount: 178
  },
  {
    id: 'vibe-5',
    title: '黄金 ETF (518880.SH): 全球央行购金潮与去美元化周期的宏观避险逻辑',
    tickerCode: '518880.SH',
    category: '宏观/商品',
    vibeScore: 79,
    vibeStatus: '多头共振',
    bullThesis: '新兴市场央行连续 14 个月增持黄金储备，美国财政赤字扩张与实际利率下行共同夯实金价长期底部。',
    bearThesis: '短期投机多头仓位偏高，若美元指数阶段性反弹或地缘冲突缓和，金价存在技术性回踩风险。',
    valuationRange: '沪金参考区间 ¥610 - ¥675/克',
    targetPriceEstimate: '+11.2% 避险空间',
    keyCatalysts: ['全球央行月度购金数据', '美债实际收益率', '地缘政治事件'],
    contentMarkdown: `### 黄金 ETF (518880.SH) 宏观对冲配置研究

#### 1. 组合对冲属性
- 黄金在极端信用风险与权益大跌情景下具备独立上涨动能，能有效改善整体组合的夏普比率。

#### 2. 建仓节奏
- 建议采取分批定投方式逐步建立 5%-8% 贵金属避险仓位。`,
    tags: ['黄金ETF', '央行购金', '宏观避险', '大宗商品'],
    createdAt: '2026-12-06 11:05',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x8f4d2c1b9e7a6035d4c2b1a8',
    likesCount: 163
  },
  {
    id: 'vibe-6',
    title: '中芯国际 (688981.SH) 国产先进制程产能爬坡与半导体设备自主可控',
    tickerCode: '688981.SH',
    category: '新能源/半导体',
    vibeScore: 73,
    vibeStatus: '估值修复',
    bullThesis: '国内 AI 算力芯片与消费电子本土流片需求旺盛，12 英寸产能利用率回升至 90% 以上，国产替代订单饱满。',
    bearThesis: '高额资本开支带来持续折旧压力，成熟制程全球供给竞争依然激烈，短期利润释放节奏偏缓。',
    valuationRange: '目标估值区间 ¥88 - ¥108',
    targetPriceEstimate: '¥102.00 (+10.4%)',
    keyCatalysts: ['季度晶圆产能利用率', '国产算力芯片流片进展', '半导体设备国产化率'],
    contentMarkdown: `### 中芯国际 (688981.SH) 周期复苏与国产替代研报

#### 1. 产能与 ASP 趋势
- 随着高端智能手机与国产 AI 加速卡本土化生产比例提升，晶圆平均单价 (ASP) 呈现企稳回升态势。`,
    tags: ['半导体', '国产替代', '晶圆代工', '硬科技'],
    createdAt: '2026-12-05 16:40',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x5a7e3c9d2b1f4086e2a1c3d5',
    likesCount: 147
  },
  {
    id: 'vibe-7',
    title: '以太坊 (ETH) L2 生态扩容、质押收益与 RWA 链上美债规模深度追踪',
    tickerCode: 'ETH.CC',
    category: 'Web3/加密',
    vibeScore: 78,
    vibeStatus: '多头共振',
    bullThesis: '机构级 RWA（现实世界资产上链）超 75% 结算沉淀于以太坊生态，L2 交易笔数创历史新高，质押锁定率稳步抬升。',
    bearThesis: 'Blob 费用机制压低主网 Gas 燃烧速度，来自高性能公链的开发者与应用分流竞争仍在持续。',
    valuationRange: '$3,500 - $4,400',
    targetPriceEstimate: '$4,150 (+14.2%)',
    keyCatalysts: ['现货 ETF 质押收益获批进展', 'RWA 资产 TVL 突破', '协议层扩容升级'],
    contentMarkdown: `### 以太坊 (Ethereum) 结算层价值与机构 RWA 追踪

#### 1. 金融基础设施定位
- 贝莱德 BUIDL 等代币化国债基金持续扩容，以太坊正巩固其全球链上金融结算层核心地位。`,
    tags: ['Ethereum', 'RWA', 'DeFi', 'Layer2'],
    createdAt: '2026-12-05 10:25',
    author: 'Vibe Research AI Agent',
    verifiedHash: '0x4e5d6c7b8a901f2e3d4c5b6a',
    likesCount: 132
  },
  {
    id: 'vibe-8',
    title: '中青旅 (600138.SH) 乌镇与古北水镇客流结构优化及持仓止损策略评估',
    tickerCode: '600138.SH',
    category: '高股息/消费',
    vibeScore: 46,
    vibeStatus: '分歧蓄势',
    bullThesis: '乌镇戏剧节与冬季冰雪会展带动高毛利住宿占比提升，出入境旅行社及整合营销板块逐步减亏。',
    bearThesis: '居民可选文旅消费客单价复苏偏缓，历史高成本持仓面临 -27.3% 浮亏，资金机会成本较高。',
    valuationRange: '合理估值区间 ¥7.20 - ¥8.80',
    targetPriceEstimate: '¥8.40 (+13.2%)',
    keyCatalysts: ['元旦春节景区预订数据', '年度业绩预告', '国企文旅资产整合'],
    contentMarkdown: `### 中青旅 (600138.SH) 持仓专项质询研报

#### 1. 持仓诊断与纪律防线
- 当前持仓 18,000 股（成本 ¥10.20 vs 现价 ¥7.42，占比总资产 3.4%），对整体组合拖累可控但单标的浮亏触及警报线。
- 建议以 -30% 为硬性风控线，若旺季客单价未能如期改善，则执行分支方案换仓至高股息红利资产。`,
    tags: ['持仓相关', '景区文旅', '风控复核', '消费复苏'],
    createdAt: '2026-12-04 17:10',
    author: 'WealthOS 研报中心',
    verifiedHash: '0x7c3f1e9b2a8d4001c6e5a7b8',
    likesCount: 89
  }
];
