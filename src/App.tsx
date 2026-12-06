import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar, NavViewId } from './components/Sidebar';
const PortfolioView = React.lazy(() => import('./components/views/PortfolioView').then((module) => ({ default: module.PortfolioView })));
const MarketOverviewView = React.lazy(() => import('./components/views/MarketOverviewView').then((module) => ({ default: module.MarketOverviewView })));
const MarketAnalysisView = React.lazy(() => import('./components/views/MarketAnalysisView').then((module) => ({ default: module.MarketAnalysisView })));
const NewsEventView = React.lazy(() => import('./components/views/NewsEventView').then((module) => ({ default: module.NewsEventView })));
const AiDecisionView = React.lazy(() => import('./components/views/AiDecisionView').then((module) => ({ default: module.AiDecisionView })));
const StrategyStatusView = React.lazy(() => import('./components/views/StrategyStatusView').then((module) => ({ default: module.StrategyStatusView })));
const BacktestingLabView = React.lazy(() => import('./components/views/BacktestingLabView').then((module) => ({ default: module.BacktestingLabView })));
const PaperTradingView = React.lazy(() => import('./components/views/PaperTradingView').then((module) => ({ default: module.PaperTradingView })));
const OrdersHistoryView = React.lazy(() => import('./components/views/OrdersHistoryView').then((module) => ({ default: module.OrdersHistoryView })));
const RiskMonitorView = React.lazy(() => import('./components/views/RiskMonitorView').then((module) => ({ default: module.RiskMonitorView })));
const AuditLogsView = React.lazy(() => import('./components/views/AuditLogsView').then((module) => ({ default: module.AuditLogsView })));
const KillSwitchSafetyView = React.lazy(() => import('./components/views/KillSwitchSafetyView').then((module) => ({ default: module.KillSwitchSafetyView })));
const FailureSimulatorView = React.lazy(() => import('./components/views/FailureSimulatorView').then((module) => ({ default: module.FailureSimulatorView })));
const ArchitectureRoadmapView = React.lazy(() => import('./components/views/ArchitectureRoadmapView').then((module) => ({ default: module.ArchitectureRoadmapView })));
const SystemDesignDocsView = React.lazy(() => import('./components/views/SystemDesignDocsView').then((module) => ({ default: module.SystemDesignDocsView })));
const TestingMatrixView = React.lazy(() => import('./components/views/TestingMatrixView').then((module) => ({ default: module.TestingMatrixView })));
const SettingsView = React.lazy(() => import('./components/views/SettingsView').then((module) => ({ default: module.SettingsView })));
import { generateSyntheticDailyBars, generateMarketSnapshot, validateMarketDataSeries } from './engines/marketDataEngine';
import { computeAllIndicators } from './engines/marketAnalysisEngine';
import { generateAIDecision } from './engines/aiDecisionEngine';
import { getNewsSentimentForSymbol } from './engines/newsEventEngine';
import { evaluateRiskGates, DEFAULT_RISK_CONFIG, RecentOrderContext } from './engines/riskEngine';
import { INITIAL_PORTFOLIO_STATE } from './engines/paperTradingEngine';
import { getKillSwitchState, triggerEmergencyKillSwitch, KillSwitchState } from './engines/killSwitchEngine';
import { OrderRequest, PortfolioState, RiskValidationVerdict, SystemExecutionMode } from './types/order';
import { RiskEngineConfig } from './types/risk';

