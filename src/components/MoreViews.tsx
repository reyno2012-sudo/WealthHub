import React, { useState, useEffect } from 'react';
import {
  Bell,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Copy,
  Key,
  User,
  Mail,
  Target,
  LogOut,
  X,
  Check
} from 'lucide-react';
import { AlertSignal, FinancialProfile, InvestmentGoal } from '../types';
import { buildHithinkHeaders } from '../utils/hithinkConfig';
import { HithinkConfigPanel } from './HithinkConfigPanel';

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
  onNavigateTab?: (tab: string) => void;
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
  onNavigateTab
}) => {
  const [healthData, setHealthData] = useState<{
    status?: string;
    services?: {
      sqlite?: string;
      pandadataSkill?: string;
      geminiApi?: string;
      hithinkApi?: string;
      hithinkBaseUrl?: string;
    };
  } | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);

  const [language, setLanguage] = useState('zh-CN');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<
    'financial' | 'goal' | 'password' | 'notification' | null
  >(null);

  const [formProfile, setFormProfile] = useState<FinancialProfile>({ ...profile });
  const [formGoal, setFormGoal] = useState<InvestmentGoal>(
    goal || {
      name: '35岁半退休独立基金',
      targetAmount: 2000000,
      currentAmount: 0,
      targetDate: '2035-01-01',
      priority: '最高优先级',
      preferredDirection: '宽基指数'
    }
  );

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
      fetch('/api/health', { headers: buildHithinkHeaders() })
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
    showToast('已将全部告警标记为已读');
  };

  const sampleSha = '0xa5134c3ba1042dcac1b760510ff6bfd7a22915001d2eef291823791';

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
      showToast('新密码与确认密码不一致，请重新输入');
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
    <div className="space-y-6 pb-12 relative">
      {/* Global Settings Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 neu-toast px-4 py-3 text-xs font-semibold text-[#2E3440] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Signal Desk / 提醒中心 */}
      {subTab === 'more-signals' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
            <div>
              <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5" />
                <span>提醒中心 · SIGNAL DESK</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
                风控触达与实时告警
              </h1>
              <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
                实时抓取持仓异动、回撤警报、高集中度风险与系统建议。
              </p>
            </div>

            <button
              onClick={markAllRead}
              className="neu-btn-primary px-4 py-2 text-xs cursor-pointer self-start md:self-auto"
            >
              全部标记为已读
            </button>
          </div>

          <div className="space-y-4">
            {alerts.map((alt) => (
              <div key={alt.id} className="neu-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#A3B1C6]/35">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs font-bold font-mono ${
                        alt.type === '紧急'
                          ? 'text-[#BE123C]'
                          : alt.type === '优先'
                          ? 'text-[#B45309]'
                          : 'text-[#4F46E5]'
                      }`}
                    >
                      {alt.type}
                    </span>
                    <span className="text-xs font-mono text-[#5A657A]">· {alt.category} ·</span>
                    <h3 className="font-bold text-sm text-[#2E3440]">{alt.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-[#5A657A] tabular-nums">
                    {alt.createdAt}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#3B4252] leading-relaxed">
                  {alt.description}
                </p>

                <div className="pt-2 flex justify-between items-center text-xs text-[#5A657A]">
                  <span className="font-mono tabular-nums">同类规则已触发 {alt.repeatCount} 次</span>
                  <span className="text-[#4F46E5] font-semibold">按提示做调仓模拟 →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Notary Network / 存证网络 (Injective) */}
      {subTab === 'more-notary' && (
        <div className="space-y-6">
          <div className="px-1">
            <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
              <span>存证网络 · INJECTIVE EVM TESTNET</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
              去中心化资产快照与报告指纹存证
            </h1>
            <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
              利用区块链不可篡改特性，为每一份生成的资产报告与决策日志计算 SHA-256 哈希值并存证。
            </p>
          </div>

          <section className="neu-card-lg p-6 md:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#2E3440]">最新区块存证收据 (Notary Receipt)</h3>
              <span className="text-xs font-mono font-bold text-[#15803D]">
                CONFIRMED · ON-CHAIN
              </span>
            </div>

            <div className="neu-inset p-5 font-mono text-xs space-y-3">
              <div className="flex justify-between items-center border-b border-[#A3B1C6]/30 pb-3">
                <span className="text-[#5A657A]">存证状态</span>
                <span className="text-[#15803D] font-bold">CONFIRMED (ON-CHAIN)</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#A3B1C6]/30 pb-3">
                <span className="text-[#5A657A]">网络</span>
                <span className="text-[#2E3440] font-semibold">Injective EVM Testnet</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#A3B1C6]/30 pb-3">
                <span className="text-[#5A657A]">区块高度</span>
                <span className="text-[#2E3440] font-semibold tabular-nums">#19,842,104</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[#5A657A]">报告 SHA-256 指纹</span>
                <div className="flex items-center gap-2.5">
                  <code className="text-[#4F46E5] font-bold">
                    {sampleSha.substring(0, 24)}...
                  </code>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(sampleSha).catch(() => {});
                      setCopiedHash(true);
                      setTimeout(() => setCopiedHash(false), 1800);
                    }}
                    className="neu-btn px-3 py-1.5 text-[11px] text-[#2E3440] flex items-center gap-1 cursor-pointer"
                  >
                    {copiedHash ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>复制哈希</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 3. System Health / 系统健康 */}
      {subTab === 'more-health' && (
        <div className="space-y-6">
          <div className="px-1">
            <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>系统健康 · SYSTEM HEALTH</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
              服务状态与技能节点监控
            </h1>
            <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
              实时监测 Node.js Express 后端、SQLite 本地数据库与 PandaData 技能引擎的联通状态。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="neu-card p-6 space-y-4">
              <div>
                <div className="text-[11px] text-[#5A657A] font-mono">EXPRESS NODE SERVER</div>
                <div className="text-xl font-bold text-[#2E3440] mt-1 font-mono tabular-nums">
                  HTTP 3000
                </div>
              </div>
              <div className="neu-inset-sm px-3.5 py-2.5 flex items-center justify-between text-xs font-mono">
                <span className="text-[#5A657A]">运行状态</span>
                <span className="font-bold text-[#15803D]">{healthData?.status || 'READY'}</span>
              </div>
            </div>

            <div className="neu-card p-6 space-y-4">
              <div>
                <div className="text-[11px] text-[#5A657A] font-mono">LOCAL SQLITE / STATE</div>
                <div className="text-xl font-bold text-[#2E3440] mt-1">Database Engine</div>
              </div>
              <div className="neu-inset-sm px-3.5 py-2.5 flex items-center justify-between text-xs font-mono">
                <span className="text-[#5A657A]">存储引擎</span>
                <span className="font-bold text-[#15803D]">
                  {healthData?.services?.sqlite || 'READY'}
                </span>
              </div>
            </div>

            <div className="neu-card p-6 space-y-4">
              <div>
                <div className="text-[11px] text-[#5A657A] font-mono">HITHINK FINANCIAL API</div>
                <div className="text-xl font-bold text-[#2E3440] mt-1">同花顺行情与快讯</div>
              </div>
              <div className="neu-inset-sm px-3.5 py-2.5 flex items-center justify-between text-xs font-mono">
                <span className="text-[#5A657A]">数据源状态</span>
                <span
                  className={`font-bold ${
                    healthData?.services?.hithinkApi === 'LIVE'
                      ? 'text-[#15803D]'
                      : 'text-[#B45309]'
                  }`}
                >
                  {healthData?.services?.hithinkApi === 'LIVE'
                    ? 'LIVE'
                    : healthData?.services?.hithinkApi === 'DAILY_LIMITED'
                    ? 'DAILY_LIMITED'
                    : healthData?.services?.hithinkApi === 'RATE_LIMITED'
                    ? 'RATE_LIMITED'
                    : 'FALLBACK_DEMO'}
                </span>
              </div>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('more-settings')}
                  className="neu-btn w-full py-2 text-xs font-semibold text-[#4F46E5] cursor-pointer"
                >
                  配置 / 测试同花顺 API Key →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. Settings / 设置 */}
      {subTab === 'more-settings' && (
        <div className="space-y-5 max-w-5xl">
          <div className="px-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] tracking-tight">设置</h1>
            <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
              管理当前登录账号、个人档案和通知偏好。
            </p>
          </div>

          {/* Section 1: Language Settings */}
          <div className="neu-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-[#2E3440]">语言设置</h3>
              <p className="text-xs text-[#5A657A] mt-0.5">选择工作台和后续通知使用的语言。</p>
            </div>
            <div>
              <select
                value={language}
                onChange={e => {
                  setLanguage(e.target.value);
                  showToast(`语言偏好已切换为 ${e.target.options[e.target.selectedIndex].text}`);
                }}
                className="neu-input px-3.5 py-2 text-xs font-medium cursor-pointer min-w-[140px]"
              >
                <option value="zh-CN">简体中文</option>
                <option value="en-US">English</option>
                <option value="zh-TW">繁體中文</option>
              </select>
            </div>
          </div>

          {/* Section 1b: Hithink Financial-API Data Source Configuration */}
          <HithinkConfigPanel onNotify={showToast} />

          {/* Section 2: User Account Card */}
          <div className="neu-card p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full neu-inset-sm flex items-center justify-center text-[#4F46E5] shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#2E3440] leading-tight">
                  {userName || 'reyno11111'}
                </h3>
                <p className="text-xs text-[#5A657A] font-mono mt-0.5">
                  {userName || 'reyno11111'}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold uppercase text-[#4F46E5] tracking-wider">
              USER
            </span>
          </div>

          {/* Section 3: 2x2 Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setFormProfile({ ...profile });
                setActiveModal('financial');
              }}
              className="neu-card p-5 flex items-start gap-4 text-left cursor-pointer hover:translate-y-[-1px] transition-transform"
            >
              <div className="w-10 h-10 rounded-[14px] neu-inset-sm flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#2E3440]">个人财务档案</h4>
                <p className="text-xs text-[#5A657A] mt-1 leading-relaxed">
                  资产偏好、风险承受和个人资料
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                if (goal) setFormGoal({ ...goal });
                setActiveModal('goal');
              }}
              className="neu-card p-5 flex items-start gap-4 text-left cursor-pointer hover:translate-y-[-1px] transition-transform"
            >
              <div className="w-10 h-10 rounded-[14px] neu-inset-sm flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#2E3440]">个人目标档案</h4>
                <p className="text-xs text-[#5A657A] mt-1 leading-relaxed">目标、期限和进度管理</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('password')}
              className="neu-card p-5 flex items-start gap-4 text-left cursor-pointer hover:translate-y-[-1px] transition-transform"
            >
              <div className="w-10 h-10 rounded-[14px] neu-inset-sm flex items-center justify-center shrink-0">
                <Key className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#2E3440]">修改密码</h4>
                <p className="text-xs text-[#5A657A] mt-1 leading-relaxed">更新当前账号登录密码</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('notification')}
              className="neu-card p-5 flex items-start gap-4 text-left cursor-pointer hover:translate-y-[-1px] transition-transform"
            >
              <div className="w-10 h-10 rounded-[14px] neu-inset-sm flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#2E3440]">通知偏好</h4>
                <p className="text-xs text-[#5A657A] mt-1 leading-relaxed">提醒频率与静默时段</p>
              </div>
            </button>
          </div>

          {/* Section 4: Login Status & Logout */}
          <div className="neu-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-[#2E3440]">登录状态</h3>
              <p className="text-xs text-[#5A657A] mt-0.5">
                退出后需要重新登录才能访问工作台。
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="neu-btn px-4 py-2 text-xs text-[#BE123C] font-semibold flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" />
              <span>退出登录</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL 1: Financial Profile Modal */}
      {activeModal === 'financial' && (
        <div className="fixed inset-0 bg-[#2E3440]/35 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="neu-modal max-w-md w-full p-6 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-[#A3B1C6]/35">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#4F46E5]" />
                <h3 className="text-lg font-bold text-[#2E3440]">个人财务档案</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="neu-icon-btn w-8 h-8 cursor-pointer"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveFinancialProfile} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">用户昵称</label>
                <input
                  type="text"
                  value={formProfile.nickname}
                  onChange={e => setFormProfile({ ...formProfile, nickname: e.target.value })}
                  className="neu-input w-full px-3.5 py-2.5 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#3B4252] mb-1.5">月均收入 (元)</label>
                  <input
                    type="number"
                    value={formProfile.monthlyIncome}
                    onChange={e =>
                      setFormProfile({ ...formProfile, monthlyIncome: Number(e.target.value) })
                    }
                    className="neu-input w-full px-3.5 py-2.5 font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#3B4252] mb-1.5">月均必要支出 (元)</label>
                  <input
                    type="number"
                    value={formProfile.monthlyEssentialExpenses}
                    onChange={e =>
                      setFormProfile({
                        ...formProfile,
                        monthlyEssentialExpenses: Number(e.target.value)
                      })
                    }
                    className="neu-input w-full px-3.5 py-2.5 font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">应急金覆盖 (月)</label>
                <input
                  type="number"
                  value={formProfile.emergencyFundMonths}
                  onChange={e =>
                    setFormProfile({
                      ...formProfile,
                      emergencyFundMonths: Number(e.target.value)
                    })
                  }
                  className="neu-input w-full px-3.5 py-2.5 font-mono tabular-nums"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">风险承受偏好</label>
                <select
                  value={formProfile.riskToleranceLevel}
                  onChange={e =>
                    setFormProfile({
                      ...formProfile,
                      riskToleranceLevel: e.target.value as FinancialProfile['riskToleranceLevel']
                    })
                  }
                  className="neu-input w-full px-3.5 py-2.5"
                >
                  <option value="保守型">保守型 (保本为主)</option>
                  <option value="稳健型">稳健型 (追求复利与资产均衡)</option>
                  <option value="平衡型">平衡型 (股债均衡配置)</option>
                  <option value="积极型">积极型 (适度追求资本增值)</option>
                  <option value="激进型">激进型 (承担较高波动换取高回报)</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[#A3B1C6]/30">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="neu-btn px-4 py-2 font-semibold cursor-pointer"
                >
                  取消
                </button>
                <button type="submit" className="neu-btn-primary px-5 py-2 cursor-pointer">
                  保存更新
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Goal Profile Modal */}
      {activeModal === 'goal' && (
        <div className="fixed inset-0 bg-[#2E3440]/35 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="neu-modal max-w-md w-full p-6 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-[#A3B1C6]/35">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#4F46E5]" />
                <h3 className="text-lg font-bold text-[#2E3440]">个人目标档案</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="neu-icon-btn w-8 h-8 cursor-pointer"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">目标名称</label>
                <input
                  type="text"
                  value={formGoal.name}
                  onChange={e => setFormGoal({ ...formGoal, name: e.target.value })}
                  className="neu-input w-full px-3.5 py-2.5 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">目标储备金额 (元)</label>
                <input
                  type="number"
                  value={formGoal.targetAmount}
                  onChange={e =>
                    setFormGoal({ ...formGoal, targetAmount: Number(e.target.value) })
                  }
                  className="neu-input w-full px-3.5 py-2.5 font-mono tabular-nums"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#3B4252] mb-1.5">目标达成日期</label>
                  <input
                    type="date"
                    value={formGoal.targetDate}
                    onChange={e => setFormGoal({ ...formGoal, targetDate: e.target.value })}
                    className="neu-input w-full px-3.5 py-2.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#3B4252] mb-1.5">优先级</label>
                  <select
                    value={formGoal.priority}
                    onChange={e =>
                      setFormGoal({
                        ...formGoal,
                        priority: e.target.value as InvestmentGoal['priority']
                      })
                    }
                    className="neu-input w-full px-3.5 py-2.5"
                  >
                    <option value="最高优先级">最高优先级</option>
                    <option value="高优先级">高优先级</option>
                    <option value="中等">中等</option>
                    <option value="低">低</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[#A3B1C6]/30">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="neu-btn px-4 py-2 font-semibold cursor-pointer"
                >
                  取消
                </button>
                <button type="submit" className="neu-btn-primary px-5 py-2 cursor-pointer">
                  保存目标
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Change Password Modal */}
      {activeModal === 'password' && (
        <div className="fixed inset-0 bg-[#2E3440]/35 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="neu-modal max-w-md w-full p-6 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-[#A3B1C6]/35">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-[#4F46E5]" />
                <h3 className="text-lg font-bold text-[#2E3440]">修改登录密码</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="neu-icon-btn w-8 h-8 cursor-pointer"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePassword} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">当前旧密码</label>
                <input
                  type="password"
                  placeholder="输入当前使用的密码"
                  value={passwordForm.oldPassword}
                  onChange={e =>
                    setPasswordForm({ ...passwordForm, oldPassword: e.target.value })
                  }
                  className="neu-input w-full px-3.5 py-2.5"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">新登录密码</label>
                <input
                  type="password"
                  placeholder="至少 6 位包含字母和数字"
                  value={passwordForm.newPassword}
                  onChange={e =>
                    setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                  }
                  className="neu-input w-full px-3.5 py-2.5"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">确认新密码</label>
                <input
                  type="password"
                  placeholder="再次输入新密码"
                  value={passwordForm.confirmPassword}
                  onChange={e =>
                    setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                  }
                  className="neu-input w-full px-3.5 py-2.5"
                  required
                />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[#A3B1C6]/30">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="neu-btn px-4 py-2 font-semibold cursor-pointer"
                >
                  取消
                </button>
                <button type="submit" className="neu-btn-primary px-5 py-2 cursor-pointer">
                  确认修改
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Notification Preferences Modal */}
      {activeModal === 'notification' && (
        <div className="fixed inset-0 bg-[#2E3440]/35 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="neu-modal max-w-md w-full p-6 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-[#A3B1C6]/35">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#4F46E5]" />
                <h3 className="text-lg font-bold text-[#2E3440]">通知偏好设置</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="neu-icon-btn w-8 h-8 cursor-pointer"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveNotification} className="space-y-4 text-xs">
              <div className="neu-inset-sm p-4 space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-semibold text-[#2E3440]">市场高波动与回撤告警</span>
                  <input
                    type="checkbox"
                    checked={notificationForm.volatilityAlert}
                    onChange={e =>
                      setNotificationForm({
                        ...notificationForm,
                        volatilityAlert: e.target.checked
                      })
                    }
                    className="w-4 h-4 accent-[#4F46E5]"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-semibold text-[#2E3440]">组合集中度风险提醒</span>
                  <input
                    type="checkbox"
                    checked={notificationForm.concentrationAlert}
                    onChange={e =>
                      setNotificationForm({
                        ...notificationForm,
                        concentrationAlert: e.target.checked
                      })
                    }
                    className="w-4 h-4 accent-[#4F46E5]"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-semibold text-[#2E3440]">每日 AI 理财早报推送</span>
                  <input
                    type="checkbox"
                    checked={notificationForm.dailyDigest}
                    onChange={e =>
                      setNotificationForm({
                        ...notificationForm,
                        dailyDigest: e.target.checked
                      })
                    }
                    className="w-4 h-4 accent-[#4F46E5]"
                  />
                </label>
              </div>

              <div>
                <label className="block font-semibold text-[#3B4252] mb-1.5">提醒频率</label>
                <select
                  value={notificationForm.frequency}
                  onChange={e =>
                    setNotificationForm({ ...notificationForm, frequency: e.target.value })
                  }
                  className="neu-input w-full px-3.5 py-2.5"
                >
                  <option value="实时触达">实时触达 (高优先事件即时推送)</option>
                  <option value="每日汇总">每日汇总 (每日收盘后统一推送)</option>
                  <option value="每周简报">每周简报 (周末复盘总结)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#3B4252] mb-1.5">静默开始时间</label>
                  <input
                    type="text"
                    value={notificationForm.quietStart}
                    onChange={e =>
                      setNotificationForm({ ...notificationForm, quietStart: e.target.value })
                    }
                    placeholder="23:00"
                    className="neu-input w-full px-3.5 py-2.5 font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#3B4252] mb-1.5">静默结束时间</label>
                  <input
                    type="text"
                    value={notificationForm.quietEnd}
                    onChange={e =>
                      setNotificationForm({ ...notificationForm, quietEnd: e.target.value })
                    }
                    placeholder="08:00"
                    className="neu-input w-full px-3.5 py-2.5 font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[#A3B1C6]/30">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="neu-btn px-4 py-2 font-semibold cursor-pointer"
                >
                  取消
                </button>
                <button type="submit" className="neu-btn-primary px-5 py-2 cursor-pointer">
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
