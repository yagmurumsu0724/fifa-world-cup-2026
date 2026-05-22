import React, { Suspense } from 'react';
import './index.css';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import HomeDashboard from './components/Home/HomeDashboard';
import MatchCenter from './components/Match/MatchCenter';
import SquadIntelligence from './components/Squad/SquadIntelligence';
import { TournamentTracker, HistoricalArchive } from './components/Tournament/TournamentAndArchive';
import AIInsights from './components/AI/AIInsights';
import { CommunityHub, SettingsPanel } from './components/Community/CommunityAndSettings';
import ToastContainer from './components/shared/Toast';
import FixturePage from './components/Fixture/FixturePage';
import CountriesPage from './components/Countries/CountriesPage';

// ─── Durum Çubuğu ─────────────────────────────────────────────────────────────
function StatusBar() {
  const { state } = useApp();
  const { match, offlineMode, preferences } = state;

  return (
    <div className="status-bar">
      {match.status === 'live' && !offlineMode && (
        <span className="badge badge-live">🔴 CANLI · {match.minute}′</span>
      )}
      {offlineMode && (
        <span className="badge badge-danger">⚡ ÇEVRİMDIŞI</span>
      )}
      {preferences.lowBandwidthMode && (
        <span className="badge badge-warning">🔋 PERFORMANS MODU</span>
      )}
      <span className="badge badge-muted">🇹🇷 {match.score.home} — {match.score.away} 🇵🇹</span>
      <div className="status-bar-spacer" />
      <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
        {match.dataSource === 'simulated' ? '🔵 SİMÜLASYON' : '🟢 CANLI VERİ'} ·{' '}
        {new Date().toLocaleTimeString('tr-TR')}
      </span>
    </div>
  );
}

// ─── İçerik Yönlendirici ──────────────────────────────────────────────────────
function PageContent() {
  const { state } = useApp();

  const pages: Record<string, React.ReactNode> = {
    home:       <HomeDashboard />,
    match:      <MatchCenter />,
    fixture:    <FixturePage />,
    countries:  <CountriesPage />,
    squad:      <SquadIntelligence />,
    tournament: <TournamentTracker />,
    archive:    <HistoricalArchive />,
    ai:         <AIInsights />,
    community:  <CommunityHub />,
    settings:   <SettingsPanel />,
  };

  return (
    <Suspense fallback={
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px', animation: 'badge-pulse 1s infinite' }}>⚽</div>
          <div style={{ color: 'var(--text-muted)' }}>Yükleniyor...</div>
        </div>
      </div>
    }>
      {pages[state.activeTab] ?? <HomeDashboard />}
    </Suspense>
  );
}

// ─── Ana Uygulama ─────────────────────────────────────────────────────────────
function AppInner() {
  return (
    <div className="app-layout">
      {/* Navigasyon */}
      <Navbar />

      {/* Ana İçerik */}
      <main className="main-content" role="main">
        <StatusBar />
        <PageContent />
      </main>

      {/* Toast Bildirimleri */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
