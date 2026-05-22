// 20 Dil Desteği — Çeviri Sistemi
import type { LocaleCode } from '../types';

export const RTL_LOCALES: LocaleCode[] = ['ar', 'fa'];

export const LOCALE_NAMES: Record<LocaleCode, string> = {
  tr: '🇹🇷 Türkçe', en: '🇬🇧 English', de: '🇩🇪 Deutsch',
  es: '🇪🇸 Español', fr: '🇫🇷 Français', it: '🇮🇹 Italiano',
  pt: '🇵🇹 Português', nl: '🇳🇱 Nederlands', ru: '🇷🇺 Русский',
  ja: '🇯🇵 日本語', zh: '🇨🇳 中文', ko: '🇰🇷 한국어',
  ar: '🇸🇦 العربية', el: '🇬🇷 Ελληνικά', fa: '🇮🇷 فارسی',
  pl: '🇵🇱 Polski', sv: '🇸🇪 Svenska', hr: '🇭🇷 Hrvatski',
  uk: '🇺🇦 Українська', ka: '🇬🇪 ქართული',
};

type Translations = Record<string, string>;

const tr: Translations = {
  // Navigasyon
  'nav.home': 'Ana Sayfa', 'nav.match': 'Maç Merkezi', 'nav.fixture': 'Fikstür', 'nav.countries': 'Ülkeler', 'nav.squad': 'Kadro Zekası',
  'nav.tournament': 'Turnuva', 'nav.archive': 'Arşiv', 'nav.ai': 'AI Asistan',
  'nav.community': 'Topluluk', 'nav.settings': 'Ayarlar',
  // Ana Sayfa
  'home.title': '2026 FIFA Dünya Kupası', 'home.subtitle': 'Türkiye Milli Takımı',
  'home.countdown': 'Bir Sonraki Maça Kalan Süre', 'home.days': 'GÜN',
  'home.hours': 'SAAT', 'home.minutes': 'DAKİKA', 'home.seconds': 'SANİYE',
  'home.nextMatch': 'Sıradaki Maç', 'home.recentForm': 'Son Form',
  'home.aiSnapshot': 'AI Hızlı Analiz', 'home.news': 'Son Dakika',
  // Maç
  'match.live': 'CANLI', 'match.minute': 'dk', 'match.halftime': 'DEVRE ARASI',
  'match.fulltime': 'MAÇ SONU', 'match.overview': 'Özet', 'match.analysis': 'Analiz',
  'match.tactics': 'Taktik', 'match.timeline': 'Zaman Çizelgesi',
  'match.possession': 'Top Hakimiyeti', 'match.shots': 'Şut',
  'match.shotsOnTarget': 'İsabetli Şut', 'match.corners': 'Korner',
  'match.fouls': 'Faul', 'match.xg': 'Beklenen Gol (xG)',
  'match.passAccuracy': 'Pas İsabeti', 'match.formation': 'Diziliş',
  // Konsol
  'console.title': 'Canlı Veri Konsolu', 'console.addGoal': 'Gol Ekle',
  'console.addShot': 'Şut Çek', 'console.yellowCard': 'Sarı Kart',
  'console.redCard': 'Kırmızı Kart', 'console.substitution': 'Değişiklik',
  'console.simSpeed': 'Simülasyon Hızı', 'console.pause': 'Duraklat',
  'console.resume': 'Devam Et',
  // Kadro
  'squad.title': 'Kadro Zekası', 'squad.compare': 'Karşılaştır',
  'squad.goalkeeper': 'Kaleci', 'squad.defender': 'Savunma',
  'squad.midfielder': 'Orta Saha', 'squad.forward': 'Forvet',
  'squad.caps': 'Maç', 'squad.goals': 'Gol', 'squad.assists': 'Asist',
  'squad.rating': 'Puan', 'squad.form': 'Form',
  'squad.selectForCompare': 'Karşılaştırmak için seç',
  // Radar
  'radar.pace': 'Hız', 'radar.shooting': 'Şut', 'radar.passing': 'Pas',
  'radar.dribbling': 'Top Kontrolü', 'radar.defending': 'Savunma',
  'radar.physical': 'Fizik', 'radar.tactical': 'Taktik',
  // Turnuva
  'tournament.title': 'Turnuva Takibi', 'tournament.group': 'F Grubu',
  'tournament.standings': 'Puan Durumu', 'tournament.bracket': 'Eleme Tablosu',
  'tournament.played': 'O', 'tournament.won': 'G', 'tournament.drawn': 'B',
  'tournament.lost': 'M', 'tournament.gf': 'AG', 'tournament.ga': 'YG',
  'tournament.gd': 'A', 'tournament.points': 'P',
  // Arşiv
  'archive.title': 'Tarihsel Arşiv', 'archive.legend': 'Efsane Anlar',
  'archive.read': 'Detayları Oku',
  // AI
  'ai.title': 'AI Taktik Asistanı', 'ai.placeholder': 'Taktik sorunuzu yazın...',
  'ai.send': 'Gönder', 'ai.thinking': 'Analiz ediliyor...',
  'ai.guestLimit': 'Misafir olarak 2 soru hakkınız doldu. Daha fazla analiz için üye olun.',
  'ai.disclaimer': 'AI analizleri simüle edilmiş veriye dayanır.',
  // Topluluk
  'community.title': 'Taraftar Meydanı', 'community.predict': 'Skor Tahmini',
  'community.vote': 'Oy Ver', 'community.reactions': 'Tepkiler',
  // Ayarlar
  'settings.title': 'Ayarlar', 'settings.theme': 'Tema',
  'settings.language': 'Dil', 'settings.notifications': 'Bildirimler',
  'settings.session': 'Oturum Türü', 'settings.guest': 'Misafir',
  'settings.member': 'Üye', 'settings.offline': 'Çevrimdışı Mod',
  'settings.lowBandwidth': 'Düşük Bant Genişliği',
  // Durum
  'status.offline': '⚡ ÇEVRİMDIŞI', 'status.lowBandwidth': '🔋 PERFORMANS MODU',
  'status.live': '🔴 CANLI', 'status.simulated': '🔵 SİMÜLASYON',
  'status.stale': 'Veriler {seconds} saniye öncesine ait',
  // Bildirimler
  'notif.goal': '⚽ GOL! {player} attı! Türkiye {home} - {away}',
  'notif.yellowCard': '🟨 Sarı Kart — {player}',
  'notif.redCard': '🟥 Kırmızı Kart! {player} oyun dışı!',
  'notif.sub': '🔄 Değişiklik: {out} çıkıyor, {in} giriyor',
  // Temalar
  'theme.ay-yildiz': 'Ay Yıldız (Klasik)', 'theme.karanlik-safir': 'Karanlık Safir',
  'theme.altin-cag': 'Altın Çağ', 'theme.bogaz-esintisi': 'Boğaz Esintisi',
  'theme.taktik-tahtasi': 'Taktik Tahtası', 'theme.kapadokya': 'Kapadokya Günbatımı',
  'theme.efes-mermer': 'Efes Antik Mermer', 'theme.retro-2002': 'Retro 2002',
};

