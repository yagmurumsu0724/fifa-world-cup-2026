import React, { createContext, useContext, useReducer, useEffect, useRef, useCallback } from 'react';
import type { AppState, AppMatchState, MatchEvent, TabName, ThemeName, LocaleCode, AppNotification, AIMessage, NetworkQuality } from '../types';
import { INITIAL_MATCH, TURKEY_SQUAD } from '../data/turkeyData';
import { RTL_LOCALES } from '../i18n/translations';
import confetti from 'canvas-confetti';

// ─── Başlangıç Durumu ────────────────────────────────────────────────────────
const INITIAL_STATE: AppState = {
  sessionType: 'guest',
  aiQueryCount: 0,
  preferences: {
    theme: 'karanlik-safir',
    locale: 'tr',
    notificationsEnabled: true,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    lowBandwidthMode: false,
  },
  match: INITIAL_MATCH,
  simSpeed: 1,
  simRunning: false, // Turnuva henüz başlamadı, simülasyon kapalı
  offlineMode: false,
  networkQuality: '4g',
  notifications: [],
  aiMessages: [
    {
      id: 'ai-welcome',
      role: 'assistant',
      content: '🤖 Merhaba! Ben Türkiye Milli Takımı\'nın AI Taktik Asistanıyım. Canlı maç verilerine erişimim var — taktik sorularınızı, oyuncu analizlerinizi veya maçın gidişatını sorabilirsiniz.',
      timestamp: Date.now(),
    }
  ],
  activeTab: 'home',
  showConsole: false,
};

// ─── Action Tipleri ───────────────────────────────────────────────────────────
type Action =
  | { type: 'SET_TAB'; tab: TabName }
  | { type: 'SET_THEME'; theme: ThemeName }
  | { type: 'SET_LOCALE'; locale: LocaleCode }
  | { type: 'SET_SESSION'; sessionType: 'guest' | 'authenticated' }
  | { type: 'SET_SIM_SPEED'; speed: number }
  | { type: 'SET_SIM_RUNNING'; running: boolean }
  | { type: 'SET_OFFLINE_MODE'; offline: boolean }
  | { type: 'SET_LOW_BANDWIDTH'; enabled: boolean }
  | { type: 'SET_NETWORK_QUALITY'; quality: NetworkQuality }
  | { type: 'SET_NOTIFICATIONS_ENABLED'; enabled: boolean }
  | { type: 'TOGGLE_CONSOLE' }
  | { type: 'UPDATE_MATCH'; match: Partial<AppMatchState> }
  | { type: 'ADD_EVENT'; event: MatchEvent }
  | { type: 'ADD_NOTIFICATION'; notification: AppNotification }
  | { type: 'MARK_NOTIFICATION_READ'; id: string }
  | { type: 'ADD_AI_MESSAGE'; message: AIMessage }
  | { type: 'UPDATE_AI_MESSAGE'; id: string; content: string }
  | { type: 'INCREMENT_AI_QUERY' }
  | { type: 'TICK_SIMULATION' };

