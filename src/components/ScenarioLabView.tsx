import React, { useState } from 'react';
import { GitBranch, TrendingUp, ShieldAlert, CheckCircle, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { SCENARIO_PLANS } from '../data/mockInitialData';
import { ScenarioPlan, DecisionRecord } from '../types';

interface ScenarioLabViewProps {
  onAdoptScenario: (plan: ScenarioPlan) => void;
  onNavigateTab: (tab: string) => void;
}

export const ScenarioLabView: React.FC<ScenarioLabViewProps> = ({
  onAdoptScenario,
  onNavigateTab
}) => {
  const [plans, setPlans] = useState<ScenarioPlan[]>(SCENARIO_PLANS);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('sp-2');
  const [adoptedPlanName, setAdoptedPlanName] = useState<string | null>(null);

  const selectedPlan = plans.find(p => p.id === selectedPlanId) || plans[1];

  const handleAdopt = (plan: ScenarioPlan) => {
    onAdoptScenario(plan);
    setAdoptedPlanName(plan.name);
    setTimeout(() => {
      setAdoptedPlanName(null);
      onNavigateTab('history-decision');
    }, 1200);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Title Header */}
      <div className="border-b border-neutral-900 pb-4">
        <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1">
          <GitBranch className="w-3.5 h-3.5" />
          <span>分支模拟 · SCENARIO LAB</span>
        </div>
        <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">先看看不同选择，再决定怎么做</h1>
        <p className="text-xs text-neutral-500 mt-1">
          在真金白银买卖前，平行对比“保持不动”、“谨慎降低集中度”与“积极重构目标”3 种不同路线在回撤、年化与达成时间上的表现。
        </p>
      </div>

      {/* 3 Comparative Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isSelected = plan.id === selectedPlanId;
          return (
            <div
              key={plan.id}
              onClick={() => setSelectedPlanId(plan.id)}
              className={`border-2 p-6 cursor-pointer transition flex flex-col justify-between ${
                isSelected
                  ? 'border-black bg-white shadow-md relative'
                  : 'border-neutral-300 bg-[#fbfbf8] hover:border-neutral-800'
              }`}
            >
              <div>
                {/* Active Indicator Badge */}
                {isSelected && (
                  <div className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold px-3 py-1 font-mono uppercase">
                    当前对比中
                  </div>
                )}

                <div className="text-xs font-mono font-bold text-[#c85a46] mb-1">分支方案</div>
                <h3 className="text-base font-serif font-bold text-neutral-900 mb-2">{plan.name}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed mb-6">{plan.description}</p>

                {/* Key Metrics */}
                <div className="space-y-3 bg-neutral-50 border border-neutral-300 p-4 mb-6">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500">预估年化收益:</span>
                    <strong className="text-emerald-700 font-mono text-sm">+{plan.expectedReturn}%</strong>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500">估算最大回撤:</span>
                    <strong className="text-rose-700 font-mono text-sm">{plan.maxDrawdown}%</strong>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500">组合风险指数:</span>
                    <strong className="font-mono text-sm text-neutral-900">{plan.riskScore} / 100</strong>
                  </div>
                </div>

                {/* Asset Allocation Breakdown */}
                <div className="space-y-2 mb-6">
                  <div className="text-[11px] font-bold text-neutral-700">资产配置权重</div>
                  <div className="w-full bg-neutral-200 h-4 border border-neutral-800 flex overflow-hidden text-[9px] font-mono font-bold text-white">
                    {plan.assetAllocation.map((a, i) => (
                      <div
                        key={i}
                        className={`h-full flex items-center justify-center ${
                          i === 0 ? 'bg-[#c85a46]' : i === 1 ? 'bg-slate-700' : 'bg-emerald-700'
                        }`}
                        style={{ width: `${a.percentage}%` }}
                      >
                        {a.category} {a.percentage}%
                      </div>
                    ))}
                  </div>
                </div>

                {/* Proposed Actions */}
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-neutral-700">步骤推演:</div>
                  <ul className="text-xs text-neutral-600 space-y-1 list-disc list-inside">
                    {plan.actions.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-200 mt-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAdopt(plan);
                  }}
                  className={`w-full py-2 text-xs font-bold transition flex items-center justify-center gap-1 ${
                    isSelected
                      ? 'bg-black text-white hover:bg-neutral-800'
                      : 'border border-neutral-900 text-neutral-900 hover:bg-neutral-100'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 text-amber-400" />
                  <span>模拟采纳此方案 (写入决策日志)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Adopted Notification Alert */}
      {adoptedPlanName && (
        <div className="fixed bottom-6 right-6 bg-black text-white p-4 border-2 border-amber-400 shadow-2xl z-50 flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-amber-400 animate-spin" />
          <div>
            <p className="font-bold text-sm">已将方案模拟采纳记录写入决策日志！</p>
            <p className="text-xs text-neutral-300">正在前往决策日志面板...</p>
          </div>
        </div>
      )}

      {/* Deep Comparison Analysis Detail Box & Branch Diff */}
      <div className="border border-neutral-900 bg-[#fbfbf8] p-6 space-y-6">
        <div>
          <div className="text-xs font-semibold text-[#c85a46] uppercase mb-1">选定方案深入分析 & 分支快照 Diff</div>
          <h3 className="text-xl font-bold font-serif text-neutral-900 mb-1">{selectedPlan.name} · 资产再平衡与风控策略</h3>
          <p className="text-xs text-neutral-500">借鉴自 Money Whisperer 资产分支快照：对比现状基准（父分支）与选定方案（子分支）的增量差异</p>
        </div>

        {/* Branch Diff Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 border border-neutral-900 font-mono">
          <div className="border-r border-neutral-200 pr-3">
            <span className="text-[10px] text-neutral-500 block">现金/避险资产 Delta</span>
            <strong className="text-emerald-700 text-sm font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{selectedPlan.id === 'sp-1' ? '¥0' : selectedPlan.id === 'sp-2' ? '+¥45,000' : '+¥90,000'}</span>
            </strong>
          </div>
          <div className="border-r border-neutral-200 pr-3">
            <span className="text-[10px] text-neutral-500 block">最大回撤控制 Delta</span>
            <strong className="text-emerald-700 text-sm font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{selectedPlan.id === 'sp-1' ? '0%' : selectedPlan.id === 'sp-2' ? '降低 13.5%' : '降低 20.0%'}</span>
            </strong>
          </div>
          <div className="border-r border-neutral-200 pr-3">
            <span className="text-[10px] text-neutral-500 block">集中度 HHI 指数</span>
            <strong className="text-neutral-900 text-sm font-bold">
              <span>{selectedPlan.id === 'sp-1' ? '0.34 (高)' : selectedPlan.id === 'sp-2' ? '0.18 (中偏低)' : '0.12 (低风险)'}</span>
            </strong>
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">风险状态迁移</span>
            <strong className="text-neutral-900 text-sm font-bold">
              <span>{selectedPlan.id === 'sp-1' ? '维持现状' : selectedPlan.id === 'sp-2' ? '高集中度 → 稳健配比' : '高集中度 → 极端防御'}</span>
            </strong>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-700 leading-relaxed">
          <div className="p-4 bg-white border border-neutral-900 space-y-2">
            <h4 className="font-bold text-neutral-900 font-serif border-b pb-1">收益与目标匹配</h4>
            <p>
              在当前 {selectedPlan.expectedReturn}% 年化收益假设下，配合月度投入¥10,000，目标¥400,000（2027/01/11）达成时间预计可提前约 4 个月。
            </p>
          </div>
          <div className="p-4 bg-white border border-neutral-900 space-y-2">
            <h4 className="font-bold text-neutral-900 font-serif border-b pb-1">风险控制防线</h4>
            <p>
              将最大回撤由原本的 -28.0% 控制在 {selectedPlan.maxDrawdown}% 范围内。若极端行情出现，现金与货币基金部分可作为坚实的流动性缓冲区。
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