const en: Translations = {
  'nav.home': 'Home', 'nav.match': 'Match Center', 'nav.fixture': 'Fixtures', 'nav.countries': 'Countries', 'nav.squad': 'Squad Intel',
  'nav.tournament': 'Tournament', 'nav.archive': 'Archive', 'nav.ai': 'AI Assistant',
  'nav.community': 'Community', 'nav.settings': 'Settings',
  'home.title': '2026 FIFA World Cup', 'home.subtitle': 'Turkey National Team',
  'home.countdown': 'Next Match Countdown', 'home.days': 'DAYS',
  'home.hours': 'HRS', 'home.minutes': 'MIN', 'home.seconds': 'SEC',
  'home.nextMatch': 'Next Match', 'home.recentForm': 'Recent Form',
  'home.aiSnapshot': 'AI Quick Analysis', 'home.news': 'Breaking News',
  'match.live': 'LIVE', 'match.minute': 'min', 'match.halftime': 'HALF TIME',
  'match.fulltime': 'FULL TIME', 'match.overview': 'Overview', 'match.analysis': 'Analysis',
  'match.tactics': 'Tactics', 'match.timeline': 'Timeline',
  'match.possession': 'Ball Possession', 'match.shots': 'Shots',
  'match.shotsOnTarget': 'Shots on Target', 'match.corners': 'Corners',
  'match.fouls': 'Fouls', 'match.xg': 'Expected Goals (xG)',
  'match.passAccuracy': 'Pass Accuracy', 'match.formation': 'Formation',
  'console.title': 'Live Data Console', 'console.addGoal': 'Add Goal',
  'console.addShot': 'Add Shot', 'console.yellowCard': 'Yellow Card',
  'console.redCard': 'Red Card', 'console.substitution': 'Substitution',
  'console.simSpeed': 'Sim Speed', 'console.pause': 'Pause', 'console.resume': 'Resume',
  'squad.title': 'Squad Intelligence', 'squad.compare': 'Compare',
  'squad.goalkeeper': 'Goalkeeper', 'squad.defender': 'Defender',
  'squad.midfielder': 'Midfielder', 'squad.forward': 'Forward',
  'squad.caps': 'Caps', 'squad.goals': 'Goals', 'squad.assists': 'Assists',
  'squad.rating': 'Rating', 'squad.form': 'Form',
  'squad.selectForCompare': 'Select to compare',
  'radar.pace': 'Pace', 'radar.shooting': 'Shooting', 'radar.passing': 'Passing',
  'radar.dribbling': 'Dribbling', 'radar.defending': 'Defending',
  'radar.physical': 'Physical', 'radar.tactical': 'Tactical',
  'tournament.title': 'Tournament Tracker', 'tournament.group': 'Group F',
  'tournament.standings': 'Standings', 'tournament.bracket': 'Knockout Bracket',
  'tournament.played': 'P', 'tournament.won': 'W', 'tournament.drawn': 'D',
  'tournament.lost': 'L', 'tournament.gf': 'GF', 'tournament.ga': 'GA',
  'tournament.gd': 'GD', 'tournament.points': 'Pts',
  'archive.title': 'Historical Archive', 'archive.legend': 'Legendary Moments',
  'archive.read': 'Read Details',
  'ai.title': 'AI Tactical Assistant', 'ai.placeholder': 'Ask your tactical question...',
  'ai.send': 'Send', 'ai.thinking': 'Analyzing...', 
  'ai.guestLimit': 'Guest limit reached (2 queries). Join to unlock unlimited analysis.',
  'ai.disclaimer': 'AI analysis is based on simulated match data.',
  'community.title': 'Fan Zone', 'community.predict': 'Score Prediction',
  'community.vote': 'Vote', 'community.reactions': 'Reactions',
  'settings.title': 'Settings', 'settings.theme': 'Theme',
  'settings.language': 'Language', 'settings.notifications': 'Notifications',
  'settings.session': 'Session Type', 'settings.guest': 'Guest',
  'settings.member': 'Member', 'settings.offline': 'Offline Mode',
  'settings.lowBandwidth': 'Low Bandwidth',
  'status.offline': '⚡ OFFLINE', 'status.lowBandwidth': '🔋 PERFORMANCE MODE',
  'status.live': '🔴 LIVE', 'status.simulated': '🔵 SIMULATION',
  'status.stale': 'Data is {seconds}s old',
  'notif.goal': '⚽ GOAL! {player} scores! Turkey {home} - {away}',
  'notif.yellowCard': '🟨 Yellow Card — {player}',
  'notif.redCard': '🟥 Red Card! {player} is off!',
  'notif.sub': '🔄 Sub: {out} off, {in} on',
  'theme.ay-yildiz': 'Crescent Star (Classic)', 'theme.karanlik-safir': 'Dark Sapphire',
  'theme.altin-cag': 'Golden Age', 'theme.bogaz-esintisi': 'Bosphorus Breeze',
  'theme.taktik-tahtasi': 'Tactical Board', 'theme.kapadokya': 'Cappadocia Sunset',
  'theme.efes-mermer': 'Ephesus Marble', 'theme.retro-2002': 'Retro 2002',
};

