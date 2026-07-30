import React, { useState } from 'react';
import { Bell, ChevronDown, User, ShieldCheck, Activity, Settings, Clock, FileText, Sparkles, LogOut, CheckCircle } from 'lucide-react';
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
  const [historyMenuOpen, setHistoryMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'assets', label: '资产' },
    { id: 'advisor', label: '顾问' },
    { id: 'debate', label: '多空博弈' },
    { id: 'observation', label: '持仓观测' },
    { id: 'scenario', label: '分支模拟' },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setHistoryMenuOpen(false);
    setMoreMenuOpen(false);
    setUserMenuOpen(false);
  };

  return (
    <header className="bg-[#121212] text-white border-b border-neutral-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          className="flex items-center space-x-2.5 cursor-pointer select-none group"
          onClick={() => handleTabClick('home')}
        >
          <WealthOSLogo size={30} className="transition-transform group-hover:scale-105" />
          <span className="font-serif font-bold text-xl tracking-tight bg-gradient-to-r from-[#FFE066] via-[#F59E0B] to-[#B45309] bg-clip-text text-transparent flex items-center gap-1">
            WealthOS
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`px-4 py-1.5 text-sm font-medium transition-colors rounded-none ${
                  isActive
                    ? 'bg-white text-black font-semibold border border-black'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* 历史记录 Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setHistoryMenuOpen(!historyMenuOpen);
                setMoreMenuOpen(false);
                setUserMenuOpen(false);
              }}
              className={`px-4 py-1.5 text-sm font-medium flex items-center space-x-1 transition-colors ${
                ['history-evidence', 'history-decision'].includes(activeTab)
                  ? 'bg-white text-black font-semibold border border-black'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <span>历史记录</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {historyMenuOpen && (
              <div className="absolute left-0 mt-1 w-44 bg-neutral-900 border border-neutral-700 shadow-xl z-50 py-1 text-sm">
                <button
                  onClick={() => handleTabClick('history-evidence')}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center gap-2"
                >
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>证据实验室</span>
                </button>
                <button
                  onClick={() => handleTabClick('history-decision')}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-emerald-500" />
                  <span>决策日志</span>
                </button>
              </div>
            )}
          </div>

          {/* 更多 Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setMoreMenuOpen(!moreMenuOpen);
                setHistoryMenuOpen(false);
                setUserMenuOpen(false);
              }}
              className={`px-4 py-1.5 text-sm font-medium flex items-center space-x-1 transition-colors ${
                ['more-signals', 'more-notary', 'more-health', 'more-settings'].includes(activeTab)
                  ? 'bg-white text-black font-semibold border border-black'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <span>更多</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {moreMenuOpen && (
              <div className="absolute left-0 mt-1 w-48 bg-neutral-900 border border-neutral-700 shadow-xl z-50 py-1 text-sm">
                <button
                  onClick={() => handleTabClick('more-signals')}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-rose-400" />
                    提醒中心
                  </span>
                  {unreadCount > 0 && (
                    <span className="bg-rose-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => handleTabClick('more-notary')}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  <span>存证网络 (Injective)</span>
                </button>
                <button
                  onClick={() => handleTabClick('more-health')}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center gap-2"
                >
                  <Activity className="w-4 h-4 text-sky-400" />
                  <span>系统健康</span>
                </button>
                <button
                  onClick={() => handleTabClick('more-settings')}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center gap-2 border-t border-neutral-800"
                >
                  <Settings className="w-4 h-4 text-neutral-400" />
                  <span>设置</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center space-x-3">
          {/* Language Selector */}
          <select className="bg-neutral-900 border border-neutral-700 text-xs text-neutral-200 rounded px-2 py-1 focus:outline-none cursor-pointer">
            <option>简体中文</option>
            <option>English</option>
            <option>繁體中文</option>
          </select>

          {/* Notification Button */}
          <button
            onClick={() => handleTabClick('more-signals')}
            className="relative p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 transition"
            title="提醒中心"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          {/* User Badge */}
          <div className="relative">
            <button
              onClick={() => {
                setUserMenuOpen(!userMenuOpen);
                setHistoryMenuOpen(false);
                setMoreMenuOpen(false);
              }}
              className="flex items-center space-x-2 bg-neutral-800 hover:bg-neutral-700 px-3 py-1 rounded-full text-xs font-medium text-neutral-200 transition"
            >
              <div className="w-5 h-5 rounded-full bg-slate-600 flex items-center justify-center text-white">
                <User className="w-3 h-3" />
              </div>
              <span>{userName}</span>
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-neutral-900 border border-neutral-700 shadow-2xl z-50 py-1 text-sm rounded-none">
                <div className="px-4 py-2 border-b border-neutral-800">
                  <p className="text-xs text-neutral-400">当前账号</p>
                  <p className="font-semibold text-white">{userName}</p>
                </div>
                <button
                  onClick={() => {
                    onOpenOnboarding();
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-amber-300 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <div className="flex flex-col">
                    <span className="font-semibold text-xs">专属理财建档与水平诊断</span>
                    <span className="text-[10px] text-neutral-400">重新测评理财段位与风控建议</span>
                  </div>
                </button>
                <button
                  onClick={() => {
                    handleTabClick('more-settings');
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center gap-2"
                >
                  <Settings className="w-4 h-4 text-neutral-400" />
                  <span>账户设置</span>
                </button>
                <button
                  onClick={() => {
                    if (onLogout) {
                      onLogout();
                    } else {
                      onOpenAuth();
                    }
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-rose-400 flex items-center gap-2 border-t border-neutral-800"
                >
                  <LogOut className="w-4 h-4" />
                  <span>退出登录 / 切换账号</span>
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};
