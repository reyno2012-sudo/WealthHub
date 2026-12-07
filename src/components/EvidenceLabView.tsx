import React from 'react';
import { Clock, Cpu } from 'lucide-react';
import { INITIAL_RUN_HISTORY } from '../data/mockInitialData';

export const EvidenceLabView: React.FC = () => {
  const totalRuns = INITIAL_RUN_HISTORY.length;
  const uniqueSkills = new Set(INITIAL_RUN_HISTORY.flatMap(r => r.skillsUsed)).size;
  const verifiedEvidenceTotal = INITIAL_RUN_HISTORY.reduce((sum, r) => sum + (r.evidenceCount || 0), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Title Header */}
      <div className="px-1">
        <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>证据实验室 · EVIDENCE LAB</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
          Agent 协作调用轨迹与技能凭据
        </h1>
        <p className="text-xs sm:text-sm text-[#5A657A] mt-1 max-w-3xl leading-relaxed">
          透明化呈现底层多 Agent 系统在执行持仓刷新、研报解析、行情比对以及风控模拟时的每一次 API 与工具调用逻辑。
        </p>
      </div>

      {/* Summary Bar */}
      <section className="neu-card p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="neu-inset-sm p-4 space-y-1">
          <span className="text-xs text-[#5A657A] block">历史运行记录</span>
          <span className="text-2xl font-mono font-bold text-[#2E3440] tabular-nums">
            {totalRuns} 次
          </span>
        </div>
        <div className="neu-inset-sm p-4 space-y-1">
          <span className="text-xs text-[#5A657A] block">调用的金融技能</span>
          <span className="text-2xl font-mono font-bold text-[#4F46E5] tabular-nums">
            {uniqueSkills} 个
          </span>
        </div>
        <div className="neu-inset-sm p-4 space-y-1">
          <span className="text-xs text-[#5A657A] block">累计采集证据凭据</span>
          <span className="text-2xl font-mono font-bold text-[#15803D] tabular-nums">
            {verifiedEvidenceTotal} 份
          </span>
        </div>
      </section>

      {/* Trace Log Cards */}
      <div className="space-y-4">
        {INITIAL_RUN_HISTORY.map((run) => (
          <article key={run.id} className="neu-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#A3B1C6]/35">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-sm sm:text-base text-[#2E3440]">{run.summary}</span>
                <span className="text-xs font-mono text-[#5A657A] tabular-nums">
                  · {run.timestamp}
                </span>
              </div>
              <span
                className={`text-xs font-mono font-semibold ${
                  run.status === '已完成' ? 'text-[#15803D]' : 'text-[#BE123C]'
                }`}
              >
                {run.status}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#5A657A]">
              <span className="inline-flex items-center gap-1.5 text-[#4F46E5] font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                <span>调用技能:</span>
              </span>
              {run.skillsUsed.map((sk, idx) => (
                <span key={idx} className="text-[#3B4252]">
                  {sk}
                  {idx < run.skillsUsed.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>

            {run.details && (
              <div className="neu-inset-sm p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[#5A657A] block text-[11px]">运行状态</span>
                  <strong className="text-[#2E3440] font-semibold mt-0.5 block">
                    {run.details.runStatus}
                  </strong>
                </div>
                <div>
                  <span className="text-[#5A657A] block text-[11px]">新鲜度</span>
                  <strong className="text-[#2E3440] font-semibold mt-0.5 block">
                    {run.details.freshness}
                  </strong>
                </div>
                <div>
                  <span className="text-[#5A657A] block text-[11px]">多空研报比</span>
                  <strong className="text-[#2E3440] font-mono font-semibold tabular-nums mt-0.5 block">
                    {run.details.bullBearRatio}
                  </strong>
                </div>
                <div>
                  <span className="text-[#5A657A] block text-[11px]">缺失信息点</span>
                  <strong className="text-[#2E3440] font-mono font-semibold tabular-nums mt-0.5 block">
                    {run.details.missingInfoCount} 个
                  </strong>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