const de: Translations = {
  'nav.home': 'Start', 'nav.match': 'Live-Spiel', 'nav.squad': 'Kader',
  'nav.tournament': 'Turnier', 'nav.archive': 'Archiv', 'nav.ai': 'KI-Assistent',
  'nav.community': 'Community', 'nav.settings': 'Einstellungen',
  'home.title': '2026 FIFA Weltmeisterschaft', 'home.subtitle': 'Türkische Nationalmannschaft',
  'match.live': 'LIVE', 'match.minute': 'Min', 'squad.title': 'Kader-Intelligenz',
  'ai.title': 'KI Taktik-Assistent', 'ai.placeholder': 'Taktische Frage stellen...',
  'ai.send': 'Senden', 'ai.thinking': 'Analysiere...',
  'tournament.title': 'Turnier-Tracker', 'settings.title': 'Einstellungen',
};

const es: Translations = {
  'nav.home': 'Inicio', 'nav.match': 'En Vivo', 'nav.squad': 'Plantilla',
  'nav.tournament': 'Torneo', 'nav.archive': 'Archivo', 'nav.ai': 'Asistente IA',
  'nav.community': 'Comunidad', 'nav.settings': 'Ajustes',
  'home.title': 'Copa del Mundo FIFA 2026', 'home.subtitle': 'Selección de Turquía',
  'match.live': 'EN VIVO', 'match.minute': 'min', 'squad.title': 'Inteligencia del Plantel',
  'ai.title': 'Asistente Táctico IA', 'ai.placeholder': 'Haz tu pregunta táctica...',
  'ai.send': 'Enviar', 'ai.thinking': 'Analizando...',
  'tournament.title': 'Seguimiento del Torneo', 'settings.title': 'Ajustes',
};

