import React, { useState } from 'react';
import { Shield, Lock, User, Sparkles, ArrowRight, CheckCircle2, Swords, LineChart, FileSpreadsheet, KeyRound, UserPlus } from 'lucide-react';
import { WealthOSLogo } from './WealthOSLogo';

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
    // Triggers new user registration & onboarding questionnaire
    onLoginSuccess(finalName, true);
  };

  const handleDemoLogin = () => {
    const demoName = 'reyno';
    setUserName(demoName);
    localStorage.setItem('wealthos_auth_user', demoName);
    onLoginSuccess(demoName, false, true);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f5] text-neutral-900 font-sans flex flex-col justify-between selection:bg-neutral-800 selection:text-white">
      
      {/* Top Simple Header */}
      <header className="bg-[#121212] border-b border-neutral-800 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <WealthOSLogo size={32} />
            <div>
              <span className="font-serif font-bold text-xl tracking-tight bg-gradient-to-r from-[#FFE066] via-[#F59E0B] to-[#B45309] bg-clip-text text-transparent">
                WealthOS
              </span>
              <span className="ml-2 text-xs font-mono text-neutral-400 hidden sm:inline-block">
                | 智能目标理财与多 Agent 博弈工作台
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDemoLogin}
              className="text-xs font-mono text-amber-400 hover:text-amber-300 bg-neutral-800 border border-neutral-700 px-3 py-1.5 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>游客/演示账号快速登录</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
        
        {/* Left Side: Product Showcase */}
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 text-xs font-semibold">
            <Shield className="w-3.5 h-3.5 text-amber-700" />
            <span>智能财务防线 & 多 Agent 博弈评估系统</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 leading-tight">
            登录 WealthOS <br />
            开启专属资产汇总与智能体质询
          </h1>

          <p className="text-sm text-neutral-600 leading-relaxed max-w-lg">
            通过多 Agent 协作网络、多空博弈圆桌与风险控制防线，为个人与家庭投资决策提供有依据、可归因、防篡改的决策支持。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-neutral-300 p-4 shadow-xs space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono">
                <LineChart className="w-4 h-4 text-[#c85a46]" />
                <span>跨平台资产汇总</span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-snug">
                自动解析 CSV/Excel 持仓，实时同步多市场标的行情与风险集中度。
              </p>
            </div>

            <div className="bg-white border border-neutral-300 p-4 shadow-xs space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono">
                <Swords className="w-4 h-4 text-[#c85a46]" />
                <span>多空 Agent 辩论圆桌</span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-snug">
                看多、看空与风控审计官同台质询，揭示隐藏下行风险与失效条件。
              </p>
            </div>

            <div className="bg-white border border-neutral-300 p-4 shadow-xs space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>理财段位与水平诊断</span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-snug">
                建档问卷评估风险承受力与理财认知，自动输出专属优化策略。
              </p>
            </div>

            <div className="bg-white border border-neutral-300 p-4 shadow-xs space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono">
                <FileSpreadsheet className="w-4 h-4 text-neutral-800" />
                <span>区块链存证与决策日志</span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-snug">
                每一次调仓与模拟结果可哈希存证，形成完整可复盘的投资轨迹。
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form Card */}
        <div className="w-full max-w-md bg-white border-2 border-neutral-900 p-6 md:p-8 shadow-2xl space-y-6 shrink-0">
          
          {/* Form Header / Tabs */}
          <div>
            <div className="flex items-center justify-between border-b border-neutral-300 pb-3 mb-4">
              <button
                type="button"
                onClick={() => { setMode('login'); setErrorMsg(null); }}
                className={`text-sm font-bold pb-2 transition border-b-2 flex-1 text-center cursor-pointer ${
                  mode === 'login'
                    ? 'border-black text-black'
                    : 'border-transparent text-neutral-400 hover:text-neutral-700'
                }`}
              >
                账号登录 (Sign In)
              </button>

              <button
                type="button"
                onClick={() => { setMode('register'); setErrorMsg(null); }}
                className={`text-sm font-bold pb-2 transition border-b-2 flex-1 text-center cursor-pointer flex items-center justify-center gap-1 ${
                  mode === 'register'
                    ? 'border-amber-600 text-amber-700'
                    : 'border-transparent text-neutral-400 hover:text-neutral-700'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>新用户注册</span>
              </button>
            </div>

            {mode === 'register' ? (
              <div className="bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-amber-700" />
                  <span>注册包含【理财建档与投资水平诊断】</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  注册成功后将引导你快速填报投资偏好与资产概况，系统自动评测你的<b>理财段位</b>并生成<b>专属防线建议</b>。
                </p>
              </div>
            ) : (
              <p className="text-xs text-neutral-500">
                请使用你的 WealthOS 昵称或体验账号直接登录工作台。
              </p>
            )}
          </div>

          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700 font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Form Content */}
          <form onSubmit={mode === 'login' ? handleLoginSubmit : handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1 font-mono uppercase">
                {mode === 'register' ? '设定账号昵称 / 用户名 *' : '账号昵称 / 用户名 *'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
                <input
                  type="text"
                  required
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="例如: reyno"
                  className="w-full border border-neutral-900 pl-9 pr-3 py-2 bg-neutral-50 text-neutral-900 text-xs font-medium focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1 font-mono uppercase">
                {mode === 'register' ? '设置登录密码' : '登录密码'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? '请设置密码' : '•••••••• (体验环境可留空)'}
                  className="w-full border border-neutral-900 pl-9 pr-3 py-2 bg-neutral-50 text-neutral-900 text-xs font-medium focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer text-neutral-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded-none border-neutral-400 text-black focus:ring-0"
                />
                <span>保持登录状态</span>
              </label>
            </div>

            {mode === 'login' ? (
              <button
                type="submit"
                className="w-full bg-black hover:bg-neutral-800 text-white py-3 text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>登 录 · 进入 WealthOS 工作台</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-3 text-xs font-bold transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>确认注册 · 开启理财建档与水平诊断</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Quick Demo Entrance */}
          <div className="pt-2 border-t border-neutral-200">
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full border border-neutral-900 bg-neutral-50 hover:bg-neutral-100 py-2.5 text-xs font-bold text-neutral-800 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>使用演示账号 (reyno) 一键登录体验</span>
            </button>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-300 bg-[#f0f0ec] py-4 text-center text-xs text-neutral-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>WealthOS 智能目标理财管家 · 注册/登录网关</span>
          <span>Injective EVM Testnet Notary Engine Connected</span>
        </div>
      </footer>

    </div>
  );
};
