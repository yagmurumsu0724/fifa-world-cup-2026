// Türkiye 2026 Futbol Zeka Platformu — Tip Sistemi
// Tüm veri modellerinin merkezi tanım dosyası

export type ThemeName =
  | 'ay-yildiz'
  | 'karanlik-safir'
  | 'altin-cag'
  | 'bogaz-esintisi'
  | 'taktik-tahtasi'
  | 'kapadokya'
  | 'efes-mermer'
  | 'retro-2002';

export type LocaleCode =
  | 'tr' | 'en' | 'de' | 'es' | 'fr' | 'it' | 'pt' | 'nl'
  | 'ru' | 'ja' | 'zh' | 'ko' | 'ar' | 'el' | 'fa' | 'pl'
  | 'sv' | 'hr' | 'uk' | 'ka';

export type NetworkQuality = '4g' | '3g' | '2g' | 'offline';

export type SessionType = 'guest' | 'authenticated';

export type Position = 'GK' | 'CB' | 'LB' | 'RB' | 'CDM' | 'CM' | 'CAM' | 'LW' | 'RW' | 'ST' | 'LWB' | 'RWB';

export type MatchStatus = 'scheduled' | 'prematch' | 'live' | 'halftime' | 'finished' | 'upcoming';

export type EventType =
  | 'goal' | 'yellow_card' | 'red_card' | 'substitution'
  | 'shot_on_target' | 'shot_off_target' | 'corner' | 'foul'
  | 'offside' | 'var_check' | 'penalty' | 'injury' | 'match_start'
  | 'halftime' | 'match_end';

export type NotificationPriority = 'CRITICAL' | 'INFO' | 'OPTIONAL' | 'LOW';

export interface Player {
  id: string;
  name: string;
  shortName: string;
  number: number;
  position: Position;
  club: string;
  clubLogo?: string;
  nationality: string;
  age: number;
  height: number;
  weight: number;
  foot: 'left' | 'right' | 'both';
  caps: number;
  goals: number;
  assists: number;
  rating: number;
  form: number[]; // Son 5 maç puanı
  stats: PlayerStats;
  injury?: string;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
  photoUrl?: string;
  biography?: string;
}

export interface PlayerStats {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  tactical: number;
  // Bu maç istatistikleri
  shotsTotal?: number;
  shotsOnTarget?: number;
  xG?: number;
  passAccuracy?: number;
  touches?: number;
  duelsWon?: number;
  distanceCovered?: number;
}

export interface MatchEvent {
  id: string;
  type: EventType;
  minute: number;
  extraMinute?: number;
  team: 'home' | 'away';
  playerId?: string;
  playerName?: string;
  assistPlayerId?: string;
  assistPlayerName?: string;
  description: string;
  xGBefore?: number;
  xGAfter?: number;
  timestamp: number;
  isVerified: boolean;
}

export interface MatchStatistics {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  offsides: { home: number; away: number };
  passAccuracy: { home: number; away: number };
  distanceCovered: { home: number; away: number };
  xG: { home: number; away: number };
  bigChances: { home: number; away: number };
}

export interface MomentumPoint {
  minute: number;
  value: number; // -100 (away dominant) to +100 (home dominant)
  timestamp: number;
}

export interface XGPoint {
  minute: number;
  homeXG: number;
  awayXG: number;
  timestamp: number;
}

export interface Squad {
  formation: string;
  players: { player: Player; position: Position; x: number; y: number }[];
}

export interface AppMatchState {
  matchId: string;
  status: MatchStatus;
  minute: number;
  extraTime: number;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  score: { home: number; away: number };
  events: MatchEvent[];
  stats: MatchStatistics;
  homeSquad: Squad;
  awaySquad: Squad;
  xGHistory: XGPoint[];
  momentumHistory: MomentumPoint[];
  weather: WeatherData;
  stadium: string;
  city: string;
  attendance: number;
  referee: string;
  lastUpdated: number;
  dataSource: 'live' | 'cache' | 'offline' | 'simulated';
  staleness: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: 'clear' | 'cloudy' | 'rain' | 'storm';
  icon: string;
}

export interface GroupStanding {
  position: number;
  team: string;
  flag: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface TournamentMatch {
  id: string;
  round: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  score?: { home: number; away: number };
  status: MatchStatus;
  date: string;
  stadium: string;
}

export interface HistoricalMatch {
  id: string;
  year: number;
  tournament: string;
  stage: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  score: { home: number; away: number };
  scorers: string[];
  formation: string;
  significance: string;
  description: string;
  players: string[];
}

export interface AppNotification {
  id: string;
  type: EventType;
  priority: NotificationPriority;
  title: string;
  message: string;
  timestamp: number;
  isRead: boolean;
  triggerConfetti?: boolean;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  isLoading?: boolean;
  contextSnapshot?: Partial<AppMatchState>;
}

export interface UserPreferences {
  theme: ThemeName;
  locale: LocaleCode;
  notificationsEnabled: boolean;
  reducedMotion: boolean;
  lowBandwidthMode: boolean;
}

export interface AppState {
  // Oturum
  sessionType: SessionType;
  aiQueryCount: number;
  // Tercihler
  preferences: UserPreferences;
  // Maç
  match: AppMatchState;
  // Simülasyon kontrolleri
  simSpeed: number;
  simRunning: boolean;
  offlineMode: boolean;
  networkQuality: NetworkQuality;
  // Bildirimler
  notifications: AppNotification[];
  // AI Chat
  aiMessages: AIMessage[];
  // UI
  activeTab: TabName;
  showConsole: boolean;
}

export type TabName = 'home' | 'match' | 'fixture' | 'countries' | 'squad' | 'tournament' | 'archive' | 'ai' | 'community' | 'settings';

export interface TranslationDictionary {
  [key: string]: string | TranslationDictionary;
}