const fr: Translations = {
  'nav.home': 'Accueil', 'nav.match': 'Match en direct', 'nav.squad': 'Effectif',
  'nav.tournament': 'Tournoi', 'nav.archive': 'Archives', 'nav.ai': 'Assistant IA',
  'nav.community': 'Communauté', 'nav.settings': 'Paramètres',
  'home.title': 'Coupe du Monde FIFA 2026', 'home.subtitle': 'Équipe nationale de Turquie',
  'match.live': 'EN DIRECT', 'match.minute': 'min', 'squad.title': 'Intelligence de l\'effectif',
  'ai.title': 'Assistant Tactique IA', 'ai.placeholder': 'Posez votre question tactique...',
  'ai.send': 'Envoyer', 'ai.thinking': 'Analyse en cours...',
  'tournament.title': 'Suivi du Tournoi', 'settings.title': 'Paramètres',
};

const ar: Translations = {
  'nav.home': 'الرئيسية', 'nav.match': 'مباشر', 'nav.squad': 'الفريق',
  'nav.tournament': 'البطولة', 'nav.archive': 'الأرشيف', 'nav.ai': 'مساعد الذكاء الاصطناعي',
  'nav.community': 'المجتمع', 'nav.settings': 'الإعدادات',
  'home.title': 'كأس العالم FIFA 2026', 'home.subtitle': 'المنتخب التركي',
  'match.live': 'مباشر', 'match.minute': 'د', 'squad.title': 'ذكاء الفريق',
  'ai.title': 'مساعد التكتيك الذكي', 'ai.placeholder': 'اطرح سؤالك التكتيكي...',
  'ai.send': 'إرسال', 'ai.thinking': 'جاري التحليل...',
  'tournament.title': 'متابعة البطولة', 'settings.title': 'الإعدادات',
  'home.days': 'يوم', 'home.hours': 'ساعة', 'home.minutes': 'دقيقة', 'home.seconds': 'ثانية',
};

