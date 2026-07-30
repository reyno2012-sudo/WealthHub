import React, { useState } from 'react';
import { ShieldAlert, TrendingUp, TrendingDown, Swords, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, UserCheck, HelpCircle, FileSpreadsheet } from 'lucide-react';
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
  avatar: string;
  badge: string;
  color: string;
  text: string;
  evidenceList?: string[];
  invalidationRules?: string[];
}

export const DebateStageView: React.FC<DebateStageViewProps> = ({
  holdings,
  profile,
  goal,
  onAdoptDecision,
  onNavigateTab
}) => {
  const [topic, setTopic] = useState<string>('当前市场环境下，是否适合增配沪深300 ETF 并降低个股集中度？');
  const [isDebating, setIsDebating] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(4); // Default finished for initial preview
  const [adoptedNotice, setAdoptedNotice] = useState<string | null>(null);

  // Preset motions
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
      avatar: '🐂',
      badge: '上行与估值动能',
      color: 'text-emerald-700 bg-emerald-50 border-emerald-300',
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
      avatar: '🐻',
      badge: '下行与波动警示',
      color: 'text-rose-700 bg-rose-50 border-rose-300',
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
      avatar: '🛡️',
      badge: '集中度与失效条件',
      color: 'text-amber-800 bg-amber-50 border-amber-300',
      text: '经风险模型核算，若采用“分批分期定投”而非一次性梭哈，不仅可降低最大回撤 5.2%，还能使组合 HHI 集中度指数由 0.28 降至 0.16 稳健区间。',
      invalidationRules: [
        '失效条件 1: 若沪深300突破前高且 PE-TTM 分位数升至 70% 以上，看多逻辑失效',
        '失效条件 2: 若账户总组合累计回撤超过 -15%，则触发强制停词与再平衡保护'
      ]
    },
    {
      role: 'moderator',
      title: '首席主持顾问 (Chief Moderator)',
      avatar: '👨‍🏫',
      badge: '裁决与方案建议',
      color: 'text-neutral-900 bg-neutral-100 border-neutral-400',
      text: '综合多空博弈与风控规则，建议采取【方案 B：分 3 期定投沪深300 ETF，并将单只高风险股票仓位逐步压降至 15% 以内】。既保留了估值修复上行弹性，又防范了短期回撤。',
      evidenceList: [
        '胜率归因预估: 74% 达到财务目标基线',
        '预期年化收益率: +8.8% | 最大可控回撤: -11.5%',
        '适合你的“稳健型”风险偏好与应急金 6 个月储备'
      ]
    }
  ];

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
    <div className="space-y-8 pb-12">
      
      {/* Toast Notice */}
      {adoptedNotice && (
        <div className="fixed top-20 right-6 z-50 bg-black text-white border border-neutral-700 px-4 py-3 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{adoptedNotice}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="border-b border-neutral-900 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1.5">
            <Swords className="w-4 h-4" />
            <span>多 Agent 多空博弈圆桌 · LIVE BATTLE STAGE</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">
            看多、看空与风控审计官的逻辑质询
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            借鉴自 Money Whisperer 多 Agent 决策树：不给单一模糊结论，而是通过看多、看空、风控审计与主持顾问的辩论，呈现完整的支持证据、反方风险与失效条件。
          </p>
        </div>

        <button
          onClick={handleRunDebate}
          disabled={isDebating}
          className="bg-black text-white px-5 py-2.5 text-xs font-bold hover:bg-neutral-800 disabled:opacity-50 transition cursor-pointer flex items-center gap-2 self-start md:self-auto shrink-0"
        >
          <Sparkles className={`w-4 h-4 text-amber-400 ${isDebating ? 'animate-spin' : ''}`} />
          <span>{isDebating ? '多 Agent 辩论质询中...' : '启动多空圆桌辩论'}</span>
        </button>
      </div>

      {/* Motion Input & Presets Section */}
      <div className="bg-white border-2 border-neutral-900 p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-neutral-900 uppercase font-mono tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#c85a46]" />
            <span>本轮辩论主题 / 投资假设 (Motion)</span>
          </label>
          <span className="text-[11px] text-neutral-500">你可以挑选或直接修改下方议题</span>
        </div>

        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="请输入你的投资疑问或调仓假设..."
          className="w-full border border-neutral-300 p-2.5 text-sm font-medium focus:border-black focus:outline-none bg-amber-50/20"
        />

        <div className="flex flex-wrap gap-2 pt-1">
          <span className="text-[11px] font-bold text-neutral-500 py-1">预设热点辩题:</span>
          {PRESET_TOPICS.map((pt, idx) => (
            <button
              key={idx}
              onClick={() => setTopic(pt)}
              className={`text-[11px] px-2.5 py-1 border transition cursor-pointer ${
                topic === pt
                  ? 'border-black bg-black text-white font-bold'
                  : 'border-neutral-300 bg-neutral-50 text-neutral-700 hover:border-neutral-800'
              }`}
            >
              {pt}
            </button>
          ))}
        </div>
      </div>

      {/* Battle Round-Table Visual Stage */}
      <div className="bg-[#181818] text-white p-6 md:p-8 border-2 border-neutral-900 relative shadow-xl overflow-hidden">
        {/* Decorative background grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
              LIVE AGENT BATTLE · 圆桌席位
            </span>
          </div>
          <span className="text-xs font-mono text-neutral-400">
            {isDebating ? `正在进行第 ${activeStep + 1} 阶段论证...` : '辩论已归因完成'}
          </span>
        </div>

        {/* 4 Agent Seats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {DEBATE_STEPS.map((step, idx) => {
            const isVisible = activeStep >= idx;
            const isCurrentSpeaking = isDebating && activeStep === idx;

            return (
              <div
                key={step.role}
                className={`border transition-all duration-500 p-5 relative flex flex-col justify-between ${
                  isCurrentSpeaking
                    ? 'border-amber-400 bg-neutral-900 shadow-2xl scale-[1.02]'
                    : isVisible
                    ? 'border-neutral-700 bg-neutral-900/90'
                    : 'border-neutral-800 bg-neutral-950/40 opacity-40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-neutral-800">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{step.avatar}</span>
                      <div>
                        <h3 className="text-sm font-bold text-white font-serif">{step.title}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-none font-mono border inline-block mt-0.5 ${step.color}`}>
                          {step.badge}
                        </span>
                      </div>
                    </div>
                    {isCurrentSpeaking && (
                      <span className="text-[10px] text-amber-400 font-mono animate-pulse font-bold border border-amber-400/50 px-2 py-0.5">
                        正在发言...
                      </span>
                    )}
                  </div>

                  {isVisible ? (
                    <div className="space-y-3">
                      <p className="text-xs text-neutral-200 leading-relaxed font-sans">
                        {step.text}
                      </p>

                      {step.evidenceList && (
                        <div className="space-y-1 pt-1">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block font-mono">
                            支撑与依据:
                          </span>
                          <ul className="space-y-1">
                            {step.evidenceList.map((ev, i) => (
                              <li key={i} className="text-[11px] text-neutral-300 flex items-start gap-1.5">
                                <span className="text-emerald-400 shrink-0">•</span>
                                <span>{ev}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.invalidationRules && (
                        <div className="space-y-1 pt-1 border-t border-neutral-800 mt-2">
                          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block font-mono flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            <span>核心失效条件 (Invalidation Rules):</span>
                          </span>
                          <ul className="space-y-1">
                            {step.invalidationRules.map((rule, i) => (
                              <li key={i} className="text-[11px] text-amber-200/90 flex items-start gap-1.5 font-mono">
                                <span className="text-amber-400 shrink-0">⚠</span>
                                <span>{rule}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-xs text-neutral-600 font-mono">
                      [ 等待前置 Agent 论述... ]
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Decision Export Action Footer */}
        {activeStep >= 3 && !isDebating && (
          <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 bg-neutral-900/80 p-4 border border-amber-500/30">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white font-serif">博弈裁决完成：建议分批重构集中度</h4>
                <p className="text-xs text-neutral-400">结合你看多机会与看空风险，审计官已完成失效条件防线设定。</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={handleRecordToDecision}
                className="w-full md:w-auto bg-amber-400 hover:bg-amber-300 text-black px-4 py-2 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>写入【决策日志】</span>
              </button>
              <button
                onClick={() => onNavigateTab('observation')}
                className="w-full md:w-auto border border-neutral-600 hover:border-white text-white px-4 py-2 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>设定为【持仓观察条件】</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
