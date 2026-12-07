import React, { useState } from 'react';
import {
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  Swords,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  UserCheck,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { Holding, FinancialProfile, InvestmentGoal, DecisionRecord } from '../types';

interface DebateStageViewProps {
  holdings: Holding[];
  profile: FinancialProfile;
  goal: InvestmentGoal;
  onAdoptDecision?: (decision: DecisionRecord) => void;
  onNavigateTab: (tab: string) => void;
}

export interface DebateMessage {
  role: 'moderator' | 'bull' | 'bear' | 'auditor';
  title: string;
  badge: string;
  accentText: string;
  text: string;
  evidenceList?: string[];
  invalidationRules?: string[];
}

export const DebateStageView: React.FC<DebateStageViewProps> = ({
  onAdoptDecision,
  onNavigateTab
}) => {
  const [topic, setTopic] = useState<string>(
    '当前市场环境下，是否适合增配沪深300 ETF 并降低个股集中度？'
  );
  const [isDebating, setIsDebating] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(4);
  const [adoptedNotice, setAdoptedNotice] = useState<string | null>(null);

  const PRESET_TOPICS = [
    '当前市场环境下，是否适合增配沪深300 ETF 并降低个股集中度？',
    '半导体与科技成长类 ETF 估值反弹空间 vs 回撤风险博弈',
    '白酒龙头股票中期红利性价比与防守边际质询',
    '提高现金/货币基金比例避险 vs 定投高股息债券基金'
  ];

  const DEBATE_STEPS: DebateMessage[] = [
    {
      role: 'bull',
      title: '看多 Agent (Bullish)',
      badge: '上行与估值动能',
      accentText: 'text-[#15803D]',
      text: '从资产配置与均值回归角度，沪深300指数目前整体 PE-TTM 位于过去10年 28% 分位数，具备极高击球区性价比。增配沪深300可有效平抑单一只股的个别基本面黑天鹅风险。',
      evidenceList: [
        '沪深300 股息率达 3.45%，显著高于 10年期国债收益率',
        '历史回测显示，在低估值分位数区间定投 12 个月盈利概率超 82%',
        '能够降低你当前整体持仓中单只股票占比 35% 以上的集中度风险'
      ]
    },
    {
      role: 'bear',
      title: '看空 Agent (Bearish)',
      badge: '下行与波动警示',
      accentText: 'text-[#BE123C]',
      text: '虽然整体估值处于低位，但宏观盈利复苏节奏仍存在摩擦。若短期内外围市场剧烈波动，沪深300仍可能面临 8%~12% 的回撤压力。直接一次性加仓易锁定情绪风险。',
      evidenceList: [
        '成分股中权重板块盈利预测仍可能存在小幅下修',
        '如果发生极端宏观黑天鹅，最大回撤预估可能突破 -18%',
        '资金流动性在短期内仍呈窄幅震荡态势'
      ]
    },
    {
      role: 'auditor',
      title: '风控审计官 (Risk Auditor)',
      badge: '集中度与失效条件',
      accentText: 'text-[#B45309]',
      text: '经风险模型核算，若采用“分批分期定投”而非一次性梭哈，不仅可降低最大回撤 5.2%，还能使组合 HHI 集中度指数由 0.28 降至 0.16 稳健区间。',
      invalidationRules: [
        '失效条件 1: 若沪深300突破前高且 PE-TTM 分位数升至 70% 以上，看多逻辑失效',
        '失效条件 2: 若账户总组合累计回撤超过 -15%，则触发强制停词与再平衡保护'
      ]
    },
    {
      role: 'moderator',
      title: '首席主持顾问 (Chief Moderator)',
      badge: '裁决与方案建议',
      accentText: 'text-[#4F46E5]',
      text: '综合多空博弈与风控规则，建议采取【方案 B：分 3 期定投沪深300 ETF，并将单只高风险股票仓位逐步压降至 15% 以内】。既保留了估值修复上行弹性，又防范了短期回撤。',
      evidenceList: [
        '胜率归因预估: 74% 达到财务目标基线',
        '预期年化收益率: +8.8% | 最大可控回撤: -11.5%',
        '适合你的“稳健型”风险偏好与应急金 6 个月储备'
      ]
    }
  ];

  const renderRoleIcon = (role: DebateMessage['role']) => {
    switch (role) {
      case 'bull':
        return <TrendingUp className="w-5 h-5 text-[#15803D]" />;
      case 'bear':
        return <TrendingDown className="w-5 h-5 text-[#BE123C]" />;
      case 'auditor':
        return <ShieldAlert className="w-5 h-5 text-[#B45309]" />;
      case 'moderator':
        return <UserCheck className="w-5 h-5 text-[#4F46E5]" />;
    }
  };

  const handleRunDebate = () => {
    setIsDebating(true);
    setActiveStep(0);

    const interval = setInterval(() => {
      setActiveStep(prev => {
        if (prev < 3) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setIsDebating(false);
          return 4;
        }
      });
    }, 1200);
  };

  const handleRecordToDecision = () => {
    const newDec: DecisionRecord = {
      id: `dec-debate-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      targetName: `[多空博弈] ${topic.substring(0, 16)}...`,
      suggestion: '采纳多空辩论结论：分期定投宽基ETF，压降高集中度个股。',
      status: '模拟采纳',
      reason: '看多与看空辩论论据充分，风险审计官给出了明确失效条件。'
    };

    if (onAdoptDecision) {
      onAdoptDecision(newDec);
    }

    setAdoptedNotice('已成功将本次辩论裁决写入【决策日志】！');
    setTimeout(() => {
      setAdoptedNotice(null);
      onNavigateTab('history-decision');
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Notice */}
      {adoptedNotice && (
        <div className="fixed top-20 right-6 z-50 neu-toast px-4 py-3 text-xs font-semibold text-[#2E3440] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
          <span>{adoptedNotice}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
        <div>
          <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
            <Swords className="w-4 h-4" />
            <span>多 Agent 多空博弈圆桌 · BATTLE STAGE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
            看多、看空与风控审计官的逻辑质询
          </h1>
          <p className="text-xs sm:text-sm text-[#5A657A] mt-1 max-w-3xl leading-relaxed">
            借鉴多 Agent 决策树机制：不给单一模糊结论，而是通过看多、看空、风控审计与主持顾问的辩论，呈现完整的支持证据、反方风险与失效条件。
          </p>
        </div>

        <button
          onClick={handleRunDebate}
          disabled={isDebating}
          className="neu-btn-primary px-5 py-2.5 text-xs disabled:opacity-50 cursor-pointer flex items-center gap-2 self-start md:self-auto shrink-0"
        >
          <Sparkles className={`w-4 h-4 ${isDebating ? 'animate-spin' : ''}`} />
          <span>{isDebating ? '多 Agent 辩论质询中...' : '启动多空圆桌辩论'}</span>
        </button>
      </div>

      {/* Motion Input & Presets Section */}
      <section className="neu-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-bold text-[#2E3440] uppercase font-mono tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#4F46E5]" />
            <span>本轮辩论主题 / 投资假设 (Motion)</span>
          </label>
          <span className="text-xs text-[#5A657A]">你可以挑选或直接修改下方议题</span>
        </div>

        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="请输入你的投资疑问或调仓假设..."
          className="neu-input w-full px-4 py-3 text-sm font-medium"
        />

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-[#5A657A] mr-1">预设热点辩题:</span>
          {PRESET_TOPICS.map((pt, idx) => {
            const active = topic === pt;
            return (
              <button
                key={idx}
                onClick={() => setTopic(pt)}
                className={`text-xs px-3.5 py-2 cursor-pointer text-left ${
                  active ? 'neu-btn-pressed text-[#4F46E5] font-semibold' : 'neu-btn text-[#3B4252]'
                }`}
              >
                {pt}
              </button>
            );
          })}
        </div>
      </section>

      {/* Unified Light Neumorphic Battle Round-Table Stage */}
      <section className="neu-card-lg p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#A3B1C6]/35">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#2E3440] uppercase">
              MULTI-AGENT ROUNDTABLE · 四席圆桌论证
            </span>
          </div>
          <span className="text-xs font-mono text-[#5A657A] tabular-nums">
            {isDebating ? `正在进行第 ${activeStep + 1} / 4 阶段论证...` : '四席辩论已归因完成'}
          </span>
        </div>

        {/* 4 Agent Seats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEBATE_STEPS.map((step, idx) => {
            const isVisible = activeStep >= idx;
            const isCurrentSpeaking = isDebating && activeStep === idx;

            return (
              <div
                key={step.role}
                className={`p-5 transition-all duration-300 flex flex-col justify-between rounded-[20px] ${
                  isCurrentSpeaking
                    ? 'neu-btn-pressed ring-1 ring-[#4F46E5]/35'
                    : isVisible
                    ? 'neu-card-sm'
                    : 'neu-inset-sm opacity-55'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#A3B1C6]/30">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full neu-inset-sm flex items-center justify-center shrink-0">
                        {renderRoleIcon(step.role)}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#2E3440]">{step.title}</h3>
                        <span className={`text-[11px] font-mono font-semibold ${step.accentText}`}>
                          {step.badge}
                        </span>
                      </div>
                    </div>

                    {isCurrentSpeaking && (
                      <span className="text-[11px] text-[#4F46E5] font-mono font-semibold">
                        正在发言...
                      </span>
                    )}
                  </div>

                  {isVisible ? (
                    <div className="space-y-3.5">
                      <p className="text-xs sm:text-sm text-[#3B4252] leading-relaxed">
                        {step.text}
                      </p>

                      {step.evidenceList && (
                        <div className="neu-inset-sm p-3.5 space-y-2">
                          <span className="text-[11px] font-bold text-[#5A657A] uppercase tracking-wider block font-mono">
                            支撑与依据
                          </span>
                          <ul className="space-y-1.5">
                            {step.evidenceList.map((ev, i) => (
                              <li
                                key={i}
                                className="text-xs text-[#3B4252] flex items-start gap-2 leading-relaxed"
                              >
                                <span className="text-[#4F46E5] font-bold shrink-0">·</span>
                                <span>{ev}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.invalidationRules && (
                        <div className="neu-inset-sm p-3.5 space-y-2">
                          <span className="text-[11px] font-bold text-[#B45309] uppercase tracking-wider font-mono flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>核心失效条件 (Invalidation Rules)</span>
                          </span>
                          <ul className="space-y-1.5">
                            {step.invalidationRules.map((rule, i) => (
                              <li
                                key={i}
                                className="text-xs text-[#3B4252] flex items-start gap-2 font-mono leading-relaxed"
                              >
                                <span className="text-[#B45309] shrink-0">!</span>
                                <span>{rule}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="py-10 text-center text-xs text-[#5A657A] font-mono">
                      等待前置 Agent 完成论述...
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Decision Export Action Footer */}
        {activeStep >= 3 && !isDebating && (
          <div className="neu-inset p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full neu-card-sm flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#2E3440]">
                  博弈裁决完成：建议分批重构集中度
                </h4>
                <p className="text-xs text-[#5A657A] mt-0.5">
                  结合你看多机会与看空风险，审计官已完成失效条件防线设定。
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <button
                onClick={handleRecordToDecision}
                className="flex-1 md:flex-none neu-btn-primary px-4 py-2.5 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>写入【决策日志】</span>
              </button>
              <button
                onClick={() => onNavigateTab('observation')}
                className="flex-1 md:flex-none neu-btn px-4 py-2.5 text-xs text-[#2E3440] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>设定为【持仓观察条件】</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#4F46E5]" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