const ru: Translations = {
  'nav.home': 'Главная', 'nav.match': 'Прямой эфир', 'nav.squad': 'Состав',
  'nav.tournament': 'Турнир', 'nav.archive': 'Архив', 'nav.ai': 'ИИ-помощник',
  'nav.community': 'Сообщество', 'nav.settings': 'Настройки',
  'home.title': 'Чемпионат Мира FIFA 2026', 'home.subtitle': 'Сборная Турции',
  'match.live': 'ПРЯМОЙ ЭФИР', 'match.minute': 'мин',
  'ai.title': 'Тактический ИИ-помощник', 'ai.placeholder': 'Задайте тактический вопрос...',
  'ai.send': 'Отправить', 'ai.thinking': 'Анализирую...',
  'tournament.title': 'Отслеживание турнира', 'settings.title': 'Настройки',
};

const ja: Translations = {
  'nav.home': 'ホーム', 'nav.match': 'ライブ', 'nav.squad': 'スカッド',
  'nav.tournament': 'トーナメント', 'nav.archive': 'アーカイブ', 'nav.ai': 'AIアシスタント',
  'nav.community': 'コミュニティ', 'nav.settings': '設定',
  'home.title': '2026 FIFAワールドカップ', 'home.subtitle': 'トルコ代表チーム',
  'match.live': 'ライブ', 'match.minute': '分',
  'ai.title': 'AI戦術アシスタント', 'ai.placeholder': '戦術的な質問をどうぞ...',
  'ai.send': '送信', 'ai.thinking': '分析中...',
  'tournament.title': 'トーナメント追跡', 'settings.title': '設定',
};

const zh: Translations = {
  'nav.home': '首页', 'nav.match': '直播', 'nav.squad': '阵容',
  'nav.tournament': '赛事', 'nav.archive': '历史', 'nav.ai': 'AI助手',
  'nav.community': '社区', 'nav.settings': '设置',
  'home.title': '2026年FIFA世界杯', 'home.subtitle': '土耳其国家队',
  'match.live': '直播', 'match.minute': '分',
  'ai.title': 'AI战术助手', 'ai.placeholder': '请输入您的战术问题...',
  'ai.send': '发送', 'ai.thinking': '分析中...',
  'tournament.title': '赛事追踪', 'settings.title': '设置',
};

const ko: Translations = {
  'nav.home': '홈', 'nav.match': '라이브', 'nav.squad': '스쿼드',
  'nav.tournament': '토너먼트', 'nav.archive': '아카이브', 'nav.ai': 'AI 어시스턴트',
  'nav.community': '커뮤니티', 'nav.settings': '설정',
  'home.title': '2026 FIFA 월드컵', 'home.subtitle': '터키 국가대표팀',
  'match.live': '라이브', 'match.minute': '분',
  'ai.title': 'AI 전술 어시스턴트', 'ai.placeholder': '전술 질문을 입력하세요...',
  'ai.send': '전송', 'ai.thinking': '분석 중...',
  'tournament.title': '토너먼트 트래커', 'settings.title': '설정',
};

const pt: Translations = {
  'nav.home': 'Início', 'nav.match': 'Ao Vivo', 'nav.squad': 'Elenco',
  'nav.tournament': 'Torneio', 'nav.archive': 'Arquivo', 'nav.ai': 'Assistente IA',
  'nav.community': 'Comunidade', 'nav.settings': 'Configurações',
  'home.title': 'Copa do Mundo FIFA 2026', 'home.subtitle': 'Seleção da Turquia',
  'match.live': 'AO VIVO', 'match.minute': 'min',
  'ai.title': 'Assistente Tático IA', 'ai.placeholder': 'Faça sua pergunta tática...',
  'ai.send': 'Enviar', 'ai.thinking': 'Analisando...',
  'tournament.title': 'Rastreamento do Torneio', 'settings.title': 'Configurações',
};

