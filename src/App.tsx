import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { AssetsView } from './components/AssetsView';
import { AdvisorView } from './components/AdvisorView';
import { ObservationView } from './components/ObservationView';
import { ScenarioLabView } from './components/ScenarioLabView';
import { DebateStageView } from './components/DebateStageView';
import { EvidenceLabView } from './components/EvidenceLabView';
import { DecisionLedgerView } from './components/DecisionLedgerView';
import { VibeResearchView } from './components/VibeResearchView';
import { MoreViews } from './components/MoreViews';
import { OnboardingModal } from './components/OnboardingModal';
import { AuthModal } from './components/AuthModal';
import { AuthScreen } from './components/AuthScreen';

import {
  INITIAL_HOLDINGS,
  INITIAL_GOAL,
  INITIAL_PROFILE,
  INITIAL_ALERTS,
  INITIAL_NEWS,
  INITIAL_REPORTS,
  INITIAL_DECISION_RECORDS,
  INITIAL_VIBE_RESEARCH_NOTES
} from './data/mockInitialData';

import { Holding, InvestmentGoal, FinancialProfile, AlertSignal, DeepReport, DecisionRecord, ScenarioPlan, VibeResearchNote } from './types';
import { fetchAxDataNews } from './utils/axDataFetcher';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('wealthos_auth_user') || 'reyno';
  });

  // Authentication State: Require login/register first
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem('wealthos_auth_user');
  });

  // Application Domain State
  const [holdings, setHoldings] = useState<Holding[]>(INITIAL_HOLDINGS);
  const [goal, setGoal] = useState<InvestmentGoal>(INITIAL_GOAL);
  const [profile, setProfile] = useState<FinancialProfile>(INITIAL_PROFILE);
  const [alerts, setAlerts] = useState<AlertSignal[]>(INITIAL_ALERTS);
  const [news, setNews] = useState(INITIAL_NEWS);
  const [isRefreshingNews, setIsRefreshingNews] = useState<boolean>(false);
  const [reports, setReports] = useState<DeepReport[]>(INITIAL_REPORTS);
  const [decisions, setDecisions] = useState<DecisionRecord[]>(INITIAL_DECISION_RECORDS);
  const [vibeNotes, setVibeNotes] = useState<VibeResearchNote[]>(INITIAL_VIBE_RESEARCH_NOTES);

  // Modals State
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  const handleLoginSuccess = (name: string, isNewUser?: boolean, isDemoUser?: boolean) => {
    setUserName(name);
    setIsAuthenticated(true);
    localStorage.setItem('wealthos_auth_user', name);

    if (isNewUser) {
      // 1. 用户注册和理财水平诊断：系统原有的数据清空保持空白框供用户填写
      const emptyProfile: FinancialProfile = {
        nickname: name,
        age: 0,
        familyStatus: '',
        emergencyFundMonths: 0,
        monthlyIncome: 0,
        monthlyEssentialExpenses: 0,
        debtBalance: 0,
        plannedInvestmentAmount: 0,
        riskToleranceLevel: '平衡型',
        score: 0
      };
      const emptyGoal: InvestmentGoal = {
        name: '',
        targetAmount: 0,
        currentAmount: 0,
        targetDate: '',
        priority: '最高优先级',
        preferredDirection: '宽基指数'
      };

      setProfile(emptyProfile);
      setGoal(emptyGoal);
      setHoldings([]);
      setIsOnboardingOpen(true);
    } else {
      // 2. 游客、演示账号登录：填入模拟A股、美股、虚拟数字货币数据及相关交易信息
      setProfile({ ...INITIAL_PROFILE, nickname: name });
      setGoal(INITIAL_GOAL);
      setHoldings(INITIAL_HOLDINGS);
      setAlerts(INITIAL_ALERTS);
      setDecisions(INITIAL_DECISION_RECORDS);
      setIsOnboardingOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('wealthos_auth_user');
    setIsAuthenticated(false);
  };

  // Fetch real-time AxData news stream automatically on load
  useEffect(() => {
    handleRefreshAxDataNews();
  }, []);

  const handleRefreshAxDataNews = async () => {
    setIsRefreshingNews(true);
    try {
      const fetchedNews = await fetchAxDataNews();
      if (fetchedNews && fetchedNews.length > 0) {
        setNews(fetchedNews);
      }
    } catch (err) {
      console.error('AxData news refresh error:', err);
    } finally {
      setIsRefreshingNews(false);
    }
  };

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  const handleAdoptScenario = (plan: ScenarioPlan) => {
    const newDec: DecisionRecord = {
      id: `dec-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      targetName: plan.name,
      suggestion: `预期年化: ${plan.expectedReturn}%, 最大回撤: ${plan.maxDrawdown}%`,
      status: '模拟采纳',
      reason: '通过分支实验室对比后确认采纳该调仓计划。'
    };
    setDecisions([newDec, ...decisions]);
  };

  const handleCompleteOnboarding = (
    newProfile: FinancialProfile,
    newGoal: InvestmentGoal,
    newHoldings: Holding[]
  ) => {
    setProfile(newProfile);
    setGoal(newGoal);
    setHoldings(newHoldings);
    if (newProfile.nickname) {
      setUserName(newProfile.nickname);
    }
  };

  if (!isAuthenticated) {
    return (
      <AuthScreen
        onLoginSuccess={handleLoginSuccess}
        userName={userName}
        setUserName={setUserName}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#E6E9EF] text-[#3B4252] font-sans selection:bg-[#4F46E5] selection:text-white flex flex-col">
      
      {/* Top Fixed Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadCount={unreadAlertsCount}
        userName={userName}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* 1. 首页 */}
        {activeTab === 'home' && (
          <HomeView
            holdings={holdings}
            goal={goal}
            profile={profile}
            news={news}
            onNavigateTab={setActiveTab}
            onRefreshNews={handleRefreshAxDataNews}
            isRefreshingNews={isRefreshingNews}
          />
        )}

        {/* 2. 资产 */}
        {activeTab === 'assets' && (
          <AssetsView
            holdings={holdings}
            setHoldings={setHoldings}
            profile={profile}
            goal={goal}
            reports={reports}
            setReports={setReports}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* 2.5 Vibe 研报与知识库 */}
        {activeTab === 'vibe-research' && (
          <VibeResearchView
            vibeNotes={vibeNotes}
            setVibeNotes={setVibeNotes}
            holdings={holdings}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* 3. 顾问 */}
        {activeTab === 'advisor' && (
          <AdvisorView
            holdings={holdings}
            profile={profile}
            goal={goal}
          />
        )}

        {/* 4. 多空博弈 */}
        {activeTab === 'debate' && (
          <DebateStageView
            holdings={holdings}
            profile={profile}
            goal={goal}
            onAdoptDecision={(dec) => setDecisions([dec, ...decisions])}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* 5. 持仓观测 */}
        {activeTab === 'observation' && (
          <ObservationView
            holdings={holdings}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* 5. 分支模拟 */}
        {activeTab === 'scenario' && (
          <ScenarioLabView
            onAdoptScenario={handleAdoptScenario}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* 6. 历史记录 - 证据实验室 */}
        {activeTab === 'history-evidence' && (
          <EvidenceLabView />
        )}

        {/* 7. 历史记录 - 决策日志 */}
        {activeTab === 'history-decision' && (
          <DecisionLedgerView
            decisions={decisions}
            onNavigateTab={setActiveTab}
          />
        )}

        {/* 8. 更多 (提醒中心, 存证网络, 系统健康, 设置) */}
        {['more-signals', 'more-notary', 'more-health', 'more-settings'].includes(activeTab) && (
          <MoreViews
            subTab={activeTab as any}
            alerts={alerts}
            setAlerts={setAlerts}
            profile={profile}
            setProfile={setProfile}
            userName={userName}
            setUserName={setUserName}
            goal={goal}
            setGoal={setGoal}
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenOnboarding={() => setIsOnboardingOpen(true)}
            onNavigateTab={setActiveTab}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-8 bg-[#E6E9EF] py-6 text-xs text-[#5A657A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="neu-divider mb-5" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>WealthOS 目标理财管家 · 跨平台资产汇总与情景模拟工作台</span>
            <span>仅用于投资研究与模拟，不构成投资建议</span>
          </div>
        </div>
      </footer>

      {/* Onboarding Questionnaire Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        profile={profile}
        goal={goal}
        holdings={holdings}
        onComplete={handleCompleteOnboarding}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        userName={userName}
        setUserName={setUserName}
        onStartRegister={(nickname: string) => {
          setUserName(nickname);
          setProfile(prev => ({ ...prev, nickname }));
          setIsOnboardingOpen(true);
        }}
      />

    </div>
  );
}

export default App;
