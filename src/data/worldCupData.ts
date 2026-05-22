/**
 * 2026 FIFA DÜNYA KUPASI — GERÇEK VERİ KATMANI
 * Kaynak: Kullanıcının sağladığı tam fikstür takvimi
 * 48 Takım · 12 Grup · 104 Maç
 */

export interface WCTeam {
  id: string;
  name: string;          // Türkçe ad
  nameEn: string;        // İngilizce resmi ad
  flag: string;          // Emoji bayrak
  group: string;         // 'A' - 'L'
  fifaRank: number;
  confederation: string; // UEFA, CONMEBOL, CONCACAF, CAF, AFC, OFC
  qualified: boolean;
}

export interface WCMatch {
  id: string;
  group?: string;        // Grup aşaması için
  round: 'group' | 'r32' | 'r16' | 'qf' | 'sf' | '3rd' | 'final';
  homeTeamId: string;
  awayTeamId: string;
  date: string;          // ISO tarih
  timeUTC: string;       // HH:MM UTC (veya boş olabilir)
  timeTR: string;        // HH:MM TSİ (UTC+3)
  stadium: string;
  city: string;
  country: 'USA' | 'Canada' | 'Mexico' | 'TBD';
  isTurkeyMatch: boolean;
  status: 'scheduled' | 'prematch' | 'live' | 'halftime' | 'finished' | 'upcoming';
}

export interface WCGroup {
  id: string;
  teams: string[];       // Team ID'leri
}