// ─── Reducer ─────────────────────────────────────────────────────────────────
function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_TAB':
      return { ...state, activeTab: action.tab };

    case 'SET_THEME':
      return { ...state, preferences: { ...state.preferences, theme: action.theme } };

    case 'SET_LOCALE':
      return { ...state, preferences: { ...state.preferences, locale: action.locale } };

    case 'SET_SESSION':
      return { ...state, sessionType: action.sessionType, aiQueryCount: 0 };

    case 'SET_SIM_SPEED':
      return { ...state, simSpeed: action.speed };

    case 'SET_SIM_RUNNING':
      return { ...state, simRunning: action.running };

    case 'SET_OFFLINE_MODE':
      return { ...state, offlineMode: action.offline, networkQuality: action.offline ? 'offline' : '4g' };

    case 'SET_LOW_BANDWIDTH':
      return { ...state, preferences: { ...state.preferences, lowBandwidthMode: action.enabled } };

    case 'SET_NETWORK_QUALITY':
      return { ...state, networkQuality: action.quality };

    case 'SET_NOTIFICATIONS_ENABLED':
      return { ...state, preferences: { ...state.preferences, notificationsEnabled: action.enabled } };

    case 'TOGGLE_CONSOLE':
      return { ...state, showConsole: !state.showConsole };

    case 'UPDATE_MATCH':
      return { ...state, match: { ...state.match, ...action.match, lastUpdated: Date.now() } };

    case 'ADD_EVENT': {
      const newEvents = [...state.match.events, action.event].sort((a, b) => a.minute - b.minute);
      return { ...state, match: { ...state.match, events: newEvents } };
    }

    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.notification, ...state.notifications].slice(0, 50) };

    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n => n.id === action.id ? { ...n, isRead: true } : n),
      };

    case 'ADD_AI_MESSAGE':
      return { ...state, aiMessages: [...state.aiMessages, action.message] };

    case 'UPDATE_AI_MESSAGE':
      return {
        ...state,
        aiMessages: state.aiMessages.map(m =>
          m.id === action.id ? { ...m, content: action.content, isLoading: false } : m
        ),
      };

    case 'INCREMENT_AI_QUERY':
      return { ...state, aiQueryCount: state.aiQueryCount + 1 };
    case 'TICK_SIMULATION': {
      if (!state.simRunning || state.offlineMode || state.match.status === 'finished' || state.match.status === 'scheduled' || state.match.status === 'upcoming') return state;
      const newMinute = state.match.status === 'halftime' ? state.match.minute : Math.min(state.match.minute + 1, 90);
      const newStatus = newMinute >= 45 && newMinute < 46 && state.match.status === 'live' ? 'halftime'
        : newMinute >= 90 ? 'finished' : 'live';

      // xG güncelleme
      const lastXG = state.match.xGHistory[state.match.xGHistory.length - 1];
      const newXG = {
        minute: newMinute,
        homeXG: Math.min(4, (lastXG?.homeXG ?? state.match.stats.xG.home) + (Math.random() * 0.04)),
        awayXG: Math.min(4, (lastXG?.awayXG ?? state.match.stats.xG.away) + (Math.random() * 0.03)),
        timestamp: Date.now(),
      };

      // Momentum güncelleme
      const currentMomentum = state.match.score.home > state.match.score.away
        ? 20 + Math.random() * 30
        : state.match.score.home === state.match.score.away
          ? (Math.random() - 0.5) * 40
          : -20 - Math.random() * 30;

      const newMomentum = {
        minute: newMinute,
        value: currentMomentum,
        timestamp: Date.now(),
      };

      // Possession küçük dalgalanma
      const homePos = Math.max(35, Math.min(65, state.match.stats.possession.home + (Math.random() - 0.5) * 2));

      return {
        ...state,
        match: {
          ...state.match,
          minute: newMinute,
          status: newStatus,
          xGHistory: [...state.match.xGHistory, newXG].slice(-90),
          momentumHistory: [...state.match.momentumHistory, newMomentum].slice(-90),
          stats: {
            ...state.match.stats,
            possession: { home: Math.round(homePos), away: Math.round(100 - homePos) },
          },
          lastUpdated: Date.now(),
        },
      };
    }

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  // Yardımcı fonksiyonlar
  addGoal: (team: 'home' | 'away') => void;
  addShot: (team: 'home' | 'away') => void;
  addYellowCard: (team: 'home' | 'away') => void;
  addRedCard: (team: 'home' | 'away') => void;
  addSubstitution: (team: 'home' | 'away') => void;
  sendAIMessage: (content: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// ─── Konfeti ──────────────────────────────────────────────────────────────────
function fireGoalConfetti() {
  const colors = ['#e8001d', '#ffffff', '#e8001d', '#ffd700'];
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors });
  setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 }, colors }), 200);
  setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 }, colors }), 400);
}

