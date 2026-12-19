/**
 * [INPUT]: depends on hithinkConfig helpers and backend routes /api/health & /api/hithink/test
 * [OUTPUT]: exports HithinkConfigPanel component for configuring, testing, and resetting Tonghuashun Financial-API
 * [POS]: in-app market data integration panel embedded in MoreViews (Settings)
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Wifi,
  AlertCircle
} from 'lucide-react';
import {
  buildHithinkHeaders,
  clearHithinkApiKey,
  getSavedHithinkApiKey,
  HITHINK_ADMIN_URL,
  HITHINK_REPO_URL,
  saveHithinkApiKey
} from '../utils/hithinkConfig';

interface HithinkConfigPanelProps {
  onNotify?: (msg: string) => void;
}

interface HealthStatus {
  mode: string;
  source: string;
}

interface TestResult {
  ok: boolean;
  message: string;
  mode?: string;
}

export const HithinkConfigPanel: React.FC<HithinkConfigPanelProps> = ({ onNotify }) => {
  const [apiKeyInput, setApiKeyInput] = useState<string>(() => getSavedHithinkApiKey());
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState<HealthStatus>({
    mode: getSavedHithinkApiKey() ? 'LIVE' : 'FALLBACK_NO_KEY',
    source: getSavedHithinkApiKey() ? 'client-key' : 'none'
  });
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);

  const fetchServerStatus = async () => {
    try {
      const res = await fetch('/api/health', {
        headers: buildHithinkHeaders()
      });
      if (!res.ok) return;
      const data = await res.json();
      setStatus({
        mode: data?.services?.hithinkApi || 'FALLBACK_NO_KEY',
        source: data?.services?.hithinkKeySource || 'none'
      });
    } catch {
      // Keep current client-derived status on transient error
    }
  };

  useEffect(() => {
    fetchServerStatus();
  }, []);

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const trimmed = apiKeyInput.trim();
      const res = await fetch('/api/hithink/test', {
        method: 'POST',
        headers: buildHithinkHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ apiKey: trimmed || undefined })
      });
      const data = await res.json();
      setTestResult({
        ok: Boolean(data?.ok),
        message: data?.message || '连接校验完成',
        mode: data?.mode
      });
      if (data?.mode) {
        setStatus({
          mode: data.mode,
          source: data.source || (trimmed ? 'client-key' : 'none')
        });
      }
    } catch {
      setTestResult({
        ok: false,
        message: '测试请求失败，请检查后端服务是否在线。'
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSaveKey = async () => {
    const cleaned = apiKeyInput.trim();
    saveHithinkApiKey(cleaned);
    await fetchServerStatus();
    if (cleaned) {
      onNotify?.('已保存同花顺 API Key 到当前浏览器，后续刷新行情与快讯将自动启用同花顺实时数据。');
    } else {
      onNotify?.('API Key 已清空，当前已切换为自动降级演示模式。');
    }
  };

  const handleResetFallback = async () => {
    clearHithinkApiKey();
    setApiKeyInput('');
    setTestResult(null);
    await fetchServerStatus();
    onNotify?.('已清除本地同花顺 API Key，恢复自动降级演示模式。');
  };

  const isLive = status.mode === 'LIVE';
  const sourceLabel =
    status.source === 'client-key'
      ? '浏览器本地 Key'
      : status.source === 'server-env'
      ? '服务端环境变量'
      : '未配置（演示降级）';

  return (
    <div id="hithink-config-panel" className="neu-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-[14px] neu-inset-sm flex items-center justify-center text-[#4F46E5] shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-[#2E3440]">同花顺金融数据接入（Financial-API）</h3>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                  isLive
                    ? 'bg-emerald-100/80 text-[#15803D]'
                    : 'bg-amber-100/80 text-[#B45309]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isLive ? 'bg-[#15803D]' : 'bg-[#B45309]'
                  }`}
                />
                {isLive ? 'LIVE 实时模式' : '演示降级模式'}
              </span>
            </div>
            <p className="text-xs text-[#5A657A] mt-1 leading-relaxed">
              接入同花顺官方开源金融数据（A股、场内 ETF/LOF、国债 ETF、公募基金实时行情与 A/港/美股 7×24 快讯）。未填写 Key 时系统自动降级运行，零报错。
            </p>
          </div>
        </div>

        <a
          href={HITHINK_ADMIN_URL}
          target="_blank"
          rel="noreferrer"
          className="neu-btn px-3.5 py-2 text-xs font-semibold text-[#4F46E5] inline-flex items-center gap-1.5 shrink-0 self-start whitespace-nowrap"
        >
          <span>去同花顺获取 API Key</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Status Well */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="neu-inset-sm px-3.5 py-2.5 flex items-center justify-between font-mono">
          <span className="text-[#5A657A]">当前生效来源</span>
          <span className="font-semibold text-[#2E3440]">{sourceLabel}</span>
        </div>
        <div className="neu-inset-sm px-3.5 py-2.5 flex items-center justify-between font-mono">
          <span className="text-[#5A657A]">跨市场兜底策略</span>
          <span className="font-semibold text-[#4F46E5]">港美股 / 加密自动降级</span>
        </div>
      </div>

      {/* Key Input */}
      <div className="space-y-2">
        <label
          htmlFor="hithink-api-key-input"
          className="text-xs font-semibold text-[#3B4252] flex items-center gap-1.5"
        >
          <KeyRound className="w-3.5 h-3.5 text-[#4F46E5]" />
          <span>HITHINK_FINANCE_API_KEY（可选）</span>
        </label>
        <div className="relative">
          <input
            id="hithink-api-key-input"
            type={showKey ? 'text' : 'password'}
            value={apiKeyInput}
            onChange={e => setApiKeyInput(e.target.value)}
            placeholder="粘贴在 fuyao.aicubes.cn/admin/ 申请的 API Key（留空即使用演示模式）"
            autoComplete="off"
            className="neu-input w-full pl-3.5 pr-10 py-2.5 text-xs font-mono"
          />
          <button
            type="button"
            onClick={() => setShowKey(prev => !prev)}
            aria-label={showKey ? '隐藏 API Key' : '显示 API Key'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A657A] hover:text-[#4F46E5] transition cursor-pointer"
          >
            {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleSaveKey}
          className="neu-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>保存并启用</span>
        </button>

        <button
          type="button"
          onClick={handleTestConnection}
          disabled={isTesting}
          className="neu-btn px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
        >
          {isTesting ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4F46E5]" />
          ) : (
            <Wifi className="w-3.5 h-3.5 text-[#4F46E5]" />
          )}
          <span>{isTesting ? '正在验证 600519.SH...' : '测试连接'}</span>
        </button>

        <button
          type="button"
          onClick={handleResetFallback}
          className="neu-btn px-3.5 py-2 text-xs font-semibold text-[#5A657A] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>恢复演示模式</span>
        </button>

        <a
          href={HITHINK_REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="ml-auto text-[11px] font-mono text-[#5A657A] hover:text-[#4F46E5] inline-flex items-center gap-1"
        >
          <span>Hithink-Tech-Org/Financial-API</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Test Result Banner */}
      {testResult && (
        <div
          className={`neu-inset-sm px-4 py-3 text-xs flex items-start gap-2.5 ${
            testResult.ok ? 'text-[#15803D]' : 'text-[#B45309]'
          }`}
        >
          {testResult.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span className="leading-relaxed">{testResult.message}</span>
        </div>
      )}

      <p className="text-[11px] text-[#5A657A] leading-relaxed">
        安全说明：你在页面中填写的 Key 仅保存在当前浏览器本地（<code className="font-mono">localStorage</code>），请求时经 WealthOS 同源后端安全转发，不会写入代码仓库；也可在 Google AI Studio Secrets 中直接配置环境变量 <code className="font-mono">HITHINK_FINANCE_API_KEY</code> 全局生效。
      </p>
    </div>
  );
};