// ═══════════════════════════════════════════════════════════════════
// 48 TAKIM
// ═══════════════════════════════════════════════════════════════════
export const WC_TEAMS: WCTeam[] = [
  // ── GRUP A ──────────────────────────────────────────────────────
  { id: 'mex', name: 'Meksika',        nameEn: 'Mexico',       flag: '🇲🇽', group: 'A', fifaRank: 16,  confederation: 'CONCACAF', qualified: true },
  { id: 'rsa', name: 'Güney Afrika',   nameEn: 'South Africa', flag: '🇿🇦', group: 'A', fifaRank: 58,  confederation: 'CAF',      qualified: true },
  { id: 'kor', name: 'Güney Kore',     nameEn: 'South Korea',  flag: '🇰🇷', group: 'A', fifaRank: 22,  confederation: 'AFC',      qualified: true },
  { id: 'cze', name: 'Çekya',          nameEn: 'Czechia',      flag: '🇨🇿', group: 'A', fifaRank: 36,  confederation: 'UEFA',     qualified: true },
  // ── GRUP B ──────────────────────────────────────────────────────
  { id: 'can', name: 'Kanada',         nameEn: 'Canada',       flag: '🇨🇦', group: 'B', fifaRank: 43,  confederation: 'CONCACAF', qualified: true },
  { id: 'bih', name: 'Bosna Hersek',   nameEn: 'Bosnia & Herz.',flag:'🇧🇦', group: 'B', fifaRank: 60,  confederation: 'UEFA',     qualified: true },
  { id: 'qat', name: 'Katar',          nameEn: 'Qatar',        flag: '🇶🇦', group: 'B', fifaRank: 37,  confederation: 'AFC',      qualified: true },
  { id: 'sui', name: 'İsviçre',        nameEn: 'Switzerland',  flag: '🇨🇭', group: 'B', fifaRank: 19,  confederation: 'UEFA',     qualified: true },
  // ── GRUP C ──────────────────────────────────────────────────────
  { id: 'bra', name: 'Brezilya',       nameEn: 'Brazil',       flag: '🇧🇷', group: 'C', fifaRank: 5,   confederation: 'CONMEBOL', qualified: true },
  { id: 'mar', name: 'Fas',            nameEn: 'Morocco',      flag: '🇲🇦', group: 'C', fifaRank: 14,  confederation: 'CAF',      qualified: true },
  { id: 'hai', name: 'Haiti',          nameEn: 'Haiti',        flag: '🇭🇹', group: 'C', fifaRank: 83,  confederation: 'CONCACAF', qualified: true },
  { id: 'sco', name: 'İskoçya',        nameEn: 'Scotland',     flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', group: 'C', fifaRank: 39,  confederation: 'UEFA',     qualified: true },
  // ── GRUP D ──────────────────────────────────────────────────────
  { id: 'usa', name: 'ABD',            nameEn: 'USA',          flag: '🇺🇸', group: 'D', fifaRank: 13,  confederation: 'CONCACAF', qualified: true },
  { id: 'par', name: 'Paraguay',       nameEn: 'Paraguay',     flag: '🇵🇾', group: 'D', fifaRank: 52,  confederation: 'CONMEBOL', qualified: true },
  { id: 'aus', name: 'Avustralya',     nameEn: 'Australia',    flag: '🇦🇺', group: 'D', fifaRank: 23,  confederation: 'AFC',      qualified: true },
  { id: 'tur', name: 'Türkiye',        nameEn: 'Türkiye',      flag: '🇹🇷', group: 'D', fifaRank: 29,  confederation: 'UEFA',     qualified: true },
  // ── GRUP E ──────────────────────────────────────────────────────
  { id: 'ger', name: 'Almanya',        nameEn: 'Germany',      flag: '🇩🇪', group: 'E', fifaRank: 3,   confederation: 'UEFA',     qualified: true },
  { id: 'cur', name: 'Curaçao',        nameEn: 'Curaçao',      flag: '🇨🇼', group: 'E', fifaRank: 88,  confederation: 'CONCACAF', qualified: true },
  { id: 'civ', name: 'Fildişi Sahili', nameEn: 'Ivory Coast',  flag: '🇨🇮', group: 'E', fifaRank: 31,  confederation: 'CAF',      qualified: true },
  { id: 'ecu', name: 'Ekvador',        nameEn: 'Ecuador',      flag: '🇪🇨', group: 'E', fifaRank: 44,  confederation: 'CONMEBOL', qualified: true },
  // ── GRUP F ──────────────────────────────────────────────────────
  { id: 'ned', name: 'Hollanda',       nameEn: 'Netherlands',  flag: '🇳🇱', group: 'F', fifaRank: 8,   confederation: 'UEFA',     qualified: true },
  { id: 'jpn', name: 'Japonya',        nameEn: 'Japan',        flag: '🇯🇵', group: 'F', fifaRank: 18,  confederation: 'AFC',      qualified: true },
  { id: 'swe', name: 'İsveç',          nameEn: 'Sweden',       flag: '🇸🇪', group: 'F', fifaRank: 24,  confederation: 'UEFA',     qualified: true },
  { id: 'tun', name: 'Tunus',          nameEn: 'Tunisia',      flag: '🇹🇳', group: 'F', fifaRank: 48,  confederation: 'CAF',      qualified: true },
  // ── GRUP G ──────────────────────────────────────────────────────
  { id: 'bel', name: 'Belçika',        nameEn: 'Belgium',      flag: '🇧🇪', group: 'G', fifaRank: 4,   confederation: 'UEFA',     qualified: true },
  { id: 'egy', name: 'Mısır',          nameEn: 'Egypt',        flag: '🇪🇬', group: 'G', fifaRank: 35,  confederation: 'CAF',      qualified: true },
  { id: 'irn', name: 'İran',           nameEn: 'Iran',         flag: '🇮🇷', group: 'G', fifaRank: 21,  confederation: 'AFC',      qualified: true },
  { id: 'nzl', name: 'Yeni Zelanda',   nameEn: 'New Zealand',  flag: '🇳🇿', group: 'G', fifaRank: 97,  confederation: 'OFC',      qualified: true },
  // ── GRUP H ──────────────────────────────────────────────────────
  { id: 'esp', name: 'İspanya',        nameEn: 'Spain',        flag: '🇪🇸', group: 'H', fifaRank: 2,   confederation: 'UEFA',     qualified: true },
  { id: 'cpv', name: 'Yeşilburun',     nameEn: 'Cape Verde',   flag: '🇨🇻', group: 'H', fifaRank: 66,  confederation: 'CAF',      qualified: true },
  { id: 'ksa', name: 'Suudi Arabistan',nameEn: 'Saudi Arabia', flag: '🇸🇦', group: 'H', fifaRank: 57,  confederation: 'AFC',      qualified: true },
  { id: 'uru', name: 'Uruguay',        nameEn: 'Uruguay',      flag: '🇺🇾', group: 'H', fifaRank: 17,  confederation: 'CONMEBOL', qualified: true },
  // ── GRUP I ──────────────────────────────────────────────────────
  { id: 'fra', name: 'Fransa',         nameEn: 'France',       flag: '🇫🇷', group: 'I', fifaRank: 1,   confederation: 'UEFA',     qualified: true },
  { id: 'sen', name: 'Senegal',        nameEn: 'Senegal',      flag: '🇸🇳', group: 'I', fifaRank: 20,  confederation: 'CAF',      qualified: true },
  { id: 'irq', name: 'Irak',           nameEn: 'Iraq',         flag: '🇮🇶', group: 'I', fifaRank: 62,  confederation: 'AFC',      qualified: true },
  { id: 'nor', name: 'Norveç',         nameEn: 'Norway',       flag: '🇳🇴', group: 'I', fifaRank: 25,  confederation: 'UEFA',     qualified: true },
  // ── GRUP J ──────────────────────────────────────────────────────
  { id: 'arg', name: 'Arjantin',       nameEn: 'Argentina',    flag: '🇦🇷', group: 'J', fifaRank: 2,   confederation: 'CONMEBOL', qualified: true },
  { id: 'alg', name: 'Cezayir',        nameEn: 'Algeria',      flag: '🇩🇿', group: 'J', fifaRank: 42,  confederation: 'CAF',      qualified: true },
  { id: 'aut', name: 'Avusturya',      nameEn: 'Austria',      flag: '🇦🇹', group: 'J', fifaRank: 26,  confederation: 'UEFA',     qualified: true },
  { id: 'jor', name: 'Ürdün',          nameEn: 'Jordan',       flag: '🇯🇴', group: 'J', fifaRank: 73,  confederation: 'AFC',      qualified: true },
  // ── GRUP K ──────────────────────────────────────────────────────
  { id: 'por', name: 'Portekiz',       nameEn: 'Portugal',     flag: '🇵🇹', group: 'K', fifaRank: 6,   confederation: 'UEFA',     qualified: true },
  { id: 'cod', name: 'Kongo DC',       nameEn: 'DR Congo',     flag: '🇨🇩', group: 'K', fifaRank: 54,  confederation: 'CAF',      qualified: true },
  { id: 'uzb', name: 'Özbekistan',     nameEn: 'Uzbekistan',   flag: '🇺🇿', group: 'K', fifaRank: 71,  confederation: 'AFC',      qualified: true },
  { id: 'col', name: 'Kolombiya',      nameEn: 'Colombia',     flag: '🇨🇴', group: 'K', fifaRank: 11,  confederation: 'CONMEBOL', qualified: true },
  // ── GRUP L ──────────────────────────────────────────────────────
  { id: 'eng', name: 'İngiltere',      nameEn: 'England',      flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'L', fifaRank: 5,   confederation: 'UEFA',     qualified: true },
  { id: 'cro', name: 'Hırvatistan',    nameEn: 'Croatia',      flag: '🇭🇷', group: 'L', fifaRank: 10,  confederation: 'UEFA',     qualified: true },
  { id: 'gha', name: 'Gana',           nameEn: 'Ghana',        flag: '🇬🇭', group: 'L', fifaRank: 60,  confederation: 'CAF',      qualified: true },
  { id: 'pan', name: 'Panama',         nameEn: 'Panama',       flag: '🇵🇦', group: 'L', fifaRank: 49,  confederation: 'CONCACAF', qualified: true },
];

export const WC_GROUPS: WCGroup[] = [
  { id: 'A', teams: ['mex','rsa','kor','cze'] },
  { id: 'B', teams: ['can','bih','qat','sui'] },
  { id: 'C', teams: ['bra','mar','hai','sco'] },
  { id: 'D', teams: ['usa','par','aus','tur'] },
  { id: 'E', teams: ['ger','cur','civ','ecu'] },
  { id: 'F', teams: ['ned','jpn','swe','tun'] },
  { id: 'G', teams: ['bel','egy','irn','nzl'] },
  { id: 'H', teams: ['esp','cpv','ksa','uru'] },
  { id: 'I', teams: ['fra','sen','irq','nor'] },
  { id: 'J', teams: ['arg','alg','aut','jor'] },
  { id: 'K', teams: ['por','cod','uzb','col'] },
  { id: 'L', teams: ['eng','cro','gha','pan'] },
];

export const WC_FIXTURES: WCMatch[] = [
  // 11 Haziran Perşembe
  { id: 'm1', group: 'A', round: 'group', homeTeamId: 'mex', awayTeamId: 'rsa', date: '2026-06-11', timeUTC: '', timeTR: '22:00', stadium: 'Estadio Azteca', city: 'Mexico City', country: 'Mexico', isTurkeyMatch: false, status: 'scheduled' },
  
  // 12 Haziran Cuma
  { id: 'm2', group: 'A', round: 'group', homeTeamId: 'kor', awayTeamId: 'cze', date: '2026-06-12', timeUTC: '', timeTR: '05:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm3', group: 'B', round: 'group', homeTeamId: 'can', awayTeamId: 'bih', date: '2026-06-12', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 13 Haziran Cumartesi
  { id: 'm4', group: 'D', round: 'group', homeTeamId: 'usa', awayTeamId: 'par', date: '2026-06-13', timeUTC: '', timeTR: '04:00', stadium: 'SoFi Stadium', city: 'Los Angeles', country: 'USA', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm5', group: 'B', round: 'group', homeTeamId: 'qat', awayTeamId: 'sui', date: '2026-06-13', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 14 Haziran Pazar
  { id: 'm6', group: 'C', round: 'group', homeTeamId: 'bra', awayTeamId: 'mar', date: '2026-06-14', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm7', group: 'C', round: 'group', homeTeamId: 'hai', awayTeamId: 'sco', date: '2026-06-14', timeUTC: '', timeTR: '04:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm8', group: 'D', round: 'group', homeTeamId: 'aus', awayTeamId: 'tur', date: '2026-06-14', timeUTC: '', timeTR: '07:00', stadium: 'BC Place', city: 'Vancouver', country: 'Canada', isTurkeyMatch: true, status: 'scheduled' },
  { id: 'm9', group: 'E', round: 'group', homeTeamId: 'ger', awayTeamId: 'cur', date: '2026-06-14', timeUTC: '', timeTR: '20:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm10', group: 'F', round: 'group', homeTeamId: 'ned', awayTeamId: 'jpn', date: '2026-06-14', timeUTC: '', timeTR: '23:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 15 Haziran Pazartesi
  { id: 'm11', group: 'E', round: 'group', homeTeamId: 'civ', awayTeamId: 'ecu', date: '2026-06-15', timeUTC: '', timeTR: '02:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm12', group: 'F', round: 'group', homeTeamId: 'swe', awayTeamId: 'tun', date: '2026-06-15', timeUTC: '', timeTR: '05:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm13', group: 'H', round: 'group', homeTeamId: 'esp', awayTeamId: 'cpv', date: '2026-06-15', timeUTC: '', timeTR: '19:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm14', group: 'G', round: 'group', homeTeamId: 'bel', awayTeamId: 'egy', date: '2026-06-15', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 16 Haziran Salı
  { id: 'm15', group: 'H', round: 'group', homeTeamId: 'ksa', awayTeamId: 'uru', date: '2026-06-16', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm16', group: 'G', round: 'group', homeTeamId: 'irn', awayTeamId: 'nzl', date: '2026-06-16', timeUTC: '', timeTR: '04:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm17', group: 'I', round: 'group', homeTeamId: 'fra', awayTeamId: 'sen', date: '2026-06-16', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 17 Haziran Çarşamba
  { id: 'm18', group: 'I', round: 'group', homeTeamId: 'irq', awayTeamId: 'nor', date: '2026-06-17', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm19', group: 'J', round: 'group', homeTeamId: 'arg', awayTeamId: 'alg', date: '2026-06-17', timeUTC: '', timeTR: '04:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm20', group: 'J', round: 'group', homeTeamId: 'aut', awayTeamId: 'jor', date: '2026-06-17', timeUTC: '', timeTR: '07:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm21', group: 'K', round: 'group', homeTeamId: 'por', awayTeamId: 'cod', date: '2026-06-17', timeUTC: '', timeTR: '20:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm22', group: 'L', round: 'group', homeTeamId: 'eng', awayTeamId: 'cro', date: '2026-06-17', timeUTC: '', timeTR: '23:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 18 Haziran Perşembe
  { id: 'm23', group: 'L', round: 'group', homeTeamId: 'gha', awayTeamId: 'pan', date: '2026-06-18', timeUTC: '', timeTR: '02:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm24', group: 'K', round: 'group', homeTeamId: 'uzb', awayTeamId: 'col', date: '2026-06-18', timeUTC: '', timeTR: '05:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm25', group: 'A', round: 'group', homeTeamId: 'cze', awayTeamId: 'rsa', date: '2026-06-18', timeUTC: '', timeTR: '19:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm26', group: 'B', round: 'group', homeTeamId: 'sui', awayTeamId: 'bih', date: '2026-06-18', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 19 Haziran Cuma
  { id: 'm27', group: 'B', round: 'group', homeTeamId: 'can', awayTeamId: 'qat', date: '2026-06-19', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm28', group: 'A', round: 'group', homeTeamId: 'mex', awayTeamId: 'kor', date: '2026-06-19', timeUTC: '', timeTR: '04:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm29', group: 'D', round: 'group', homeTeamId: 'usa', awayTeamId: 'aus', date: '2026-06-19', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 20 Haziran Cumartesi
  { id: 'm30', group: 'C', round: 'group', homeTeamId: 'sco', awayTeamId: 'mar', date: '2026-06-20', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm31', group: 'C', round: 'group', homeTeamId: 'bra', awayTeamId: 'hai', date: '2026-06-20', timeUTC: '', timeTR: '03:30', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm32', group: 'D', round: 'group', homeTeamId: 'tur', awayTeamId: 'par', date: '2026-06-20', timeUTC: '', timeTR: '06:00', stadium: "Levi's Stadium", city: 'San Francisco', country: 'USA', isTurkeyMatch: true, status: 'scheduled' },
  { id: 'm33', group: 'F', round: 'group', homeTeamId: 'ned', awayTeamId: 'swe', date: '2026-06-20', timeUTC: '', timeTR: '20:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm34', group: 'E', round: 'group', homeTeamId: 'ger', awayTeamId: 'civ', date: '2026-06-20', timeUTC: '', timeTR: '23:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 21 Haziran Pazar
  { id: 'm35', group: 'E', round: 'group', homeTeamId: 'ecu', awayTeamId: 'cur', date: '2026-06-21', timeUTC: '', timeTR: '03:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm36', group: 'F', round: 'group', homeTeamId: 'tun', awayTeamId: 'jpn', date: '2026-06-21', timeUTC: '', timeTR: '07:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm37', group: 'H', round: 'group', homeTeamId: 'esp', awayTeamId: 'ksa', date: '2026-06-21', timeUTC: '', timeTR: '19:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm38', group: 'G', round: 'group', homeTeamId: 'bel', awayTeamId: 'irn', date: '2026-06-21', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 22 Haziran Pazartesi
  { id: 'm39', group: 'H', round: 'group', homeTeamId: 'uru', awayTeamId: 'cpv', date: '2026-06-22', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm40', group: 'G', round: 'group', homeTeamId: 'nzl', awayTeamId: 'egy', date: '2026-06-22', timeUTC: '', timeTR: '04:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm41', group: 'J', round: 'group', homeTeamId: 'arg', awayTeamId: 'aut', date: '2026-06-22', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 23 Haziran Salı
  { id: 'm42', group: 'I', round: 'group', homeTeamId: 'nor', awayTeamId: 'sen', date: '2026-06-23', timeUTC: '', timeTR: '01:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm43', group: 'J', round: 'group', homeTeamId: 'jor', awayTeamId: 'alg', date: '2026-06-23', timeUTC: '', timeTR: '04:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm44', group: 'K', round: 'group', homeTeamId: 'por', awayTeamId: 'uzb', date: '2026-06-23', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm45', group: 'L', round: 'group', homeTeamId: 'eng', awayTeamId: 'gha', date: '2026-06-23', timeUTC: '', timeTR: '21:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 24 Haziran Çarşamba
  { id: 'm46', group: 'A', round: 'group', homeTeamId: 'rsa', awayTeamId: 'cze', date: '2026-06-24', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm47', group: 'A', round: 'group', homeTeamId: 'mex', awayTeamId: 'kor', date: '2026-06-24', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm48', group: 'B', round: 'group', homeTeamId: 'sui', awayTeamId: 'can', date: '2026-06-24', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm49', group: 'B', round: 'group', homeTeamId: 'bih', awayTeamId: 'qat', date: '2026-06-24', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 25 Haziran Perşembe
  { id: 'm50', group: 'C', round: 'group', homeTeamId: 'sco', awayTeamId: 'bra', date: '2026-06-25', timeUTC: '', timeTR: '02:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm51', group: 'C', round: 'group', homeTeamId: 'mar', awayTeamId: 'hai', date: '2026-06-25', timeUTC: '', timeTR: '02:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm52', group: 'E', round: 'group', homeTeamId: 'cur', awayTeamId: 'civ', date: '2026-06-25', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm53', group: 'E', round: 'group', homeTeamId: 'ecu', awayTeamId: 'ger', date: '2026-06-25', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm54', group: 'F', round: 'group', homeTeamId: 'jpn', awayTeamId: 'swe', date: '2026-06-25', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm55', group: 'F', round: 'group', homeTeamId: 'tun', awayTeamId: 'ned', date: '2026-06-25', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 26 Haziran Cuma
  { id: 'm56', group: 'D', round: 'group', homeTeamId: 'tur', awayTeamId: 'usa', date: '2026-06-26', timeUTC: '', timeTR: '05:00', stadium: 'SoFi Stadium', city: 'Los Angeles', country: 'USA', isTurkeyMatch: true, status: 'scheduled' },
  { id: 'm57', group: 'D', round: 'group', homeTeamId: 'par', awayTeamId: 'aus', date: '2026-06-26', timeUTC: '', timeTR: '05:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm58', group: 'H', round: 'group', homeTeamId: 'cpv', awayTeamId: 'ksa', date: '2026-06-26', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm59', group: 'H', round: 'group', homeTeamId: 'uru', awayTeamId: 'esp', date: '2026-06-26', timeUTC: '', timeTR: '18:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm60', group: 'G', round: 'group', homeTeamId: 'egy', awayTeamId: 'irn', date: '2026-06-26', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm61', group: 'G', round: 'group', homeTeamId: 'nzl', awayTeamId: 'bel', date: '2026-06-26', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },

  // 27 Haziran Cumartesi
  { id: 'm62', group: 'I', round: 'group', homeTeamId: 'fra', awayTeamId: 'irq', date: '2026-06-27', timeUTC: '', timeTR: '02:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm63', group: 'I', round: 'group', homeTeamId: 'sen', awayTeamId: 'nor', date: '2026-06-27', timeUTC: '', timeTR: '02:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm64', group: 'J', round: 'group', homeTeamId: 'alg', awayTeamId: 'aut', date: '2026-06-27', timeUTC: '', timeTR: '05:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm65', group: 'J', round: 'group', homeTeamId: 'jor', awayTeamId: 'arg', date: '2026-06-27', timeUTC: '', timeTR: '05:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm66', group: 'K', round: 'group', homeTeamId: 'col', awayTeamId: 'por', date: '2026-06-27', timeUTC: '', timeTR: '19:30', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm67', group: 'K', round: 'group', homeTeamId: 'cod', awayTeamId: 'uzb', date: '2026-06-27', timeUTC: '', timeTR: '19:30', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm68', group: 'L', round: 'group', homeTeamId: 'pan', awayTeamId: 'eng', date: '2026-06-27', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
  { id: 'm69', group: 'L', round: 'group', homeTeamId: 'cro', awayTeamId: 'gha', date: '2026-06-27', timeUTC: '', timeTR: '22:00', stadium: 'TBD', city: 'TBD', country: 'TBD', isTurkeyMatch: false, status: 'scheduled' },
];

export const getTeamById = (id: string): WCTeam | undefined =>
  WC_TEAMS.find(t => t.id === id);

export const getTeamsByGroup = (group: string): WCTeam[] =>
  WC_TEAMS.filter(t => t.group === group);

export const getTurkeyMatches = (): WCMatch[] =>
  WC_FIXTURES.filter(m => m.isTurkeyMatch);

export const getMatchesByDate = (date: string): WCMatch[] =>
  WC_FIXTURES.filter(m => m.date === date).sort((a, b) => a.timeTR.localeCompare(b.timeTR));

export const getMatchesByGroup = (group: string): WCMatch[] =>
  WC_FIXTURES.filter(m => m.group === group);

export const getAllMatchDates = (): string[] =>
  [...new Set(WC_FIXTURES.map(m => m.date))].sort();

export const TOURNAMENT_INFO = {
  name: '2026 FIFA Dünya Kupası',
  nameEn: '2026 FIFA World Cup',
  dates: { start: '2026-06-11', end: '2026-07-19' },
  groupStage: { start: '2026-06-11', end: '2026-06-27' },
  roundOf32: { start: '2026-06-28', end: '2026-07-03' },
  roundOf16: { start: '2026-07-04', end: '2026-07-07' },
  quarterFinals: { start: '2026-07-09', end: '2026-07-12' },
  semiFinals: { start: '2026-07-14', end: '2026-07-15' },
  thirdPlace: '2026-07-18',
  final: '2026-07-19',
  finalStadium: 'MetLife Stadium',
  finalCity: 'New York/New Jersey',
  teams: 48,
  groups: 12,
  matches: 104,
  hosts: ['ABD 🇺🇸', 'Kanada 🇨🇦', 'Meksika 🇲🇽'],
  openingMatch: {
    home: 'mex', away: 'rsa',
    date: '2026-06-11', stadium: 'Estadio Azteca', city: 'Mexico City',
  },
  turkeyGroup: 'D',
  turkeyCoach: 'Vincenzo Montella',
  turkeyFifaRank: 29,
};