export default function App() {
  const [activeView, setActiveView] = useState<NavViewId>('portfolio');
  const [executionMode, setExecutionMode] = useState<SystemExecutionMode>('PAPER');
  const [killSwitchState, setKillSwitchState] = useState<KillSwitchState>(getKillSwitchState());
  const [selectedSymbol, setSelectedSymbol] = useState('NIFTY50');
  const [bars, setBars] = useState(() => generateSyntheticDailyBars('NIFTY50', 120));
  const [marketSnapshot, setMarketSnapshot] = useState(() => generateMarketSnapshot('NIFTY50', bars[bars.length - 1].close));
  const [portfolio, setPortfolio] = useState<PortfolioState>(INITIAL_PORTFOLIO_STATE);
  const [orders, setOrders] = useState<OrderRequest[]>([]);
  const [riskConfig, setRiskConfig] = useState<RiskEngineConfig>({ ...DEFAULT_RISK_CONFIG });
  const [clockMs, setClockMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setClockMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const validationResult = useMemo(() => validateMarketDataSeries(bars), [bars]);
  const indicators = useMemo(() => computeAllIndicators(bars), [bars]);
  const isMarketDataStale = !Number.isFinite(marketSnapshot.timestamp) || marketSnapshot.timestamp > clockMs || clockMs - marketSnapshot.timestamp > riskConfig.maxDataStalenessMs || marketSnapshot.dataQuality.isStale;
  const killActive = killSwitchState.isGlobalTradingOff || killSwitchState.isEmergencyStopTripped || killSwitchState.isDailyLossLockTripped || killSwitchState.isApiFailureLockTripped || killSwitchState.isDataStaleLockTripped || killSwitchState.isAbnormalFrequencyLockTripped;
  const [aiDecision, setAiDecision] = useState(() => {
    const news = getNewsSentimentForSymbol(selectedSymbol);
    return generateAIDecision({ symbol: selectedSymbol, timestamp: Date.now(), currentPrice: marketSnapshot.lastPrice, indicators, newsSentiment: news.latestItem ? { headline: news.latestItem.headline, score: news.latestItem.sentimentScore, source: news.latestItem.source, timestamp: news.latestItem.timestamp } : undefined, currentMarketConditions: { spreadBps: ((marketSnapshot.ask - marketSnapshot.bid) / marketSnapshot.bid) * 10000, dataStalenessMs: Date.now() - marketSnapshot.timestamp } });
  });

  useEffect(() => {
    const dataStalenessMs = Math.max(0, Date.now() - marketSnapshot.timestamp);
    const spreadBps = marketSnapshot.bid > 0 ? ((marketSnapshot.ask - marketSnapshot.bid) / marketSnapshot.bid) * 10000 : Number.POSITIVE_INFINITY;
    const news = getNewsSentimentForSymbol(selectedSymbol);
    setAiDecision(generateAIDecision({
      symbol: selectedSymbol, timestamp: Date.now(), currentPrice: marketSnapshot.lastPrice, indicators,
      newsSentiment: news.latestItem ? { headline: news.latestItem.headline, score: news.latestItem.sentimentScore, source: news.latestItem.source, timestamp: news.latestItem.timestamp } : undefined,
      currentMarketConditions: { spreadBps, dataStalenessMs },
    }));
  }, [selectedSymbol, marketSnapshot, indicators]);

  const riskContext = useMemo<RecentOrderContext>(() => {
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    const lastOrderTimestamps: Record<string, number> = {};
    const recentOrders = orders.map((order) => ({ id: order.id, symbol: order.symbol, side: order.side, quantity: order.quantity, timestamp: order.timestamp ?? order.createdAt ?? 0 }));
    for (const order of recentOrders) {
      if (order.timestamp <= 0) continue;
      const previous = lastOrderTimestamps[order.symbol] ?? 0;
      if (order.timestamp > previous) lastOrderTimestamps[order.symbol] = order.timestamp;
    }
    const todayExecutedTradesCount = recentOrders.filter((order) => {
      if (order.timestamp <= 0) return false;
      const date = new Date(order.timestamp);
      return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}` === todayKey;
    }).length;
    return { lastOrderTimestamps, recentOrders, todayExecutedTradesCount, brokerHeartbeatActive: executionMode === 'PAPER', isEmergencyKillSwitchActive: killActive };
  }, [orders, killActive, executionMode]);

  const [currentVerdict, setCurrentVerdict] = useState<RiskValidationVerdict>(() => {
    const dummyOrder: OrderRequest = { id: 'INIT-AUDIT-01', orderId: 'INIT-AUDIT-01', clientOrderId: 'CLI-INIT-01', symbol: selectedSymbol, side: 'BUY', type: 'MARKET', quantity: 10, limitPrice: marketSnapshot.lastPrice, stopLossPrice: Math.round(marketSnapshot.lastPrice * 0.96), takeProfitPrice: Math.round(marketSnapshot.lastPrice * 1.08), executionMode: 'PAPER', timestamp: Date.now() };
    return evaluateRiskGates(dummyOrder, INITIAL_PORTFOLIO_STATE, marketSnapshot, { isEmergencyKillSwitchActive: killActive }, riskConfig);
  });

  useEffect(() => {
    const referencePrice = marketSnapshot.lastPrice;
    const dummyOrder: OrderRequest = {
      id: `VIEW-AUD-${Date.now()}`, orderId: `VIEW-AUD-${Date.now()}`, clientOrderId: `CLI-VIEW-${Date.now()}`,
      symbol: selectedSymbol, side: 'BUY', type: 'MARKET', quantity: 1, limitPrice: referencePrice,
      stopLossPrice: referencePrice * 0.96, takeProfitPrice: referencePrice * 1.08,
      executionMode: 'PAPER', timestamp: Date.now(),
    };
    setCurrentVerdict(evaluateRiskGates(dummyOrder, portfolio, marketSnapshot, riskContext, riskConfig));
  }, [selectedSymbol, marketSnapshot, portfolio, riskContext, riskConfig, clockMs]);

  const handleSelectSymbol = useCallback((newSymbol: string) => {
    setSelectedSymbol(newSymbol);
    const newBars = generateSyntheticDailyBars(newSymbol, 120);
    setBars(newBars);
    const newSnap = generateMarketSnapshot(newSymbol, newBars[newBars.length - 1].close);
    setMarketSnapshot(newSnap);
  }, []);

  const handleOrderExecuted = (newPortfolio: PortfolioState, executedOrder: OrderRequest) => { setPortfolio(newPortfolio); setOrders(prev => [executedOrder, ...prev]); };
  const handleHeaderKillSwitch = () => setKillSwitchState(triggerEmergencyKillSwitch(killSwitchState, 'Header emergency kill switch pressed'));
  const failedRiskChecksCount = currentVerdict.checks.filter(c => !c.passed).length;

  return <div id="quantpulse-platform-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-blue-600 selection:text-white">
    <Header executionMode={executionMode} killSwitchState={killSwitchState} onTriggerKillSwitch={handleHeaderKillSwitch} dailyPnL={portfolio.dailyPnL} equity={portfolio.equity} isStaleData={isMarketDataStale} maxDataStalenessMs={riskConfig.maxDataStalenessMs} activeView={activeView} />
    <div className="flex-1 flex flex-col md:flex-row min-h-0 min-w-0 overflow-hidden">
      <div className="md:hidden border-b border-slate-800 bg-slate-900 p-2">
        <label htmlFor="mobile-view-select" className="sr-only">Choose QuantPulse section</label>
        <select
          id="mobile-view-select"
          aria-label="Choose QuantPulse section"
          value={activeView}
          onChange={(event) => setActiveView(event.target.value as NavViewId)}
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="portfolio">Portfolio &amp; Capital</option>
          <option value="market">Market Overview</option>
          <option value="analysis">Market Analysis</option>
          <option value="news">News &amp; Macro Events</option>
          <option value="ai">AI Decision Engine</option>
          <option value="strategy">Strategy Status</option>
          <option value="backtest">Backtesting Lab</option>
          <option value="paper">Paper Trading Console</option>
          <option value="orders">Orders &amp; Trade History</option>
          <option value="risk">Risk Monitor</option>
          <option value="killswitch">Kill Switch &amp; Safety</option>
          <option value="audit">Audit Trail</option>
          <option value="failure_sim">Failure Simulation Lab</option>
          <option value="roadmap">Architecture &amp; Roadmap</option>
          <option value="system_design">Data Model &amp; APIs</option>
          <option value="testing">Testing Matrix</option>
          <option value="settings">Risk Rules &amp; Settings</option>
        </select>
      </div>
      <Sidebar activeView={activeView} onSelectView={setActiveView} failedRiskChecksCount={failedRiskChecksCount} />
      <main className="flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-auto p-3 sm:p-4 md:p-6 bg-slate-950/60"><div className="w-full max-w-7xl min-w-0 mx-auto">
        <React.Suspense fallback={<div role="status" aria-live="polite" className="rounded-lg border border-slate-800 bg-slate-900 p-4 text-sm text-slate-400">Loading QuantPulse view…</div>}>
        {activeView === 'portfolio' && <PortfolioView portfolio={portfolio} riskConfig={riskConfig} />}
        {activeView === 'market' && <MarketOverviewView selectedSymbol={selectedSymbol} onSelectSymbol={handleSelectSymbol} bars={bars} snapshot={marketSnapshot} validationResult={validationResult} isStaleData={isMarketDataStale} />}
        {activeView === 'analysis' && <MarketAnalysisView symbol={selectedSymbol} indicators={indicators} currentPrice={marketSnapshot.lastPrice} />}
        {activeView === 'news' && <NewsEventView />}
        {activeView === 'ai' && <AiDecisionView decision={aiDecision} indicators={indicators} currentPrice={marketSnapshot.lastPrice} symbol={selectedSymbol} marketSnapshot={marketSnapshot} onRefreshDecision={setAiDecision} />}
        {activeView === 'strategy' && <StrategyStatusView symbol={selectedSymbol} bars={bars} />}
        {activeView === 'backtest' && <BacktestingLabView bars={bars} symbol={selectedSymbol} />}
        {activeView === 'paper' && <PaperTradingView executionMode={executionMode} riskConfig={riskConfig} portfolio={portfolio} marketSnapshot={marketSnapshot} isEmergencyKillSwitchActive={killActive} riskContext={riskContext} onOrderExecuted={handleOrderExecuted} onRiskVerdictGenerated={setCurrentVerdict} />}
        {activeView === 'orders' && <OrdersHistoryView orders={orders} />}
        {activeView === 'risk' && <RiskMonitorView riskConfig={riskConfig} currentVerdict={currentVerdict} portfolio={portfolio} marketSnapshot={marketSnapshot} riskContext={riskContext} onNewVerdict={setCurrentVerdict} />}
        {activeView === 'audit' && <AuditLogsView />}
        {activeView === 'killswitch' && <KillSwitchSafetyView killSwitchState={killSwitchState} portfolio={portfolio} onKillSwitchChanged={setKillSwitchState} />}
        {activeView === 'failure_sim' && <FailureSimulatorView riskConfig={riskConfig} portfolio={portfolio} marketSnapshot={marketSnapshot} onUpdateSnapshot={setMarketSnapshot} onUpdateKillSwitch={setKillSwitchState} onRiskVerdictGenerated={setCurrentVerdict} />}
        {activeView === 'roadmap' && <ArchitectureRoadmapView />}
        {activeView === 'system_design' && <SystemDesignDocsView />}
        {activeView === 'testing' && <TestingMatrixView />}
        {activeView === 'settings' && <SettingsView executionMode={executionMode} riskConfig={riskConfig} onUpdateExecutionMode={setExecutionMode} onRiskConfigSaved={(nextConfig) => setRiskConfig({ ...nextConfig })} />}
      </React.Suspense>
      </div></main>
    </div>
  </div>;
}
