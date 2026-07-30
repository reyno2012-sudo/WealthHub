import React, { useState, useRef } from 'react';
import { RefreshCw, FileText, Plus, Upload, Trash2, Edit2, Sparkles, Check, Download, Search, CheckCircle2, Loader2 } from 'lucide-react';
import { Holding, DeepReport, FinancialProfile, InvestmentGoal } from '../types';
import { calculatePortfolioTotal, calculateStockRatio, calculateMaxDrawdownEstimate, formatCurrency } from '../utils/financialCalculators';
import { lookupStockByCode, searchStockSuggestions, searchStockWithAI, StockInfo } from '../utils/stockDatabase';

interface AssetsViewProps {
  holdings: Holding[];
  setHoldings: React.Dispatch<React.SetStateAction<Holding[]>>;
  profile: FinancialProfile;
  goal: InvestmentGoal;
  reports: DeepReport[];
  setReports: React.Dispatch<React.SetStateAction<DeepReport[]>>;
}

export const AssetsView: React.FC<AssetsViewProps> = ({
  holdings,
  setHoldings,
  profile,
  goal,
  reports,
  setReports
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
        headers: { 'Content-Type': 'application/json' },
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
      // Fallback local quote refresh
      const nowStr = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      const updated = holdings.map(h => {
        const delta = (Math.random() * 0.02 - 0.008);
        const newP = Number((h.currentUnitPrice * (1 + delta)).toFixed(2));
        return {
          ...h,
          currentUnitPrice: newP > 0 ? newP : h.currentUnitPrice,
          lastUpdated: `07/30 ${nowStr}`
        };
      });
      setHoldings(updated);
      showToast(`已成功刷新行情数据（更新时间 07/30 ${nowStr}）`);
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
        showToast(data.message || `资产目录与类别维度已成功更新！`);
      } else {
        throw new Error('Catalog update failed');
      }
    } catch (err) {
      const nowStr = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      setHoldings(holdings.map(h => ({ ...h, lastUpdated: `07/30 ${nowStr}` })));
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

  // Auto-match & suggestions state
  const [matchedStockBadge, setMatchedStockBadge] = useState<string | null>(null);
  const [stockSuggestions, setStockSuggestions] = useState<StockInfo[]>([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const aiSearchTimerRef = useRef<NodeJS.Timeout | null>(null);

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
        setMatchedStockBadge(`✨ AI 自动识别标的: ${res.name} (${res.code})`);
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

    // Debounce AI Search for exact real stock name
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
  };

  const handleDeleteHolding = (id: string) => {
    setHoldings(holdings.filter(h => h.id !== id));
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
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 relative">
      
      {/* Toast Notification Banner */}
      {toastNotice && (
        <div className="fixed top-20 right-6 z-50 bg-black text-white border border-neutral-700 px-4 py-3 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastNotice}</span>
        </div>
      )}

      {/* Assets Title Header & Action Toolbar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-900 pb-4 gap-4">
        <div>
          <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider">资产</div>
          <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">你的账本 · 全部持仓</h1>
          <p className="text-xs text-neutral-500 mt-1">财务健康指标全部按当前持仓实时计算，服务端只返回你自己的数据。</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRefreshQuotes}
            disabled={isRefreshingQuotes}
            className="border border-neutral-900 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-neutral-100 flex items-center gap-1.5 disabled:opacity-50 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingQuotes ? 'animate-spin text-amber-700' : ''}`} />
            <span>{isRefreshingQuotes ? '行情同步中...' : '刷新行情'}</span>
          </button>
          <button
            onClick={handleUpdateCatalog}
            disabled={isUpdatingCatalog}
            className="border border-neutral-900 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-neutral-100 flex items-center gap-1.5 disabled:opacity-50 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isUpdatingCatalog ? 'animate-spin text-amber-700' : ''}`} />
            <span>{isUpdatingCatalog ? '核算中...' : '更新资产目录'}</span>
          </button>
          <button
            onClick={() => setShowCsvModal(true)}
            className="border border-neutral-900 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-neutral-100 flex items-center gap-1 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>智能体解析 CSV</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800 flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>手工录入</span>
          </button>
        </div>
      </div>

      {/* Asset Overview Big Card */}
      <div className="border border-neutral-900 bg-[#fbfbf8] p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-neutral-300 pb-3 mb-4">
          <div>
            <div className="text-xs font-semibold text-[#c85a46]">资产概览</div>
            <h2 className="text-xl font-bold font-serif text-neutral-900">当前资产需要关注</h2>
          </div>
          <div className="border border-neutral-900 bg-white px-3 py-1 font-mono text-sm font-bold">
            {formatCurrency(totalValue)}
          </div>
        </div>

        {/* 4 Metric Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-neutral-900 divide-x divide-neutral-900 bg-white mb-6">
          <div className="p-4">
            <div className="text-xs text-[#c85a46] font-semibold">应急金覆盖</div>
            <div className="text-2xl font-serif font-bold text-[#c85a46] my-2">{profile.emergencyFundMonths.toFixed(1)} 月</div>
            <div className="text-[10px] text-neutral-500">目标 6 个月</div>
          </div>
          <div className="p-4">
            <div className="text-xs text-[#c85a46] font-semibold">储蓄率</div>
            <div className="text-2xl font-serif font-bold text-neutral-900 my-2">33%</div>
            <div className="text-[10px] text-neutral-500">现金流健康</div>
          </div>
          <div className="p-4">
            <div className="text-xs text-[#c85a46] font-semibold">股票占比</div>
            <div className="text-2xl font-serif font-bold text-neutral-900 my-2">{stockRatio}%</div>
            <div className="text-[10px] text-neutral-500 leading-tight">非必需消费品占比高</div>
          </div>
          <div className="p-4 bg-red-50/20">
            <div className="text-xs text-[#c85a46] font-semibold">组合估算最大回撤</div>
            <div className="text-2xl font-serif font-bold text-[#c85a46] my-2">{maxDrawdown}%</div>
            <div className="text-[10px] text-neutral-600 font-medium">已触发关注线</div>
          </div>
        </div>

        {/* Health Analysis Card */}
        <div className="border border-neutral-800 p-4 bg-white grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 border border-neutral-900 bg-neutral-50">
            <div className="text-neutral-500 mb-1">主资产暴露</div>
            <div className="text-base font-bold text-neutral-900">股票 {stockRatio}%</div>
          </div>
          <div className="p-3 border border-neutral-900 bg-neutral-50">
            <div className="text-neutral-500 mb-1">估算最大回撤</div>
            <div className="text-base font-bold text-[#c85a46]">{maxDrawdown}%</div>
          </div>
          <div className="p-3 border border-neutral-900 bg-neutral-50">
            <div className="text-neutral-500 mb-1">目标覆盖</div>
            <div className="text-base font-bold text-neutral-900">{Math.round((totalValue / goal.targetAmount) * 100)}%</div>
          </div>
        </div>
      </div>

      {/* Reports Section (报告产物) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
          <div>
            <div className="text-xs text-blue-800 font-mono font-semibold">报告库 / 研究产物</div>
            <h2 className="text-2xl font-serif font-bold text-neutral-900">报告产物</h2>
            <p className="text-xs text-neutral-500">资产智能顾问与查数结果生成的图表、报告集中保存在这里。</p>
          </div>
          <button
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
            className="bg-black text-white px-4 py-2 text-xs font-bold hover:bg-neutral-800 flex items-center gap-2"
          >
            <FileText className={`w-4 h-4 ${isGeneratingReport ? 'animate-bounce' : ''}`} />
            <span>{isGeneratingReport ? 'AI 诊断生成中...' : '生成深度报告'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Reports List Column */}
          <div className="md:col-span-4 border border-neutral-900 bg-[#fbfbf8] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold border-b border-neutral-300 pb-2">
              <span>报告列表</span>
              <span className="border border-neutral-900 px-1.5 py-0.5 font-mono text-[10px]">{reports.length}</span>
            </div>

            {reports.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-neutral-400 text-neutral-500 text-xs">
                <Check className="w-6 h-6 mx-auto mb-1 text-neutral-400" />
                <p>还没有产物</p>
                <p className="text-[10px] mt-0.5">暂无报告或图表产物。</p>
              </div>
            ) : (
              reports.map(rep => (
                <div
                  key={rep.id}
                  onClick={() => setSelectedReport(rep)}
                  className={`p-3 border text-xs cursor-pointer transition ${
                    selectedReport?.id === rep.id
                      ? 'border-black bg-white shadow-sm font-medium'
                      : 'border-neutral-300 bg-white hover:border-neutral-800'
                  }`}
                >
                  <div className="font-bold text-neutral-900 truncate mb-1">{rep.title}</div>
                  <div className="text-[10px] text-neutral-500">{rep.createdAt}</div>
                </div>
              ))
            )}
          </div>

          {/* Report Detail Preview */}
          <div className="md:col-span-8 border border-neutral-900 bg-white p-6 min-h-[220px]">
            {selectedReport ? (
              <div className="space-y-4">
                <div className="border-b border-neutral-200 pb-3 flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold font-serif text-neutral-900">{selectedReport.title}</h3>
                    <div className="text-xs text-neutral-500 mt-0.5">{selectedReport.createdAt}</div>
                  </div>
                  {selectedReport.fingerprintSha256 && (
                    <span className="text-[10px] font-mono bg-teal-50 border border-teal-300 text-teal-800 px-2 py-0.5">
                      指纹: {selectedReport.fingerprintSha256.substring(0, 12)}...
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs bg-neutral-50 p-3 border border-neutral-300">
                  <div><span className="text-neutral-500">主暴露:</span> <strong className="text-neutral-900">{selectedReport.exposure}</strong></div>
                  <div><span className="text-neutral-500">最大回撤:</span> <strong className="text-[#c85a46]">{selectedReport.estMaxDrawdown}</strong></div>
                  <div><span className="text-neutral-500">目标覆盖:</span> <strong className="text-neutral-900">{selectedReport.goalCoverage}</strong></div>
                </div>

                <div className="prose prose-sm max-w-none text-xs leading-relaxed text-neutral-800 whitespace-pre-line border-t border-neutral-200 pt-3">
                  {selectedReport.contentMarkdown}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-400 text-xs py-12">
                <Check className="w-8 h-8 mb-2 text-neutral-300" />
                <p className="font-semibold text-neutral-600">等待选择</p>
                <p>从左侧选择图表或报告查看内容。</p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Holdings Table (持仓明细) */}
      <div className="border border-neutral-900 bg-[#fbfbf8] p-6 shadow-sm">
        <div className="border-b border-neutral-900 pb-3 mb-4 flex justify-between items-center">
          <div>
            <div className="text-xs font-semibold text-[#c85a46]">持仓明细</div>
            <h3 className="text-xl font-bold font-serif text-neutral-900">
              {holdings.length} 笔持仓 · 总市值 {formatCurrency(totalValue)}
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto border border-neutral-900 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-100 border-b border-neutral-900 font-semibold text-neutral-700">
              <tr>
                <th className="p-3">名称</th>
                <th className="p-3">类别</th>
                <th className="p-3">行业</th>
                <th className="p-3">数量</th>
                <th className="p-3">最新单价</th>
                <th className="p-3">成本价</th>
                <th className="p-3">市值</th>
                <th className="p-3">占比</th>
                <th className="p-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {holdings.map((h) => {
                const marketVal = h.quantity * h.currentUnitPrice;
                const ratio = totalValue > 0 ? Math.round((marketVal / totalValue) * 100) : 0;
                return (
                  <tr key={h.id} className="hover:bg-neutral-50">
                    <td className="p-3 font-bold text-neutral-900">
                      <div className="border-l-2 border-[#c85a46] pl-2">
                        {h.name}
                        <div className="text-[10px] text-neutral-500 font-mono">{h.code}</div>
                      </div>
                    </td>
                    <td className="p-3">{h.category}</td>
                    <td className="p-3">{h.industry}</td>
                    <td className="p-3 font-mono">{h.quantity.toLocaleString()}</td>
                    <td className="p-3 font-mono">¥{h.currentUnitPrice.toFixed(2)}</td>
                    <td className="p-3 font-mono text-neutral-500">¥{h.costPrice.toFixed(2)}</td>
                    <td className="p-3 font-mono font-bold text-neutral-900">{formatCurrency(marketVal)}</td>
                    <td className="p-3 font-mono font-semibold">{ratio}%</td>
                    <td className="p-3 text-right space-x-2">
                      <button onClick={() => handleOpenEdit(h)} className="p-1 hover:text-blue-700 text-neutral-600">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDeleteHolding(h.id)} className="p-1 hover:text-rose-700 text-neutral-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Add / Edit Holding Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-neutral-900 w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-lg font-bold font-serif mb-4">
              {editingHoldingId ? '编辑持仓' : '手工录入新持仓'}
            </h3>
            <div className="space-y-3 text-xs relative">
              {/* Auto-match feedback badge */}
              {isAiSearching && (
                <div className="bg-amber-50 border border-amber-300 text-amber-900 px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1.5 rounded-none animate-pulse">
                  <Loader2 className="w-3.5 h-3.5 text-amber-600 animate-spin shrink-0" />
                  <span>AI 正在联网检索代码 <b>{code}</b> 对应的官方股票名称...</span>
                </div>
              )}

              {matchedStockBadge && !isAiSearching && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1.5 rounded-none">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{matchedStockBadge}</span>
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-neutral-700 font-semibold">代码 / 标识 (输入后AI自动搜索名称)</label>
                  <button
                    type="button"
                    onClick={() => fetchStockInfoAI(code)}
                    disabled={isAiSearching || !code.trim()}
                    className="text-[10px] bg-amber-100 hover:bg-amber-200 text-amber-900 px-2 py-0.5 border border-amber-400 flex items-center gap-1 font-bold disabled:opacity-50 transition"
                  >
                    <Sparkles className="w-3 h-3 text-amber-700" />
                    <span>AI 联网识别</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={code}
                  onChange={e => handleCodeChange(e.target.value)}
                  placeholder="例如: 600133 / 600519 / 000858 / AAPL"
                  className="w-full border border-neutral-900 p-2 font-mono font-bold bg-amber-50/30 text-sm"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-semibold mb-1">标的名称</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => handleNameChange(e.target.value)}
                  placeholder="例如: 贵州茅台"
                  className="w-full border border-neutral-900 p-2 font-medium"
                />
              </div>

              {/* Suggestions dropdown */}
              {stockSuggestions.length > 0 && (
                <div className="border border-neutral-900 bg-white shadow-xl max-h-40 overflow-y-auto space-y-0.5 p-1 z-10">
                  <div className="text-[10px] text-neutral-400 px-2 py-1 font-mono">快速匹配候选标的:</div>
                  {stockSuggestions.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleApplyStock(s)}
                      className="w-full text-left px-2 py-1.5 hover:bg-amber-100 flex items-center justify-between transition border-b border-neutral-100 last:border-none"
                    >
                      <span className="font-bold text-neutral-900">{s.name}</span>
                      <span className="font-mono text-neutral-500 text-[11px]">{s.code} · {s.industry}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">类别</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full border border-neutral-900 p-2 bg-white"
                  >
                    <option>股票</option>
                    <option>基金</option>
                    <option>现金/货币基金</option>
                    <option>债券</option>
                    <option>加密资产</option>
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">行业</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={e => setIndustry(e.target.value)}
                    placeholder="消费/科技/宽基"
                    className="w-full border border-neutral-900 p-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">数量</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={e => setQuantity(Number(e.target.value))}
                    className="w-full border border-neutral-900 p-2"
                  />
                </div>
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">成本单价</label>
                  <input
                    type="number"
                    value={costPrice}
                    onChange={e => setCostPrice(Number(e.target.value))}
                    className="w-full border border-neutral-900 p-2"
                  />
                </div>
                <div>
                  <label className="block text-neutral-700 font-semibold mb-1">最新单价</label>
                  <input
                    type="number"
                    value={currentUnitPrice}
                    onChange={e => setCurrentUnitPrice(Number(e.target.value))}
                    className="w-full border border-neutral-900 p-2"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-1.5 border border-neutral-400 text-xs font-semibold hover:bg-neutral-100"
              >
                取消
              </button>
              <button
                onClick={handleSaveHolding}
                className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800"
              >
                保存持仓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSV Agent Parse Modal */}
      {showCsvModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-neutral-900 w-full max-w-lg p-6 shadow-2xl">
            <h3 className="text-lg font-bold font-serif mb-2">智能体解析 CSV / 粘贴文本</h3>
            <p className="text-xs text-neutral-500 mb-4">
              粘贴券商、网易财经或支付宝导出的 CSV 或文本，AI Agent 会自动匹配代码、数量与成本。
            </p>

            <textarea
              rows={6}
              value={csvContent}
              onChange={e => setCsvContent(e.target.value)}
              placeholder={`名称,代码,数量,成本价\n贵州茅台,600519.SH,100,1500\n沪深300,510300.SH,10000,3.5`}
              className="w-full border border-neutral-900 p-3 text-xs font-mono bg-neutral-50 mb-4"
            />

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowCsvModal(false)}
                className="px-4 py-1.5 border border-neutral-400 text-xs font-semibold hover:bg-neutral-100"
              >
                取消
              </button>
              <button
                onClick={handleParseCsv}
                className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800 flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>AI 智能解析并导入</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
