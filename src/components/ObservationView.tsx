import React, { useState } from 'react';
import { Bell, Plus, RefreshCw, ArrowRight, Eye } from 'lucide-react';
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

  const [targetRules] = useState([
    {
      id: 'r-1',
      code: '600138.SH',
      name: '中青旅',
      rule: '持仓亏损超过 -25% 时触发紧急通知，-30% 触发硬止损复核',
      status: '触达警报',
      repeatCount: 5,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-2',
      code: 'NVDA',
      name: '英伟达',
      rule: '持仓浮盈超 +30% 或单标的占比超 15% 时提示分批止盈再平衡',
      status: '触达警报',
      repeatCount: 2,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-3',
      code: '600519.SH',
      name: '贵州茅台',
      rule: '动态股息率突破 3.5% 或年度特别分红公告落地时提醒复投',
      status: '监控中',
      repeatCount: 1,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-4',
      code: '300750.SZ',
      name: '宁德时代',
      rule: '季度储能出海毛利率低于 25% 或回撤超 -18% 时触发复核',
      status: '监控中',
      repeatCount: 0,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-5',
      code: '00700.HK',
      name: '腾讯控股',
      rule: '南向资金连续 5 日净流出或回购节奏放缓时发送关注信号',
      status: '监控中',
      repeatCount: 0,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-6',
      code: '510300.SH',
      name: '沪深300ETF',
      rule: 'PE-TTM 进入近 5 年 30% 低分位区间时触发月度加倍定投提示',
      status: '监控中',
      repeatCount: 0,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-7',
      code: 'BTC/USDT',
      name: '比特币',
      rule: '加密资产总占比超过 10% 上限时自动提醒减仓回流至国债 ETF',
      status: '监控中',
      repeatCount: 1,
      lastCheck: '12/07 14:30'
    },
    {
      id: 'r-8',
      code: '511010.SH',
      name: '国债ETF',
      rule: '组合固收防御比例低于 15% 时提醒将新增月结余优先划拨',
      status: '监控中',
      repeatCount: 0,
      lastCheck: '12/07 14:30'
    }
  ]);

  const handleInstantCheck = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
    }, 800);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
        <div>
          <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" />
            <span>持仓观测 · OBSERVATION DESK</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
            自选工作台与触达规则
          </h1>
          <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
            设置规则监控个股回撤、集中度以及估值水准，触发后即刻同步至提醒与 AI 顾问。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleInstantCheck}
            disabled={checking}
            className="neu-btn px-4 py-2 text-xs text-[#2E3440] flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#4F46E5] ${checking ? 'animate-spin' : ''}`} />
            <span>{checking ? '即时检查中...' : '即时一键查验'}</span>
          </button>
          <button
            onClick={() => onNavigateTab('assets')}
            className="neu-btn-primary px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>添加新观测目标</span>
          </button>
        </div>
      </div>

      {/* Segmented Filter Bar */}
      <div className="neu-card p-3.5 flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => setActiveFilter('selected')}
          className={`px-4 py-2 text-xs font-semibold cursor-pointer ${
            activeFilter === 'selected' ? 'neu-btn-pressed text-[#4F46E5]' : 'neu-btn text-[#3B4252]'
          }`}
        >
          已选标的 ({holdings.length})
        </button>
        <button
          onClick={() => setActiveFilter('pending')}
          className={`px-4 py-2 text-xs font-semibold cursor-pointer ${
            activeFilter === 'pending' ? 'neu-btn-pressed text-[#4F46E5]' : 'neu-btn text-[#3B4252]'
          }`}
        >
          待审核与自选 (0)
        </button>
        <button
          onClick={() => setActiveFilter('rules')}
          className={`px-4 py-2 text-xs font-semibold cursor-pointer ${
            activeFilter === 'rules' ? 'neu-btn-pressed text-[#4F46E5]' : 'neu-btn text-[#3B4252]'
          }`}
        >
          全量触达规则 ({targetRules.length})
        </button>
      </div>

      {/* Filtered Content */}
      {activeFilter === 'pending' ? (
        <div className="neu-card p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-[#2E3440]">暂无待审核的自选观测标的</p>
          <p className="text-xs text-[#5A657A]">
            你可以前往资产账本录入新持仓，系统将自动为其生成风控观测规则。
          </p>
        </div>
      ) : activeFilter === 'rules' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {targetRules.map((ruleItem) => {
            const isAlert = ruleItem.status === '触达警报';
            return (
              <div key={ruleItem.id} className="neu-card p-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-[#A3B1C6]/35">
                    <div>
                      <span className="font-bold text-base text-[#2E3440]">{ruleItem.name}</span>
                      <span className="text-xs text-[#5A657A] font-mono ml-2">{ruleItem.code}</span>
                    </div>
                    <span
                      className={`text-xs font-semibold font-mono ${
                        isAlert ? 'text-[#BE123C]' : 'text-[#15803D]'
                      }`}
                    >
                      {ruleItem.status}
                    </span>
                  </div>

                  <div className="neu-inset-sm p-3.5 space-y-1.5">
                    <div className="text-xs font-semibold text-[#2E3440] flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-[#4F46E5]" />
                      <span>规则详情</span>
                    </div>
                    <p className="text-xs text-[#3B4252] leading-relaxed">{ruleItem.rule}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#A3B1C6]/30 flex items-center justify-between text-xs text-[#5A657A] font-mono tabular-nums">
                  <span>已触发 {ruleItem.repeatCount} 次</span>
                  <span>上次检查 {ruleItem.lastCheck}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : holdings.length === 0 ? (
        <div className="neu-card p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-[#2E3440]">当前尚未录入持仓观测标的</p>
          <p className="text-xs text-[#5A657A]">
            录入你的股票、基金或加密资产后，可在此实时追踪回撤阈值与集中度规则。
          </p>
          <div>
            <button
              onClick={() => onNavigateTab('assets')}
              className="neu-btn-primary px-4 py-2 text-xs cursor-pointer"
            >
              前往资产账本录入
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {holdings.map((h) => {
            const ruleItem = targetRules.find(r => r.code === h.code);
            const returnRate =
              h.costPrice > 0
                ? (((h.currentUnitPrice - h.costPrice) / h.costPrice) * 100).toFixed(1)
                : '0.0';
            const isLoss = Number(returnRate) < 0;
            const isAlert = ruleItem?.status === '触达警报';

            return (
              <div
                key={h.id}
                className="neu-card p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#A3B1C6]/35">
                    <div className="min-w-0">
                      <span className="font-bold text-base text-[#2E3440]">{h.name}</span>
                      <span className="text-[11px] text-[#5A657A] font-mono ml-2">{h.code}</span>
                    </div>
                    <span
                      className={`text-xs font-semibold font-mono shrink-0 ${
                        isAlert ? 'text-[#BE123C]' : 'text-[#15803D]'
                      }`}
                    >
                      {ruleItem?.status || '监控中'}
                    </span>
                  </div>

                  <div className="neu-inset-sm p-3.5 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="text-[11px] text-[#5A657A]">最新价格</div>
                      <div className="font-mono font-bold text-sm text-[#2E3440] tabular-nums mt-0.5">
                        ¥{h.currentUnitPrice.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#5A657A]">相对持仓收益</div>
                      <div
                        className={`font-mono font-bold text-sm tabular-nums mt-0.5 ${
                          isLoss ? 'text-[#BE123C]' : 'text-[#15803D]'
                        }`}
                      >
                        {Number(returnRate) > 0 ? `+${returnRate}%` : `${returnRate}%`}
                      </div>
                    </div>
                  </div>

                  <div className="neu-inset-sm p-3.5 space-y-1">
                    <div className="font-semibold text-xs text-[#2E3440] flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-[#4F46E5]" />
                      <span>自动触发规则</span>
                    </div>
                    <p className="text-xs text-[#5A657A] leading-relaxed">
                      {ruleItem?.rule || '持仓亏损超 -20% 时预警'}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#A3B1C6]/30 flex justify-between items-center text-xs">
                  <span className="text-[11px] text-[#5A657A] font-mono tabular-nums">
                    更新 {h.lastUpdated}
                  </span>
                  <button
                    onClick={() => onNavigateTab('scenario')}
                    className="text-[#4F46E5] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>去分支实验室推演</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
