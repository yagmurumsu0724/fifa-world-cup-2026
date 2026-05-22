import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';

const MATCH_POLLS = [
  { id: 'poll-mom', question: 'Bu Maçın Adamı?', options: [
    { label: 'Arda Güler', votes: 4821 },
    { label: 'Kenan Yıldız', votes: 2340 },
    { label: 'Hakan Çalhanoğlu', votes: 1876 },
    { label: 'Ferdi Kadıoğlu', votes: 1203 },
  ]},
  { id: 'poll-result', question: 'Maç Sonucu Tahmini?', options: [
    { label: 'Türkiye Kazanır', votes: 7234 },
    { label: 'Beraberlik', votes: 1456 },
    { label: 'Rakip Kazanır', votes: 890 },
  ]},
];

const REACTIONS = [
  { emoji: '🔥', label: 'Ateş', key: 'fire' },
  { emoji: '❤️', label: 'Aşk', key: 'love' },
  { emoji: '😮', label: 'Wow', key: 'wow' },
  { emoji: '🎉', label: 'Kutlama', key: 'celebrate' },
  { emoji: '💪', label: 'Güç', key: 'strong' },
  { emoji: '😢', label: 'Üzgün', key: 'sad' },
];

export function CommunityHub() {
  const { state, dispatch } = useApp();
  const locale = state.preferences.locale;
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [reactionCounts, setReactionCounts] = useState<Record<string, number>>({
    fire: 8432, love: 5621, wow: 3211, celebrate: 6789, strong: 4123, sad: 234,
  });
  const [myReactions, setMyReactions] = useState<Set<string>>(new Set());
  const [prediction, setPrediction] = useState('');
  const [predictionSubmitted, setPredictionSubmitted] = useState(false);

  const handleVote = (pollId: string, optionIdx: number) => {
    setVotes(prev => ({ ...prev, [pollId]: optionIdx }));
  };

  const handleReaction = (key: string) => {
    setReactionCounts(prev => {
      const isActive = myReactions.has(key);
      const newCount = isActive ? prev[key] - 1 : prev[key] + 1;
      return { ...prev, [key]: Math.max(0, newCount) };
    });
    setMyReactions(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handlePrediction = () => {
    if (!prediction.trim()) return;
    setPredictionSubmitted(true);
    setTimeout(() => setPredictionSubmitted(false), 5000);
    setPrediction('');
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">{t('community.title', locale)}</h2>
        <p className="text-muted text-sm">Türkiye taraftarlarının buluşma noktası · {(18432).toLocaleString()} aktif taraftar</p>
      </div>

      {/* Canlı Tepkiler */}
      <div className="card card-p mb-4" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="card-header mb-3">
          <div className="card-title">⚡ Canlı Tepkiler</div>
          <span className="badge badge-live">CANLI</span>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
          {REACTIONS.map(({ emoji, label, key }) => {
            const isActive = myReactions.has(key);
            return (
              <button
                key={key}
                id={`btn-reaction-${key}`}
                onClick={() => handleReaction(key)}
                aria-label={`${label} tepkisi ver`}
                aria-pressed={isActive}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                  padding: 'var(--space-3) var(--space-4)',
                  background: isActive ? 'var(--accent-glow)' : 'var(--bg-glass)',
                  border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-md)', cursor: 'pointer',
                  transition: 'all var(--dur-fast) var(--ease-spring)',
                  transform: isActive ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: isActive ? 'var(--neon-glow)' : 'none',
                }}
              >
                <span style={{ fontSize: '1.6rem', lineHeight: 1 }}>{emoji}</span>
                <span style={{ fontSize: '10px', fontWeight: 'var(--weight-bold)', color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {reactionCounts[key].toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Anketler */}
      <div className="grid-2 mb-4" style={{ marginBottom: 'var(--space-4)' }}>
        {MATCH_POLLS.map(poll => {
          const totalVotes = poll.options.reduce((sum, o) => sum + o.votes + (votes[poll.id] !== undefined ? (poll.options.indexOf(o) === votes[poll.id] ? 1 : 0) : 0), 0);
          const hasVoted = poll.id in votes;
          return (
            <div key={poll.id} className="card card-p">
              <div className="card-header mb-3">
                <div className="card-title" style={{ fontSize: 'var(--font-md)' }}>📊 {poll.question}</div>
                <span className="badge badge-muted">{totalVotes.toLocaleString()} oy</span>
              </div>
              {poll.options.map((opt, i) => {
                const optVotes = opt.votes + (votes[poll.id] === i ? 1 : 0);
                const pct = Math.round((optVotes / totalVotes) * 100);
                const isChosen = votes[poll.id] === i;
                return (
                  <div
                    key={i}
                    id={`btn-poll-${poll.id}-${i}`}
                    onClick={() => !hasVoted && handleVote(poll.id, i)}
                    role="radio"
                    aria-checked={isChosen}
                    tabIndex={0}
                    aria-label={`${opt.label}: %${pct}`}
                    onKeyDown={e => e.key === 'Enter' && !hasVoted && handleVote(poll.id, i)}
                    style={{
                      marginBottom: 'var(--space-2)', padding: 'var(--space-2) var(--space-3)',
                      borderRadius: 'var(--radius-md)', cursor: hasVoted ? 'default' : 'pointer',
                      border: `1px solid ${isChosen ? 'var(--accent)' : 'var(--border)'}`,
                      background: isChosen ? 'var(--accent-glow)' : 'var(--bg-glass)',
                      position: 'relative', overflow: 'hidden',
                      transition: 'all var(--dur-fast)',
                    }}
                  >
                    {hasVoted && (
                      <div style={{
                        position: 'absolute', left: 0, top: 0, bottom: 0,
                        width: `${pct}%`, background: isChosen ? 'var(--accent-glow)' : 'rgba(255,255,255,0.04)',
                        transition: 'width 0.8s ease', pointerEvents: 'none',
                      }} />
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1, fontSize: 'var(--font-sm)' }}>
                      <span style={{ color: isChosen ? 'var(--accent)' : 'var(--text-primary)', fontWeight: isChosen ? 'var(--weight-bold)' : 'var(--weight-medium)' }}>{opt.label}</span>
                      {hasVoted && <span style={{ color: isChosen ? 'var(--accent)' : 'var(--text-muted)', fontWeight: 'var(--weight-bold)' }}>{pct}%</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Skor Tahmini */}
      <div className="card card-p">
        <div className="card-header mb-3">
          <div className="card-title">🎯 Skor Tahmini</div>
          <span className="badge badge-accent">Bonus Puan</span>
        </div>
        {predictionSubmitted ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-5)', color: '#22c55e', fontSize: 'var(--font-lg)', fontWeight: 'var(--weight-bold' }}>
            🎉 Tahmininiz kaydedildi! Maç sonrası puanınız hesaplanacak.
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: '1.2rem' }}>🇹🇷</span>
              <input
                type="number" min="0" max="20"
                placeholder="0"
                style={{
                  width: '60px', padding: 'var(--space-2)',
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)', color: 'var(--text-primary)',
                  fontSize: 'var(--font-xl)', fontWeight: 'var(--weight-black)',
                  textAlign: 'center', outline: 'none', fontFamily: "'JetBrains Mono', monospace",
                }}
                aria-label="Türkiye skoru"
              />
              <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-xl)' }}>:</span>
              <input
                type="number" min="0" max="20"
                placeholder="0"
                style={{
                  width: '60px', padding: 'var(--space-2)',
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)', color: 'var(--text-primary)',
                  fontSize: 'var(--font-xl)', fontWeight: 'var(--weight-black)',
                  textAlign: 'center', outline: 'none', fontFamily: "'JetBrains Mono', monospace",
                }}
                aria-label="Rakip skoru"
              />
              <span style={{ fontSize: '1.2rem' }}>{state.match.awayFlag}</span>
            </div>
            <input
              type="text"
              value={prediction}
              onChange={e => setPrediction(e.target.value)}
              placeholder="Yorumunuz (isteğe bağlı)..."
              style={{
                flex: 1, padding: 'var(--space-2) var(--space-3)',
                background: 'var(--bg-surface)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', color: 'var(--text-primary)',
                fontFamily: 'inherit', fontSize: 'var(--font-sm)', outline: 'none',
              }}
              onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              aria-label="Tahmin yorumu"
            />
            <button
              id="btn-submit-prediction"
              className="btn btn-primary"
              onClick={handlePrediction}
              aria-label="Tahmini Gönder"
            >
              Gönder
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SettingsPanel() {
  const { state, dispatch } = useApp();
  const { preferences, sessionType, offlineMode } = state;
  const locale = preferences.locale;

  const THEMES = [
    { id: 'ay-yildiz', colors: ['#0a0205', '#e8001d', '#ffffff'] },
    { id: 'karanlik-safir', colors: ['#060b14', '#3b82f6', '#8b5cf6'] },
    { id: 'altin-cag', colors: ['#080600', '#d4a017', '#fbbf24'] },
    { id: 'bogaz-esintisi', colors: ['#020d12', '#06b6d4', '#22d3ee'] },
    { id: 'taktik-tahtasi', colors: ['#061208', '#22c55e', '#4ade80'] },
    { id: 'kapadokya', colors: ['#0f0800', '#f97316', '#fb923c'] },
    { id: 'efes-mermer', colors: ['#f8f6f3', '#78350f', '#b45309'] },
    { id: 'retro-2002', colors: ['#06080f', '#eab308', '#e8001d'] },
  ] as const;

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">{t('settings.title', locale)}</h2>
        <p className="text-muted text-sm">Uygulama tercihleri ve konfigürasyon</p>
      </div>

      {/* Oturum */}
      <div className="card card-p mb-4" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="card-title mb-3">👤 {t('settings.session', locale)}</div>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <button
            id="btn-guest-session"
            className={`btn btn-lg ${sessionType === 'guest' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => dispatch({ type: 'SET_SESSION', sessionType: 'guest' })}
            aria-pressed={sessionType === 'guest'}
          >
            👤 {t('settings.guest', locale)}
            {sessionType === 'guest' && <span style={{ fontSize: '10px', marginLeft: '4px', opacity: 0.8 }}>Aktif</span>}
          </button>
          <button
            id="btn-member-session"
            className={`btn btn-lg ${sessionType === 'authenticated' ? 'btn-success' : 'btn-ghost'}`}
            onClick={() => dispatch({ type: 'SET_SESSION', sessionType: 'authenticated' })}
            aria-pressed={sessionType === 'authenticated'}
          >
            ✅ {t('settings.member', locale)}
            {sessionType === 'authenticated' && <span style={{ fontSize: '10px', marginLeft: '4px', opacity: 0.8 }}>Aktif</span>}
          </button>
        </div>
        {sessionType === 'guest' && (
          <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-2)' }}>
            Misafir modunda AI sohbet 2 sorguyla sınırlıdır. Üye olarak tüm özelliklere erişin.
          </p>
        )}
      </div>

      {/* Tema */}
      <div className="card card-p mb-4" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="card-title mb-3">🎨 {t('settings.theme', locale)}</div>
        <div className="theme-grid">
          {THEMES.map(theme => (
            <div
              key={theme.id}
              id={`btn-theme-${theme.id}`}
              className={`theme-swatch${preferences.theme === theme.id ? ' active' : ''}`}
              style={{ background: `linear-gradient(135deg, ${theme.colors[0]} 0%, ${theme.colors[1]} 60%, ${theme.colors[2]} 100%)` }}
              onClick={() => dispatch({ type: 'SET_THEME', theme: theme.id as typeof preferences.theme })}
              role="radio"
              aria-checked={preferences.theme === theme.id}
              tabIndex={0}
              aria-label={t(`theme.${theme.id}`, locale)}
              onKeyDown={e => e.key === 'Enter' && dispatch({ type: 'SET_THEME', theme: theme.id as typeof preferences.theme })}
            >
              <div className="theme-swatch-label">{t(`theme.${theme.id}`, locale)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Dil */}
      <div className="card card-p mb-4" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="card-title mb-3">🌍 {t('settings.language', locale)}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {(['tr','en','de','es','fr','it','pt','nl','ru','ja','zh','ko','ar','el','fa','pl','sv','hr','uk','ka'] as const).map(loc => {
            const names: Record<string, string> = { tr:'🇹🇷 TR', en:'🇬🇧 EN', de:'🇩🇪 DE', es:'🇪🇸 ES', fr:'🇫🇷 FR', it:'🇮🇹 IT', pt:'🇵🇹 PT', nl:'🇳🇱 NL', ru:'🇷🇺 RU', ja:'🇯🇵 JA', zh:'🇨🇳 ZH', ko:'🇰🇷 KO', ar:'🇸🇦 AR', el:'🇬🇷 EL', fa:'🇮🇷 FA', pl:'🇵🇱 PL', sv:'🇸🇪 SV', hr:'🇭🇷 HR', uk:'🇺🇦 UK', ka:'🇬🇪 KA' };
            return (
              <button
                key={loc}
                id={`btn-locale-${loc}`}
                className={`btn btn-sm ${preferences.locale === loc ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => dispatch({ type: 'SET_LOCALE', locale: loc })}
                aria-pressed={preferences.locale === loc}
                aria-label={`Dil: ${names[loc]}`}
              >
                {names[loc]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sistem */}
      <div className="card card-p">
        <div className="card-title mb-4">⚙️ Sistem Ayarları</div>
        {[
          { id: 'toggle-offline', label: t('settings.offline', locale), sub: 'Çevrimdışı modu etkinleştir (veri akışı durur)', value: offlineMode, action: () => dispatch({ type: 'SET_OFFLINE_MODE', offline: !offlineMode }) },
          { id: 'toggle-bandwidth', label: t('settings.lowBandwidth', locale), sub: 'Animasyonları ve efektleri azalt', value: preferences.lowBandwidthMode, action: () => dispatch({ type: 'SET_LOW_BANDWIDTH', enabled: !preferences.lowBandwidthMode }) },
          { id: 'toggle-notifications', label: t('settings.notifications', locale), sub: 'Gol ve kritik olay bildirimleri', value: preferences.notificationsEnabled, action: () => dispatch({ type: 'SET_NOTIFICATIONS_ENABLED', enabled: !preferences.notificationsEnabled }) },
          { id: 'toggle-motion', label: 'Azaltılmış Hareket', sub: 'Animasyonları devre dışı bırak (erişilebilirlik)', value: preferences.reducedMotion, action: () => dispatch({ type: 'SET_THEME', theme: preferences.theme }) },
        ].map(({ id, label, sub, value, action }) => (
          <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 'var(--font-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-primary)' }}>{label}</div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{sub}</div>
            </div>
            <div
              id={id}
              className={`toggle${value ? ' on' : ''}`}
              onClick={action}
              role="switch"
              aria-checked={value}
              tabIndex={0}
              aria-label={label}
              onKeyDown={e => e.key === 'Enter' && action()}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
