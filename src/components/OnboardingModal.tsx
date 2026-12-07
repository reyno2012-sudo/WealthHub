import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, ChevronRight, ChevronLeft, Check, Plus, Trash2, Search, Award, AlertTriangle, TrendingUp, Sparkles, PieChart, CheckCircle2 } from 'lucide-react';
import { FinancialProfile, InvestmentGoal, Holding } from '../types';
import { RISK_QUESTIONS } from '../data/mockInitialData';
import { lookupStockByCode, searchStockSuggestions, searchStockWithAI, StockInfo } from '../utils/stockDatabase';
import { NeuRingGauge } from './NeuWidgets';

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
  }, [isOpen, profile.nickname]);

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
      lastUpdated: '刚刚'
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

  let levelTitle = 'Level 2 · 进阶实战者';
  let levelTag = '探索期';
  let levelDesc = '具备基础交易认知，能独立选择股票与基金，但对组合集中度与回撤防线的精细化控制仍需强化。';
  let healthScore = 78;

  if (totalScore < 30) {
    levelTitle = 'Level 1 · 理财新手';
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

  const monthlySurplus = formProfile.monthlyIncome - formProfile.monthlyEssentialExpenses;
  const surplusRate = formProfile.monthlyIncome > 0 ? (monthlySurplus / formProfile.monthlyIncome) * 100 : 0;
  const totalHoldingsValue = formHoldings.reduce((s, h) => s + h.quantity * h.currentUnitPrice, 0);

  const recommendations: { type: 'alert' | 'success' | 'tip'; title: string; desc: string }[] = [];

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
      desc: `月结余约 ¥${monthlySurplus.toLocaleString()}（结余率 ${surplusRate.toFixed(0)}%），建议将其中 30%-50% 设置为月度自动定投。`
    });
  }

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
      desc: `标的 ${maxHoldingName} 占当前总持仓比重达 ${maxHoldingWeight.toFixed(1)}%。建议利用新入资金逐步增配 ${formGoal.preferredDirection} 等低相关标的降低单点风险。`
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
    <div className="fixed inset-0 z-50 bg-[#2E3440]/35 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="neu-modal w-full max-w-2xl overflow-hidden my-6">
        
        {/* Modal Header */}
        <div className="p-6 pb-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl neu-card-sm flex items-center justify-center text-[#4F46E5] shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#2E3440]">用户注册与专属理财建档</h2>
                <p className="text-xs text-[#5A657A] mt-0.5">
                  填写风险画像与资产信息，精准评估你的投资理财水平并生成定制化诊断报告。
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 neu-icon-btn flex items-center justify-center shrink-0"
              aria-label="关闭弹窗"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Stepper Progress */}
          <div className="mt-6 flex items-center justify-between gap-1 text-xs font-semibold">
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
                <div key={s.num} className="flex items-center gap-1.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs tabular-nums transition ${
                      isPassed
                        ? 'bg-[#4F46E5] text-white shadow-[-2px_-2px_5px_#FFFFFF,2px_2px_6px_rgba(79,70,229,0.35)]'
                        : isActive
                        ? 'neu-btn-pressed text-[#4F46E5] font-bold rounded-full'
                        : 'neu-card-sm text-[#5A657A] rounded-full'
                    }`}
                  >
                    {isPassed ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </div>
                  <span className={`text-[11px] sm:text-xs whitespace-nowrap ${isActive ? 'text-[#4F46E5] font-bold' : 'text-[#5A657A]'}`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="neu-divider mx-6" />

        {/* Step Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          
          {/* STEP 1: Risk Assessment Questionnaire */}
          {currentStep === 1 && currentQuestion && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#5A657A]">
                <span>第 1 步 / 共 5 步 · 风险偏好与投资经验评估</span>
                <span className="font-mono font-semibold text-[#4F46E5] tabular-nums">
                  问题 {currentQuestionIndex + 1} / {totalQuestions}
                </span>
              </div>

              <div className="neu-inset p-5 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-[#2E3440]">
                    {currentQuestion.question}
                  </h3>
                  {currentQuestion.description && (
                    <p className="text-xs text-[#5A657A] mt-1">{currentQuestion.description}</p>
                  )}
                </div>

                <div className="space-y-2.5 pt-1">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = answers[currentQuestion.id] === opt.score;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(currentQuestion.id, opt.score)}
                        className={`w-full text-left px-4 py-3 text-sm flex items-center justify-between transition ${
                          isSelected
                            ? 'neu-btn-pressed font-semibold text-[#4F46E5]'
                            : 'neu-btn text-[#3B4252]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ml-3 ${
                            isSelected ? 'bg-[#4F46E5]' : 'neu-inset-sm'
                          }`}
                        >
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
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
              <div>
                <div className="text-xs text-[#4F46E5] font-semibold">第 2 步 / 共 5 步 · 个人与家庭财务档案</div>
                <p className="text-xs text-[#5A657A] mt-0.5">填写真实收支与防线数据，用于评估现金流稳定性。</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">称呼 / 账号 *</label>
                  <input
                    type="text"
                    value={formProfile.nickname}
                    onChange={e => setFormProfile({ ...formProfile, nickname: e.target.value })}
                    placeholder="例如: 张三 / my_account"
                    className="w-full neu-input px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">年龄</label>
                  <input
                    type="number"
                    value={formProfile.age || ''}
                    onChange={e => setFormProfile({ ...formProfile, age: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 30"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">家庭责任 / 状况</label>
                  <input
                    type="text"
                    value={formProfile.familyStatus}
                    onChange={e => setFormProfile({ ...formProfile, familyStatus: e.target.value })}
                    placeholder="例如: 单身 / 已婚，有房贷"
                    className="w-full neu-input px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">应急金可覆盖月数 *</label>
                  <input
                    type="number"
                    value={formProfile.emergencyFundMonths || ''}
                    onChange={e => setFormProfile({ ...formProfile, emergencyFundMonths: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 6"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">月度收入 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.monthlyIncome || ''}
                    onChange={e => setFormProfile({ ...formProfile, monthlyIncome: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 20000"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">月度必要支出 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.monthlyEssentialExpenses || ''}
                    onChange={e => setFormProfile({ ...formProfile, monthlyEssentialExpenses: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 10000"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">负债余额 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.debtBalance || ''}
                    onChange={e => setFormProfile({ ...formProfile, debtBalance: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 0"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">计划追加投资金额 (元) *</label>
                  <input
                    type="number"
                    value={formProfile.plannedInvestmentAmount || ''}
                    onChange={e => setFormProfile({ ...formProfile, plannedInvestmentAmount: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 50000"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Investment Goal */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="text-xs text-[#4F46E5] font-semibold">第 3 步 / 共 5 步 · 核心理财目标设定</div>
              <div className="neu-inset-sm p-3.5 text-xs text-[#5A657A]">
                设定明确的资金用途与目标期限，帮助你在市场剧烈波动时保持长期定力。
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">目标名称 *</label>
                  <input
                    type="text"
                    value={formGoal.name}
                    onChange={e => setFormGoal({ ...formGoal, name: e.target.value })}
                    placeholder="如: 退休养老资金 / 购房储备金"
                    className="w-full neu-input px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">目标金额 (元) *</label>
                  <input
                    type="number"
                    value={formGoal.targetAmount || ''}
                    onChange={e => setFormGoal({ ...formGoal, targetAmount: e.target.value === '' ? 0 : Number(e.target.value) })}
                    placeholder="如: 500000"
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">期望达成日期 *</label>
                  <input
                    type="date"
                    value={formGoal.targetDate}
                    onChange={e => setFormGoal({ ...formGoal, targetDate: e.target.value })}
                    className="w-full neu-input px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">目标优先级 *</label>
                  <select
                    value={formGoal.priority}
                    onChange={e => setFormGoal({ ...formGoal, priority: e.target.value as any })}
                    className="w-full neu-input px-3.5 py-2.5 text-sm cursor-pointer"
                  >
                    <option>最高优先级</option>
                    <option>高优先级</option>
                    <option>中等</option>
                    <option>低</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#3B4252] mb-1.5">更偏好的投资方向 *</label>
                  <select
                    value={formGoal.preferredDirection}
                    onChange={e => setFormGoal({ ...formGoal, preferredDirection: e.target.value as any })}
                    className="w-full neu-input px-3.5 py-2.5 text-sm cursor-pointer"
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
              <div>
                <div className="text-xs text-[#4F46E5] font-semibold">第 4 步 / 共 5 步 · 录入当前资产组合</div>
                <p className="text-xs text-[#5A657A] mt-0.5">输入你当前持有的股票、基金或加密资产，系统将自动分析集中度。</p>
              </div>

              <div className="space-y-2 relative">
                <div className="flex gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#5A657A]" />
                    <input
                      type="text"
                      placeholder="输入代码或名称 (如 600519 / NVDA / BTC)"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full neu-input pl-10 pr-3.5 py-2.5 text-sm font-medium"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => addHoldingRow()}
                    className="neu-btn-primary text-xs px-4 py-2.5 flex items-center gap-1.5 font-semibold whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>添加持仓</span>
                  </button>
                </div>

                {searchQuery.trim().length > 0 && (
                  <div className="neu-dropdown max-h-48 overflow-y-auto p-2 space-y-1 z-20 absolute left-0 right-0 top-12">
                    <div className="text-[11px] text-[#5A657A] px-2.5 py-1">点击选择并自动填充信息</div>
                    {searchStockSuggestions(searchQuery).map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => addHoldingRow(s)}
                        className="w-full text-left px-3 py-2 rounded-xl hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6] flex items-center justify-between transition text-xs cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#2E3440]">{s.name}</span>
                          <span className="text-[11px] text-[#4F46E5]">{s.category}</span>
                        </div>
                        <span className="font-mono text-[#5A657A]">{s.code} · {s.industry}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {formHoldings.length === 0 && (
                  <div className="neu-inset p-7 text-center text-xs text-[#5A657A] space-y-1.5">
                    <PieChart className="w-8 h-8 mx-auto text-[#5A657A]/60 mb-1" />
                    <p className="font-semibold text-[#2E3440]">暂无持仓数据（全新空白状态）</p>
                    <p className="text-[11px] text-[#5A657A]">可在上方搜索添加股票、基金或加密资产，或直接进入下一步。</p>
                  </div>
                )}
                {formHoldings.map((h, i) => (
                  <div key={h.id} className="neu-card-sm p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-[#4F46E5]">#{i + 1}</span>
                        <span className="font-bold text-sm text-[#2E3440]">{h.name}</span>
                        <span className="font-mono text-[#5A657A]">· {h.code}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeHolding(h.id)}
                        className="neu-btn px-2.5 py-1 text-rose-700 flex items-center gap-1 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>删除</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                      <div>
                        <label className="text-[#5A657A] block text-[11px] mb-1">股票代码 (AI 识别)</label>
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
                          className="w-full neu-input px-2.5 py-1.5 font-mono font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[#5A657A] block text-[11px] mb-1">标的名称</label>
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
                          className="w-full neu-input px-2.5 py-1.5 font-medium"
                        />
                      </div>
                      <div>
                        <label className="text-[#5A657A] block text-[11px] mb-1">持有数量</label>
                        <input
                          type="number"
                          value={h.quantity}
                          onChange={e => {
                            const updated = [...formHoldings];
                            updated[i].quantity = Number(e.target.value);
                            setFormHoldings(updated);
                          }}
                          className="w-full neu-input px-2.5 py-1.5 font-mono tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="text-[#5A657A] block text-[11px] mb-1">单价 (元)</label>
                        <input
                          type="number"
                          value={h.costPrice}
                          onChange={e => {
                            const updated = [...formHoldings];
                            updated[i].costPrice = Number(e.target.value);
                            updated[i].currentUnitPrice = Number(e.target.value);
                            setFormHoldings(updated);
                          }}
                          className="w-full neu-input px-2.5 py-1.5 font-mono tabular-nums"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Diagnostic Evaluation & Circular Ring Gauge */}
          {currentStep === 5 && (
            <div className="space-y-5">
              <div className="text-xs text-[#4F46E5] font-semibold">
                第 5 步 / 共 5 步 · 理财水平诊断报告
              </div>

              {/* Unified Light Neumorphic Diagnostic Summary Card with Circular Gauge */}
              <div className="neu-card p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <NeuRingGauge
                    percent={healthScore}
                    valueLabel={`${healthScore}`}
                    subLabel={`测评 ${totalScore}/70`}
                    size={140}
                    accentColor="#4F46E5"
                  />

                  <div className="flex-1 space-y-2 text-center sm:text-left">
                    <div className="text-xs text-[#5A657A]">
                      <span>{levelTag}</span>
                      <span className="mx-1.5">·</span>
                      <span>风险偏好：{riskLevel}</span>
                    </div>
                    <h2 className="text-xl font-bold text-[#2E3440] flex items-center justify-center sm:justify-start gap-2">
                      <Award className="w-5 h-5 text-[#4F46E5]" />
                      <span>{levelTitle}</span>
                    </h2>
                    <p className="text-xs text-[#5A657A] leading-relaxed">
                      {levelDesc}
                    </p>
                  </div>
                </div>

                {/* Recessed Metric Wells */}
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="neu-inset-sm p-3">
                    <span className="text-[11px] text-[#5A657A] block">应急防线储备</span>
                    <span className={`font-mono font-bold tabular-nums mt-1 block ${formProfile.emergencyFundMonths >= 6 ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {formProfile.emergencyFundMonths} 个月
                    </span>
                  </div>
                  <div className="neu-inset-sm p-3">
                    <span className="text-[11px] text-[#5A657A] block">月度储蓄结余率</span>
                    <span className="font-mono font-bold tabular-nums text-[#4F46E5] mt-1 block">
                      {surplusRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="neu-inset-sm p-3">
                    <span className="text-[11px] text-[#5A657A] block">持仓总市值</span>
                    <span className="font-mono font-bold tabular-nums text-[#2E3440] mt-1 block">
                      ¥{totalHoldingsValue.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* System Tailored Advice List */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-[#2E3440] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#4F46E5]" />
                  <span>系统调优判断与行动建议</span>
                </h3>

                <div className="space-y-2.5 text-xs">
                  {recommendations.map((rec, i) => (
                    <div key={i} className="neu-inset-sm p-3.5 flex items-start gap-3">
                      {rec.type === 'alert' ? (
                        <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      ) : rec.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-semibold text-[#2E3440]">{rec.title}</p>
                        <p className="mt-1 text-[#5A657A] leading-relaxed">{rec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        <div className="neu-divider mx-6" />

        {/* Footer controls */}
        <div className="p-5 px-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePrevQuestion}
            disabled={currentStep === 1 && currentQuestionIndex === 0}
            className="neu-btn px-4 py-2.5 text-xs font-semibold disabled:opacity-40 flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一步</span>
          </button>

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={() => {
                if (currentStep === 1) handleNextQuestion();
                else setCurrentStep(prev => prev + 1);
              }}
              className="neu-btn-primary px-5 py-2.5 text-xs font-semibold flex items-center gap-1"
            >
              <span>下一题 / 下一步</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="neu-btn-primary px-6 py-2.5 text-xs font-semibold flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>确认建档 · 进入工作台</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
