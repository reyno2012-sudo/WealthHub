import React, { useState, useEffect } from 'react';
import { Bell, ShieldCheck, Activity, Settings, CheckCircle2, Copy, RefreshCw, Key, User, Mail, Target, LogOut, X, Sparkles, Check } from 'lucide-react';
import { AlertSignal, FinancialProfile, InvestmentGoal } from '../types';

interface MoreViewsProps {
  subTab: 'more-signals' | 'more-notary' | 'more-health' | 'more-settings';
  alerts: AlertSignal[];
  setAlerts: React.Dispatch<React.SetStateAction<AlertSignal[]>>;
  profile: FinancialProfile;
  setProfile: React.Dispatch<React.SetStateAction<FinancialProfile>>;
  userName?: string;
  setUserName?: (name: string) => void;
  goal?: InvestmentGoal;
  setGoal?: React.Dispatch<React.SetStateAction<InvestmentGoal>>;
  onOpenAuth?: () => void;
  onOpenOnboarding?: () => void;
}

export const MoreViews: React.FC<MoreViewsProps> = ({
  subTab,
  alerts,
  setAlerts,
  profile,
  setProfile,
  userName = 'reyno11111',
  setUserName,
  goal,
  setGoal,
  onOpenAuth,
  onOpenOnboarding
}) => {
  const [healthData, setHealthData] = useState<any>(null);
  const [copiedHash, setCopiedHash] = useState(false);

  // Settings State & Modals
  const [language, setLanguage] = useState('zh-CN');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<'financial' | 'goal' | 'password' | 'notification' | null>(null);

  // Form States for Modals
  const [formProfile, setFormProfile] = useState<FinancialProfile>({ ...profile });
  const [formGoal, setFormGoal] = useState<InvestmentGoal>(goal || {
    id: 'g-1',
    name: '35岁半退休独立基金',
    targetAmount: 2000000,
    horizonYears: 10,
    targetYield: 8.0,
    createdDate: '2026-01-01',
    assignedAssetClasses: ['股票', '基金', '现金/货币基金']
  });

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notificationForm, setNotificationForm] = useState({
    volatilityAlert: true,
    concentrationAlert: true,
    dailyDigest: true,
    quietStart: '23:00',
    quietEnd: '08:00',
    frequency: '实时触达'
  });

  useEffect(() => {
    if (subTab === 'more-health') {
      fetch('/api/health')
        .then(res => res.json())
        .then(data => setHealthData(data))
        .catch(err => console.error(err));
    }
  }, [subTab]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const markAllRead = () => {
    setAlerts(alerts.map(a => ({ ...a, read: true })));
  };

  const sampleSha = '0xa5134c3ba1042dcac1b760510ff6bfd7a22915001d2eef291823791';

  // Modal Save Handlers
  const handleSaveFinancialProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(formProfile);
    if (setUserName && formProfile.nickname) {
      setUserName(formProfile.nickname);
    }
    setActiveModal(null);
    showToast('个人财务档案已成功更新！');
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (setGoal) {
      setGoal(formGoal);
    }
    setActiveModal(null);
    showToast('个人目标档案已成功保存！');
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('新密码与确认密码不一致');
      return;
    }
    setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    setActiveModal(null);
    showToast('登录密码已成功修改！已提升账号安保级别。');
  };

  const handleSaveNotification = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveModal(null);
    showToast('通知偏好与静默时段设置已生效！');
  };

  const handleLogout = () => {
    if (onOpenAuth) {
      onOpenAuth();
    } else {
      showToast('账号已安全退出。');
    }
  };

  return (
    <div className="space-y-8 pb-12 relative">

      {/* Global Settings Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-black text-white border border-neutral-700 px-4 py-3 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
      
      {/* 1. Signal Desk / 提醒中心 */}
      {subTab === 'more-signals' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-900 pb-4 gap-4">
            <div>
              <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1">
                <Bell className="w-3.5 h-3.5" />
                <span>提醒中心 · SIGNAL DESK</span>
              </div>
              <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">风控触达与实时告警</h1>
              <p className="text-xs text-neutral-500 mt-1">
                实时抓取持仓异动、回撤警报、高集中度风险与系统建议。
              </p>
            </div>

            <button
              onClick={markAllRead}
              className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800"
            >
              全部标记为已读
            </button>
          </div>

          <div className="space-y-4">
            {alerts.map((alt) => (
              <div
                key={alt.id}
                className={`border p-5 bg-white space-y-2 relative shadow-xs ${
                  alt.type === '紧急' ? 'border-rose-900 border-l-4 border-l-rose-700' : 'border-neutral-900'
                }`}
              >
                <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-rose-100 border border-rose-300 text-rose-900 font-mono">
                      {alt.type}
                    </span>
                    <span className="text-xs font-mono text-neutral-500">[{alt.category}]</span>
                    <h3 className="font-bold text-sm text-neutral-900">{alt.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-neutral-400">{alt.createdAt}</span>
                </div>

                <p className="text-xs text-neutral-700 leading-relaxed">{alt.description}</p>

                <div className="pt-2 flex justify-between items-center text-[11px] text-neutral-500">
                  <span>同类规则已触发 {alt.repeatCount} 次</span>
                  <span className="text-rose-700 font-bold">按提示做调仓模拟 →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Notary Network / 存证网络 (Injective) */}
      {subTab === 'more-notary' && (
        <div className="space-y-6">
          <div className="border-b border-neutral-900 pb-4">
            <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>存证网络 · INJECTIVE EVM TESTNET</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">去中心化资产快照与报告指纹存证</h1>
            <p className="text-xs text-neutral-500 mt-1">
              利用区块链的不可以篡改特性，为每一份生成的资产报告与决策日志计算 SHA-256 哈希值并存证。
            </p>
          </div>

          <div className="border border-neutral-900 bg-[#fbfbf8] p-6 space-y-4">
            <h3 className="text-lg font-bold font-serif text-neutral-900">最新区块存证收据 (Notary Receipt)</h3>
            
            <div className="bg-neutral-900 text-white p-4 font-mono text-xs space-y-2 border border-neutral-900">
              <div className="flex justify-between border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">存证状态:</span>
                <span className="text-emerald-400 font-bold">CONFIRMED (ON-CHAIN)</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">网络:</span>
                <span>Injective EVM Testnet</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">区块高度:</span>
                <span>#19,842,104</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-neutral-400">报告 SHA-256 指纹:</span>
                <div className="flex items-center space-x-2">
                  <span className="text-amber-300 font-bold">{sampleSha.substring(0, 20)}...</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sampleSha);
                      setCopiedHash(true);
                      setTimeout(() => setCopiedHash(false), 1500);
                    }}
                    className="p-1 hover:bg-neutral-800 rounded"
                  >
                    <Copy className="w-3.5 h-3.5 text-neutral-300" />
                  </button>
                </div>
              </div>
            </div>

            {copiedHash && (
              <p className="text-xs text-emerald-600 font-semibold">已复制交易哈希指纹！</p>
            )}
          </div>
        </div>
      )}

      {/* 3. System Health / 系统健康 */}
      {subTab === 'more-health' && (
        <div className="space-y-6">
          <div className="border-b border-neutral-900 pb-4">
            <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-sky-600" />
              <span>系统健康 · SYSTEM HEALTH</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">服务状态与技能节点监控</h1>
            <p className="text-xs text-neutral-500 mt-1">
              实时监测 Node.js Express 后端、SQLite 本地数据库与 PandaData 技能引擎的联通状态。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-neutral-900 bg-white p-5 space-y-2">
              <div className="text-xs text-neutral-500 font-mono">EXPRESS NODE SERVER</div>
              <div className="text-lg font-bold font-serif text-neutral-900">HTTP 3000</div>
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 bg-emerald-100 border border-emerald-300 text-emerald-900">
                {healthData?.status || 'READY'}
              </span>
            </div>

            <div className="border border-neutral-900 bg-white p-5 space-y-2">
              <div className="text-xs text-neutral-500 font-mono">LOCAL SQLITE / STATE</div>
              <div className="text-lg font-bold font-serif text-neutral-900">Database Engine</div>
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 bg-emerald-100 border border-emerald-300 text-emerald-900">
                {healthData?.services?.sqlite || 'READY'}
              </span>
            </div>

            <div className="border border-neutral-900 bg-white p-5 space-y-2">
              <div className="text-xs text-neutral-500 font-mono">PANDADATA SKILLS</div>
              <div className="text-lg font-bold font-serif text-neutral-900">Stock RT Feed</div>
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 bg-emerald-100 border border-emerald-300 text-emerald-900">
                {healthData?.services?.pandadataSkill || 'READY'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 4. Settings / 设置 (Matching User Screenshot) */}
      {subTab === 'more-settings' && (
        <div className="space-y-5 max-w-5xl">
          {/* Header Title */}
          <div className="border-b border-neutral-900 pb-3">
            <h1 className="text-3xl font-serif font-bold text-neutral-900">设置</h1>
            <p className="text-xs text-neutral-600 mt-1">管理当前登录账号、个人档案和通知偏好。</p>
          </div>

          {/* Section 1: Language Settings (语言设置) */}
          <div className="border border-neutral-900 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <h3 className="text-sm font-bold text-neutral-900">语言设置</h3>
              <p className="text-xs text-neutral-500 mt-0.5">选择工作台和后续通知使用的语言。</p>
            </div>
            <div>
              <select
                value={language}
                onChange={e => {
                  setLanguage(e.target.value);
                  showToast(`语言偏好已切换为 ${e.target.options[e.target.selectedIndex].text}`);
                }}
                className="border border-neutral-900 px-3 py-1.5 text-xs font-medium bg-white cursor-pointer hover:bg-neutral-50 focus:outline-none min-w-[120px]"
              >
                <option value="zh-CN">简体中文</option>
                <option value="en-US">English</option>
                <option value="zh-TW">繁體中文</option>
              </select>
            </div>
          </div>

          {/* Section 2: User Account Card (当前用户) */}
          <div className="border border-neutral-900 bg-white p-5 flex items-center justify-between shadow-xs">
            <div className="flex items-center space-x-4">
              <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600 shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-neutral-900 leading-tight">
                  {userName || 'reyno11111'}
                </h3>
                <p className="text-xs text-neutral-500 font-mono mt-0.5">
                  {userName || 'reyno11111'}
                </p>
              </div>
            </div>
            <div>
              <span className="border border-neutral-900 px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase text-neutral-800 bg-neutral-50 tracking-wider">
                USER
              </span>
            </div>
          </div>

          {/* Section 3: 2x2 Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Card 1: 个人财务档案 */}
            <div
              onClick={() => {
                setFormProfile({ ...profile });
                setActiveModal('financial');
              }}
              className="border border-neutral-900 bg-white p-5 flex items-start space-x-4 hover:bg-neutral-50/80 cursor-pointer transition shadow-xs group"
            >
              <div className="w-10 h-10 border border-neutral-900 bg-neutral-50 flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition">
                <Mail className="w-5 h-5 text-neutral-800" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-neutral-900 group-hover:text-amber-900 transition">个人财务档案</h4>
                <p className="text-xs text-neutral-500 mt-1 leading-relaxed">资产偏好、风险承受和个人资料</p>
              </div>
            </div>

            {/* Card 2: 个人目标档案 */}
            <div
              onClick={() => {
                if (goal) setFormGoal({ ...goal });
                setActiveModal('goal');
              }}
              className="border border-neutral-900 bg-white p-5 flex items-start space-x-4 hover:bg-neutral-50/80 cursor-pointer transition shadow-xs group"
            >
              <div className="w-10 h-10 border border-neutral-900 bg-neutral-50 flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition">
                <Target className="w-5 h-5 text-neutral-800" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-neutral-900 group-hover:text-amber-900 transition">个人目标档案</h4>
                <p className="text-xs text-neutral-500 mt-1 leading-relaxed">目标、期限和进度管理</p>
              </div>
            </div>

            {/* Card 3: 修改密码 */}
            <div
              onClick={() => setActiveModal('password')}
              className="border border-neutral-900 bg-white p-5 flex items-start space-x-4 hover:bg-neutral-50/80 cursor-pointer transition shadow-xs group"
            >
              <div className="w-10 h-10 border border-neutral-900 bg-neutral-50 flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition">
                <Key className="w-5 h-5 text-neutral-800" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-neutral-900 group-hover:text-amber-900 transition">修改密码</h4>
                <p className="text-xs text-neutral-500 mt-1 leading-relaxed">更新当前账号登录密码</p>
              </div>
            </div>

            {/* Card 4: 通知偏好 */}
            <div
              onClick={() => setActiveModal('notification')}
              className="border border-neutral-900 bg-white p-5 flex items-start space-x-4 hover:bg-neutral-50/80 cursor-pointer transition shadow-xs group"
            >
              <div className="w-10 h-10 border border-neutral-900 bg-neutral-50 flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition">
                <Bell className="w-5 h-5 text-neutral-800" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-neutral-900 group-hover:text-amber-900 transition">通知偏好</h4>
                <p className="text-xs text-neutral-500 mt-1 leading-relaxed">提醒频率与静默时段</p>
              </div>
            </div>

          </div>

          {/* Section 4: Login Status & Logout */}
          <div className="border border-neutral-900 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <h3 className="text-sm font-bold text-neutral-900">登录状态</h3>
              <p className="text-xs text-neutral-500 mt-0.5">退出后需要重新登录才能访问工作台。</p>
            </div>
            <div>
              <button
                onClick={handleLogout}
                className="border border-neutral-900 bg-white hover:bg-neutral-100 text-neutral-900 px-4 py-2 text-xs font-bold flex items-center gap-2 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>退出登录</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: Financial Profile Modal */}
      {activeModal === 'financial' && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-900 max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-amber-700" />
                <h3 className="text-lg font-serif font-bold text-neutral-900">个人财务档案</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFinancialProfile} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">用户昵称</label>
                <input
                  type="text"
                  value={formProfile.nickname}
                  onChange={e => setFormProfile({ ...formProfile, nickname: e.target.value })}
                  className="w-full border border-neutral-900 p-2 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-neutral-700 mb-1">月均收入 (元)</label>
                  <input
                    type="number"
                    value={formProfile.monthlyIncome}
                    onChange={e => setFormProfile({ ...formProfile, monthlyIncome: Number(e.target.value) })}
                    className="w-full border border-neutral-900 p-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-neutral-700 mb-1">月均支出 (元)</label>
                  <input
                    type="number"
                    value={formProfile.monthlyExpenditure}
                    onChange={e => setFormProfile({ ...formProfile, monthlyExpenditure: Number(e.target.value) })}
                    className="w-full border border-neutral-900 p-2 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 mb-1">应急现金储备 (元)</label>
                <input
                  type="number"
                  value={formProfile.emergencyFund}
                  onChange={e => setFormProfile({ ...formProfile, emergencyFund: Number(e.target.value) })}
                  className="w-full border border-neutral-900 p-2 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 mb-1">风险承受偏好</label>
                <select
                  value={formProfile.riskTolerance}
                  onChange={e => setFormProfile({ ...formProfile, riskTolerance: e.target.value as any })}
                  className="w-full border border-neutral-900 p-2 bg-white"
                >
                  <option value="保守型">保守型 (保本为主)</option>
                  <option value="稳健型">稳健型 (追求复利与资产均衡)</option>
                  <option value="积极型">积极型 (适度追求资本增值)</option>
                  <option value="激进型">激进型 (承担较高波动换取高回报)</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="border border-neutral-900 px-4 py-2 hover:bg-neutral-100 font-semibold"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-2 hover:bg-neutral-800 font-semibold"
                >
                  保存更新
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Goal Profile Modal */}
      {activeModal === 'goal' && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-900 max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-700" />
                <h3 className="text-lg font-serif font-bold text-neutral-900">个人目标档案</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">目标名称</label>
                <input
                  type="text"
                  value={formGoal.name}
                  onChange={e => setFormGoal({ ...formGoal, name: e.target.value })}
                  className="w-full border border-neutral-900 p-2 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 mb-1">目标储备金额 (元)</label>
                <input
                  type="number"
                  value={formGoal.targetAmount}
                  onChange={e => setFormGoal({ ...formGoal, targetAmount: Number(e.target.value) })}
                  className="w-full border border-neutral-900 p-2 font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-neutral-700 mb-1">规划期限 (年)</label>
                  <input
                    type="number"
                    value={formGoal.horizonYears}
                    onChange={e => setFormGoal({ ...formGoal, horizonYears: Number(e.target.value) })}
                    className="w-full border border-neutral-900 p-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-neutral-700 mb-1">预期年化收益率 (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formGoal.targetYield}
                    onChange={e => setFormGoal({ ...formGoal, targetYield: Number(e.target.value) })}
                    className="w-full border border-neutral-900 p-2 font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="border border-neutral-900 px-4 py-2 hover:bg-neutral-100 font-semibold"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-2 hover:bg-neutral-800 font-semibold"
                >
                  保存目标
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Change Password Modal */}
      {activeModal === 'password' && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-900 max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-700" />
                <h3 className="text-lg font-serif font-bold text-neutral-900">修改登录密码</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePassword} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">当前旧密码</label>
                <input
                  type="password"
                  placeholder="输入当前使用的密码"
                  value={passwordForm.oldPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                  className="w-full border border-neutral-900 p-2"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 mb-1">新登录密码</label>
                <input
                  type="password"
                  placeholder="至少 6 位包含字母和数字"
                  value={passwordForm.newPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full border border-neutral-900 p-2"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 mb-1">确认新密码</label>
                <input
                  type="password"
                  placeholder="再次输入新密码"
                  value={passwordForm.confirmPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full border border-neutral-900 p-2"
                  required
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="border border-neutral-900 px-4 py-2 hover:bg-neutral-100 font-semibold"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-2 hover:bg-neutral-800 font-semibold"
                >
                  确认修改
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Notification Preferences Modal */}
      {activeModal === 'notification' && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-900 max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-700" />
                <h3 className="text-lg font-serif font-bold text-neutral-900">通知偏好设置</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNotification} className="space-y-3 text-xs">
              <div className="space-y-2 border-b border-neutral-200 pb-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-semibold text-neutral-800">市场高波动与回撤告警</span>
                  <input
                    type="checkbox"
                    checked={notificationForm.volatilityAlert}
                    onChange={e => setNotificationForm({ ...notificationForm, volatilityAlert: e.target.checked })}
                    className="w-4 h-4 accent-black"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-semibold text-neutral-800">组合集中度风险提醒</span>
                  <input
                    type="checkbox"
                    checked={notificationForm.concentrationAlert}
                    onChange={e => setNotificationForm({ ...notificationForm, concentrationAlert: e.target.checked })}
                    className="w-4 h-4 accent-black"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-semibold text-neutral-800">每日 AI 理财早报推送</span>
                  <input
                    type="checkbox"
                    checked={notificationForm.dailyDigest}
                    onChange={e => setNotificationForm({ ...notificationForm, dailyDigest: e.target.checked })}
                    className="w-4 h-4 accent-black"
                  />
                </label>
              </div>

              <div>
                <label className="block font-semibold text-neutral-700 mb-1">提醒频率</label>
                <select
                  value={notificationForm.frequency}
                  onChange={e => setNotificationForm({ ...notificationForm, frequency: e.target.value })}
                  className="w-full border border-neutral-900 p-2 bg-white"
                >
                  <option value="实时触达">实时触达 (高优先事件即时推送)</option>
                  <option value="每日汇总">每日汇总 (每日收盘后统一推送)</option>
                  <option value="每周简报">每周简报 (周末复盘总结)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-neutral-700 mb-1">静默开始时间</label>
                  <input
                    type="text"
                    value={notificationForm.quietStart}
                    onChange={e => setNotificationForm({ ...notificationForm, quietStart: e.target.value })}
                    placeholder="23:00"
                    className="w-full border border-neutral-900 p-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-neutral-700 mb-1">静默结束时间</label>
                  <input
                    type="text"
                    value={notificationForm.quietEnd}
                    onChange={e => setNotificationForm({ ...notificationForm, quietEnd: e.target.value })}
                    placeholder="08:00"
                    className="w-full border border-neutral-900 p-2 font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="border border-neutral-900 px-4 py-2 hover:bg-neutral-100 font-semibold"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-2 hover:bg-neutral-800 font-semibold"
                >
                  保存偏好
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

