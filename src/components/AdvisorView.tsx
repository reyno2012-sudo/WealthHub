import React, { useState } from 'react';
import { Send, Plus, Search, Sparkles, Table, Image, FileText, Cpu, User, Bot, Loader2 } from 'lucide-react';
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
          text: `你好，${profile.nickname || 'reyno'}！我是你的 WealthOS 智能理财顾问。\n\n我已读取你当前的财务账本：\n- 总持仓市值: ¥${holdings.reduce((s, h) => s + h.quantity * h.currentUnitPrice, 0).toLocaleString()}\n- 首要目标: ${goal.name} (目标¥${goal.targetAmount.toLocaleString()}，2027年达成)\n- 应急金覆盖: ${profile.emergencyFundMonths} 个月\n\n有什么我可以帮你的？比如：分析当前持仓风险、模拟买房首付规划或重构组合比例。`,
          timestamp: '11:50'
        }
      ]
    }
  ]);

  const [activeSessionId, setActiveSessionId] = useState('sess-1');
  const [inputText, setInputText] = useState('');
  const [selectedMode, setSelectedMode] = useState<'普通模式' | 'AI 表格' | '图像生成' | '报告生成' | '深度研究'>('普通模式');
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

    // Append user message locally
    const updatedMessages = [...activeSession.messages, userMsg];
    setSessions(
      sessions.map(s =>
        s.id === activeSession.id
          ? { ...s, title: text.length > 12 ? text.substring(0, 12) + '...' : text, messages: updatedMessages, updatedAt: '刚刚' }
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
    } catch (e: any) {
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
      {/* Title */}
      <div className="border-b border-neutral-900 pb-3">
        <div className="text-xs font-mono uppercase text-[#c85a46] font-semibold tracking-wider">顾问</div>
        <h1 className="text-3xl font-serif font-bold text-neutral-900 mt-1">WealthOS AI 智能顾问</h1>
        <p className="text-xs text-neutral-500 mt-0.5">用大白话聊理财，用结构化做决策。全量结合你的实时持仓与风控指标。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border border-neutral-900 bg-[#fbfbf8] shadow-sm min-h-[600px]">
        
        {/* Left Drawer: Session List */}
        <div className="lg:col-span-3 border-r border-neutral-900 p-4 bg-white flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm font-serif text-neutral-900">你的会话</span>
              <button
                onClick={handleNewSession}
                className="p-1 border border-neutral-900 bg-neutral-100 hover:bg-neutral-200 text-neutral-800"
                title="新建对话"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Search sessions */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-neutral-400" />
              <input
                type="text"
                placeholder="搜索对话..."
                value={searchFilter}
                onChange={e => setSearchFilter(e.target.value)}
                className="w-full border border-neutral-300 pl-8 pr-2 py-1 text-xs bg-neutral-50"
              />
            </div>

            {/* Session Items */}
            <div className="space-y-1 overflow-y-auto max-h-[420px]">
              {sessions
                .filter(s => s.title.includes(searchFilter))
                .map(s => {
                  const isSelected = s.id === activeSessionId;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setActiveSessionId(s.id)}
                      className={`p-2.5 text-xs cursor-pointer border transition flex items-center justify-between ${
                        isSelected
                          ? 'border-black bg-neutral-100 font-bold text-neutral-900'
                          : 'border-transparent hover:bg-neutral-50 text-neutral-600'
                      }`}
                    >
                      <span className="truncate max-w-[130px]">{s.title}</span>
                      <span className="text-[10px] text-neutral-400">{s.updatedAt}</span>
                    </div>
                  );
                })}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 text-[11px] text-neutral-400">
            上下文关联持仓: <strong className="text-neutral-800">{holdings.length} 笔</strong>
          </div>
        </div>

        {/* Right Q&A Workspace */}
        <div className="lg:col-span-9 flex flex-col justify-between p-6 bg-[#fbfbf8]">
          
          {/* Top Bar Mode Toggles */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 pb-3">
              <span className="text-xs font-semibold text-neutral-500 mr-2">推演模式:</span>
              {modeList.map(m => {
                const Icon = m.icon;
                const isActive = selectedMode === m.name;
                return (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMode(m.name as any)}
                    className={`px-3 py-1 text-xs font-semibold border flex items-center gap-1.5 transition ${
                      isActive
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Prompt Pills */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-neutral-400 uppercase">提问建议 / 快速探查</div>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((qp, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(qp)}
                    className="text-[11px] text-neutral-800 bg-white border border-neutral-800 px-3 py-1 hover:bg-neutral-100 text-left"
                  >
                    💡 {qp}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Messages Log */}
            <div className="space-y-4 py-4 max-h-[400px] overflow-y-auto pr-2">
              {activeSession.messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full border border-neutral-900 flex items-center justify-center shrink-0 ${
                        isUser ? 'bg-black text-white' : 'bg-[#c85a46] text-white'
                      }`}
                    >
                      {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div
                      className={`max-w-2xl p-4 text-xs leading-relaxed border shadow-xs ${
                        isUser
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-white text-neutral-800 border-neutral-900 whitespace-pre-line'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] opacity-70 mb-1 border-b border-neutral-200/30 pb-1">
                        <span>{isUser ? profile.nickname || '用户' : 'WealthOS Agent'}</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p>{msg.text}</p>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center space-x-2 text-xs text-neutral-500 py-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#c85a46]" />
                  <span>Agent 协同推演中，结合实时持仓与目标精算...</span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Chat Input Box */}
          <div className="pt-4 border-t border-neutral-900">
            <div className="relative border border-neutral-900 bg-white shadow-sm p-2">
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
                className="w-full text-xs bg-transparent focus:outline-none resize-none p-1"
              />

              <div className="flex items-center justify-between border-t border-neutral-200 pt-2 mt-1">
                <span className="text-[10px] font-mono text-neutral-400">
                  当前模式: {selectedMode}
                </span>

                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputText.trim() || isLoading}
                  className="bg-black text-white px-4 py-1.5 text-xs font-bold hover:bg-neutral-800 disabled:opacity-40 flex items-center space-x-1"
                >
                  <span>发送提问</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
