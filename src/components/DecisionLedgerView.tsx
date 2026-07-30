import React, { useState } from 'react';
import { FileText, CheckCircle2, Clock, Filter, Search, Plus } from 'lucide-react';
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

  const statuses = ['全部', '模拟采纳', '拒绝', '稍后', '已撤销'];

  const filtered = decisions.filter(d => {
    const matchStatus = filterStatus === '全部' || d.status === filterStatus;
    const matchSearch = d.targetName.includes(searchTerm) || d.suggestion.includes(searchTerm);
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-900 pb-4 gap-4">
        <div>
          <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            <span>决策日志 · DECISION LEDGER</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">财务决策归档与复盘台账</h1>
          <p className="text-xs text-neutral-500 mt-1">
            记录每一次调仓、止损设置以及顾问建议的采纳或拒绝记录，作为未来复盘与纪律约束依据。
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('scenario')}
          className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800 flex items-center gap-1"
        >
          <Plus className="w-4 h-4" />
          <span>从分支模拟添加决策</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-neutral-300 pb-3">
        <div className="flex items-center space-x-2">
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1 text-xs font-semibold border transition ${
                filterStatus === s
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-neutral-400" />
          <input
            type="text"
            placeholder="搜索标的或决策理由..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full border border-neutral-900 pl-9 pr-3 py-1.5 text-xs bg-white"
          />
        </div>
      </div>

      {/* Decision Table */}
      <div className="border border-neutral-900 bg-white overflow-x-auto shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-900 font-semibold text-neutral-700">
            <tr>
              <th className="p-3">日期</th>
              <th className="p-3">相关标的 / 方案</th>
              <th className="p-3">顾问建议</th>
              <th className="p-3">决策状态</th>
              <th className="p-3">思考 / 理由</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-neutral-400">
                  暂无匹配的决策日志
                </td>
              </tr>
            ) : (
              filtered.map(d => (
                <tr key={d.id} className="hover:bg-neutral-50">
                  <td className="p-3 font-mono text-neutral-500">{d.date}</td>
                  <td className="p-3 font-bold text-neutral-900">{d.targetName}</td>
                  <td className="p-3 text-neutral-800">{d.suggestion}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 border font-semibold text-[10px] ${
                      d.status === '模拟采纳'
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                        : 'bg-neutral-100 border-neutral-400 text-neutral-800'
                    }`}>
                      {d.status}
                    </span>
                  </td>
                  <td className="p-3 text-neutral-600 italic">{d.reason || '无特殊说明'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
