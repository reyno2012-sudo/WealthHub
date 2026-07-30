import React from 'react';
import { Clock, Cpu, CheckCircle, AlertCircle, Database, ShieldCheck } from 'lucide-react';
import { INITIAL_RUN_HISTORY } from '../data/mockInitialData';

export const EvidenceLabView: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Title Header */}
      <div className="border-b border-neutral-900 pb-4">
        <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>证据实验室 · EVIDENCE LAB</span>
        </div>
        <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1"> Agent 协作调用轨迹与技能凭据</h1>
        <p className="text-xs text-neutral-500 mt-1">
          透明化呈现底层多 Agent 系统在执行持仓刷新、研报解析、行情比对以及风控模拟时的每一次 API 与工具调用逻辑。
        </p>
      </div>

      {/* Summary Bar */}
      <div className="grid grid-cols-3 border border-neutral-900 divide-x divide-neutral-900 bg-[#fbfbf8] p-4 text-xs font-serif font-bold text-neutral-900">
        <div>
          <span className="text-neutral-500 font-sans font-normal block text-[10px]">历史运行记录</span>
          <span className="text-2xl font-mono">3 次</span>
        </div>
        <div className="pl-4">
          <span className="text-neutral-500 font-sans font-normal block text-[10px]">调用的金融技能</span>
          <span className="text-2xl font-mono">4 个</span>
        </div>
        <div className="pl-4">
          <span className="text-neutral-500 font-sans font-normal block text-[10px]">加密链上存证凭据</span>
          <span className="text-2xl font-mono">1 份</span>
        </div>
      </div>

      {/* Trace Log Cards */}
      <div className="space-y-4">
        {INITIAL_RUN_HISTORY.map((run) => (
          <div key={run.id} className="border border-neutral-900 bg-white p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-600" />
                <span className="font-bold text-sm text-neutral-900">{run.summary}</span>
                <span className="text-xs font-mono text-neutral-400">({run.timestamp})</span>
              </div>
              <span className={`text-xs px-2 py-0.5 border font-mono ${
                run.status === '已完成'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-rose-50 border-rose-300 text-rose-800'
              }`}>
                {run.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {run.skillsUsed.map((sk, idx) => (
                <span key={idx} className="bg-neutral-100 border border-neutral-300 text-neutral-700 px-2 py-0.5 font-mono">
                  🛠️ {sk}
                </span>
              ))}
            </div>

            {run.details && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-neutral-50 border border-neutral-300 p-3">
                <div>
                  <span className="text-neutral-500 block text-[10px]">运行状态</span>
                  <strong className="text-neutral-900">{run.details.runStatus}</strong>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px]">新鲜度</span>
                  <strong className="text-neutral-900">{run.details.freshness}</strong>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px]">多空研报比</span>
                  <strong className="text-neutral-900">{run.details.bullBearRatio}</strong>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px]">缺失信息点</span>
                  <strong className="text-neutral-900">{run.details.missingInfoCount} 个</strong>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
