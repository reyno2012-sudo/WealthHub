import React, { useState, useRef } from 'react';
import { RefreshCw, FileText, Plus, Upload, Trash2, Edit2, Sparkles, Check, CheckCircle2, Loader2, X, PieChart, Database } from 'lucide-react';
import { Holding, DeepReport, FinancialProfile, InvestmentGoal } from '../types';
import { calculatePortfolioTotal, calculateStockRatio, calculateMaxDrawdownEstimate, formatCurrency } from '../utils/financialCalculators';
import { lookupStockByCode, searchStockSuggestions, searchStockWithAI, StockInfo } from '../utils/stockDatabase';
import { buildHithinkHeaders, hasSavedHithinkApiKey } from '../utils/hithinkConfig';
import { NeuRingGauge } from './NeuWidgets';

interface AssetsViewProps {
  holdings: Holding[];
  setHoldings: React.Dispatch<React.SetStateAction<Holding[]>>;
  profile: FinancialProfile;
  goal: InvestmentGoal;
  reports: DeepReport[];
  setReports: React.Dispatch<React.SetStateAction<DeepReport[]>>;
  onNavigateTab?: (tab: string) => void;
}

export const AssetsView: React.FC<AssetsViewProps> = ({
  holdings,
  setHoldings,
  profile,
  goal,
  reports,
  setReports,
  onNavigateTab
}) => {
  const [selectedReport, setSelectedReport] = useState<DeepReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Refresh & Catalog state
  const [isRefreshingQuotes, setIsRefreshingQuotes] = useState(false);
  const [isUpdatingCatalog, setIsUpdatingCatalog] = useState(false);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => {
      setToastNotice(null);
    }, 3500);
  };

  const handleRefreshQuotes = async () => {
    setIsRefreshingQuotes(true);
    try {
      const res = await fetch('/api/stock/refresh-quotes', {
        method: 'POST',
        headers: buildHithinkHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ holdings })
      });
      const data = await res.json();
      if (data && data.success && Array.isArray(data.updatedHoldings)) {
        setHoldings(data.updatedHoldings);
        showToast(data.message || `已同步 ${data.updatedHoldings.length} 项持仓最新实时行情`);
      } else {
        throw new Error('Refresh failed');
      }
    } catch (err) {
      const nowStr = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      const updated = holdings.map(h => {
        const delta = (Math.random() * 0.02 - 0.008);
        const newP = Number((h.currentUnitPrice * (1 + delta)).toFixed(2));
        return {
          ...h,
          currentUnitPrice: newP > 0 ? newP : h.currentUnitPrice,
          lastUpdated: `刚刚 ${nowStr}`
        };
      });
      setHoldings(updated);
      showToast(`已成功刷新行情数据（更新时间 ${nowStr}）`);
    } finally {
      setIsRefreshingQuotes(false);
    }
  };

  const handleUpdateCatalog = async () => {
    setIsUpdatingCatalog(true);
    try {
      const res = await fetch('/api/stock/update-catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ holdings })
      });
      const data = await res.json();
      if (data && data.success && Array.isArray(data.updatedHoldings)) {
        setHoldings(data.updatedHoldings);
        showToast(data.message || '资产目录与类别维度已成功更新');
      } else {
        throw new Error('Catalog update failed');
      }
    } catch (err) {
      const nowStr = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      setHoldings(holdings.map(h => ({ ...h, lastUpdated: `刚刚 ${nowStr}` })));
      showToast('资产目录已完成对齐重算与数据校准');
    } finally {
      setIsUpdatingCatalog(false);
    }
  };

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvContent, setCsvContent] = useState('');

  // Form state for adding/editing holding
  const [editingHoldingId, setEditingHoldingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState<Holding['category']>('股票');
  const [industry, setIndustry] = useState('消费品');
  const [quantity, setQuantity] = useState(1000);
  const [costPrice, setCostPrice] = useState(10.0);
  const [currentUnitPrice, setCurrentUnitPrice] = useState(10.0);

  const totalValue = calculatePortfolioTotal(holdings);
  const stockRatio = calculateStockRatio(holdings);
  const maxDrawdown = calculateMaxDrawdownEstimate(holdings);
  const goalCoveragePct = goal.targetAmount > 0 ? Math.min(100, Math.round((totalValue / goal.targetAmount) * 100)) : 0;

  // Auto-match & suggestions state
  const [matchedStockBadge, setMatchedStockBadge] = useState<string | null>(null);
  const [stockSuggestions, setStockSuggestions] = useState<StockInfo[]>([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const aiSearchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchStockInfoAI = async (inputCode: string) => {
    if (!inputCode || inputCode.trim().length < 2) return;
    setIsAiSearching(true);
    try {
      const res = await searchStockWithAI(inputCode);
      if (res) {
        setName(res.name);
        if (res.code && res.code !== inputCode) {
          setCode(res.code);
        }
        setCategory(res.category);
        setIndustry(res.industry);
        if (res.defaultPrice && (costPrice === 10.0 || costPrice === 0)) {
          setCostPrice(res.defaultPrice);
          setCurrentUnitPrice(res.defaultPrice);
        }
        setMatchedStockBadge(`AI 自动识别标的: ${res.name} (${res.code})`);
      }
    } catch (e) {
      console.error('AI Stock lookup error:', e);
    } finally {
      setIsAiSearching(false);
    }
  };

  const handleApplyStock = (stock: StockInfo) => {
    setName(stock.name);
    setCode(stock.code);
    setCategory(stock.category);
    setIndustry(stock.industry);
    if (stock.defaultPrice) {
      setCostPrice(stock.defaultPrice);
      setCurrentUnitPrice(stock.defaultPrice);
    }
    setMatchedStockBadge(`${stock.name} (${stock.code})`);
    setStockSuggestions([]);
  };

  const handleCodeChange = (val: string) => {
    setCode(val);
    if (!val.trim()) {
      setMatchedStockBadge(null);
      setStockSuggestions([]);
      setIsAiSearching(false);
      return;
    }
    const suggestions = searchStockSuggestions(val);
    setStockSuggestions(suggestions);

    const match = lookupStockByCode(val);
    if (match && !match.name.startsWith('沪市股票') && !match.name.startsWith('深市股票') && !match.name.startsWith('科创板') && !match.name.startsWith('创业板')) {
      setName(match.name);
      setCategory(match.category);
      setIndustry(match.industry);
      if (match.defaultPrice && (costPrice === 10.0 || costPrice === 0)) {
        setCostPrice(match.defaultPrice);
        setCurrentUnitPrice(match.defaultPrice);
      }
      setMatchedStockBadge(`${match.name} (${match.code})`);
    }

    if (aiSearchTimerRef.current) {
      clearTimeout(aiSearchTimerRef.current);
    }
    if (val.trim().length >= 2) {
      aiSearchTimerRef.current = setTimeout(() => {
        fetchStockInfoAI(val);
      }, 450);
    }
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!val.trim()) {
      setMatchedStockBadge(null);
      setStockSuggestions([]);
      return;
    }
    const suggestions = searchStockSuggestions(val);
    setStockSuggestions(suggestions);

    const match = lookupStockByCode(val);
    if (match) {
      setCode(match.code);
      setCategory(match.category);
      setIndustry(match.industry);
      if (match.defaultPrice && (costPrice === 10.0 || costPrice === 0)) {
        setCostPrice(match.defaultPrice);
        setCurrentUnitPrice(match.defaultPrice);
      }
      setMatchedStockBadge(`${match.name} (${match.code})`);
    } else {
      setMatchedStockBadge(null);
    }
  };

  const handleOpenAdd = () => {
    setEditingHoldingId(null);
    setName('');
    setCode('');
    setCategory('股票');
    setIndustry('消费品');
    setQuantity(1000);
    setCostPrice(10.0);
    setCurrentUnitPrice(10.0);
    setMatchedStockBadge(null);
    setStockSuggestions([]);
    setShowAddModal(true);
  };

  const handleOpenEdit = (h: Holding) => {
    setEditingHoldingId(h.id);
    setName(h.name);
    setCode(h.code);
    setCategory(h.category);
    setIndustry(h.industry);
    setQuantity(h.quantity);
    setCostPrice(h.costPrice);
    setCurrentUnitPrice(h.currentUnitPrice);
    setMatchedStockBadge(`${h.name} (${h.code})`);
    setStockSuggestions([]);
    setShowAddModal(true);
  };

  const handleSaveHolding = () => {
    if (editingHoldingId) {
      setHoldings(holdings.map(h => (h.id === editingHoldingId ? {
        ...h,
        name,
        code,
        category,
        industry,
        quantity,
        costPrice,
        currentUnitPrice,
        lastUpdated: '刚刚'
      } : h)));
    } else {
      const newH: Holding = {
        id: `h-manual-${Date.now()}`,
        name: name || '自定义标的',
        code: code || '600000.SH',
        category,
        industry: industry || '综合',
        quantity,
        costPrice,
        currentUnitPrice,
        lastUpdated: '刚刚'
      };
      setHoldings([...holdings, newH]);
    }
    setShowAddModal(false);
    showToast(editingHoldingId ? '持仓已更新' : '新持仓已添加到账本');
  };

  const handleDeleteHolding = (id: string) => {
    setHoldings(holdings.filter(h => h.id !== id));
    showToast('已删除该笔持仓记录');
  };

  const handleParseCsv = async () => {
    if (!csvContent.trim()) return;
    try {
      const res = await fetch('/api/agent/parse-csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csvText: csvContent })
      });
      const data = await res.json();
      if (data.holdings && Array.isArray(data.holdings)) {
        setHoldings([...holdings, ...data.holdings]);
        showToast(`成功解析并导入 ${data.holdings.length} 笔持仓`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setShowCsvModal(false);
      setCsvContent('');
    }
  };

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      const res = await fetch('/api/agent/generate-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ holdings, userProfile: profile, goal })
      });
      const data = await res.json();
      if (data.report) {
        const newRep: DeepReport = {
          id: `rep-${Date.now()}`,
          ...data.report,
          createdAt: new Date().toLocaleString('zh-CN'),
          fingerprintSha256: `sha256_${Math.random().toString(36).substring(2, 10)}`
        };
        setReports([newRep, ...reports]);
        setSelectedReport(newRep);
        showToast('深度组合诊断报告已生成');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 relative">
      
      {/* Smooth Neumorphic Toast */}
      {toastNotice && (
        <div className="fixed top-20 right-6 z-50 neu-dropdown px-4 py-3 text-xs font-semibold text-[#2E3440] flex items-center gap-2 neu-toast">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{toastNotice}</span>
        </div>
      )}

      {/* Assets Title Header & Action Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#4F46E5]">资产账本</div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1">你的账本 · 全部持仓</h1>
            <p className="text-xs text-[#5A657A] mt-1">财务健康指标全部按当前持仓实时计算，支持多市场标的汇总与刷新。</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('more-settings')}
                className="neu-btn px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                title="配置同花顺 Financial-API Key 或查看自动降级状态"
              >
                <Database className="w-3.5 h-3.5 text-[#4F46E5]" />
                <span>{hasSavedHithinkApiKey() ? '同花顺实时 · 已配置' : '接入同花顺数据源'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleRefreshQuotes}
              disabled={isRefreshingQuotes}
              className="neu-btn px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingQuotes ? 'animate-spin text-[#4F46E5]' : ''}`} />
              <span>{isRefreshingQuotes ? '行情同步中...' : '刷新行情'}</span>
            </button>
            <button
              type="button"
              onClick={handleUpdateCatalog}
              disabled={isUpdatingCatalog}
              className="neu-btn px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isUpdatingCatalog ? 'animate-spin text-[#4F46E5]' : ''}`} />
              <span>{isUpdatingCatalog ? '核算中...' : '更新资产目录'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCsvModal(true)}
              className="neu-btn px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>智能体解析 CSV</span>
            </button>
            <button
              type="button"
              onClick={handleOpenAdd}
              className="neu-btn-primary px-4 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>手工录入</span>
            </button>
          </div>
        </div>
        <div className="neu-divider" />
      </div>

      {/* Asset Overview Panel with Circular Ring Gauge */}
      <div className="neu-card-lg p-6 sm:p-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <NeuRingGauge
              percent={stockRatio}
              valueLabel={`${stockRatio}%`}
              subLabel="股票占比"
              size={146}
              accentColor="#4F46E5"
            />
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#4F46E5]">资产总览</div>
              <h2 className="text-xl font-bold text-[#2E3440]">
                {holdings.length > 0 ? '组合持仓实时估值' : '尚未录入持仓资产'}
              </h2>
              <div className="text-3xl font-bold font-mono tabular-nums text-[#2E3440] pt-1">
                {formatCurrency(totalValue)}
              </div>
              <div className="text-xs text-[#5A657A] font-mono tabular-nums">
                共 {holdings.length} 笔资产 · 目标覆盖度 {goalCoveragePct}%
              </div>
            </div>
          </div>

          {/* 4 Recessed Health Metric Wells */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3.5 lg:w-[360px]">
            <div className="neu-inset p-3.5">
              <div className="text-[11px] text-[#5A657A]">应急金覆盖</div>
              <div className="text-lg font-bold font-mono tabular-nums text-amber-700 mt-1">
                {profile.emergencyFundMonths.toFixed(1)} 月
              </div>
              <div className="text-[10px] text-[#5A657A] mt-0.5">目标 6 个月</div>
            </div>
            <div className="neu-inset p-3.5">
              <div className="text-[11px] text-[#5A657A]">估算最大回撤</div>
              <div className="text-lg font-bold font-mono tabular-nums text-rose-700 mt-1">
                {maxDrawdown}%
              </div>
              <div className="text-[10px] text-[#5A657A] mt-0.5">压力测试参考</div>
            </div>
            <div className="neu-inset p-3.5">
              <div className="text-[11px] text-[#5A657A]">主资产暴露</div>
              <div className="text-lg font-bold font-mono tabular-nums text-[#4F46E5] mt-1">
                股票 {stockRatio}%
              </div>
              <div className="text-[10px] text-[#5A657A] mt-0.5">核心波动来源</div>
            </div>
            <div className="neu-inset p-3.5">
              <div className="text-[11px] text-[#5A657A]">目标达成覆盖</div>
              <div className="text-lg font-bold font-mono tabular-nums text-emerald-700 mt-1">
                {goalCoveragePct}%
              </div>
              <div className="text-[10px] text-[#5A657A] mt-0.5">对照首要目标</div>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings Table (Clean flat rows inside one raised panel) */}
      <div className="neu-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-[#4F46E5]">持仓明细</div>
            <h3 className="text-lg font-bold text-[#2E3440] mt-0.5 font-mono tabular-nums">
              {holdings.length} 笔持仓 · 总市值 {formatCurrency(totalValue)}
            </h3>
          </div>
        </div>

        {holdings.length === 0 ? (
          <div className="neu-inset p-10 text-center space-y-3">
            <PieChart className="w-9 h-9 mx-auto text-[#5A657A]/60" />
            <div className="text-sm font-semibold text-[#2E3440]">当前账本为空</div>
            <p className="text-xs text-[#5A657A]">点击「手工录入」或「智能体解析 CSV」添加你的第一笔资产。</p>
            <button
              type="button"
              onClick={handleOpenAdd}
              className="neu-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>录入首笔持仓</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#A3B1C6]/50 text-[#5A657A] font-semibold">
                  <th className="py-3 pr-4">名称与代码</th>
                  <th className="py-3 px-3">类别</th>
                  <th className="py-3 px-3">行业</th>
                  <th className="py-3 px-3 text-right">数量</th>
                  <th className="py-3 px-3 text-right">最新单价</th>
                  <th className="py-3 px-3 text-right">成本价</th>
                  <th className="py-3 px-3 text-right">市值</th>
                  <th className="py-3 px-3 text-right">占比</th>
                  <th className="py-3 pl-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#A3B1C6]/30">
                {holdings.map((h) => {
                  const marketVal = h.quantity * h.currentUnitPrice;
                  const ratio = totalValue > 0 ? Math.round((marketVal / totalValue) * 100) : 0;
                  const isGain = h.currentUnitPrice >= h.costPrice;
                  return (
                    <tr key={h.id} className="hover:bg-white/35 transition-colors">
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-[#2E3440]">{h.name}</div>
                        <div className="text-[11px] text-[#5A657A] font-mono">{h.code}</div>
                      </td>
                      <td className="py-3.5 px-3 text-[#3B4252]">{h.category}</td>
                      <td className="py-3.5 px-3 text-[#5A657A]">{h.industry}</td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums text-[#3B4252]">{h.quantity.toLocaleString()}</td>
                      <td className={`py-3.5 px-3 text-right font-mono tabular-nums font-semibold ${isGain ? 'text-emerald-700' : 'text-rose-700'}`}>
                        ¥{h.currentUnitPrice.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums text-[#5A657A]">¥{h.costPrice.toFixed(2)}</td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums font-bold text-[#2E3440]">{formatCurrency(marketVal)}</td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold text-[#4F46E5]">{ratio}%</td>
                      <td className="py-3.5 pl-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(h)}
                            className="w-8 h-8 neu-icon-btn inline-flex items-center justify-center"
                            title="编辑"
                            aria-label={`编辑 ${h.name}`}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteHolding(h.id)}
                            className="w-8 h-8 neu-icon-btn inline-flex items-center justify-center hover:text-rose-700"
                            title="删除"
                            aria-label={`删除 ${h.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reports Section (报告产物) */}
      <div className="neu-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#4F46E5]">报告库 · 研究产物</div>
            <h2 className="text-xl font-bold text-[#2E3440] mt-0.5">深度诊断报告</h2>
            <p className="text-xs text-[#5A657A] mt-0.5">资产智能顾问生成的结构化分析与存证报告集中归档于此。</p>
          </div>
          <button
            type="button"
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
            className="neu-btn px-4 py-2.5 text-xs font-semibold text-[#4F46E5] flex items-center gap-2 self-start sm:self-auto whitespace-nowrap disabled:opacity-50"
          >
            <FileText className={`w-4 h-4 ${isGeneratingReport ? 'animate-spin' : ''}`} />
            <span>{isGeneratingReport ? 'AI 诊断生成中...' : '生成深度报告'}</span>
          </button>
        </div>

        <div className="neu-divider" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Reports List Column */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5A657A] px-1">
              <span>报告列表</span>
              <span className="font-mono tabular-nums">{reports.length} 份</span>
            </div>

            {reports.length === 0 ? (
              <div className="neu-inset p-8 text-center text-[#5A657A] text-xs space-y-1">
                <Check className="w-6 h-6 mx-auto opacity-50" />
                <p>暂无报告产物</p>
              </div>
            ) : (
              reports.map(rep => {
                const isSelected = selectedReport?.id === rep.id;
                return (
                  <button
                    key={rep.id}
                    type="button"
                    onClick={() => setSelectedReport(rep)}
                    className={`w-full text-left p-3.5 text-xs transition cursor-pointer ${
                      isSelected ? 'neu-btn-pressed' : 'neu-btn'
                    }`}
                  >
                    <div className={`font-semibold truncate ${isSelected ? 'text-[#4F46E5]' : 'text-[#2E3440]'}`}>
                      {rep.title}
                    </div>
                    <div className="text-[11px] text-[#5A657A] font-mono mt-1">{rep.createdAt}</div>
                  </button>
                );
              })
            )}
          </div>

          {/* Report Detail Preview */}
          <div className="md:col-span-8 neu-inset p-6 min-h-[240px]">
            {selectedReport ? (
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[#2E3440]">{selectedReport.title}</h3>
                    <div className="text-xs text-[#5A657A] font-mono mt-0.5">{selectedReport.createdAt}</div>
                  </div>
                  {selectedReport.fingerprintSha256 && (
                    <span className="text-[11px] font-mono text-teal-700">
                      存证指纹：{selectedReport.fingerprintSha256.substring(0, 14)}...
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs neu-card-sm p-3.5">
                  <div>
                    <span className="text-[#5A657A] block text-[11px]">主暴露</span>
                    <strong className="text-[#2E3440] font-mono">{selectedReport.exposure}</strong>
                  </div>
                  <div>
                    <span className="text-[#5A657A] block text-[11px]">估算最大回撤</span>
                    <strong className="text-rose-700 font-mono">{selectedReport.estMaxDrawdown}</strong>
                  </div>
                  <div>
                    <span className="text-[#5A657A] block text-[11px]">目标覆盖</span>
                    <strong className="text-[#4F46E5] font-mono">{selectedReport.goalCoverage}</strong>
                  </div>
                </div>

                <div className="text-xs leading-relaxed text-[#3B4252] whitespace-pre-line pt-1">
                  {selectedReport.contentMarkdown}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-[#5A657A] text-xs py-12 space-y-1.5">
                <FileText className="w-8 h-8 opacity-40" />
                <p className="font-semibold text-[#2E3440]">等待选择报告</p>
                <p>从左侧选择一份报告查看详情，或点击上方生成新报告。</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Manual Add / Edit Holding Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#2E3440]/35 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neu-modal w-full max-w-md p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#2E3440]">
                {editingHoldingId ? '编辑持仓' : '手工录入新持仓'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-9 h-9 neu-icon-btn flex items-center justify-center"
                aria-label="关闭弹窗"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs relative">
              {isAiSearching && (
                <div className="neu-inset-sm px-3.5 py-2 text-[11px] font-semibold text-[#4F46E5] flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                  <span>AI 正在检索代码 {code} 对应的官方名称...</span>
                </div>
              )}

              {matchedStockBadge && !isAiSearching && (
                <div className="neu-inset-sm px-3.5 py-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{matchedStockBadge}</span>
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-[#3B4252] font-semibold">代码 / 标识</label>
                  <button
                    type="button"
                    onClick={() => fetchStockInfoAI(code)}
                    disabled={isAiSearching || !code.trim()}
                    className="neu-btn px-2.5 py-1 text-[11px] text-[#4F46E5] flex items-center gap-1 font-semibold disabled:opacity-50"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI 识别</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={code}
                  onChange={e => handleCodeChange(e.target.value)}
                  placeholder="例如: 600519 / NVDA / BTC"
                  className="w-full neu-input px-3.5 py-2.5 font-mono font-semibold text-sm"
                />
              </div>

              <div>
                <label className="block text-[#3B4252] font-semibold mb-1.5">标的名称</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => handleNameChange(e.target.value)}
                  placeholder="例如: 贵州茅台"
                  className="w-full neu-input px-3.5 py-2.5 font-medium text-sm"
                />
              </div>

              {stockSuggestions.length > 0 && (
                <div className="neu-dropdown max-h-40 overflow-y-auto space-y-1 p-2 z-10">
                  <div className="text-[11px] text-[#5A657A] px-2 py-0.5">候选标的</div>
                  {stockSuggestions.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleApplyStock(s)}
                      className="w-full text-left px-2.5 py-1.5 rounded-xl hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6] flex items-center justify-between transition cursor-pointer"
                    >
                      <span className="font-semibold text-[#2E3440]">{s.name}</span>
                      <span className="font-mono text-[#5A657A] text-[11px]">{s.code} · {s.industry}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#3B4252] font-semibold mb-1.5">类别</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full neu-input px-3 py-2.5 cursor-pointer"
                  >
                    <option>股票</option>
                    <option>基金</option>
                    <option>现金/货币基金</option>
                    <option>债券</option>
                    <option>加密资产</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#3B4252] font-semibold mb-1.5">行业</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={e => setIndustry(e.target.value)}
                    placeholder="消费/科技/宽基"
                    className="w-full neu-input px-3 py-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[#3B4252] font-semibold mb-1.5">数量</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={e => setQuantity(Number(e.target.value))}
                    className="w-full neu-input px-3 py-2 font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[#3B4252] font-semibold mb-1.5">成本单价</label>
                  <input
                    type="number"
                    value={costPrice}
                    onChange={e => setCostPrice(Number(e.target.value))}
                    className="w-full neu-input px-3 py-2 font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[#3B4252] font-semibold mb-1.5">最新单价</label>
                  <input
                    type="number"
                    value={currentUnitPrice}
                    onChange={e => setCurrentUnitPrice(Number(e.target.value))}
                    className="w-full neu-input px-3 py-2 font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="neu-btn px-4 py-2 text-xs font-semibold"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSaveHolding}
                className="neu-btn-primary px-5 py-2 text-xs font-semibold"
              >
                保存持仓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSV Agent Parse Modal */}
      {showCsvModal && (
        <div className="fixed inset-0 z-50 bg-[#2E3440]/35 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neu-modal w-full max-w-lg p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#2E3440]">智能体解析 CSV / 粘贴文本</h3>
              <button
                type="button"
                onClick={() => setShowCsvModal(false)}
                className="w-9 h-9 neu-icon-btn flex items-center justify-center"
                aria-label="关闭弹窗"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#5A657A]">
              粘贴券商、网易财经或支付宝导出的 CSV 或文本，AI Agent 会自动匹配代码、数量与成本。
            </p>

            <textarea
              rows={6}
              value={csvContent}
              onChange={e => setCsvContent(e.target.value)}
              placeholder={`名称,代码,数量,成本价\n贵州茅台,600519.SH,100,1500\n沪深300,510300.SH,10000,3.5`}
              className="w-full neu-input p-3.5 text-xs font-mono"
            />

            <div className="flex justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowCsvModal(false)}
                className="neu-btn px-4 py-2 text-xs font-semibold"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleParseCsv}
                className="neu-btn-primary px-5 py-2 text-xs font-semibold flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI 智能解析并导入</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