const it: Translations = {
  'nav.home': 'Home', 'nav.match': 'In Diretta', 'nav.squad': 'Rosa',
  'nav.tournament': 'Torneo', 'nav.archive': 'Archivio', 'nav.ai': 'Assistente IA',
  'nav.community': 'Comunità', 'nav.settings': 'Impostazioni',
  'home.title': 'Coppa del Mondo FIFA 2026', 'home.subtitle': 'Nazionale Turca',
  'match.live': 'IN DIRETTA', 'match.minute': 'min',
  'ai.title': 'Assistente Tattico IA', 'ai.placeholder': 'Fai la tua domanda tattica...',
  'ai.send': 'Invia', 'ai.thinking': 'Analisi in corso...',
  'tournament.title': 'Tracker del Torneo', 'settings.title': 'Impostazioni',
};

const nl: Translations = {
  'nav.home': 'Home', 'nav.match': 'Live', 'nav.squad': 'Selectie',
  'nav.tournament': 'Toernooi', 'nav.archive': 'Archief', 'nav.ai': 'AI Assistent',
  'nav.community': 'Community', 'nav.settings': 'Instellingen',
  'home.title': 'FIFA Wereldkampioenschap 2026', 'home.subtitle': 'Turks Nationaal Team',
  'match.live': 'LIVE', 'match.minute': 'min',
  'ai.title': 'AI Tactisch Assistent', 'ai.placeholder': 'Stel je tactische vraag...',
  'ai.send': 'Verzenden', 'ai.thinking': 'Analyseren...',
  'tournament.title': 'Toernooi Tracker', 'settings.title': 'Instellingen',
};

const pl: Translations = {
  'nav.home': 'Strona Główna', 'nav.match': 'Na Żywo', 'nav.squad': 'Kadra',
  'nav.tournament': 'Turniej', 'nav.archive': 'Archiwum', 'nav.ai': 'Asystent AI',
  'nav.community': 'Społeczność', 'nav.settings': 'Ustawienia',
  'home.title': 'FIFA Mistrzostwa Świata 2026', 'home.subtitle': 'Reprezentacja Turcji',
  'match.live': 'NA ŻYWO', 'match.minute': 'min',
  'ai.title': 'Taktyczny Asystent AI', 'ai.placeholder': 'Zadaj pytanie taktyczne...',
  'ai.send': 'Wyślij', 'ai.thinking': 'Analizuję...',
  'tournament.title': 'Śledzenie Turnieju', 'settings.title': 'Ustawienia',
};

const el: Translations = {
  'nav.home': 'Αρχική', 'nav.match': 'Ζωντανά', 'nav.squad': 'Αποστολή',
  'nav.tournament': 'Τουρνουά', 'nav.archive': 'Αρχείο', 'nav.ai': 'Βοηθός AI',
  'nav.community': 'Κοινότητα', 'nav.settings': 'Ρυθμίσεις',
  'home.title': 'FIFA Παγκόσμιο Κύπελλο 2026', 'home.subtitle': 'Εθνική Τουρκίας',
  'match.live': 'LIVE', 'match.minute': 'λεπ',
  'ai.title': 'Τακτικός Βοηθός AI', 'ai.placeholder': 'Κάντε την τακτική σας ερώτηση...',
  'ai.send': 'Αποστολή', 'ai.thinking': 'Ανάλυση...',
  'tournament.title': 'Παρακολούθηση Τουρνουά', 'settings.title': 'Ρυθμίσεις',
};

const fa: Translations = {
  'nav.home': 'خانه', 'nav.match': 'زنده', 'nav.squad': 'ترکیب',
  'nav.tournament': 'تورنمنت', 'nav.archive': 'آرشیو', 'nav.ai': 'دستیار هوش مصنوعی',
  'nav.community': 'جامعه', 'nav.settings': 'تنظیمات',
  'home.title': 'جام جهانی FIFA 2026', 'home.subtitle': 'تیم ملی ترکیه',
  'match.live': 'زنده', 'match.minute': 'د',
  'ai.title': 'دستیار تاکتیکی هوش مصنوعی', 'ai.placeholder': 'سوال تاکتیکی خود را بپرسید...',
  'ai.send': 'ارسال', 'ai.thinking': 'در حال تحلیل...',
  'tournament.title': 'ردیابی تورنمنت', 'settings.title': 'تنظیمات',
};

