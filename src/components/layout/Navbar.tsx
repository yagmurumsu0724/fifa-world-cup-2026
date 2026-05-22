import React from 'react';
import {
  Home, Tv2, Users, Trophy, BookOpen, Bot, MessageCircle, Settings,
  Wifi, WifiOff, Bell, BellOff, TerminalSquare, CalendarDays, Globe
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';
import type { TabName } from '../../types';

const NAV_ITEMS: { tab: TabName; icon: React.ElementType; key: string; badge?: string }[] = [
  { tab: 'home',       icon: Home,           key: 'nav.home' },
  { tab: 'match',      icon: Tv2,            key: 'nav.match', badge: 'CANLI' },
  { tab: 'fixture',    icon: CalendarDays,   key: 'nav.fixture' },
  { tab: 'countries',  icon: Globe,          key: 'nav.countries' },
  { tab: 'squad',      icon: Users,          key: 'nav.squad' },
  { tab: 'tournament', icon: Trophy,         key: 'nav.tournament' },
  { tab: 'archive',    icon: BookOpen,       key: 'nav.archive' },
  { tab: 'ai',         icon: Bot,            key: 'nav.ai' },
  { tab: 'community',  icon: MessageCircle,  key: 'nav.community' },
  { tab: 'settings',   icon: Settings,       key: 'nav.settings' },
];

export default function Navbar() {
  const { state, dispatch } = useApp();
  const { activeTab, preferences, offlineMode, notifications } = state;
  const locale = preferences.locale;
  const unread = notifications.filter(n => !n.isRead).length;

  const setTab = (tab: TabName) => dispatch({ type: 'SET_TAB', tab });

  // Masaüstü Sidebar
  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Ana Navigasyon">
        {/* Logo */}
        <div className="navbar-logo">
          <div style={{ fontSize: '2rem', marginBottom: '4px' }}>🇹🇷</div>
          <div className="navbar-logo-title">TÜRKİYE 2026</div>
          <div className="navbar-logo-sub">Futbol Zeka Platformu</div>
        </div>

        {/* Nav Linkleri */}
        <div className="navbar-nav">
          {NAV_ITEMS.map(({ tab, icon: Icon, key, badge }) => (
            <div
              key={tab}
              id={`nav-${tab}`}
              className={`nav-item${activeTab === tab ? ' active' : ''}`}
              onClick={() => setTab(tab)}
              role="button"
              tabIndex={0}
              aria-label={t(key, locale)}
              aria-current={activeTab === tab ? 'page' : undefined}
              onKeyDown={e => e.key === 'Enter' && setTab(tab)}
            >
              <Icon size={18} />
              <span>{t(key, locale)}</span>
              {badge && state.match.status === 'live' && (
                <span className="nav-badge">{badge}</span>
              )}
              {tab === 'ai' && unread > 0 && (
                <span className="nav-badge">{unread}</span>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="navbar-footer">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '8px' }}>
            <button
              className="btn btn-ghost btn-sm"
              style={{ padding: '4px 8px' }}
              title={offlineMode ? 'Çevrimiçi' : 'Çevrimdışı Mod'}
              onClick={() => dispatch({ type: 'SET_OFFLINE_MODE', offline: !offlineMode })}
              aria-label="Çevrimdışı Mod Toggle"
            >
              {offlineMode ? <WifiOff size={14} /> : <Wifi size={14} />}
            </button>
            <button
              className="btn btn-ghost btn-sm"
              style={{ padding: '4px 8px' }}
              title="Konsol"
              onClick={() => dispatch({ type: 'TOGGLE_CONSOLE' })}
              aria-label="Konsol Toggle"
            >
              <TerminalSquare size={14} />
            </button>
            <button
              className="btn btn-ghost btn-sm"
              style={{ padding: '4px 8px' }}
              title="Bildirimler"
              onClick={() => dispatch({ type: 'SET_NOTIFICATIONS_ENABLED', enabled: !preferences.notificationsEnabled })}
              aria-label="Bildirim Toggle"
            >
              {preferences.notificationsEnabled ? <Bell size={14} /> : <BellOff size={14} />}
            </button>
          </div>
          <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
            {state.sessionType === 'guest' ? '👤 Misafir' : '✅ Üye'} · v2.0
          </div>
        </div>
      </nav>

      {/* Mobil Alt Navigasyon */}
      <nav className="bottom-navbar" role="navigation" aria-label="Alt Navigasyon">
        <div className="bottom-navbar-inner">
          {NAV_ITEMS.slice(0, 5).map(({ tab, icon: Icon, key }) => (
            <div
              key={tab}
              id={`bottom-nav-${tab}`}
              className={`bottom-nav-item${activeTab === tab ? ' active' : ''}`}
              onClick={() => setTab(tab)}
              role="button"
              tabIndex={0}
              aria-label={t(key, locale)}
              onKeyDown={e => e.key === 'Enter' && setTab(tab)}
            >
              <Icon size={20} />
              <span style={{ fontSize: '8px' }}>{t(key, locale).split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}
