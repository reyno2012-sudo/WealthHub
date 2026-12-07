import React, { useState } from 'react';
import { X, Lock, User, Shield, Sparkles, UserPlus, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  setUserName: (name: string) => void;
  onStartRegister?: (nickname: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  userName,
  setUserName,
  onStartRegister
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [inputName, setInputName] = useState(userName);
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = inputName.trim() || 'reyno';
    setUserName(finalName);

    if (mode === 'register' && onStartRegister) {
      onClose();
      onStartRegister(finalName);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2E3440]/35 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="neu-modal w-full max-w-md p-6 sm:p-7 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 neu-card-sm rounded-2xl flex items-center justify-center text-[#4F46E5]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#2E3440]">WealthOS 账户中心</h3>
              <p className="text-xs text-[#5A657A]">智能目标理财与财务防线管理</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 neu-icon-btn flex items-center justify-center"
            aria-label="关闭弹窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="neu-divider" />

        {/* Segmented Tab Switcher */}
        <div className="neu-inset p-1.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-semibold rounded-[12px] transition cursor-pointer ${
              mode === 'login' ? 'neu-card-sm text-[#4F46E5]' : 'text-[#5A657A] hover:text-[#2E3440]'
            }`}
          >
            已有账号登录
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 py-2 text-xs font-semibold rounded-[12px] transition cursor-pointer flex items-center justify-center gap-1 ${
              mode === 'register' ? 'neu-card-sm text-[#4F46E5]' : 'text-[#5A657A] hover:text-[#2E3440]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>新用户注册</span>
          </button>
        </div>

        {mode === 'register' && (
          <div className="neu-inset-sm p-3.5 text-xs text-[#3B4252] space-y-1">
            <div className="font-semibold text-[#4F46E5] flex items-center gap-1.5">
              <UserPlus className="w-3.5 h-3.5" />
              <span>包含专属理财建档与投资水平诊断</span>
            </div>
            <p className="text-[11px] text-[#5A657A] leading-relaxed">
              系统将引导你完成空白问卷与财务信息填报，评估投资理财等级并输出定制化风控建议。
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-[#3B4252] font-semibold mb-1.5">
              {mode === 'register' ? '设定账号昵称' : '账号昵称'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-2.5 text-[#5A657A]" />
              <input
                type="text"
                required
                value={inputName}
                onChange={e => setInputName(e.target.value)}
                placeholder="例如: reyno"
                className="w-full neu-input pl-10 pr-3 py-2.5 text-sm font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#3B4252] font-semibold mb-1.5">
              {mode === 'register' ? '设置登录密码' : '密码 (体验模式免密)'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-2.5 text-[#5A657A]" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full neu-input pl-10 pr-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full neu-btn-primary py-3 text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <span>
              {mode === 'login' ? '登录并进入工作台' : '确认注册 · 开始建档诊断'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[11px] text-[#5A657A] text-center">
          所有财务账本与风险防线计算均在本地会话隔离运行。
        </p>
      </div>
    </div>
  );
};
