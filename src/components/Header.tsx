import React, { useState } from 'react';
import { Bell, ChevronDown, User, ShieldCheck, Activity, Settings, Clock, FileText, Sparkles, LogOut } from 'lucide-react';
import { WealthOSLogo } from './WealthOSLogo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  unreadCount: number;
  userName: string;
  onOpenOnboarding: () => void;
  onOpenAuth: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  unreadCount,
  userName,
  onOpenOnboarding,
  onOpenAuth,
  onLogout
}) => {
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'assets', label: '资产' },
    { id: 'vibe-research', label: 'Vibe研报' },
    { id: 'advisor', label: '顾问' },
    { id: 'debate', label: '多空博弈' },
    { id: 'observation', label: '持仓观测' },
    { id: 'scenario', label: '分支模拟' },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setMoreMenuOpen(false);
    setUserMenuOpen(false);
  };

  const isMoreActive = ['history-evidence', 'history-decision', 'more-notary', 'more-health'].includes(activeTab);

  return (
    <header className="bg-[#E6E9EF]/95 backdrop-blur-md sticky top-0 z-40 shadow-[0_6px_14px_rgba(163,177,198,0.42)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <button
          type="button"
          className="flex items-center space-x-2.5 cursor-pointer select-none group shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#4F46E5] rounded-xl"
          onClick={() => handleTabClick('home')}
        >
          <span className="w-9 h-9 rounded-xl neu-card-sm flex items-center justify-center transition-transform group-hover:scale-105">
            <WealthOSLogo size={24} />
          </span>
          <span className="font-bold text-lg tracking-tight text-[#2E3440]">
            Wealth<span className="text-[#4F46E5]">OS</span>
          </span>
        </button>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="主导航">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabClick(item.id)}
                className={`px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'neu-btn-pressed font-semibold text-[#4F46E5]'
                    : 'rounded-[14px] text-[#3B4252] hover:text-[#4F46E5] hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* 更多 Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMoreMenuOpen(!moreMenuOpen);
                setUserMenuOpen(false);
              }}
              className={`px-3.5 py-2 text-sm font-medium flex items-center gap-1 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isMoreActive
                  ? 'neu-btn-pressed font-semibold text-[#4F46E5]'
                  : 'rounded-[14px] text-[#3B4252] hover:text-[#4F46E5] hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6]'
              }`}
            >
              <span>更多</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreMenuOpen && (
              <div className="absolute left-0 mt-2.5 w-52 neu-dropdown z-50 p-2 text-sm space-y-1">
                <button
                  type="button"
                  onClick={() => handleTabClick('history-evidence')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'history-evidence'
                      ? 'neu-inset-sm text-[#4F46E5] font-semibold'
                      : 'text-[#3B4252] hover:text-[#4F46E5]'
                  }`}
                >
                  <Clock className="w-4 h-4 text-[#4F46E5] shrink-0" />
                  <span>证据实验室</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTabClick('history-decision')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'history-decision'
                      ? 'neu-inset-sm text-[#4F46E5] font-semibold'
                      : 'text-[#3B4252] hover:text-[#4F46E5]'
                  }`}
                >
                  <FileText className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>决策日志</span>
                </button>
                <div className="neu-divider my-1.5" />
                <button
                  type="button"
                  onClick={() => handleTabClick('more-notary')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'more-notary'
                      ? 'neu-inset-sm text-[#4F46E5] font-semibold'
                      : 'text-[#3B4252] hover:text-[#4F46E5]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>存证网络</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTabClick('more-health')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === 'more-health'
                      ? 'neu-inset-sm text-[#4F46E5] font-semibold'
                      : 'text-[#3B4252] hover:text-[#4F46E5]'
                  }`}
                >
                  <Activity className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>系统健康</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Selector */}
          <select
            aria-label="语言选择"
            className="hidden sm:block neu-input text-xs font-medium text-[#3B4252] px-3 py-2 cursor-pointer"
          >
            <option>简体中文</option>
            <option>English</option>
            <option>繁體中文</option>
          </select>

          {/* Notification Button */}
          <button
            type="button"
            onClick={() => handleTabClick('more-signals')}
            className={`relative w-10 h-10 flex items-center justify-center transition ${
              activeTab === 'more-signals' ? 'neu-btn-pressed rounded-full' : 'neu-icon-btn'
            }`}
            title="提醒中心"
            aria-label="提醒中心"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#4F46E5] text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center shadow-sm tabular-nums">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          {/* User Badge */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setUserMenuOpen(!userMenuOpen);
                setMoreMenuOpen(false);
              }}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold whitespace-nowrap ${
                userMenuOpen ? 'neu-btn-pressed' : 'neu-btn'
              }`}
            >
              <span className="w-5 h-5 rounded-full neu-inset-sm flex items-center justify-center text-[#4F46E5]">
                <User className="w-3 h-3" />
              </span>
              <span className="max-w-[90px] truncate text-[#2E3440]">{userName}</span>
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2.5 w-60 neu-dropdown z-50 p-2.5 text-sm space-y-1">
                <div className="px-3 py-2">
                  <p className="text-[11px] text-[#5A657A]">当前账号</p>
                  <p className="font-semibold text-[#2E3440] truncate">{userName}</p>
                </div>
                <div className="neu-divider my-1" />
                <button
                  type="button"
                  onClick={() => {
                    onOpenOnboarding();
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6] text-[#4F46E5] flex items-start gap-2.5 transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-semibold text-xs">专属理财建档与诊断</span>
                    <span className="text-[11px] text-[#5A657A]">测评理财段位与风控建议</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleTabClick('more-settings');
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6] text-[#3B4252] hover:text-[#4F46E5] flex items-center gap-2.5 text-xs font-medium transition cursor-pointer"
                >
                  <Settings className="w-4 h-4 text-[#5A657A]" />
                  <span>账户设置</span>
                </button>
                <div className="neu-divider my-1" />
                <button
                  type="button"
                  onClick={() => {
                    if (onLogout) {
                      onLogout();
                    } else {
                      onOpenAuth();
                    }
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6] text-rose-700 flex items-center gap-2.5 text-xs font-semibold transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>退出登录 / 切换账号</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact Responsive Nav for Tablet / Mobile */}
      <div className="lg:hidden px-4 pb-3 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {[...navItems, { id: 'history-evidence', label: '证据实验室' }, { id: 'history-decision', label: '决策日志' }].map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabClick(item.id)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'neu-btn-pressed font-semibold text-[#4F46E5]' : 'text-[#3B4252]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