// ─── Simüle AI yanıtları ─────────────────────────────────────────────────────
function generateAIResponse(query: string, state: AppState): string {
  const { match } = state;
  const q = query.toLowerCase();

  if (match.status === 'scheduled' || match.status === 'upcoming') {
    return `🤖 **Turnuva Öncesi Analiz:**\n\nŞu anda turnuva başlamadığı için canlı maç verisi akışı yok. İlk maçımız **14 Haziran 2026** tarihinde **Avustralya**'ya karşı oynanacak.\n\nKadro analizi, oyuncu form durumları veya grup stratejileri hakkında sorular sorabilirsiniz.`;
  }

  if (q.includes('arda') || q.includes('güler')) {
    const arda = TURKEY_SQUAD.find(p => p.id === 'arda-guler');
    return `🌟 **Arda Güler Analizi:**\n\nArda, ${match.minute}. dakikada oyunu yönetiyor. xG katkısı çok yüksek. Real Madrid formasıyla kazandığı tecrübe, milli takımımızın en büyük silahı.`;
  }

  if (q.includes('skor') || q.includes('maç') || q.includes('durum')) {
    return `📊 **Canlı Maç Raporu (${match.minute}. Dakika):**\n\n🇹🇷 Türkiye **${match.score.home}** — **${match.score.away}** ${match.awayTeam}\n\nTop Hakimiyeti: Türkiye %${match.stats.possession.home} | Rakip %${match.stats.possession.away}`;
  }

  return `🤖 **Taktik Analiz:**\n\nTurnuva boyunca takımımızın 4-2-3-1 formasyonunda oynaması bekleniyor. Hakan Çalhanoğlu ve İsmail Yüksek orta sahayı organize edecek. İlk hedefimiz Avustralya maçından 3 puanla ayrılmak.`;
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Tema ve RTL uygulama
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.preferences.theme);
    document.documentElement.dir = RTL_LOCALES.includes(state.preferences.locale) ? 'rtl' : 'ltr';
    document.documentElement.lang = state.preferences.locale;
    document.documentElement.classList.toggle('reduce-motion', state.preferences.reducedMotion);
    document.documentElement.classList.toggle('low-bandwidth', state.preferences.lowBandwidthMode);
  }, [state.preferences]);

  // Simülasyon motoru
  useEffect(() => {
    if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    if (state.simRunning && !state.offlineMode) {
      const interval = Math.max(500, 3000 / state.simSpeed);
      simIntervalRef.current = setInterval(() => {
        dispatch({ type: 'TICK_SIMULATION' });
      }, interval);
    }
    return () => { if (simIntervalRef.current) clearInterval(simIntervalRef.current); };
  }, [state.simRunning, state.simSpeed, state.offlineMode]);

  // localStorage tercih kaydetme
  useEffect(() => {
    try {
      localStorage.setItem('turkey2026_prefs', JSON.stringify(state.preferences));
    } catch (_) { /* Sessizce geç */ }
  }, [state.preferences]);

  // ─── Yardımcı Fonksiyonlar ──────────────────────────────────────────────
  const addGoal = useCallback((team: 'home' | 'away') => {
    const isHome = team === 'home';
    const scorer = isHome
      ? TURKEY_SQUAD.filter(p => ['ST', 'LW', 'RW', 'CAM'].includes(p.position))[Math.floor(Math.random() * 4)]
      : { name: 'Portekizli Oyuncu', shortName: 'Por. Oyuncu' };

    const newScore = {
      home: state.match.score.home + (isHome ? 1 : 0),
      away: state.match.score.away + (isHome ? 0 : 1),
    };

    const event: MatchEvent = {
      id: `goal-${Date.now()}`,
      type: 'goal',
      minute: state.match.minute,
      team,
      playerId: isHome ? (scorer as typeof TURKEY_SQUAD[0]).id : undefined,
      playerName: scorer.name,
      description: isHome
        ? `⚽ GOL! ${scorer.shortName ?? scorer.name} attı! Türkiye ${newScore.home}-${newScore.away}`
        : `⚽ Eşitleme! Portekiz ${newScore.home}-${newScore.away}`,
      xGBefore: state.match.stats.xG.home,
      xGAfter: state.match.stats.xG.home + 1,
      timestamp: Date.now(),
      isVerified: true,
    };

    dispatch({ type: 'ADD_EVENT', event });
    dispatch({ type: 'UPDATE_MATCH', match: { score: newScore } });

    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: 'goal',
      priority: 'CRITICAL',
      title: isHome ? '⚽ GOL! TÜRKİYE!' : '⚽ Portekiz Golü',
      message: event.description,
      timestamp: Date.now(),
      isRead: false,
      triggerConfetti: isHome,
    };
    dispatch({ type: 'ADD_NOTIFICATION', notification: notif });

    if (isHome && !state.preferences.reducedMotion) {
      fireGoalConfetti();
    }
  }, [state.match, state.preferences.reducedMotion]);

  const addShot = useCallback((team: 'home' | 'away') => {
    const isHome = team === 'home';
    const shooter = isHome ? TURKEY_SQUAD[Math.floor(Math.random() * 5) + 8] : { name: 'Portekizli Oyuncu' };
    const onTarget = Math.random() > 0.4;

    const event: MatchEvent = {
      id: `shot-${Date.now()}`,
      type: onTarget ? 'shot_on_target' : 'shot_off_target',
      minute: state.match.minute,
      team,
      playerName: shooter.name,
      description: onTarget
        ? `🎯 İsabetli Şut! ${shooter.name} kaleciye zor anlar yaşattı`
        : `💨 Kaçan Şut! ${shooter.name}'nin vuruşu direkten döndü`,
      timestamp: Date.now(),
      isVerified: true,
    };

    dispatch({ type: 'ADD_EVENT', event });
    dispatch({
      type: 'UPDATE_MATCH',
      match: {
        stats: {
          ...state.match.stats,
          shots: { home: state.match.stats.shots.home + (isHome ? 1 : 0), away: state.match.stats.shots.away + (isHome ? 0 : 1) },
          shotsOnTarget: onTarget
            ? { home: state.match.stats.shotsOnTarget.home + (isHome ? 1 : 0), away: state.match.stats.shotsOnTarget.away + (isHome ? 0 : 1) }
            : state.match.stats.shotsOnTarget,
        },
      },
    });
  }, [state.match]);

  const addYellowCard = useCallback((team: 'home' | 'away') => {
    const isHome = team === 'home';
    const player = isHome ? TURKEY_SQUAD[Math.floor(Math.random() * TURKEY_SQUAD.length)] : { name: 'Portekizli Oyuncu' };
    const event: MatchEvent = {
      id: `yc-${Date.now()}`, type: 'yellow_card', minute: state.match.minute, team,
      playerName: player.name, description: `🟨 Sarı Kart: ${player.name} faul için kartını gördü`,
      timestamp: Date.now(), isVerified: true,
    };
    dispatch({ type: 'ADD_EVENT', event });
    dispatch({ type: 'ADD_NOTIFICATION', notification: { id: `notif-${Date.now()}`, type: 'yellow_card', priority: 'INFO', title: '🟨 Sarı Kart', message: event.description, timestamp: Date.now(), isRead: false } });
  }, [state.match.minute]);

  const addRedCard = useCallback((team: 'home' | 'away') => {
    const isHome = team === 'home';
    const player = isHome ? TURKEY_SQUAD[Math.floor(Math.random() * TURKEY_SQUAD.length)] : { name: 'Portekizli Oyuncu' };
    const event: MatchEvent = {
      id: `rc-${Date.now()}`, type: 'red_card', minute: state.match.minute, team,
      playerName: player.name, description: `🟥 KIRMIZI KART! ${player.name} oyun dışı!`,
      timestamp: Date.now(), isVerified: true,
    };
    dispatch({ type: 'ADD_EVENT', event });
    dispatch({ type: 'ADD_NOTIFICATION', notification: { id: `notif-${Date.now()}`, type: 'red_card', priority: 'CRITICAL', title: '🟥 Kırmızı Kart!', message: event.description, timestamp: Date.now(), isRead: false } });
  }, [state.match.minute]);

  const addSubstitution = useCallback((team: 'home' | 'away') => {
    const isHome = team === 'home';
    const outPlayer = TURKEY_SQUAD[Math.floor(Math.random() * 8)];
    const inPlayer = TURKEY_SQUAD[Math.floor(Math.random() * 3) + 10];
    const event: MatchEvent = {
      id: `sub-${Date.now()}`, type: 'substitution', minute: state.match.minute, team,
      playerName: outPlayer.name, assistPlayerName: inPlayer.name,
      description: isHome ? `🔄 Değişiklik: ${outPlayer.shortName} çıkıyor → ${inPlayer.shortName} giriyor` : `🔄 Portekiz değişiklik yapıyor`,
      timestamp: Date.now(), isVerified: true,
    };
    dispatch({ type: 'ADD_EVENT', event });
  }, [state.match.minute]);

  const sendAIMessage = useCallback((content: string) => {
    if (state.sessionType === 'guest' && state.aiQueryCount >= 2) return;

    const userMsg: AIMessage = { id: `user-${Date.now()}`, role: 'user', content, timestamp: Date.now() };
    const loadingMsg: AIMessage = { id: `ai-${Date.now()}`, role: 'assistant', content: '', timestamp: Date.now(), isLoading: true };

    dispatch({ type: 'ADD_AI_MESSAGE', message: userMsg });
    dispatch({ type: 'ADD_AI_MESSAGE', message: loadingMsg });
    dispatch({ type: 'INCREMENT_AI_QUERY' });

    // Simüle AI gecikme (600-1200ms)
    const delay = 600 + Math.random() * 600;
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      const response = generateAIResponse(content, state);
      dispatch({ type: 'UPDATE_AI_MESSAGE', id: loadingMsg.id, content: response });
    }, delay);
  }, [state]);

  const value: AppContextValue = {
    state, dispatch,
    addGoal, addShot, addYellowCard, addRedCard, addSubstitution, sendAIMessage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
