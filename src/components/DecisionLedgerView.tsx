import React, { useState } from 'react';
import { FileText, Search, Plus } from 'lucide-react';
import { DecisionRecord } from '../types';

interface DecisionLedgerViewProps {
  decisions: DecisionRecord[];
  onNavigateTab: (tab: string) => void;
}

export const DecisionLedgerView: React.FC<DecisionLedgerViewProps> = ({
  decisions,
  onNavigateTab
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('全部');
  const [searchTerm, setSearchTerm] = useState('');

  const statuses = ['全部', '模拟采纳', '拒绝', '稍后', '撤销'];

  const filtered = decisions.filter(d => {
    const matchStatus = filterStatus === '全部' || d.status === filterStatus;
    const matchSearch =
      d.targetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.suggestion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.reason || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
        <div>
          <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>决策日志 · DECISION LEDGER</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
            财务决策归档与复盘台账
          </h1>
          <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
            记录每一次调仓、止损设置以及顾问建议的采纳或拒绝记录，作为未来复盘与纪律约束依据。
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('scenario')}
          className="neu-btn-primary px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer self-start md:self-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>从分支模拟添加决策</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <section className="neu-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {statuses.map(s => {
            const active = filterStatus === s;
            return (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                  active ? 'neu-btn-pressed text-[#4F46E5]' : 'neu-btn text-[#3B4252]'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5A657A] pointer-events-none" />
          <input
            type="text"
            placeholder="搜索标的或决策理由..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="neu-input w-full pl-10 pr-3 py-2 text-xs"
          />
        </div>
      </section>

      {/* Decision Table */}
      <section className="neu-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#A3B1C6]/40 text-[#5A657A] font-semibold">
                <th className="py-3.5 px-5">日期</th>
                <th className="py-3.5 px-5">相关标的 / 方案</th>
                <th className="py-3.5 px-5">顾问建议</th>
                <th className="py-3.5 px-5">决策状态</th>
                <th className="py-3.5 px-5">思考 / 理由</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A3B1C6]/25">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-[#5A657A]">
                    暂无匹配的决策日志
                  </td>
                </tr>
              ) : (
                filtered.map(d => (
                  <tr key={d.id} className="hover:bg-[#FFFFFF]/30 transition-colors">
                    <td className="py-3.5 px-5 font-mono text-[#5A657A] tabular-nums whitespace-nowrap">
                      {d.date}
                    </td>
                    <td className="py-3.5 px-5 font-bold text-[#2E3440]">{d.targetName}</td>
                    <td className="py-3.5 px-5 text-[#3B4252]">{d.suggestion}</td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <span
                        className={`font-semibold text-xs font-mono ${
                          d.status === '模拟采纳'
                            ? 'text-[#15803D]'
                            : d.status === '拒绝'
                            ? 'text-[#BE123C]'
                            : 'text-[#5A657A]'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-[#5A657A]">{d.reason || '无特殊说明'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
