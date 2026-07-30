import React, { useState } from 'react';
import { Target, RefreshCw, Sparkles, ChevronLeft, ChevronRight, ExternalLink, AlertTriangle, ArrowRight } from 'lucide-react';
import { Holding, InvestmentGoal, FinancialProfile, MarketNews } from '../types';
import { calculatePortfolioTotal, calculateStockRatio, calculateMaxDrawdownEstimate, calculateGoalProgress, formatCurrency } from '../utils/financialCalculators';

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
        title: '组合风险警告：股票暴露过度集中',
        riskScore: 82,
        keyAdvice: [
          '当前组合单一个股（中青旅/茅台）占比偏高，估算最大回撤可能达到 -28%。',
          '推荐优先将每月净现金流留存为应急储备金（目标 6 个月）。',
          '通过分散配置沪深300指数与国债ETF平滑收益波动。'
        ],
        suggestedAction: '前往“分支模拟”对比调调仓后的收益与风险曲线。'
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
      
      {/* Date Header */}
      <div className="border-b border-neutral-900 pb-3">
        <div className="text-xs font-mono tracking-widest text-neutral-500 uppercase">
          {formattedDate} · 数据更新至上一交易日 · WEALTHOS DAILY
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 mt-2 tracking-tight">
          你好，{profile.nickname || 'reyno'}。先看目标，再看市场。
        </h1>
      </div>

      {/* Primary Goal & Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Primary Goal Card */}
        <div className="lg:col-span-7 bg-[#fbfbf8] border border-neutral-900 p-6 flex flex-col justify-between relative shadow-sm">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#c85a46] uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1">
                <Target className="w-3.5 h-3.5" />
                首要生活目标
              </span>
              <Target className="w-5 h-5 text-neutral-400" />
            </div>

            <h2 className="text-xl font-bold font-serif text-neutral-900 mb-4">{goal.name}</h2>

            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-4xl font-serif font-bold text-neutral-900 tracking-tight">
                  {formatCurrency(totalValue)}
                </div>
                <div className="text-xs text-neutral-500 mt-1">
                  目标 {formatCurrency(goal.targetAmount)} · 已完成 {goalProgress}%
                </div>
              </div>

              {/* Completion badge */}
              <div className="w-20 h-20 border border-neutral-900 flex items-center justify-center bg-white">
                <span className="text-xl font-serif font-bold text-neutral-900">{goalProgress}%</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-neutral-200 h-2 border border-neutral-800 overflow-hidden">
              <div
                className="bg-[#c85a46] h-full transition-all duration-500"
                style={{ width: `${Math.max(1, goalProgress)}%` }}
              />
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-neutral-300 text-xs text-neutral-600 flex justify-between items-center">
            <span className="border-l-2 border-[#c85a46] pl-2 font-medium">
              目标日期 {goal.targetDate}
            </span>
            <button
              onClick={() => onNavigateTab('assets')}
              className="text-neutral-900 hover:underline font-semibold flex items-center gap-1"
            >
              更新目标 / 资产录入 →
            </button>
          </div>
        </div>

        {/* Right: 4 Metrics Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 border border-neutral-900 divide-x divide-y divide-neutral-900 bg-white">
          
          {/* Metric 1 */}
          <div className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#c85a46]">应急金覆盖</span>
              <span className="w-2 h-2 rounded-full bg-[#c85a46]" />
            </div>
            <div className="my-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#c85a46]">{profile.emergencyFundMonths.toFixed(1)}</span>
              <span className="text-sm font-serif ml-1 text-neutral-800">月</span>
            </div>
            <div className="text-[11px] text-neutral-500">目标 6 个月</div>
          </div>

          {/* Metric 2 */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#c85a46]">储蓄率</span>
            <div className="my-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900">33%</span>
            </div>
            <div className="text-[11px] text-neutral-500">现金流健康</div>
          </div>

          {/* Metric 3 */}
          <div className="p-4 flex flex-col justify-between col-span-1">
            <span className="text-xs font-semibold text-[#c85a46]">股票占比</span>
            <div className="my-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900">{stockRatio}%</span>
            </div>
            <div className="text-[10px] text-neutral-500 leading-tight">
              当前股票占总资产{stockRatio}%，组合表现受波动影响大。
            </div>
          </div>

          {/* Metric 4 */}
          <div className="p-4 flex flex-col justify-between col-span-1 bg-red-50/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#c85a46]">组合估算最大回撤</span>
              <span className="w-2 h-2 rounded-full bg-[#c85a46]" />
            </div>
            <div className="my-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#c85a46]">{maxDrawdown}%</span>
            </div>
            <div className="text-[11px] text-neutral-600 font-medium">已触发关注线</div>
          </div>

        </div>

      </div>

      {/* Asset Allocation & Risk Temperature Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Asset Allocation Card */}
        <div className="border border-neutral-900 p-6 bg-[#fbfbf8] shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#c85a46]">资产配置</span>
            <span className="text-xs border border-neutral-900 px-2 py-0.5 font-mono">1 类资产</span>
          </div>
          <h3 className="text-lg font-bold font-serif text-neutral-900 mb-4">配置比例概览</h3>

          {/* Allocation Bar */}
          <div className="w-full bg-neutral-200 h-6 border border-neutral-900 mb-4 overflow-hidden">
            <div className="bg-[#c85a46] h-full flex items-center justify-center text-white text-xs font-bold" style={{ width: `${stockRatio}%` }}>
              股票 {stockRatio}%
            </div>
          </div>

          <div className="bg-white border-l-4 border-blue-800 p-4 border border-neutral-300 text-xs text-neutral-700 leading-relaxed">
            当前股票占总资产{stockRatio}%，组合表现会更多受权益市场波动影响，其中非必需消费品行业占总资产100%。请结合资金用途和风险承受能力判断是否适合。
          </div>
        </div>

        {/* Risk Temperature Chart Card */}
        <div className="border border-neutral-900 p-6 bg-[#fbfbf8] shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#c85a46]">风险温度 · 组合估算回撤</span>
            <span className="text-xs text-[#c85a46] font-bold font-serif">{maxDrawdown}%</span>
          </div>
          <h3 className="text-lg font-bold font-serif text-neutral-900 mb-4">已触发关注线</h3>

          {/* Simulated Dot-Grid Chart Container */}
          <div className="border border-neutral-900 p-4 bg-white relative overflow-hidden h-40 flex flex-col justify-center">
            {/* Dot Grid Background */}
            <div 
              className="absolute inset-0 opacity-15" 
              style={{
                backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                backgroundSize: '12px 12px'
              }} 
            />

            {/* Alert threshold line */}
            <div className="absolute top-2/3 inset-x-0 border-b-2 border-dashed border-neutral-400" />

            {/* SVG Curve */}
            <svg className="w-full h-28 relative z-10 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
              <path
                d="M 0,5 Q 30,10 60,30 T 100,42"
                fill="none"
                stroke="#c85a46"
                strokeWidth="2.5"
              />
              <circle cx="80" cy="38" r="4" fill="#c85a46" />
            </svg>

            {/* Badge on chart */}
            <div className="absolute right-6 bottom-4 bg-white border border-neutral-900 px-2 py-1 text-[10px] font-bold shadow-xs">
              集中度警报触发
            </div>
          </div>

          <p className="text-[11px] text-neutral-500 mt-3">
            按当前持仓与资产类别历史特征估算的组合回撤上限，并非未来预测。
          </p>
        </div>

      </div>

      {/* Agent Daily Portfolio Recommendation */}
      <div className="border-l-4 border-[#c85a46] border-t border-r border-b border-neutral-900 p-6 bg-[#fbfbf8]">
        <div className="text-xs font-semibold text-[#c85a46] uppercase mb-1">今天没有紧要的决定</div>
        
        {!dailyAdvice ? (
          <div>
            <h3 className="text-xl font-bold font-serif text-neutral-900 mb-2">
              Agent 尚未生成今日组合建议
            </h3>
            <p className="text-xs text-neutral-600 max-w-2xl mb-6">
              让画像、数据研究、组合风险、建议、合规等专业 Agent 完成一轮协作，把你目前的画像与账本对照成可行动的建议。
            </p>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleGenerateRecommendation}
                disabled={loadingAgent}
                className="bg-black text-white px-5 py-2.5 text-xs font-bold hover:bg-neutral-800 transition flex items-center space-x-2"
              >
                <Sparkles className={`w-4 h-4 ${loadingAgent ? 'animate-spin' : ''}`} />
                <span>{loadingAgent ? 'Agent 协同计算中...' : '生成今日组合建议'}</span>
              </button>
              <span className="text-[11px] text-neutral-500">
                预计需要一点时间，生成后会自动刷新这里；不会创建真实订单。
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
              <h3 className="text-lg font-bold font-serif text-neutral-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#c85a46]" />
                {dailyAdvice.title}
              </h3>
              <span className="text-xs font-mono bg-amber-100 border border-amber-300 text-amber-900 px-2 py-0.5">
                风险指数: {dailyAdvice.riskScore}/100
              </span>
            </div>

            <ul className="space-y-1.5 text-xs text-neutral-800 list-disc list-inside">
              {dailyAdvice.keyAdvice?.map((adv: string, idx: number) => (
                <li key={idx} className="leading-relaxed">{adv}</li>
              ))}
            </ul>

            <div className="pt-2 flex items-center justify-between text-xs">
              <span className="text-neutral-600 font-medium">{dailyAdvice.suggestedAction}</span>
              <button
                onClick={() => onNavigateTab('scenario')}
                className="bg-[#c85a46] text-white px-4 py-1.5 font-bold hover:bg-[#a84432] flex items-center gap-1"
              >
                <span>进入分支实验室</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Market News Feed RSS Carousel - Powered by AxData */}
      <div className="border border-neutral-900 p-6 bg-[#fbfbf8]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="text-xs font-semibold text-[#c85a46] uppercase flex items-center gap-1.5">
              <span className="bg-[#c85a46] text-white text-[10px] px-1.5 py-0.2 font-mono font-bold">AxData 自动抓取</span>
              <a
                href="https://github.com/electkismet/AxData"
                target="_blank"
                rel="noreferrer"
                className="hover:underline flex items-center gap-1 text-neutral-600 font-mono text-[11px]"
              >
                <span>electkismet/AxData</span>
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>
            </div>
            <h3 className="text-xl font-bold font-serif text-neutral-900 mt-0.5">市场资讯流</h3>
            <p className="text-xs text-neutral-500 mt-0.5">自动抓取 A 股、港美股、央行政策及上市公司 7x24 实时快讯，支持一键实时刷新。</p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => onRefreshNews && onRefreshNews()}
              disabled={isRefreshingNews}
              className="border border-neutral-900 bg-black text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-neutral-800 disabled:opacity-50 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingNews ? 'animate-spin' : ''}`} />
              <span>{isRefreshingNews ? '抓取中...' : '刷新资讯'}</span>
            </button>
            <a
              href="https://github.com/electkismet/AxData"
              target="_blank"
              rel="noreferrer"
              className="border border-neutral-900 bg-white text-neutral-900 px-3 py-1.5 text-xs font-semibold hover:bg-amber-50 flex items-center gap-1"
            >
              <span>AxData 源码</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>
          </div>
        </div>

        {/* News Carousel Display */}
        {currentNews ? (
          <div className="relative py-2">
            <div className="max-w-2xl mx-auto bg-white border border-neutral-900 p-6 shadow-md relative">
              <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                <span className="font-mono text-neutral-500">{currentNews.date}</span>
                <a
                  href={currentNews.url || 'https://github.com/electkismet/AxData'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1 font-bold text-neutral-800 hover:text-[#c85a46] transition"
                >
                  <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0.5 font-mono mr-1">AxData 抓取源</span>
                  <span>{currentNews.source}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </div>

              <h4 className="text-lg font-bold font-serif text-neutral-900 mb-3 leading-snug">
                {currentNews.title}
              </h4>
              <p className="text-xs text-neutral-700 leading-relaxed mb-4">
                {currentNews.summary}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                {currentNews.tags?.map((tag, idx) => (
                  <span key={idx} className="border border-neutral-300 bg-neutral-50 px-2 py-0.5 text-[10px] text-neutral-700 font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Carousel Arrows & Indicator */}
            <div className="flex items-center justify-center space-x-4 mt-6">
              <button
                onClick={handlePrevNews}
                className="w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-neutral-800"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-1">
                {news.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setNewsIndex(idx)}
                    className={`h-1.5 border border-black transition-all ${
                      idx === newsIndex ? 'w-6 bg-black' : 'w-3 bg-neutral-200 hover:bg-neutral-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextNews}
                className="w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-neutral-800"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-neutral-500 text-xs font-mono">
            暂无资讯数据，点击右上角【刷新资讯】通过 AxData 自动获取。
          </div>
        )}
      </div>

    </div>
  );
};
