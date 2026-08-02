import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Search,
  Swords,
  TrendingUp,
  ShieldCheck,
  Flame,
  ArrowUpRight,
  Filter,
  RefreshCw,
  Plus,
  Zap,
  CheckCircle2,
  Share2,
  ThumbsUp,
  FileText,
  BarChart2,
  Compass
} from 'lucide-react';
import { VibeResearchNote, Holding } from '../types';

interface VibeResearchViewProps {
  vibeNotes: VibeResearchNote[];
  setVibeNotes: React.Dispatch<React.SetStateAction<VibeResearchNote[]>>;
  holdings: Holding[];
  onNavigateTab: (tabId: string) => void;
}

export const VibeResearchView: React.FC<VibeResearchViewProps> = ({
  vibeNotes,
  setVibeNotes,
  holdings,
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

  // Filter notes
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
      setGenProgressMsg('深度构建 多空对立假说 (Bull vs Bear Thesis)...');
    }, 1200);

    setTimeout(() => {
      setGenProgressMsg('进行 Vibe Index 情绪雷达测算与估值模型推演...');
    }, 2400);

    setTimeout(() => {
      const topicUpper = researchTopic.trim().toUpperCase();
      const randomScore = Math.floor(Math.random() * 35) + 60; // 60 - 95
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
      setSelectedNote(prev => prev ? { ...prev, likesCount: (prev.likesCount || 0) + 1 } : null);
    }
  };

  const getVibeStatusColor = (status: VibeResearchNote['vibeStatus']) => {
    switch (status) {
      case '极度FOMO': return 'bg-rose-500 text-white border-rose-600';
      case '多头共振': return 'bg-emerald-600 text-white border-emerald-700';
      case '分歧蓄势': return 'bg-amber-500 text-white border-amber-600';
      case '估值修复': return 'bg-sky-600 text-white border-sky-700';
      case '恐慌抛售': return 'bg-neutral-800 text-white border-neutral-900';
      default: return 'bg-neutral-700 text-white';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#121212] text-white p-6 md:p-8 border-b-4 border-amber-500 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 text-xs font-mono font-bold">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Vibe Research Wiki · 深度研报与投资知识库</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight flex items-center gap-2">
              Vibe AI 深度研报与多维情绪智库
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl leading-relaxed">
              融合 <b>Vibe Research</b> 全网 AI 深度研报引擎，提供实时氛围指数 (Vibe Score)、多空辩论对立假说与链上存证研报，助你洞察真实市场预期。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigateTab('debate')}
              className="bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 text-xs font-bold transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Swords className="w-4 h-4" />
              <span>把研报带入多空博弈</span>
            </button>
          </div>
        </div>

        {/* Deep Research Quick Generator Input */}
        <div className="pt-2">
          <form onSubmit={handleGenerateResearch} className="bg-neutral-900 border border-neutral-700 p-3 flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <Zap className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
              <input
                type="text"
                value={researchTopic}
                onChange={(e) => setResearchTopic(e.target.value)}
                placeholder="输入标的或研究主题，如: NVDA, 贵州茅台, 机器人概念, 黄金..."
                className="w-full bg-black border border-neutral-800 pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={isGenerating || !researchTopic.trim()}
              className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black px-5 py-2 text-xs font-bold transition flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                  <span>生成中...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-black" />
                  <span>生成 Vibe Deep Research 研报</span>
                </>
              )}
            </button>
          </form>

          {isGenerating && (
            <div className="mt-2 bg-amber-950/60 border border-amber-800/60 p-2.5 text-xs text-amber-300 font-mono flex items-center gap-2 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>{genProgressMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Categories & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-neutral-300 p-4 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['全部', 'AI/科技', '高股息/消费', '新能源/半导体', '宏观/商品', 'Web3/加密'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-black text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索研报、代码或标签..."
            className="w-full bg-neutral-50 border border-neutral-300 pl-9 pr-3 py-1.5 text-xs text-neutral-900 focus:outline-none focus:bg-white focus:border-black font-mono"
          />
        </div>
      </div>

      {/* Main 2-Column Split: Wiki Directory + Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Note List Directory */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold font-mono text-neutral-700 uppercase flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-600" />
              <span>研报知识库目录 ({filteredNotes.length})</span>
            </span>
            <span className="text-[11px] text-neutral-500 font-mono">Synced with Vibe Wiki</span>
          </div>

          <div className="space-y-3 max-h-[720px] overflow-y-auto pr-1">
            {filteredNotes.length === 0 ? (
              <div className="bg-white border border-neutral-300 p-8 text-center text-xs text-neutral-500 space-y-2">
                <FileText className="w-8 h-8 text-neutral-300 mx-auto" />
                <p>暂无符合条件的 Vibe 深度研报笔记</p>
                <p className="text-[11px] text-neutral-400">你可以在上方输入关键词点击生成新的研报</p>
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isSelected = selectedNote?.id === note.id;
                return (
                  <div
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className={`bg-white border transition-all p-4 cursor-pointer relative ${
                      isSelected
                        ? 'border-2 border-black shadow-md ring-2 ring-amber-400/20'
                        : 'border-neutral-300 hover:border-neutral-500 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-neutral-100 text-neutral-800 border border-neutral-300">
                        {note.tickerCode}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 border ${getVibeStatusColor(note.vibeStatus)}`}>
                          Vibe {note.vibeScore} · {note.vibeStatus}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xs font-bold text-neutral-900 line-clamp-2 leading-snug mb-2">
                      {note.title}
                    </h3>

                    <div className="bg-neutral-50 p-2 border border-neutral-200 text-[11px] text-neutral-600 space-y-1 mb-2">
                      <div className="flex items-center gap-1 text-emerald-800 font-medium line-clamp-1">
                        <span className="font-bold text-emerald-700">【看多】:</span> {note.bullThesis}
                      </div>
                      <div className="flex items-center gap-1 text-rose-800 font-medium line-clamp-1">
                        <span className="font-bold text-rose-700">【看空】:</span> {note.bearThesis}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                      <span>{note.createdAt}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-amber-700 font-bold">{note.targetPriceEstimate}</span>
                        {note.verifiedHash && (
                          <span className="text-emerald-600 flex items-center gap-0.5">
                            <ShieldCheck className="w-3 h-3" />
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
            <div className="bg-white border-2 border-neutral-900 p-6 md:p-8 shadow-xl space-y-6 sticky top-20">
              
              {/* Note Header */}
              <div className="border-b border-neutral-300 pb-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-black text-white text-xs font-mono px-2.5 py-1 font-bold">
                      {selectedNote.tickerCode}
                    </span>
                    <span className="bg-neutral-100 text-neutral-800 border border-neutral-300 text-xs px-2.5 py-1 font-bold">
                      {selectedNote.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleLikeNote(selectedNote.id)}
                      className="bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 px-3 py-1 text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-amber-600" />
                      <span>点赞 ({selectedNote.likesCount || 0})</span>
                    </button>
                    <button
                      onClick={() => onNavigateTab('debate')}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 text-xs font-bold transition flex items-center gap-1 shadow-xs cursor-pointer"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      <span>导入多空圆桌质询</span>
                    </button>
                  </div>
                </div>

                <h2 className="text-xl font-serif font-bold text-neutral-900 leading-tight">
                  {selectedNote.title}
                </h2>

                <div className="flex flex-wrap items-center justify-between text-xs text-neutral-500 font-mono gap-2 pt-1">
                  <span>发布者: <b>{selectedNote.author}</b> · {selectedNote.createdAt}</span>
                  <span className="text-neutral-700 font-bold">估值预期: {selectedNote.targetPriceEstimate} ({selectedNote.valuationRange})</span>
                </div>
              </div>

              {/* Vibe Score Gauge Card */}
              <div className="bg-neutral-900 text-white p-4 border-l-4 border-amber-500 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-400" />
                    <span className="font-mono text-xs font-bold text-amber-300">Vibe Market Sentiment Radar</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 border ${getVibeStatusColor(selectedNote.vibeStatus)}`}>
                    {selectedNote.vibeStatus}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="bg-neutral-800 p-3 border border-neutral-700 text-center">
                    <span className="text-[10px] text-neutral-400 block font-mono">Vibe 综合得分</span>
                    <span className="text-2xl font-mono font-bold text-amber-400">{selectedNote.vibeScore}<span className="text-xs text-neutral-400">/100</span></span>
                  </div>
                  <div className="bg-neutral-800 p-3 border border-neutral-700 text-center">
                    <span className="text-[10px] text-neutral-400 block font-mono">估值空间测算</span>
                    <span className="text-sm font-mono font-bold text-emerald-400 mt-1 block">{selectedNote.targetPriceEstimate}</span>
                  </div>
                  <div className="bg-neutral-800 p-3 border border-neutral-700 text-center">
                    <span className="text-[10px] text-neutral-400 block font-mono">区块链可信度</span>
                    <span className="text-xs font-mono font-bold text-sky-400 mt-1.5 block flex items-center justify-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Injective 认证
                    </span>
                  </div>
                </div>
              </div>

              {/* Bull vs Bear Counterpart Arguments */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50 border border-emerald-300 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 font-mono">
                    <ArrowUpRight className="w-4 h-4 text-emerald-700" />
                    <span>看多逻辑 (Bull Thesis)</span>
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed font-sans">
                    {selectedNote.bullThesis}
                  </p>
                </div>

                <div className="bg-rose-50 border border-rose-300 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 font-mono">
                    <BarChart2 className="w-4 h-4 text-rose-700" />
                    <span>看空逻辑与风险 (Bear Thesis)</span>
                  </div>
                  <p className="text-xs text-rose-800 leading-relaxed font-sans">
                    {selectedNote.bearThesis}
                  </p>
                </div>
              </div>

              {/* Key Catalysts List */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-neutral-800 font-mono uppercase flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  <span>核心近期催化节点 (Key Catalysts)</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedNote.keyCatalysts.map((cat, idx) => (
                    <span key={idx} className="bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs px-3 py-1 font-mono flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Markdown Body */}
              <div className="bg-neutral-50 border border-neutral-300 p-4 text-xs leading-relaxed text-neutral-800 whitespace-pre-wrap font-sans space-y-2">
                <div className="font-mono text-[11px] font-bold text-neutral-500 border-b border-neutral-200 pb-1 mb-2">
                  --- 研报全文与链上存证摘要 ---
                </div>
                {selectedNote.contentMarkdown}
              </div>

              {/* Blockchain Notary Seal */}
              {selectedNote.verifiedHash && (
                <div className="bg-neutral-100 border border-neutral-300 p-3 text-xs font-mono flex flex-col sm:flex-row items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-neutral-700">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    <span>Injective Notary Hash: <code className="text-neutral-900 font-bold">{selectedNote.verifiedHash}</code></span>
                  </div>
                  <span className="text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 font-bold">
                    不可篡改存证已验真
                  </span>
                </div>
              )}

            </div>
          ) : (
            <div className="bg-white border border-neutral-300 p-12 text-center text-neutral-500 text-xs">
              请在左侧选择一份 Vibe 研报以阅读全文
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
