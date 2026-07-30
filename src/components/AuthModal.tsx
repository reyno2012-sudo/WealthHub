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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border-2 border-neutral-900 w-full max-w-md p-6 shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-full">
              <Shield className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-neutral-900">WealthOS 账户中心</h3>
              <p className="text-[10px] text-neutral-500">智能目标理财与财务防线管理</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-neutral-100 rounded text-neutral-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-neutral-300">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-bold transition border-b-2 ${
              mode === 'login'
                ? 'border-black text-black'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            已有账号登录
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-2 text-xs font-bold transition border-b-2 flex items-center justify-center gap-1 ${
              mode === 'register'
                ? 'border-amber-600 text-amber-700'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>新用户注册 (含建档诊断)</span>
          </button>
        </div>

        {mode === 'register' && (
          <div className="bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 space-y-1">
            <div className="font-bold flex items-center gap-1">
              <UserPlus className="w-3.5 h-3.5 text-amber-700" />
              <span>注册流程包含【专属理财建档与投资水平诊断】</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              注册时将引导你完成问卷与财务资产填报，系统将根据回答自动评估你的<b>投资理财水平等级</b>并给出<b>定制化风控与调优建议</b>。
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-neutral-700 font-semibold mb-1">
              {mode === 'register' ? '设定账号昵称 *' : '账号昵称'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
              <input
                type="text"
                required
                value={inputName}
                onChange={e => setInputName(e.target.value)}
                placeholder="例如: reyno"
                className="w-full border border-neutral-900 pl-9 pr-3 py-2 bg-neutral-50 text-neutral-900 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-neutral-700 font-semibold mb-1">
              {mode === 'register' ? '设置登录密码' : '密码 (体验模式免密)'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-neutral-900 pl-9 pr-3 py-2 bg-neutral-50"
              />
            </div>
          </div>

          {mode === 'login' ? (
            <button
              type="submit"
              className="w-full bg-black text-white py-2.5 text-xs font-bold hover:bg-neutral-800 transition shadow-sm"
            >
              登 录 / 进入工作台
            </button>
          ) : (
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-2.5 text-xs font-bold hover:from-amber-700 hover:to-amber-800 transition flex items-center justify-center gap-1.5 shadow-md"
            >
              <span>确认注册 · 开始专属理财建档与水平诊断</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </form>

        <p className="text-[10px] text-neutral-400 text-center">
          所有财务账本与风险防线计算均运行在隔离环境，数据完全属于你自己。
        </p>
      </div>
    </div>
  );
};

