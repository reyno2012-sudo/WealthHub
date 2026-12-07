import React, { useState } from 'react';
import { Shield, User, Sparkles, ArrowRight, CheckCircle2, Swords, LineChart, FileSpreadsheet, KeyRound, UserPlus } from 'lucide-react';
import { WealthOSLogo } from './WealthOSLogo';
import { NeuRingGauge } from './NeuWidgets';

interface AuthScreenProps {
  onLoginSuccess: (username: string, isNewUser?: boolean, isDemoUser?: boolean) => void;
  userName: string;
  setUserName: (name: string) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLoginSuccess,
  userName,
  setUserName
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [accountName, setAccountName] = useState<string>(userName || 'reyno');
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountName.trim()) {
      setErrorMsg('请输入有效的账号昵称');
      return;
    }
    const finalName = accountName.trim();
    setUserName(finalName);
    if (rememberMe) {
      localStorage.setItem('wealthos_auth_user', finalName);
    }
    onLoginSuccess(finalName, false);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountName.trim()) {
      setErrorMsg('请设定注册账号昵称');
      return;
    }
    const finalName = accountName.trim();
    setUserName(finalName);
    if (rememberMe) {
      localStorage.setItem('wealthos_auth_user', finalName);
    }
    onLoginSuccess(finalName, true);
  };

  const handleDemoLogin = () => {
    const demoName = 'reyno';
    setUserName(demoName);
    localStorage.setItem('wealthos_auth_user', demoName);
    onLoginSuccess(demoName, false, true);
  };

  return (
    <div className="min-h-screen bg-[#E6E9EF] text-[#3B4252] font-sans flex flex-col justify-between selection:bg-[#4F46E5] selection:text-white">
      
      {/* Top Simple Neumorphic Header */}
      <header className="bg-[#E6E9EF] py-4 px-6 shadow-[0_6px_14px_rgba(163,177,198,0.35)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3 shrink-0">
            <span className="w-10 h-10 rounded-2xl neu-card-sm flex items-center justify-center">
              <WealthOSLogo size={26} />
            </span>
            <span className="font-bold text-xl tracking-tight text-[#2E3440]">
              Wealth<span className="text-[#4F46E5]">OS</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="neu-btn px-4 py-2 text-xs font-semibold text-[#4F46E5] flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>游客 / 演示账号快速登录</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 md:py-14 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-14">
        
        {/* Left Side: Product Showcase with Neumorphic Dial Anchor */}
        <div className="flex-1 space-y-8 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="space-y-3 flex-1">
              <div className="text-xs font-semibold text-[#4F46E5] flex items-center gap-1.5">
                <Shield className="w-4 h-4" />
                <span>智能财务防线 · 多 Agent 博弈评估系统</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-[#2E3440] leading-tight text-balance">
                登录 WealthOS，先看目标再看市场
              </h1>

              <p className="text-sm text-[#5A657A] leading-relaxed max-w-lg">
                通过跨市场资产汇总、Vibe 深度研报、多空博弈圆桌与分支情景模拟，为个人与家庭投资决策提供清晰可验证的依据。
              </p>
            </div>

            <div className="hidden sm:flex shrink-0">
              <NeuRingGauge
                percent={74}
                valueLabel="74%"
                subLabel="防线健康度"
                size={140}
                accentColor="#4F46E5"
              />
            </div>
          </div>

          {/* 2x2 Recessed Capability Wells (selective elevation—recessed wells instead of noisy nested cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="neu-inset p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2E3440]">
                <LineChart className="w-4 h-4 text-[#4F46E5]" />
                <span>跨平台资产汇总</span>
              </div>
              <p className="text-xs text-[#5A657A] leading-relaxed">
                支持 A 股、美股、基金与加密资产汇总，自动解析 CSV 并同步行情与集中度。
              </p>
            </div>

            <div className="neu-inset p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2E3440]">
                <Swords className="w-4 h-4 text-[#4F46E5]" />
                <span>多空 Agent 辩论圆桌</span>
              </div>
              <p className="text-xs text-[#5A657A] leading-relaxed">
                看多、看空与风控审计官同台质询，揭示隐藏下行风险与核心失效条件。
              </p>
            </div>

            <div className="neu-inset p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2E3440]">
                <Sparkles className="w-4 h-4 text-[#4F46E5]" />
                <span>理财段位与水平诊断</span>
              </div>
              <p className="text-xs text-[#5A657A] leading-relaxed">
                全新空白注册建档流程，精准评估风险承受力并生成定制化防线策略。
              </p>
            </div>

            <div className="neu-inset p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2E3440]">
                <FileSpreadsheet className="w-4 h-4 text-[#4F46E5]" />
                <span>存证归档与决策日志</span>
              </div>
              <p className="text-xs text-[#5A657A] leading-relaxed">
                每一次调仓推演与研报结论皆可哈希存证，沉淀完整可复盘的投资轨迹。
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Main Raised Neumorphic Auth Card */}
        <div className="w-full max-w-md neu-card-lg p-7 sm:p-8 space-y-6 shrink-0">
          
          {/* Segmented Recessed Mode Switcher */}
          <div className="neu-inset p-1.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => { setMode('login'); setErrorMsg(null); }}
              className={`flex-1 py-2.5 text-xs font-semibold rounded-[12px] transition cursor-pointer ${
                mode === 'login'
                  ? 'neu-card-sm text-[#4F46E5]'
                  : 'text-[#5A657A] hover:text-[#2E3440]'
              }`}
            >
              账号登录
            </button>

            <button
              type="button"
              onClick={() => { setMode('register'); setErrorMsg(null); }}
              className={`flex-1 py-2.5 text-xs font-semibold rounded-[12px] transition cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'register'
                  ? 'neu-card-sm text-[#4F46E5]'
                  : 'text-[#5A657A] hover:text-[#2E3440]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>新用户注册</span>
            </button>
          </div>

          {mode === 'register' ? (
            <div className="neu-inset-sm p-3.5 text-xs text-[#3B4252] space-y-1">
              <div className="font-semibold text-[#4F46E5] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>注册包含专属理财建档与水平诊断</span>
              </div>
              <p className="text-[11px] text-[#5A657A] leading-relaxed">
                注册后将清空原有示例数据，引导你从空白表单开始建档，自动评测理财段位并生成防线建议。
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#5A657A]">
              使用你的 WealthOS 账号登录，或直接体验包含 A 股、美股与加密资产的演示账户。
            </p>
          )}

          {errorMsg && (
            <div className="neu-inset-sm p-3 text-xs text-rose-700 font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Form Content */}
          <form onSubmit={mode === 'login' ? handleLoginSubmit : handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3B4252] mb-2">
                {mode === 'register' ? '设定账号昵称 / 用户名' : '账号昵称 / 用户名'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3 text-[#5A657A]" />
                <input
                  type="text"
                  required
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="例如: reyno"
                  className="w-full neu-input pl-10 pr-4 py-2.5 text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B4252] mb-2">
                {mode === 'register' ? '设置登录密码' : '登录密码'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-[#5A657A]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? '请设置密码' : '体验环境可留空'}
                  className="w-full neu-input pl-10 pr-4 py-2.5 text-sm font-medium"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-[#5A657A]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#4F46E5] rounded"
                />
                <span>保持登录状态</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full neu-btn-primary py-3 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <span>
                {mode === 'login' ? '登录并进入工作台' : '确认注册 · 开启理财建档诊断'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="neu-divider" />

          {/* Quick Demo Entrance */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full neu-btn py-3 text-xs font-semibold text-[#3B4252] flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>使用演示账号 (reyno) 一键体验</span>
          </button>

        </div>

      </main>

      {/* Footer */}
      <footer className="py-5 text-xs text-[#5A657A]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="neu-divider mb-4" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>WealthOS 智能目标理财管家</span>
            <span>仅用于投资研究与情景模拟，不构成投资建议</span>
          </div>
        </div>
      </footer>

    </div>
  );
};
