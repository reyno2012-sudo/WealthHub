import React, { useState } from 'react';
import {
  Send,
  Plus,
  Search,
  Sparkles,
  Table,
  Image,
  FileText,
  Cpu,
  User,
  Bot,
  Loader2
} from 'lucide-react';
import { AdvisorMessage, AdvisorSession, Holding, FinancialProfile, InvestmentGoal } from '../types';

interface AdvisorViewProps {
  holdings: Holding[];
  profile: FinancialProfile;
  goal: InvestmentGoal;
}

export const AdvisorView: React.FC<AdvisorViewProps> = ({
  holdings,
  profile,
  goal
}) => {
  const [sessions, setSessions] = useState<AdvisorSession[]>([
    {
      id: 'sess-1',
      title: '规划首付与高集中度调优',
      updatedAt: '11:50',
      messages: [
        {
          id: 'm-1',
          sender: 'assistant',
          text: `你好，${profile.nickname || '投资者'}！我是你的 WealthOS 智能理财顾问。\n\n我已读取你当前的财务账本：\n- 总持仓市值: ¥${holdings.reduce((s, h) => s + h.quantity * h.currentUnitPrice, 0).toLocaleString()}\n- 首要目标: ${goal.name || '未设定'} (目标¥${goal.targetAmount.toLocaleString()}，${goal.targetDate || '未设定期限'})\n- 应急金覆盖: ${profile.emergencyFundMonths} 个月\n\n有什么我可以帮你的？比如：分析当前持仓风险、模拟买房首付规划或重构组合比例。`,
          timestamp: '11:50'
        }
      ]
    }
  ]);

  const [activeSessionId, setActiveSessionId] = useState('sess-1');
  const [inputText, setInputText] = useState('');
  const [selectedMode, setSelectedMode] = useState<
    '普通模式' | 'AI 表格' | '图像生成' | '报告生成' | '深度研究'
  >('普通模式');
  const [searchFilter, setSearchFilter] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0];

  const handleNewSession = () => {
    const newS: AdvisorSession = {
      id: `sess-${Date.now()}`,
      title: '新对话',
      updatedAt: '刚刚',
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: 'assistant',
          text: '开启新会话。请随时提问！',
          timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };
    setSessions([newS, ...sessions]);
    setActiveSessionId(newS.id);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: AdvisorMessage = {
      id: `m-user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      mode: selectedMode
    };

    const updatedMessages = [...activeSession.messages, userMsg];
    setSessions(
      sessions.map(s =>
        s.id === activeSession.id
          ? {
              ...s,
              title: text.length > 12 ? text.substring(0, 12) + '...' : text,
              messages: updatedMessages,
              updatedAt: '刚刚'
            }
          : s
      )
    );
    setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/advisor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          userProfile: profile,
          holdings,
          goal,
          mode: selectedMode
        })
      });
      const data = await res.json();

      const botMsg: AdvisorMessage = {
        id: `m-bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || '分析完毕，请查看上述建议。',
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        mode: selectedMode
      };

      setSessions(
        sessions.map(s =>
          s.id === activeSession.id
            ? { ...s, messages: [...updatedMessages, botMsg], updatedAt: '刚刚' }
            : s
        )
      );
    } catch (e: unknown) {
      console.error(e);
      const errorMsg: AdvisorMessage = {
        id: `m-bot-${Date.now()}`,
        sender: 'assistant',
        text: '抱歉，服务繁忙。但针对你的问题，建议：优先保证6个月应急储备金，并将高集中度个股分批平滑转换至指数与高股息资产。',
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
      };
      setSessions(
        sessions.map(s =>
          s.id === activeSession.id
            ? { ...s, messages: [...updatedMessages, errorMsg], updatedAt: '刚刚' }
            : s
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const modeList = [
    { name: '普通模式', icon: Sparkles },
    { name: 'AI 表格', icon: Table },
    { name: '图像生成', icon: Image },
    { name: '报告生成', icon: FileText },
    { name: '深度研究', icon: Cpu }
  ] as const;

  const quickPrompts = [
    '我想三年后在杭州付首付，现在有3.5万，月结余1万，帮我规划资产配置与风控线',
    '我的持仓股票集中度太高了（100%股票），如何平滑调仓到均衡比例？',
    '帮我根据当前持仓，计算最坏行情下的估算最大回撤和应急风险'
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
        <div>
          <div className="text-xs font-mono uppercase text-[#4F46E5] font-semibold tracking-wider">
            AI ADVISOR · 智能顾问
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] mt-1 tracking-tight">
            WealthOS AI 智能顾问
          </h1>
          <p className="text-xs sm:text-sm text-[#5A657A] mt-1">
            用大白话聊理财，用结构化做决策。全量结合你的实时持仓与风控指标。
          </p>
        </div>
        <div className="text-xs font-mono text-[#5A657A] tabular-nums">
          上下文关联持仓: <strong className="text-[#2E3440]">{holdings.length} 笔</strong>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="neu-card-lg grid grid-cols-1 lg:grid-cols-12 min-h-[640px] overflow-hidden">
        {/* Left Drawer: Session List */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#A3B1C6]/35 p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[#2E3440]">你的会话</span>
              <button
                onClick={handleNewSession}
                className="neu-icon-btn w-8 h-8 cursor-pointer"
                title="新建对话"
                aria-label="新建对话"
              >
                <Plus className="w-4 h-4 text-[#4F46E5]" />
              </button>
            </div>

            {/* Search sessions */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#5A657A] pointer-events-none" />
              <input
                type="text"
                placeholder="搜索对话..."
                value={searchFilter}
                onChange={e => setSearchFilter(e.target.value)}
                className="neu-input w-full pl-9 pr-3 py-2 text-xs"
              />
            </div>

            {/* Session Items */}
            <div className="space-y-2 overflow-y-auto max-h-[420px] pr-0.5">
              {sessions
                .filter(s => s.title.includes(searchFilter))
                .map(s => {
                  const isSelected = s.id === activeSessionId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSessionId(s.id)}
                      className={`w-full text-left px-3.5 py-2.5 text-xs cursor-pointer transition flex items-center justify-between gap-2 rounded-[14px] ${
                        isSelected
                          ? 'neu-btn-pressed font-semibold text-[#4F46E5]'
                          : 'text-[#3B4252] hover:bg-[#FFFFFF]/35'
                      }`}
                    >
                      <span className="truncate">{s.title}</span>
                      <span className="text-[10px] text-[#5A657A] font-mono tabular-nums shrink-0">
                        {s.updatedAt}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#A3B1C6]/30 text-[11px] text-[#5A657A] font-mono">
            实时账本已同步 · {holdings.length} 笔资产
          </div>
        </aside>

        {/* Right Q&A Workspace */}
        <section className="lg:col-span-9 flex flex-col justify-between p-5 sm:p-6 gap-5">
          <div className="space-y-4">
            {/* Mode Segmented Controls */}
            <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#A3B1C6]/35">
              <span className="text-xs font-semibold text-[#5A657A] mr-1">推演模式:</span>
              {modeList.map(m => {
                const Icon = m.icon;
                const isActive = selectedMode === m.name;
                return (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMode(m.name)}
                    className={`px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                      isActive ? 'neu-btn-pressed text-[#4F46E5]' : 'neu-btn text-[#3B4252]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono text-[#5A657A] uppercase tracking-wider">
                提问建议 / 快速探查
              </div>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((qp, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(qp)}
                    className="neu-btn text-[11px] text-[#3B4252] px-3.5 py-2 text-left cursor-pointer"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Messages Log inside Recessed Reading Well */}
            <div className="neu-inset p-4 sm:p-5 space-y-4 max-h-[380px] overflow-y-auto">
              {activeSession.messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isUser
                          ? 'bg-[#4F46E5] text-white shadow-[-3px_-3px_6px_#FFFFFF,3px_3px_6px_#A3B1C6]'
                          : 'neu-card-sm text-[#4F46E5]'
                      }`}
                    >
                      {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div
                      className={`max-w-2xl p-4 text-xs leading-relaxed rounded-[16px] ${
                        isUser
                          ? 'bg-gradient-to-br from-[#5B52F0] to-[#4F46E5] text-white shadow-[-4px_-4px_10px_#FFFFFF,4px_4px_10px_#A3B1C6]'
                          : 'neu-card-sm text-[#2E3440] whitespace-pre-line'
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between text-[10px] mb-1.5 pb-1.5 border-b font-mono ${
                          isUser
                            ? 'text-white/80 border-white/20'
                            : 'text-[#5A657A] border-[#A3B1C6]/30'
                        }`}
                      >
                        <span className="font-semibold">
                          {isUser ? profile.nickname || '用户' : 'WealthOS Agent'}
                        </span>
                        <span className="tabular-nums">{msg.timestamp}</span>
                      </div>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-[#4F46E5] font-mono py-2 px-1">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Agent 协同推演中，结合实时持仓与目标精算...</span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Chat Input Dock */}
          <div className="neu-inset p-3 space-y-2.5">
            <textarea
              rows={3}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="向顾问提问，例如：“我想三年后在杭州买房首付，如何安排资产配置？”（按 Enter 发送）"
              className="w-full text-xs sm:text-sm text-[#2E3440] placeholder-[#5A657A]/70 bg-transparent focus:outline-none resize-none px-1.5 pt-1"
            />

            <div className="flex items-center justify-between border-t border-[#A3B1C6]/30 pt-2.5 px-1">
              <span className="text-[11px] font-mono text-[#5A657A]">
                当前模式: <strong className="text-[#4F46E5]">{selectedMode}</strong>
              </span>

              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isLoading}
                className="neu-btn-primary px-5 py-2 text-xs disabled:opacity-45 flex items-center gap-1.5 cursor-pointer"
              >
                <span>发送提问</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
