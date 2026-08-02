import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, ChevronRight, ChevronLeft, Check, Plus, Trash2, Search, Award, AlertTriangle, TrendingUp, Sparkles, PieChart, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { FinancialProfile, InvestmentGoal, Holding } from '../types';
import { RISK_QUESTIONS } from '../data/mockInitialData';
import { lookupStockByCode, searchStockSuggestions, searchStockWithAI, StockInfo } from '../utils/stockDatabase';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: FinancialProfile;
  goal: InvestmentGoal;
  holdings: Holding[];
  onComplete: (newProfile: FinancialProfile, newGoal: InvestmentGoal, newHoldings: Holding[]) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  profile,
  goal,
  holdings,
  onComplete
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  // Form states - initialize blank for registration & diagnosis
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [formProfile, setFormProfile] = useState<FinancialProfile>({
    nickname: profile.nickname || '',
    age: 0,
    familyStatus: '',
    emergencyFundMonths: 0,
    monthlyIncome: 0,
    monthlyEssentialExpenses: 0,
    debtBalance: 0,
    plannedInvestmentAmount: 0,
    riskToleranceLevel: '平衡型',
    score: 0
  });
  const [formGoal, setFormGoal] = useState<InvestmentGoal>({
    name: '',
    targetAmount: 0,
    currentAmount: 0,
    targetDate: '',
    priority: '最高优先级',
    preferredDirection: '宽基指数'
  });
  const [formHoldings, setFormHoldings] = useState<Holding[]>([]);

  // Reset all inputs to blank whenever onboarding modal opens for registration or diagnosis
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setCurrentQuestionIndex(0);
      setAnswers({});
      setFormProfile({
        nickname: profile.nickname || '',
        age: 0,
        familyStatus: '',
        emergencyFundMonths: 0,
        monthlyIncome: 0,
        monthlyEssentialExpenses: 0,
        debtBalance: 0,
        plannedInvestmentAmount: 0,
        riskToleranceLevel: '平衡型',
        score: 0
      });
      setFormGoal({
        name: '',
        targetAmount: 0,
        currentAmount: 0,
        targetDate: '',
        priority: '最高优先级',
        preferredDirection: '宽基指数'
      });
      setFormHoldings([]);
    }
  }, [isOpen]);

  // Holding search temp
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const totalQuestions = RISK_QUESTIONS.length;
  const currentQuestion = RISK_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (questionId: number, score: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: score }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Step 1 done -> Step 2
      setCurrentStep(2);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const addHoldingRow = (stockItem?: StockInfo) => {
    const query = stockItem ? stockItem.code : searchQuery;
    const match = stockItem || lookupStockByCode(query);

    const newH: Holding = {
      id: `h-user-${Date.now()}`,
      name: match && !match.name.startsWith('沪市股票') && !match.name.startsWith('深市股票') ? match.name : (searchQuery || '新标的'),
      code: match ? match.code : (searchQuery ? searchQuery.toUpperCase() : '600000.SH'),
      category: match ? match.category : '股票',
      industry: match ? match.industry : '综合',
      quantity: 1000,
      currentUnitPrice: match?.defaultPrice || 10.0,
      costPrice: match?.defaultPrice || 10.0,
      lastUpdated: '07/30 12:00'
    };
    setFormHoldings(prev => [...prev, newH]);

    if (!stockItem && searchQuery && searchQuery.trim().length >= 2) {
      searchStockWithAI(searchQuery).then(aiStock => {
        if (aiStock) {
          setFormHoldings(prev => prev.map(item => item.id === newH.id ? {
            ...item,
            name: aiStock.name,
            code: aiStock.code || item.code,
            category: aiStock.category,
            industry: aiStock.industry,
            costPrice: aiStock.defaultPrice || item.costPrice,
            currentUnitPrice: aiStock.defaultPrice || item.currentUnitPrice
          } : item));
        }
      });
    }

    setSearchQuery('');
  };

  const removeHolding = (id: string) => {
    setFormHoldings(formHoldings.filter(h => h.id !== id));
  };

  // Compute Diagnosis & Investment Competency Level
  const totalScore = (Object.values(answers) as number[]).reduce((a, b) => a + b, 0);

  let riskLevel: FinancialProfile['riskToleranceLevel'] = '平衡型';
  if (totalScore > 50) riskLevel = '积极型';
  else if (totalScore < 30) riskLevel = '保守型';
  else if (totalScore >= 30 && totalScore <= 40) riskLevel = '稳健型';

  // Investor Competency Level
  let levelTitle = 'Level 2 · 进阶实战者';
  let levelTag = '探索期';
  let levelDesc = '具备基础交易认知，能独立选择股票与基金，但对组合集中度与回撤防线的精细化控制仍需强化。';
  let healthScore = 78;

  if (totalScore < 30) {
    levelTitle = 'Level 1 · 理财小白/新手';
    levelTag = '觉醒期';
    levelDesc = '理财意识刚觉醒，经验与知识储备较浅。重点在于保护本金安全、建立应急金防线，避免高杠杆与追涨杀跌。';
    healthScore = 65;
  } else if (totalScore >= 30 && totalScore <= 45) {
    levelTitle = 'Level 2 · 进阶实战者';
    levelTag = '探索期';
    levelDesc = '了解基础理财产品与市场波动，能独立交易，但组合单点集中度较高，需培养定投纪律与资产均衡配置。';
    healthScore = 76;
  } else if (totalScore >= 46 && totalScore <= 58) {
    levelTitle = 'Level 3 · 结构配置家';
    levelTag = '成熟期';
    levelDesc = '具备成熟的股债配置与现金流规划视角，能理性面对 20% 以上的短期回撤，需重点关注宏观黑天鹅防线。';
    healthScore = 88;
  } else {
    levelTitle = 'Level 4 · 资深策略攻手';
    levelTag = '精熟期';
    levelDesc = '投资交易框架完善，风险心理防线坚固，熟练掌握多策略与量化分支模拟，追求风险调整后的最高性价比。';
    healthScore = 94;
  }

  // Financial calculations
  const monthlySurplus = formProfile.monthlyIncome - formProfile.monthlyEssentialExpenses;
  const surplusRate = formProfile.monthlyIncome > 0 ? (monthlySurplus / formProfile.monthlyIncome) * 100 : 0;
  const totalHoldingsValue = formHoldings.reduce((s, h) => s + h.quantity * h.currentUnitPrice, 0);

  // Generate dynamic recommendation bullets
  const recommendations: { type: 'alert' | 'success' | 'tip'; title: string; desc: string }[] = [];

  // Emergency fund check
  if (formProfile.emergencyFundMonths < 6) {
    recommendations.push({
      type: 'alert',
      title: '防线预警：应急流动金偏低',
      desc: `当前应急金仅可支撑 ${formProfile.emergencyFundMonths} 个月必要开支（建议保持 6 个月以上）。建议先优先补齐现金储备，避免行情下跌时被迫卖出股票。`
    });
  } else {
    recommendations.push({
      type: 'success',
      title: '防线达标：应急金储备扎实',
      desc: `应急资金可覆盖 ${formProfile.emergencyFundMonths} 个月开支，防线坚固，可放心理性执行中长期投资计划。`
    });
  }

  // Surplus capacity check
  if (surplusRate < 20) {
    recommendations.push({
      type: 'alert',
      title: '现金流提示：月度结余率偏低',
      desc: `当前结余率为 ${surplusRate.toFixed(1)}%，余裕有限。建议控制单次定投金额，避免因突发开支打断投资计划。`
    });
  } else {
    recommendations.push({
      type: 'tip',
      title: '结余建议：开启自动定投机制',
      desc: `月结余约 ¥${monthlySurplus.toLocaleString()} (结余率 ${surplusRate.toFixed(0)}%)，建议将其中 30%-50% 设置为月度自动定投。`
    });
  }

  // Holdings concentration check
  let maxHoldingWeight = 0;
  let maxHoldingName = '';
  formHoldings.forEach(h => {
    const val = h.quantity * h.currentUnitPrice;
    const weight = totalHoldingsValue > 0 ? (val / totalHoldingsValue) * 100 : 0;
    if (weight > maxHoldingWeight) {
      maxHoldingWeight = weight;
      maxHoldingName = h.name;
    }
  });

  if (maxHoldingWeight > 40) {
    recommendations.push({
      type: 'alert',
      title: '组合风险：单一持仓集中度较高',
      desc: `标的【${maxHoldingName}】占当前总持仓比重达 ${maxHoldingWeight.toFixed(1)}%。建议利用新入资金逐步增配 ${formGoal.preferredDirection} 等低相关标的降低单点风险。`
    });
  } else {
    recommendations.push({
      type: 'success',
      title: '组合防线：持仓配置较为均衡',
      desc: `单一标的最大占比为 ${maxHoldingWeight.toFixed(1)}%，符合分散化防线规范。`
    });
  }

  const handleFinish = () => {
    const updatedProfile = {
      ...formProfile,
      score: totalScore,
      riskToleranceLevel: riskLevel
    };
    onComplete(updatedProfile, formGoal, formHoldings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#fcfcf9] border-2 border-neutral-900 w-full max-w-2xl shadow-2xl overflow-hidden my-6">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-neutral-800 bg-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-neutral-900 font-serif">用户注册与专属理财建档</h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  填写风险画像与资产信息，系统将精准评估你的<b>投资理财水平</b>并输出定制化诊断报告。
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-neutral-100 rounded text-neutral-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Progress */}
          <div className="mt-5 flex items-center justify-between text-xs font-semibold text-neutral-700">
            {[
              { num: 1, label: '风险测评' },
              { num: 2, label: '财务档案' },
              { num: 3, label: '投资目标' },
              { num: 4, label: '当前组合' },
              { num: 5, label: '水平诊断' }
            ].map(s => {
              const isActive = currentStep === s.num;
              const isPassed = currentStep > s.num;
              return (
                <div key={s.num} className="flex items-center space-x-1 sm:space-x-2">
                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs border ${
                      isPassed
                        ? 'bg-amber-800 text-white border-amber-800'
                        : isActive
                        ? 'bg-amber-100 text-amber-900 border-amber-800 font-bold'
                        : 'bg-neutral-100 text-neutral-400 border-neutral-300'
                    }`}
                  >
                    {isPassed ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </div>
                  <span className={`text-[11px] sm:text-xs ${isActive ? 'text-neutral-900 font-bold' : 'text-neutral-500'}`}>
                    {s.label}
                  </span>
                  {s.num < 5 && <div className="w-4 sm:w-6 h-[1px] bg-neutral-300 mx-0.5 hidden sm:block" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6 max-h-[62vh] overflow-y-auto">
          
          {/* STEP 1: Risk Assessment Questionnaire */}
          {currentStep === 1 && currentQuestion && (
            <div>
              <div className="flex items-center justify-between mb-2 text-xs text-neutral-500 uppercase tracking-wider font-mono">
                <span>STEP 1 / 5 · 风险偏好与投资经验评估</span>
                <span>问题 {currentQuestionIndex + 1}/{totalQuestions}</span>
              </div>

              <div className="bg-white border border-neutral-900 p-5 rounded-none space-y-4 shadow-sm">
                <h3 className="text-base font-bold text-neutral-900">
                  {currentQuestion.question}
                </h3>
                {currentQuestion.description && (
                  <p className="text-xs text-neutral-500">{currentQuestion.description}</p>
                )}

                <div className="space-y-2 pt-2">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = answers[currentQuestion.id] === opt.score;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(currentQuestion.id, opt.score)}
                        className={`w-full text-left p-3 text-sm border rounded-none flex items-center justify-between transition ${
                          isSelected
                            ? 'border-amber-700 bg-amber-50/70 text-amber-950 font-medium'
                            : 'border-neutral-300 bg-neutral-50/50 hover:bg-white text-neutral-800'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-amber-700 bg-amber-700' : 'border-neutral-400'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Financial Profile */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="text-xs text-neutral-500 font-mono uppercase">
                STEP 2 / 5 · 个人与家庭财务档案
              </div>
              <p className="text-xs text-neutral-500">填写真实收支与防线数据，用于评估现金流稳定性。</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">称呼 / 账号 *</label>
                  <input
                    type="text"
                    value={formProfile.nickname}
                    onChange={e => setFormProfile({ ...formProfile, nickname: e.target.value })}
                    placeholder="例如: 张三 / my_account"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">年龄</label>
                  <input
                    type="number"
                    value={formProfile.age || ''}
                    onChange={e => setFormProfile({ ...formProfile, age: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 30"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">家庭责任 / 状况</label>
                  <input
                    type="text"
                    value={formProfile.familyStatus}
                    onChange={e => setFormProfile({ ...formProfile, familyStatus: e.target.value })}
                    placeholder="例如: 单身 / 已婚，有房贷"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">应急金可覆盖月数 *</label>
                  <input
                    type="number"
                    value={formProfile.emergencyFundMonths || ''}
                    onChange={e => setFormProfile({ ...formProfile, emergencyFundMonths: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 6"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">月度收入 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.monthlyIncome || ''}
                    onChange={e => setFormProfile({ ...formProfile, monthlyIncome: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 20000"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">月度必要支出 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.monthlyEssentialExpenses || ''}
                    onChange={e => setFormProfile({ ...formProfile, monthlyEssentialExpenses: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 10000"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">负债余额 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.debtBalance || ''}
                    onChange={e => setFormProfile({ ...formProfile, debtBalance: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 0"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">计划追加投资金额 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.plannedInvestmentAmount || ''}
                    onChange={e => setFormProfile({ ...formProfile, plannedInvestmentAmount: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 50000"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Investment Goal */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="text-xs text-neutral-500 font-mono uppercase">
                STEP 3 / 5 · 核心理财目标设定
              </div>
              <div className="bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                设定明确的资金用途与目标期限，帮你在市场剧烈波动时保持定力。
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">目标名称 *</label>
                  <input
                    type="text"
                    value={formGoal.name}
                    onChange={e => setFormGoal({ ...formGoal, name: e.target.value })}
                    placeholder="如: 退休养老资金 / 购房储备金"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">目标金额 (元) *</label>
                  <input
                    type="number"
                    value={formGoal.targetAmount || ''}
                    onChange={e => setFormGoal({ ...formGoal, targetAmount: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 500000"
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">期望达成日期 *</label>
                  <input
                    type="date"
                    value={formGoal.targetDate}
                    onChange={e => setFormGoal({ ...formGoal, targetDate: e.target.value })}
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">目标优先级 *</label>
                  <select
                    value={formGoal.priority}
                    onChange={e => setFormGoal({ ...formGoal, priority: e.target.value as any })}
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  >
                    <option>最高优先级</option>
                    <option>高优先级</option>
                    <option>中等</option>
                    <option>低</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">更偏好的投资方向 *</label>
                  <select
                    value={formGoal.preferredDirection}
                    onChange={e => setFormGoal({ ...formGoal, preferredDirection: e.target.value as any })}
                    className="w-full border border-neutral-900 p-2 text-sm bg-white"
                  >
                    <option>宽基指数</option>
                    <option>高股息/红利</option>
                    <option>科技成长</option>
                    <option>稳健债基</option>
                    <option>全球配置</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Holdings Entry */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="text-xs text-neutral-500 font-mono uppercase">
                STEP 4 / 5 · 录入当前资产组合
              </div>
              <p className="text-xs text-neutral-500">输入你当前持有的股票或基金，系统将自动分析集中度与分散效果。</p>

              <div className="space-y-2 relative">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="输入代码或名称 (例如 600519 / 000858 / 510300)"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full border border-neutral-900 pl-9 pr-3 py-1.5 text-sm bg-amber-50/20 font-medium"
                    />
                  </div>
                  <button
                    onClick={() => addHoldingRow()}
                    className="bg-black text-white text-xs px-3 py-1.5 hover:bg-neutral-800 flex items-center gap-1 font-bold"
                  >
                    <Plus className="w-4 h-4" />
                    <span>添加持仓</span>
                  </button>
                </div>

                {/* Autocomplete suggestions for step 4 */}
                {searchQuery.trim().length > 0 && (
                  <div className="border border-neutral-900 bg-white shadow-xl max-h-48 overflow-y-auto p-1 space-y-0.5 z-20 absolute left-0 right-0 top-10">
                    <div className="text-[10px] text-neutral-400 px-2 py-1 font-mono">点击直接选择并自动填充信息:</div>
                    {searchStockSuggestions(searchQuery).map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          addHoldingRow(s);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-amber-100 flex items-center justify-between transition border-b border-neutral-100 last:border-none text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-neutral-900">{s.name}</span>
                          <span className="text-[10px] bg-amber-200 text-amber-900 px-1 py-0.2 font-mono">{s.category}</span>
                        </div>
                        <span className="font-mono text-neutral-500 text-xs">{s.code} · {s.industry}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {formHoldings.length === 0 && (
                  <div className="border border-dashed border-neutral-300 p-6 text-center text-xs text-neutral-500 bg-neutral-50/50 space-y-1">
                    <PieChart className="w-8 h-8 mx-auto text-neutral-300 mb-1" />
                    <p className="font-semibold text-neutral-700">暂无持仓数据（全新空白状态）</p>
                    <p className="text-[11px] text-neutral-400">请在上方搜索框输入股票/基金/加密资产代码或名称（如 600519、NVDA、BTC），或直接点击【进入下一步】。</p>
                  </div>
                )}
                {formHoldings.map((h, i) => (
                  <div key={h.id} className="border border-neutral-800 p-3 bg-white space-y-2 shadow-xs">
                    <div className="flex justify-between items-center border-b border-neutral-200 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs bg-black text-white px-1.5 py-0.5 font-mono">#{i + 1}</span>
                        <span className="font-bold text-sm text-neutral-900">{h.name}</span>
                        <span className="font-mono text-xs text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.5">{h.code}</span>
                      </div>
                      <button onClick={() => removeHolding(h.id)} className="text-rose-600 hover:text-rose-800 p-1 flex items-center gap-1 text-xs">
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>删除</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1">
                      <div>
                        <label className="text-neutral-500 block text-[10px]">股票代码 (AI自动识别标的名称)</label>
                        <input
                          type="text"
                          value={h.code}
                          onChange={e => {
                            const newCode = e.target.value;
                            const match = lookupStockByCode(newCode);
                            const updated = [...formHoldings];
                            updated[i].code = newCode;
                            if (match && !match.name.startsWith('沪市股票') && !match.name.startsWith('深市股票')) {
                              updated[i].name = match.name;
                              updated[i].category = match.category;
                              updated[i].industry = match.industry;
                              if (match.defaultPrice) {
                                updated[i].costPrice = match.defaultPrice;
                                updated[i].currentUnitPrice = match.defaultPrice;
                              }
                            }
                            setFormHoldings(updated);

                            // Asynchronously query AI for exact stock name
                            if (newCode.trim().length >= 2) {
                              searchStockWithAI(newCode).then(aiStock => {
                                if (aiStock) {
                                  setFormHoldings(prev => prev.map(item => item.id === h.id ? {
                                    ...item,
                                    name: aiStock.name,
                                    code: aiStock.code || newCode,
                                    category: aiStock.category,
                                    industry: aiStock.industry,
                                    costPrice: aiStock.defaultPrice || item.costPrice,
                                    currentUnitPrice: aiStock.defaultPrice || item.currentUnitPrice
                                  } : item));
                                }
                              });
                            }
                          }}
                          className="w-full border border-neutral-300 p-1 bg-amber-50/50 font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-neutral-500 block text-[10px]">标的名称</label>
                        <input
                          type="text"
                          value={h.name}
                          onChange={e => {
                            const newName = e.target.value;
                            const match = lookupStockByCode(newName);
                            const updated = [...formHoldings];
                            updated[i].name = newName;
                            if (match) {
                              updated[i].code = match.code;
                              updated[i].category = match.category;
                              updated[i].industry = match.industry;
                              if (match.defaultPrice) {
                                updated[i].costPrice = match.defaultPrice;
                                updated[i].currentUnitPrice = match.defaultPrice;
                              }
                            }
                            setFormHoldings(updated);
                          }}
                          className="w-full border border-neutral-300 p-1 bg-neutral-50 font-medium"
                        />
                      </div>
                      <div>
                        <label className="text-neutral-500 block text-[10px]">持有数量</label>
                        <input
                          type="number"
                          value={h.quantity}
                          onChange={e => {
                            const updated = [...formHoldings];
                            updated[i].quantity = Number(e.target.value);
                            setFormHoldings(updated);
                          }}
                          className="w-full border border-neutral-300 p-1 bg-neutral-50"
                        />
                      </div>
                      <div>
                        <label className="text-neutral-500 block text-[10px]">单价 (元)</label>
                        <input
                          type="number"
                          value={h.costPrice}
                          onChange={e => {
                            const updated = [...formHoldings];
                            updated[i].costPrice = Number(e.target.value);
                            updated[i].currentUnitPrice = Number(e.target.value);
                            setFormHoldings(updated);
                          }}
                          className="w-full border border-neutral-300 p-1 bg-neutral-50"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Diagnostic Evaluation & Investment Level Report */}
          {currentStep === 5 && (
            <div className="space-y-5">
              <div className="text-xs text-neutral-500 font-mono uppercase flex items-center justify-between">
                <span>STEP 5 / 5 · 系统判断与理财水平诊断报告</span>
                <span className="text-amber-600 font-bold">WEALTHOS DIAGNOSTIC</span>
              </div>

              {/* Main Level Card */}
              <div className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-amber-950 text-white p-5 border-2 border-amber-600/40 shadow-lg space-y-4">
                <div className="flex items-start justify-between border-b border-amber-500/20 pb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold px-2 py-0.5 border border-amber-500/30">
                        {levelTag}
                      </span>
                      <span className="text-xs text-neutral-300">得分: {totalScore} / 70</span>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-amber-400 mt-1 flex items-center gap-2">
                      <Award className="w-6 h-6 text-amber-400" />
                      <span>{levelTitle}</span>
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-neutral-400 uppercase">风险偏好画像</p>
                    <p className="text-base font-bold text-white mt-0.5">{riskLevel}</p>
                  </div>
                </div>

                <p className="text-xs text-neutral-200 leading-relaxed">
                  {levelDesc}
                </p>

                {/* Health Metric Bars */}
                <div className="grid grid-cols-3 gap-3 pt-2 text-xs border-t border-amber-500/20">
                  <div className="bg-white/5 p-2.5 border border-white/10">
                    <span className="text-[10px] text-neutral-400 block">应急防线储备</span>
                    <span className={`font-mono font-bold ${formProfile.emergencyFundMonths >= 6 ? 'text-emerald-400' : 'text-amber-300'}`}>
                      {formProfile.emergencyFundMonths} 个月覆盖
                    </span>
                  </div>
                  <div className="bg-white/5 p-2.5 border border-white/10">
                    <span className="text-[10px] text-neutral-400 block">月度储蓄结余率</span>
                    <span className="font-mono font-bold text-amber-300">
                      {surplusRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="bg-white/5 p-2.5 border border-white/10">
                    <span className="text-[10px] text-neutral-400 block">持仓总市值</span>
                    <span className="font-mono font-bold text-white">
                      ¥{totalHoldingsValue.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* System Tailored Advice List */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>系统调优判断与行动建议</span>
                </h3>

                <div className="space-y-2 text-xs">
                  {recommendations.map((rec, i) => (
                    <div
                      key={i}
                      className={`p-3 border flex items-start space-x-3 ${
                        rec.type === 'alert'
                          ? 'bg-rose-50/80 border-rose-200 text-rose-950'
                          : rec.type === 'success'
                          ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50/80 border-amber-200 text-amber-950'
                      }`}
                    >
                      {rec.type === 'alert' ? (
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      ) : rec.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-bold">{rec.title}</p>
                        <p className="mt-0.5 opacity-90 leading-relaxed">{rec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-neutral-100 border border-neutral-300 p-3 text-[11px] text-neutral-600 leading-relaxed">
                💡 诊断结果已录入系统档案，可以在<b>【AI 智能顾问】</b>页面随时结合最新的市场变动，生成实时的调仓防线指引。
              </div>

            </div>
          )}

        </div>

        {/* Footer controls */}
        <div className="p-4 bg-neutral-100 border-t border-neutral-800 flex items-center justify-between">
          <button
            onClick={handlePrevQuestion}
            disabled={currentStep === 1 && currentQuestionIndex === 0}
            className="px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-200 border border-neutral-300 disabled:opacity-40 flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一步</span>
          </button>

          {currentStep < 5 ? (
            <button
              onClick={() => {
                if (currentStep === 1) handleNextQuestion();
                else setCurrentStep(prev => prev + 1);
              }}
              className="bg-black text-white px-5 py-2 text-xs font-semibold hover:bg-neutral-800 flex items-center gap-1"
            >
              <span>下一题 / 进入下一步</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-2 text-xs font-bold hover:from-amber-700 hover:to-amber-800 flex items-center gap-1.5 shadow-md"
            >
              <Check className="w-4 h-4" />
              <span>确认建档与诊断建议 · 进入工作台</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