const sv: Translations = {
  'nav.home': 'Hem', 'nav.match': 'Live', 'nav.squad': 'Trupp',
  'nav.tournament': 'Turnering', 'nav.archive': 'Arkiv', 'nav.ai': 'AI-assistent',
  'nav.community': 'Gemenskap', 'nav.settings': 'Inställningar',
  'home.title': 'FIFA VM 2026', 'home.subtitle': 'Turkiska Landslaget',
  'match.live': 'LIVE', 'match.minute': 'min',
  'ai.title': 'AI Taktikassistent', 'ai.placeholder': 'Ställ din taktiska fråga...',
  'ai.send': 'Skicka', 'ai.thinking': 'Analyserar...',
  'tournament.title': 'Turneringsspårare', 'settings.title': 'Inställningar',
};

const hr: Translations = {
  'nav.home': 'Početna', 'nav.match': 'Uživo', 'nav.squad': 'Momčad',
  'nav.tournament': 'Turnir', 'nav.archive': 'Arhiva', 'nav.ai': 'AI Asistent',
  'nav.community': 'Zajednica', 'nav.settings': 'Postavke',
  'home.title': 'FIFA Svjetsko Prvenstvo 2026', 'home.subtitle': 'Turska Nacionalna Momčad',
  'match.live': 'UŽIVO', 'match.minute': 'min',
  'ai.title': 'AI Taktički Asistent', 'ai.placeholder': 'Postavite taktičko pitanje...',
  'ai.send': 'Pošalji', 'ai.thinking': 'Analiziram...',
  'tournament.title': 'Praćenje Turnira', 'settings.title': 'Postavke',
};

const uk: Translations = {
  'nav.home': 'Головна', 'nav.match': 'Наживо', 'nav.squad': 'Склад',
  'nav.tournament': 'Турнір', 'nav.archive': 'Архів', 'nav.ai': 'ІІ-помічник',
  'nav.community': 'Спільнота', 'nav.settings': 'Налаштування',
  'home.title': 'Чемпіонат Світу FIFA 2026', 'home.subtitle': 'Збірна Туреччини',
  'match.live': 'НАЖИВО', 'match.minute': 'хв',
  'ai.title': 'Тактичний ІІ-помічник', 'ai.placeholder': 'Поставте тактичне питання...',
  'ai.send': 'Надіслати', 'ai.thinking': 'Аналізую...',
  'tournament.title': 'Відстеження Турніру', 'settings.title': 'Налаштування',
};

const ka: Translations = {
  'nav.home': 'მთავარი', 'nav.match': 'პირდაპირ', 'nav.squad': 'შემადგენლობა',
  'nav.tournament': 'ტურნირი', 'nav.archive': 'არქივი', 'nav.ai': 'AI ასისტენტი',
  'nav.community': 'საზოგადოება', 'nav.settings': 'პარამეტრები',
  'home.title': 'FIFA მსოფლიო ჩემპიონატი 2026', 'home.subtitle': 'თურქეთის ნაკრები',
  'match.live': 'პირდაპირ', 'match.minute': 'წთ',
  'ai.title': 'AI ტაქტიკური ასისტენტი', 'ai.placeholder': 'დასვით ტაქტიკური კითხვა...',
  'ai.send': 'გაგზავნა', 'ai.thinking': 'ანალიზი...',
  'tournament.title': 'ტურნირის თვალყური', 'settings.title': 'პარამეტრები',
};

export const ALL_TRANSLATIONS: Record<LocaleCode, Translations> = {
  tr, en, de, es, fr, it, pt, nl, ru, ja, zh, ko, ar, el, fa, pl, sv, hr, uk, ka,
};

export function t(key: string, locale: LocaleCode, vars?: Record<string, string | number>): string {
  const dict = ALL_TRANSLATIONS[locale] ?? ALL_TRANSLATIONS['tr'];
  const fallback = ALL_TRANSLATIONS['tr'];
  let text = dict[key] ?? fallback[key] ?? key;
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    });
  }
  return text;
}
