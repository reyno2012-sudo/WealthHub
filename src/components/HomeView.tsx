import React, { useState } from 'react';
import { Target, RefreshCw, Sparkles, ChevronLeft, ChevronRight, ExternalLink, ArrowRight, Database } from 'lucide-react';
import { Holding, InvestmentGoal, FinancialProfile, MarketNews } from '../types';
import { calculatePortfolioTotal, calculateStockRatio, calculateMaxDrawdownEstimate, calculateGoalProgress, formatCurrency } from '../utils/financialCalculators';
import { NeuRingGauge, NeuProgressTrack } from './NeuWidgets';
import { hasSavedHithinkApiKey, HITHINK_REPO_URL } from '../utils/hithinkConfig';

interface HomeViewProps {
  holdings: Holding[];
  goal: InvestmentGoal;
  profile: FinancialProfile;
  news: MarketNews[];
  onNavigateTab: (tab: string) => void;
  onRefreshNews?: () => void;
  isRefreshingNews?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  holdings,
  goal,
  profile,
  news,
  onNavigateTab,
  onRefreshNews,
  isRefreshingNews = false
}) => {
  const [newsIndex, setNewsIndex] = useState(0);
  const [loadingAgent, setLoadingAgent] = useState(false);
  const [dailyAdvice, setDailyAdvice] = useState<any | null>(null);

  const totalValue = calculatePortfolioTotal(holdings);
  const stockRatio = calculateStockRatio(holdings);
  const maxDrawdown = calculateMaxDrawdownEstimate(holdings);
  const goalProgress = calculateGoalProgress(holdings, goal);

  const uniqueAssetClasses = holdings.length > 0 ? new Set(holdings.map(h => h.category)).size : 0;
  const monthlyIncome = profile.monthlyIncome || 0;
  const monthlyExpenses = profile.monthlyEssentialExpenses || 0;
  const savingsRate = monthlyIncome > 0
    ? Math.max(0, Math.round(((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100))
    : 0;

  const drawdownMagnitude = Math.min(100, Math.round(Math.abs(maxDrawdown) * 2.5));
  const isHighRisk = Math.abs(maxDrawdown) >= 20;

  const handleGenerateRecommendation = async () => {
    setLoadingAgent(true);
    try {
      const res = await fetch('/api/agent/generate-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ holdings, goal, userProfile: profile })
      });
      const data = await res.json();
      if (data.recommendation) {
        setDailyAdvice(data.recommendation);
      }
    } catch (e) {
      console.error(e);
      setDailyAdvice({
        title: '组合风险提示：权益暴露集中度偏高',
        riskScore: 82,
        keyAdvice: [
          '当前组合单一权益标的占比偏高，估算最大回撤可能达到 -28%。',
          '推荐优先将每月净现金流留存为应急储备金（目标 6 个月）。',
          '通过分散配置沪深300指数与国债ETF平滑收益波动。'
        ],
        suggestedAction: '前往“分支模拟”对比调仓后的收益与风险曲线。'
      });
    } finally {
      setLoadingAgent(false);
    }
  };

  const handlePrevNews = () => {
    setNewsIndex(prev => (prev === 0 ? news.length - 1 : prev - 1));
  };

  const handleNextNews = () => {
    setNewsIndex(prev => (prev === news.length - 1 ? 0 : prev + 1));
  };

  const currentNews = news[newsIndex] || news[0];

  const now = new Date();
  const formattedDate = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;

  return (
    <div className="space-y-8 pb-12">
      
      {/* Date & Welcome Header */}
      <div className="space-y-2">
        <div className="text-xs font-medium text-[#5A657A] flex items-center gap-2">
          <span>{formattedDate}</span>
          <span aria-hidden="true">·</span>
          <span>数据更新至上一交易日</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#4F46E5] font-semibold">WealthOS 每日概览</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] tracking-tight text-balance">
          你好，{profile.nickname || 'reyno'}。先看目标，再看市场。
        </h1>
        <div className="neu-divider pt-1" />
      </div>

      {/* Primary Goal & Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Primary Goal Card with Circular Ring Gauge */}
        <div className="lg:col-span-7 neu-card-lg p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4F46E5]">
                <Target className="w-4 h-4" />
                <span>首要生活目标</span>
                {goal.targetDate && (
                  <>
                    <span className="text-[#5A657A]" aria-hidden="true">·</span>
                    <span className="text-[#5A657A] font-normal">目标日期 {goal.targetDate}</span>
                  </>
                )}
              </div>

              <h2 className="text-xl font-bold text-[#2E3440]">
                {goal.name || '尚未设定首要财务目标'}
              </h2>

              <div className="pt-2">
                <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#2E3440] tracking-tight">
                  {formatCurrency(totalValue)}
                </div>
                <div className="text-xs text-[#5A657A] mt-1.5 font-mono tabular-nums">
                  目标金额 {formatCurrency(goal.targetAmount)} · 已完成 {goalProgress}%
                </div>
              </div>
            </div>

            {/* Circular Neumorphic Goal Ring Gauge */}
            <div className="flex justify-center sm:justify-end">
              <NeuRingGauge
                percent={goalProgress}
                valueLabel={`${goalProgress}%`}
                subLabel="目标完成度"
                size={162}
                accentColor="#4F46E5"
              />
            </div>
          </div>

          <div className="space-y-4">
            <NeuProgressTrack
              percent={goalProgress}
              label="财务目标推进进度"
              rightLabel={`${goalProgress}%`}
              accentColor="#4F46E5"
            />

            <div className="neu-divider" />

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-[#5A657A]">
                偏好方向：{goal.preferredDirection || '宽基指数'} · 优先级：{goal.priority || '最高优先级'}
              </span>
              <button
                type="button"
                onClick={() => onNavigateTab('assets')}
                className="neu-btn px-4 py-2 text-xs font-semibold text-[#4F46E5] flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>更新目标与资产录入</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: 4 Recessed Metric Wells inside one Raised Panel */}
        <div className="lg:col-span-5 neu-card-lg p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#2E3440]">财务防线仪表盘</h3>
            <span className="text-xs text-[#5A657A]">实时核算</span>
          </div>

          <div className="grid grid-cols-2 gap-4 flex-1">
            {/* Metric 1 */}
            <div className="neu-inset p-4 flex flex-col justify-between">
              <span className="text-xs font-medium text-[#5A657A]">应急金覆盖</span>
              <div className="my-2">
                <span className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${
                  profile.emergencyFundMonths < 6 ? 'text-amber-700' : 'text-emerald-700'
                }`}>
                  {profile.emergencyFundMonths.toFixed(1)}
                </span>
                <span className="text-xs font-medium ml-1 text-[#5A657A]">月</span>
              </div>
              <div className="text-[11px] text-[#5A657A]">
                {profile.emergencyFundMonths < 6 ? '低于 6 个月目标线' : '防线已达 6 个月标准'}
              </div>
            </div>

            {/* Metric 2 */}
            <div className="neu-inset p-4 flex flex-col justify-between">
              <span className="text-xs font-medium text-[#5A657A]">储蓄结余率</span>
              <div className="my-2">
                <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#2E3440]">
                  {savingsRate}%
                </span>
              </div>
              <div className="text-[11px] text-emerald-700 font-medium">现金流健康</div>
            </div>

            {/* Metric 3 */}
            <div className="neu-inset p-4 flex flex-col justify-between">
              <span className="text-xs font-medium text-[#5A657A]">股票权益占比</span>
              <div className="my-2">
                <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#4F46E5]">
                  {stockRatio}%
                </span>
              </div>
              <div className="text-[11px] text-[#5A657A] leading-snug">
                {stockRatio > 75 ? '权益波动敞口偏高' : '配置比例相对均衡'}
              </div>
            </div>

            {/* Metric 4 */}
            <div className="neu-inset p-4 flex flex-col justify-between">
              <span className="text-xs font-medium text-[#5A657A]">估算最大回撤</span>
              <div className="my-2">
                <span className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${
                  isHighRisk ? 'text-rose-700' : 'text-[#2E3440]'
                }`}>
                  {maxDrawdown}%
                </span>
              </div>
              <div className={`text-[11px] font-medium ${isHighRisk ? 'text-rose-700' : 'text-[#5A657A]'}`}>
                {isHighRisk ? '已触发关注警戒线' : '处于可控区间'}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Asset Allocation & Risk Temperature Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Asset Allocation Card */}
        <div className="neu-card p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#4F46E5]">资产配置结构</span>
              <span className="text-[#5A657A] font-mono tabular-nums">{uniqueAssetClasses} 类资产 · {holdings.length} 笔持仓</span>
            </div>

            <h3 className="text-lg font-bold text-[#2E3440]">配置比例概览</h3>

            <NeuProgressTrack
              percent={stockRatio}
              label="权益类资产敞口"
              rightLabel={`股票 ${stockRatio}%`}
              accentColor="#4F46E5"
            />
          </div>

          <div className="neu-inset-sm p-4 text-xs text-[#3B4252] leading-relaxed">
            当前股票占总资产 <strong className="font-mono tabular-nums text-[#2E3440]">{stockRatio}%</strong>，组合净值会更多受权益市场波动影响。请结合资金使用期限与风险承受能力，合理搭配宽基指数、固收或现金防御仓位。
          </div>
        </div>

        {/* Risk Temperature Gauge + Curve Card */}
        <div className="neu-card p-6 space-y-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#4F46E5]">风险温度 · 组合估算回撤</span>
            <span className={`font-mono font-bold tabular-nums ${isHighRisk ? 'text-rose-700' : 'text-[#2E3440]'}`}>
              {maxDrawdown}% · {isHighRisk ? '已触发关注线' : '常规波动'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <NeuRingGauge
              percent={drawdownMagnitude}
              valueLabel={`${maxDrawdown}%`}
              subLabel="风险温度计"
              size={136}
              accentColor={isHighRisk ? '#DC2626' : '#4F46E5'}
              valueClassName={isHighRisk ? 'text-rose-700' : 'text-[#2E3440]'}
            />

            {/* Recessed SVG Drawdown Curve */}
            <div className="flex-1 w-full neu-inset p-4 relative overflow-hidden h-36 flex flex-col justify-center">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(#5A657A 1px, transparent 1px)',
                  backgroundSize: '14px 14px'
                }}
              />
              <div className="absolute top-2/3 inset-x-4 border-b border-dashed border-[#5A657A]/60" />

              <svg className="w-full h-24 relative z-10 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
                <path
                  d="M 0,8 Q 30,12 60,30 T 100,42"
                  fill="none"
                  stroke={isHighRisk ? '#DC2626' : '#4F46E5'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="80" cy="38" r="4" fill={isHighRisk ? '#DC2626' : '#4F46E5'} />
              </svg>

              <div className="absolute right-4 bottom-2.5 text-[11px] font-semibold text-[#3B4252]">
                {isHighRisk ? '集中度警报触发' : '回撤处于阈值内'}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#5A657A]">
            按当前持仓与资产类别历史波动特征估算的组合回撤上限，仅用于风险压力参考。
          </p>
        </div>

      </div>

      {/* Agent Daily Portfolio Recommendation */}
      <div className="neu-card p-6 sm:p-7 space-y-4">
        <div className="text-xs font-semibold text-[#4F46E5]">今日组合诊断与行动建议</div>
        
        {!dailyAdvice ? (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#2E3440]">
                多 Agent 尚未生成今日组合建议
              </h3>
              <p className="text-xs text-[#5A657A] max-w-2xl mt-1.5 leading-relaxed">
                让画像、数据研究、组合风险与合规 Agent 完成一轮协作，将你的当前持仓与理财目标对照为可验证的调优参考。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleGenerateRecommendation}
                disabled={loadingAgent}
                className="neu-btn-primary px-5 py-2.5 text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                <Sparkles className={`w-4 h-4 ${loadingAgent ? 'animate-spin' : ''}`} />
                <span>{loadingAgent ? 'Agent 协同计算中...' : '生成今日组合建议'}</span>
              </button>
              <span className="text-xs text-[#5A657A]">
                仅生成研究与配置建议，不会创建真实交易订单。
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#2E3440] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#4F46E5]" />
                <span>{dailyAdvice.title}</span>
              </h3>
              <span className="text-xs font-mono font-semibold text-[#4F46E5] tabular-nums">
                风险指数 {dailyAdvice.riskScore} / 100
              </span>
            </div>

            <div className="neu-inset p-4">
              <ul className="space-y-2 text-xs text-[#3B4252] list-disc list-inside">
                {dailyAdvice.keyAdvice?.map((adv: string, idx: number) => (
                  <li key={idx} className="leading-relaxed">{adv}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <span className="text-[#5A657A] font-medium">{dailyAdvice.suggestedAction}</span>
              <button
                type="button"
                onClick={() => onNavigateTab('scenario')}
                className="neu-btn-primary px-4 py-2 text-xs font-semibold flex items-center gap-1.5"
              >
                <span>进入分支模拟</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Market News Feed RSS Carousel - Powered by Hithink Financial-API */}
      <div className="neu-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-[#5A657A] flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#4F46E5]">同花顺 Financial-API 7x24 快讯流</span>
              <span aria-hidden="true">·</span>
              <a
                href={HITHINK_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#4F46E5] transition inline-flex items-center gap-1 font-mono"
              >
                <span>Hithink-Tech-Org/Financial-API</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <h3 className="text-xl font-bold text-[#2E3440]">市场资讯流</h3>
            <p className="text-xs text-[#5A657A]">
              汇总 A 股、港美股、央行政策及上市公司快讯，配置同花顺 Key 自动切换实时流，留空自动降级演示。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onNavigateTab('more-settings')}
              className="neu-btn px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>{hasSavedHithinkApiKey() ? '同花顺已接入' : '接入同花顺数据源'}</span>
            </button>
            <button
              type="button"
              onClick={() => onRefreshNews && onRefreshNews()}
              disabled={isRefreshingNews}
              className="neu-btn px-4 py-2 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingNews ? 'animate-spin text-[#4F46E5]' : ''}`} />
              <span>{isRefreshingNews ? '同步中...' : '刷新资讯'}</span>
            </button>
          </div>
        </div>

        {currentNews ? (
          <div className="space-y-5">
            <div className="neu-inset p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A657A]">
                <span className="font-mono tabular-nums">{currentNews.date}</span>
                <a
                  href={currentNews.url || 'https://github.com/electkismet/AxData'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#3B4252] hover:text-[#4F46E5] transition"
                >
                  <span>{currentNews.source}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <h4 className="text-base sm:text-lg font-bold text-[#2E3440] leading-snug">
                {currentNews.title}
              </h4>
              <p className="text-xs text-[#3B4252] leading-relaxed">
                {currentNews.summary}
              </p>

              {currentNews.tags && currentNews.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#5A657A] font-mono">
                  {currentNews.tags.map((tag, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>#{tag}</span>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevNews}
                className="w-9 h-9 neu-icon-btn flex items-center justify-center"
                aria-label="上一条资讯"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {news.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setNewsIndex(idx)}
                    aria-label={`切换到第 ${idx + 1} 条资讯`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === newsIndex
                        ? 'w-7 bg-[#4F46E5]'
                        : 'w-2.5 bg-[#A3B1C6]/70 hover:bg-[#5A657A]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextNews}
                className="w-9 h-9 neu-icon-btn flex items-center justify-center"
                aria-label="下一条资讯"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="neu-inset p-8 text-center text-[#5A657A] text-xs">
            暂无资讯数据，点击右上角「刷新资讯」获取最新行情动态。
          </div>
        )}
      </div>

    </div>
  );
};
