import React, { useState } from 'react';
import { GitBranch, TrendingUp, CheckCircle, Sparkles } from 'lucide-react';
import { SCENARIO_PLANS } from '../data/mockInitialData';
import { ScenarioPlan } from '../types';

interface ScenarioLabViewProps {
  onAdoptScenario: (plan: ScenarioPlan) => void;
  onNavigateTab: (tab: string) => void;
}

export const ScenarioLabView: React.FC<ScenarioLabViewProps> = ({
  onAdoptScenario,
  onNavigateTab
}) => {
  const [plans] = useState<ScenarioPlan[]>(SCENARIO_PLANS);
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

  const segmentColors = ['#4F46E5', '#5A657A', '#15803D'];

  return (
    <div className="space-y-6 pb-12">
      {/* Title Header */}
      <div className="px-1">
        <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
          <GitBranch className="w-3.5 h-3.5" />
          <span>分支模拟 · SCENARIO LAB</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
          先看看不同选择，再决定怎么做
        </h1>
        <p className="text-xs sm:text-sm text-[#5A657A] mt-1 max-w-3xl leading-relaxed">
          在真金白银买卖前，平行对比“保持不动”、“谨慎降低集中度”与“积极重构目标” 3 种不同路线在回撤、年化与达成时间上的表现。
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
              className={`p-6 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'neu-card-lg ring-1 ring-[#4F46E5]/35'
                  : 'neu-card hover:translate-y-[-1px]'
              }`}
            >
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-mono font-semibold text-[#4F46E5]">分支方案</span>
                    {isSelected && (
                      <span className="text-[11px] font-mono font-bold text-[#4F46E5]">
                        当前对比中
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#2E3440] mb-1.5">{plan.name}</h3>
                  <p className="text-xs text-[#5A657A] leading-relaxed">{plan.description}</p>
                </div>

                {/* Key Metrics inside Recessed Well */}
                <div className="neu-inset-sm p-4 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#5A657A]">预估年化收益</span>
                    <strong className="text-[#15803D] font-mono text-sm tabular-nums">
                      +{plan.expectedReturn}%
                    </strong>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#5A657A]">估算最大回撤</span>
                    <strong className="text-[#BE123C] font-mono text-sm tabular-nums">
                      {plan.maxDrawdown}%
                    </strong>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#5A657A]">组合风险指数</span>
                    <strong className="font-mono text-sm text-[#2E3440] tabular-nums">
                      {plan.riskScore} / 100
                    </strong>
                  </div>
                </div>

                {/* Asset Allocation Breakdown */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#2E3440]">资产配置权重</div>
                  <div className="neu-inset-sm p-1 rounded-full h-4 flex overflow-hidden gap-0.5">
                    {plan.assetAllocation.map((a, i) => (
                      <div
                        key={i}
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${a.percentage}%`,
                          backgroundColor: segmentColors[i % segmentColors.length]
                        }}
                        title={`${a.category} ${a.percentage}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono text-[#5A657A] tabular-nums">
                    {plan.assetAllocation.map((a, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: segmentColors[i % segmentColors.length] }}
                        />
                        <span>
                          {a.category} {a.percentage}%
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Proposed Actions */}
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[#2E3440]">步骤推演</div>
                  <ul className="text-xs text-[#3B4252] space-y-1.5">
                    {plan.actions.map((act, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-[#4F46E5] font-bold shrink-0">·</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-[#A3B1C6]/30 mt-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAdopt(plan);
                  }}
                  className={`w-full py-2.5 text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSelected ? 'neu-btn-primary' : 'neu-btn text-[#2E3440]'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>模拟采纳此方案 (写入决策日志)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Adopted Notification Toast */}
      {adoptedPlanName && (
        <div className="fixed bottom-6 right-6 neu-toast px-5 py-4 z-50 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#4F46E5] shrink-0" />
          <div>
            <p className="font-bold text-xs text-[#2E3440]">已将方案模拟采纳记录写入决策日志！</p>
            <p className="text-[11px] text-[#5A657A] mt-0.5">正在前往决策日志面板...</p>
          </div>
        </div>
      )}

      {/* Deep Comparison Analysis Detail Box & Branch Diff */}
      <section className="neu-card-lg p-6 md:p-8 space-y-6">
        <div>
          <div className="text-xs font-mono font-semibold text-[#4F46E5] uppercase mb-1">
            选定方案深入分析 & 分支快照 Diff
          </div>
          <h3 className="text-xl font-bold text-[#2E3440] mb-1">
            {selectedPlan.name} · 资产再平衡与风控策略
          </h3>
          <p className="text-xs text-[#5A657A]">
            对比现状基准（父分支）与选定方案（子分支）的增量差异
          </p>
        </div>

        {/* Branch Diff Metrics Wells */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
          <div className="neu-inset-sm p-4 space-y-1">
            <span className="text-[11px] text-[#5A657A] block">固收/防御资产 Delta</span>
            <strong className="text-[#15803D] text-sm font-bold flex items-center gap-1 tabular-nums">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span>
                {selectedPlan.id === 'sp-1'
                  ? '¥0'
                  : selectedPlan.id === 'sp-2'
                  ? '+¥480,000'
                  : '+¥950,000'}
              </span>
            </strong>
          </div>
          <div className="neu-inset-sm p-4 space-y-1">
            <span className="text-[11px] text-[#5A657A] block">最大回撤控制 Delta</span>
            <strong className="text-[#15803D] text-sm font-bold flex items-center gap-1 tabular-nums">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span>
                {selectedPlan.id === 'sp-1'
                  ? '0%'
                  : selectedPlan.id === 'sp-2'
                  ? '降低 11.2%'
                  : '降低 16.5%'}
              </span>
            </strong>
          </div>
          <div className="neu-inset-sm p-4 space-y-1">
            <span className="text-[11px] text-[#5A657A] block">集中度 HHI 指数</span>
            <strong className="text-[#2E3440] text-sm font-bold block tabular-nums">
              {selectedPlan.id === 'sp-1'
                ? '0.24 (中高)'
                : selectedPlan.id === 'sp-2'
                ? '0.14 (均衡)'
                : '0.09 (低风险)'}
            </strong>
          </div>
          <div className="neu-inset-sm p-4 space-y-1">
            <span className="text-[11px] text-[#5A657A] block">风险状态迁移</span>
            <strong className="text-[#4F46E5] text-sm font-bold block">
              {selectedPlan.id === 'sp-1'
                ? '高弹性全球权益'
                : selectedPlan.id === 'sp-2'
                ? '高波动 → 稳健平衡'
                : '高波动 → 深度防御'}
            </strong>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-[#3B4252] leading-relaxed">
          <div className="neu-inset p-5 space-y-2">
            <h4 className="font-bold text-sm text-[#2E3440] pb-2 border-b border-[#A3B1C6]/30">
              收益与目标匹配
            </h4>
            <p>
              在当前 <span className="font-mono font-semibold tabular-nums">{selectedPlan.expectedReturn}%</span> 年化收益假设下，配合月度净结余投入 ¥44,000，距离 ¥5,000,000（2028/12/31）财务独立目标预计可提前约 8 个月稳健达成。
            </p>
          </div>
          <div className="neu-inset p-5 space-y-2">
            <h4 className="font-bold text-sm text-[#2E3440] pb-2 border-b border-[#A3B1C6]/30">
              风险控制防线
            </h4>
            <p>
              将组合极端行情估算最大回撤由原本的 -26.0% 控制在{' '}
              <span className="font-mono font-semibold tabular-nums">{selectedPlan.maxDrawdown}%</span>{' '}
              范围内。若海外科技或加密市场出现急跌，国债 ETF 与高股息红利仓位将提供充沛的再平衡弹药。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
