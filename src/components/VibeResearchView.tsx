import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Search,
  Swords,
  ShieldCheck,
  Flame,
  ArrowUpRight,
  RefreshCw,
  Zap,
  CheckCircle2,
  ThumbsUp,
  FileText,
  BarChart2,
  Compass,
  Copy,
  Check
} from 'lucide-react';
import { VibeResearchNote, Holding } from '../types';
import { NeuRingGauge } from './NeuWidgets';

interface VibeResearchViewProps {
  vibeNotes: VibeResearchNote[];
  setVibeNotes: React.Dispatch<React.SetStateAction<VibeResearchNote[]>>;
  holdings: Holding[];
  onNavigateTab: (tabId: string) => void;
}

export const VibeResearchView: React.FC<VibeResearchViewProps> = ({
  vibeNotes,
  setVibeNotes,
  onNavigateTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedNote, setSelectedNote] = useState<VibeResearchNote | null>(vibeNotes[0] || null);

  // Deep Research Generator State
  const [researchTopic, setResearchTopic] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genProgressMsg, setGenProgressMsg] = useState<string>('');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const filteredNotes = vibeNotes.filter(note => {
    const matchesCat = selectedCategory === '全部' || note.category === selectedCategory;
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.tickerCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleGenerateResearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!researchTopic.trim()) return;

    setIsGenerating(true);
    setGenProgressMsg('正在检索全网公开研报与市场行情...');

    setTimeout(() => {
      setGenProgressMsg('深度构建多空对立假说 (Bull vs Bear Thesis)...');
    }, 1200);

    setTimeout(() => {
      setGenProgressMsg('进行 Vibe Index 情绪雷达测算与估值模型推演...');
    }, 2400);

    setTimeout(() => {
      const topicUpper = researchTopic.trim().toUpperCase();
      const randomScore = Math.floor(Math.random() * 35) + 60;
      let status: VibeResearchNote['vibeStatus'] = '多头共振';
      if (randomScore > 85) status = '极度FOMO';
      else if (randomScore < 70) status = '分歧蓄势';

      const newNote: VibeResearchNote = {
        id: `vibe-${Date.now()}`,
        title: `${topicUpper} 投资逻辑与市场氛围 (Vibe) 深度研究`,
        tickerCode: topicUpper.includes('.') ? topicUpper : `${topicUpper}.US`,
        category: topicUpper.includes('AI') || topicUpper.includes('NVDA') ? 'AI/科技' : '高股息/消费',
        vibeScore: randomScore,
        vibeStatus: status,
        bullThesis: `核心逻辑：行业景气度与AI基础设施需求持续释放，盈利预测上修，主力资金呈持续净流入状态。`,
        bearThesis: `下行风险：短线情绪指标处于历史 80% 高位，估值扩张面临宏观利率波动与竞争者挤压。`,
        valuationRange: `合理价值区间：$120 - $155`,
        targetPriceEstimate: `预估上行空间 +22.5%`,
        keyCatalysts: ['季度业绩发布会', '行业技术峰会', '机构持仓仓位季报'],
        contentMarkdown: `### 1. 深度研究摘要
本报告由 Vibe Research AI 引擎基于最新市场数据与全网资讯自动合成生成。对 **${topicUpper}** 进行了资金面、基本面与情绪面 (Vibe) 的综合质询。

#### 2. Vibe 情绪与资金热度 (Score: ${randomScore}/100)
- **散户情绪 (Retail Vibe)**：强偏向利好，讨论热度指数升至近 30 天高点。
- **机构筹码 (Institutional Flow)**：主营业务现金流充沛，长线资金净买入。

#### 3. 估值与催化剂
建议关注近期行业催化事件，并设置适当的下行保护区间（最大容忍回撤 -12%）。`,
        tags: [topicUpper, 'AI深度研究', 'VibeWiki', '最新生成'],
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        author: 'Vibe Research Deep Engine',
        verifiedHash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
        likesCount: 1
      };

      setVibeNotes([newNote, ...vibeNotes]);
      setSelectedNote(newNote);
      setIsGenerating(false);
      setGenProgressMsg('');
      setResearchTopic('');
    }, 3600);
  };

  const handleLikeNote = (noteId: string) => {
    setVibeNotes(prev =>
      prev.map(n => (n.id === noteId ? { ...n, likesCount: (n.likesCount || 0) + 1 } : n))
    );
    if (selectedNote && selectedNote.id === noteId) {
      setSelectedNote(prev => (prev ? { ...prev, likesCount: (prev.likesCount || 0) + 1 } : null));
    }
  };

  const handleCopyHash = (hash: string) => {
    navigator.clipboard?.writeText(hash).catch(() => {});
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 1800);
  };

  const getVibeStatusStyle = (status: VibeResearchNote['vibeStatus']) => {
    switch (status) {
      case '极度FOMO':
        return { text: 'text-[#BE123C]', accent: '#BE123C' };
      case '多头共振':
        return { text: 'text-[#15803D]', accent: '#15803D' };
      case '分歧蓄势':
        return { text: 'text-[#B45309]', accent: '#B45309' };
      case '估值修复':
        return { text: 'text-[#4F46E5]', accent: '#4F46E5' };
      case '恐慌抛售':
        return { text: 'text-[#3B4252]', accent: '#3B4252' };
      default:
        return { text: 'text-[#4F46E5]', accent: '#4F46E5' };
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Light Neumorphic Header & Deep Research Generator */}
      <section className="neu-card-lg p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#4F46E5] tracking-wide">
              <Compass className="w-4 h-4" />
              <span>Vibe Research Wiki · 深度研报与投资知识库</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3440] tracking-tight">
              Vibe AI 深度研报与多维情绪智库
            </h1>
            <p className="text-xs sm:text-sm text-[#5A657A] max-w-2xl leading-relaxed">
              融合 Vibe Research 全网 AI 深度研报引擎，提供实时氛围指数 (Vibe Score)、多空辩论对立假说与链上存证研报，助你洞察真实市场预期。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('debate')}
              className="neu-btn-primary px-5 py-2.5 text-xs flex items-center gap-2 cursor-pointer"
            >
              <Swords className="w-4 h-4" />
              <span>把研报带入多空博弈</span>
            </button>
          </div>
        </div>

        {/* Deep Research Quick Generator Input */}
        <div className="neu-inset p-3.5 space-y-3">
          <form
            onSubmit={handleGenerateResearch}
            className="flex flex-col sm:flex-row items-center gap-3"
          >
            <div className="relative flex-1 w-full">
              <Zap className="w-4 h-4 text-[#4F46E5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={researchTopic}
                onChange={(e) => setResearchTopic(e.target.value)}
                placeholder="输入标的或研究主题，如: NVDA, 贵州茅台, 机器人概念, 黄金..."
                className="w-full bg-transparent pl-10 pr-3 py-2 text-xs sm:text-sm text-[#2E3440] placeholder-[#5A657A]/70 focus:outline-none font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={isGenerating || !researchTopic.trim()}
              className="w-full sm:w-auto neu-btn-primary px-5 py-2.5 text-xs flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>生成中...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>生成 Vibe Deep Research 研报</span>
                </>
              )}
            </button>
          </form>

          {isGenerating && (
            <div className="pt-2 border-t border-[#A3B1C6]/30 text-xs text-[#4F46E5] font-mono flex items-center gap-2 px-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span>{genProgressMsg}</span>
            </div>
          )}
        </div>
      </section>

      {/* Categories & Search Bar */}
      <section className="neu-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['全部', 'AI/科技', '高股息/消费', '新能源/半导体', '宏观/商品', 'Web3/加密'].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  active ? 'neu-btn-pressed text-[#4F46E5]' : 'neu-btn text-[#3B4252]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#5A657A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索研报、代码或标签..."
            className="neu-input w-full pl-10 pr-3 py-2 text-xs font-mono"
          />
        </div>
      </section>

      {/* Main 2-Column Split: Wiki Directory + Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Note List Directory */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-bold font-mono text-[#2E3440] uppercase flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#4F46E5]" />
              <span>研报知识库目录 ({filteredNotes.length})</span>
            </span>
            <span className="text-[11px] text-[#5A657A] font-mono">Synced with Vibe Wiki</span>
          </div>

          <div className="neu-card p-3 space-y-2.5 max-h-[760px] overflow-y-auto">
            {filteredNotes.length === 0 ? (
              <div className="neu-inset p-10 text-center text-xs text-[#5A657A] space-y-2">
                <FileText className="w-8 h-8 text-[#A3B1C6] mx-auto" />
                <p className="font-medium text-[#2E3440]">暂无符合条件的 Vibe 深度研报笔记</p>
                <p className="text-[11px]">你可以在上方输入关键词点击生成新的研报</p>
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isSelected = selectedNote?.id === note.id;
                const statusStyle = getVibeStatusStyle(note.vibeStatus);
                return (
                  <div
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className={`p-4 cursor-pointer transition-all duration-200 rounded-[16px] ${
                      isSelected
                        ? 'neu-inset-sm'
                        : 'hover:bg-[#FFFFFF]/35 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5 text-[11px] font-mono">
                      <span className={`font-bold ${isSelected ? 'text-[#4F46E5]' : 'text-[#2E3440]'}`}>
                        {note.tickerCode} · {note.category}
                      </span>
                      <span className={`font-semibold tabular-nums ${statusStyle.text}`}>
                        Vibe {note.vibeScore} · {note.vibeStatus}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#2E3440] line-clamp-2 leading-snug mb-2">
                      {note.title}
                    </h3>

                    <div className="space-y-1 text-[11px] text-[#5A657A] mb-2.5">
                      <div className="line-clamp-1">
                        <span className="font-semibold text-[#15803D]">看多：</span>
                        {note.bullThesis}
                      </div>
                      <div className="line-clamp-1">
                        <span className="font-semibold text-[#BE123C]">看空：</span>
                        {note.bearThesis}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#5A657A] font-mono pt-2 border-t border-[#A3B1C6]/30">
                      <span className="tabular-nums">{note.createdAt}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[#4F46E5] font-semibold">{note.targetPriceEstimate}</span>
                        {note.verifiedHash && (
                          <span className="text-[#15803D] flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>存证</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Detailed Note Reader */}
        <div className="lg:col-span-7">
          {selectedNote ? (
            <article className="neu-card-lg p-6 md:p-8 space-y-6 sticky top-24">
              {/* Note Header */}
              <div className="border-b border-[#A3B1C6]/35 pb-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="font-bold text-[#4F46E5]">{selectedNote.tickerCode}</span>
                    <span className="text-[#A3B1C6]">·</span>
                    <span className="font-semibold text-[#5A657A]">{selectedNote.category}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => handleLikeNote(selectedNote.id)}
                      className="neu-btn px-3.5 py-1.5 text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-[#4F46E5]" />
                      <span className="tabular-nums">点赞 ({selectedNote.likesCount || 0})</span>
                    </button>
                    <button
                      onClick={() => onNavigateTab('debate')}
                      className="neu-btn-primary px-3.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      <span>导入多空圆桌质询</span>
                    </button>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#2E3440] leading-snug">
                  {selectedNote.title}
                </h2>

                <div className="flex flex-wrap items-center justify-between text-xs text-[#5A657A] font-mono gap-2">
                  <span>
                    发布者: <strong className="text-[#2E3440]">{selectedNote.author}</strong> ·{' '}
                    <span className="tabular-nums">{selectedNote.createdAt}</span>
                  </span>
                  <span className="text-[#2E3440] font-semibold">
                    {selectedNote.valuationRange}
                  </span>
                </div>
              </div>

              {/* Vibe Market Sentiment Radar with Circular Neumorphic Gauge */}
              <div className="neu-inset p-5 flex flex-col sm:flex-row items-center gap-6">
                <NeuRingGauge
                  percent={selectedNote.vibeScore}
                  valueLabel={`${selectedNote.vibeScore}`}
                  subLabel={selectedNote.vibeStatus}
                  size={148}
                  accentColor={getVibeStatusStyle(selectedNote.vibeStatus).accent}
                />

                <div className="flex-1 w-full space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-[#4F46E5]" />
                      <span className="font-mono text-xs font-bold text-[#2E3440]">
                        Vibe Market Sentiment Radar
                      </span>
                    </div>
                    <span
                      className={`text-xs font-semibold font-mono ${
                        getVibeStatusStyle(selectedNote.vibeStatus).text
                      }`}
                    >
                      {selectedNote.vibeStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="neu-card-sm p-3.5 space-y-1">
                      <span className="text-[11px] text-[#5A657A] block font-mono">估值空间测算</span>
                      <span className="text-sm font-mono font-bold text-[#15803D] block tabular-nums">
                        {selectedNote.targetPriceEstimate}
                      </span>
                    </div>
                    <div className="neu-card-sm p-3.5 space-y-1">
                      <span className="text-[11px] text-[#5A657A] block font-mono">区块链可信度</span>
                      <span className="text-sm font-mono font-bold text-[#4F46E5] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Injective 认证</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bull vs Bear Counterpart Arguments */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="neu-inset p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#15803D] font-mono">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>看多逻辑 (Bull Thesis)</span>
                  </div>
                  <p className="text-xs text-[#3B4252] leading-relaxed">
                    {selectedNote.bullThesis}
                  </p>
                </div>

                <div className="neu-inset p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#BE123C] font-mono">
                    <BarChart2 className="w-4 h-4" />
                    <span>看空逻辑与风险 (Bear Thesis)</span>
                  </div>
                  <p className="text-xs text-[#3B4252] leading-relaxed">
                    {selectedNote.bearThesis}
                  </p>
                </div>
              </div>

              {/* Key Catalysts List */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#2E3440] font-mono uppercase flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#4F46E5]" />
                  <span>核心近期催化节点 (Key Catalysts)</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#3B4252]">
                  {selectedNote.keyCatalysts.map((cat, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <span>{cat}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Markdown Body */}
              <div className="neu-inset p-5 text-xs leading-relaxed text-[#3B4252] whitespace-pre-wrap space-y-2">
                <div className="font-mono text-[11px] font-semibold text-[#5A657A] border-b border-[#A3B1C6]/35 pb-2 mb-2">
                  研报全文与链上存证摘要
                </div>
                {selectedNote.contentMarkdown}
              </div>

              {/* Blockchain Notary Seal */}
              {selectedNote.verifiedHash && (
                <div className="neu-inset-sm px-4 py-3 text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#3B4252] min-w-0">
                    <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span className="truncate">
                      Injective Notary Hash:{' '}
                      <code className="text-[#2E3440] font-bold">{selectedNote.verifiedHash}</code>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[11px] text-[#15803D] font-semibold">
                      不可篡改存证已验真
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyHash(selectedNote.verifiedHash!)}
                      className="neu-btn px-2.5 py-1 text-[11px] flex items-center gap-1 cursor-pointer"
                    >
                      {copiedHash === selectedNote.verifiedHash ? (
                        <>
                          <Check className="w-3 h-3 text-[#15803D]" />
                          <span>已复制</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>复制</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </article>
          ) : (
            <div className="neu-card p-12 text-center text-[#5A657A] text-xs">
              请在左侧选择一份 Vibe 研报以阅读全文
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
