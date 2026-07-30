import React, { useState } from 'react';
import { Eye, AlertTriangle, Bell, Plus, CheckCircle2, ShieldAlert, RefreshCw } from 'lucide-react';
import { Holding } from '../types';

interface ObservationViewProps {
  holdings: Holding[];
  onNavigateTab: (tab: string) => void;
}

export const ObservationView: React.FC<ObservationViewProps> = ({
  holdings,
  onNavigateTab
}) => {
  const [activeFilter, setActiveFilter] = useState<'selected' | 'pending' | 'rules'>('selected');
  const [checking, setChecking] = useState(false);

  // Watchlist rules state
  const [targetRules, setTargetRules] = useState([
    {
      id: 'r-1',
      code: '600138.SH',
      name: '中青旅',
      rule: '持仓亏损超过 -25% 时触发紧急通知',
      status: '触达警报',
      repeatCount: 5,
      lastCheck: '11:50'
    },
    {
      id: 'r-2',
      code: '600519.SH',
      name: '贵州茅台',
      rule: '单标的占比超过 40% 时提醒分散',
      status: '监控中',
      repeatCount: 0,
      lastCheck: '11:50'
    },
    {
      id: 'r-3',
      code: '510300.SH',
      name: '沪深300ETF',
      rule: '估值进入近 3 年历史低分位时关注定投机会',
      status: '监控中',
      repeatCount: 0,
      lastCheck: '11:50'
    }
  ]);

  const handleInstantCheck = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
    }, 800);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-900 pb-4 gap-4">
        <div>
          <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider">持仓观测</div>
          <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">自选工作台与触达规则</h1>
          <p className="text-xs text-neutral-500 mt-1">设置规则监控个股回撤、集中度以及估值水准，触发后即刻同步至提醒中心与 AI 顾问。</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleInstantCheck}
            disabled={checking}
            className="border border-neutral-900 bg-white px-3 py-1.5 text-xs font-bold hover:bg-neutral-100 flex items-center gap-1"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
            <span>{checking ? '即时检查中...' : '即时一键查验'}</span>
          </button>
          <button
            onClick={() => onNavigateTab('assets')}
            className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800 flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>添加新观测目标</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-neutral-300 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveFilter('selected')}
          className={`px-4 py-1.5 border transition ${
            activeFilter === 'selected'
              ? 'bg-black text-white border-black'
              : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
          }`}
        >
          已选标的 ({holdings.length})
        </button>
        <button
          onClick={() => setActiveFilter('pending')}
          className={`px-4 py-1.5 border transition ${
            activeFilter === 'pending'
              ? 'bg-black text-white border-black'
              : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
          }`}
        >
          待审核与自选 (0)
        </button>
        <button
          onClick={() => setActiveFilter('rules')}
          className={`px-4 py-1.5 border transition ${
            activeFilter === 'rules'
              ? 'bg-black text-white border-black'
              : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
          }`}
        >
          全量触达规则 ({targetRules.length})
        </button>
      </div>

      {/* Target Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {holdings.map((h) => {
          const ruleItem = targetRules.find(r => r.code === h.code);
          const returnRate = (((h.currentUnitPrice - h.costPrice) / h.costPrice) * 100).toFixed(1);
          const isLoss = Number(returnRate) < 0;

          return (
            <div key={h.id} className="border border-neutral-900 bg-[#fbfbf8] p-5 shadow-sm space-y-4 relative flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-neutral-300 pb-2 mb-3">
                  <div>
                    <span className="font-serif font-bold text-base text-neutral-900">{h.name}</span>
                    <span className="text-[10px] text-neutral-500 font-mono ml-2">{h.code}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 border ${
                    ruleItem?.status === '触达警报'
                      ? 'bg-rose-100 border-rose-400 text-rose-900'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  }`}>
                    {ruleItem?.status || '监控中'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-white border border-neutral-300 p-3 mb-3">
                  <div>
                    <div className="text-neutral-500">最新价格</div>
                    <div className="font-mono font-bold text-neutral-900">¥{h.currentUnitPrice.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500">相对持仓收益</div>
                    <div className={`font-mono font-bold ${isLoss ? 'text-rose-700' : 'text-emerald-700'}`}>
                      {returnRate}%
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-100 border-l-2 border-[#c85a46] p-2 text-xs text-neutral-700">
                  <div className="font-semibold text-neutral-900 mb-0.5 flex items-center gap-1">
                    <Bell className="w-3.5 h-3.5 text-[#c85a46]" />
                    <span>自动触发规则</span>
                  </div>
                  <p className="text-[11px] leading-tight">{ruleItem?.rule || '持仓亏损超 -20% 时预警'}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-300 flex justify-between items-center text-xs">
                <span className="text-[10px] text-neutral-500">上次更新 {h.lastUpdated}</span>
                <button
                  onClick={() => onNavigateTab('scenario')}
                  className="text-[#c85a46] font-bold hover:underline"
                >
                  去分支实验室推演 →
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
