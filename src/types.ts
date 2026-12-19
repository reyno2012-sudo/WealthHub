export type AssetCategory = '股票' | '基金' | '现金/货币基金' | '债券' | '加密资产' | '其他';

export interface Holding {
  id: string;
  name: string;
  code: string;
  category: AssetCategory;
  industry: string;
  quantity: number;
  currentUnitPrice: number;
  costPrice: number;
  lastUpdated: string; // ISO or formatted date
  changePct?: number;
  dataSource?: 'hithink' | 'gemini' | 'fallback';
}

export interface InvestmentGoal {
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  priority: '最高优先级' | '高优先级' | '中等' | '低';
  preferredDirection: '宽基指数' | '高股息/红利' | '科技成长' | '稳健债基' | '全球配置';
}

export interface FinancialProfile {
  nickname: string;
  age: number;
  familyStatus: string;
  emergencyFundMonths: number;
  monthlyIncome: number;
  monthlyEssentialExpenses: number;
  debtBalance: number;
  plannedInvestmentAmount: number;
  riskToleranceLevel: '保守型' | '稳健型' | '平衡型' | '积极型' | '激进型';
  score: number;
}

export interface RiskQuestion {
  id: number;
  question: string;
  description?: string;
  options: {
    label: string;
    score: number;
  }[];
}

export interface AlertSignal {
  id: string;
  type: '紧急' | '优先' | '提醒';
  category: '持仓风险' | '集中度' | '组合健康' | '行情异动';
  title: string;
  targetCode?: string;
  description: string;
  createdAt: string;
  read: boolean;
  repeatCount: number;
}

export interface MarketNews {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  tags: string[];
  url?: string;
  dataSource?: 'hithink' | 'fallback';
}

export interface ScenarioPlan {
  id: string;
  name: string;
  description: string;
  expectedReturn: number; // e.g. 8.5 (%)
  maxDrawdown: number; // e.g. -15 (%)
  riskScore: number; // 0 - 100
  assetAllocation: {
    category: AssetCategory;
    percentage: number;
  }[];
  actions: string[];
}

export interface AgentRunHistory {
  id: string;
  timestamp: string;
  action: 'PORTFOLIO_REFRESH' | 'DEEP_REPORT_GEN' | 'ADVISOR_INFERENCE' | 'SCENARIO_SIMULATION';
  status: '已完成' | '进行中' | '失败';
  evidenceCount: number;
  skillCalls: number;
  skillsUsed: string[];
  summary: string;
  details?: {
    runStatus: string;
    freshness: string;
    bullBearRatio: string;
    missingInfoCount: number;
  };
}

export interface DecisionRecord {
  id: string;
  date: string;
  targetName: string;
  suggestion: string;
  status: '模拟采纳' | '拒绝' | '撤销' | '追问' | '稍后';
  reason?: string;
}

export interface DeepReport {
  id: string;
  title: string;
  createdAt: string;
  summary: string;
  exposure: string; // e.g. 股票 100%
  estMaxDrawdown: string; // e.g. -28%
  goalCoverage: string; // e.g. 0%
  contentMarkdown: string;
  fingerprintSha256?: string;
}

export interface AdvisorMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  mode?: '普通模式' | 'AI 表格' | '图像生成' | '报告生成' | '深度研究';
  reportArtifact?: DeepReport;
}

export interface AdvisorSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: AdvisorMessage[];
}

export interface VibeResearchNote {
  id: string;
  title: string;
  tickerCode: string;
  category: 'AI/科技' | '高股息/消费' | '新能源/半导体' | '宏观/商品' | 'Web3/加密';
  vibeScore: number; // 0 - 100 Vibe Sentiment Index
  vibeStatus: '极度FOMO' | '多头共振' | '分歧蓄势' | '估值修复' | '恐慌抛售';
  bullThesis: string;
  bearThesis: string;
  valuationRange: string;
  targetPriceEstimate: string;
  keyCatalysts: string[];
  contentMarkdown: string;
  tags: string[];
  createdAt: string;
  author: string;
  verifiedHash?: string;
  likesCount?: number;
}

