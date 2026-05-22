import React, { useRef, useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';
import { Play, Pause, Zap, Target } from 'lucide-react';

// ─── xG Grafiği (Canvas) ─────────────────────────────────────────────────────
function XGChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { state } = useApp();
  const { xGHistory } = state.match;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    const H = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    ctx.clearRect(0, 0, w, h);

    // Arka plan
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.roundRect(0, 0, w, h, 8);
    ctx.fill();

    if (xGHistory.length < 2) return;

    const maxXG = Math.max(
      ...xGHistory.map(p => Math.max(p.homeXG, p.awayXG)),
      2
    );
    const pad = { t: 20, r: 16, b: 30, l: 40 };
    const chartW = w - pad.l - pad.r;
    const chartH = h - pad.t - pad.b;

    const xScale = (i: number) => pad.l + (i / (xGHistory.length - 1)) * chartW;
    const yScale = (v: number) => pad.t + chartH - (v / maxXG) * chartH;

    // Grid çizgileri
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    [0, 0.5, 1, 1.5, 2].forEach(v => {
      const y = yScale(v);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = '10px JetBrains Mono';
      ctx.fillText(v.toFixed(1), 4, y + 4);
    });

    // Dakika çizgileri
    [0, 15, 30, 45, 60, 75, 90].forEach(min => {
      const idx = xGHistory.findIndex(p => p.minute >= min);
      if (idx < 0) return;
      const x = xScale(idx);
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, h - pad.b); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = '9px JetBrains Mono';
      ctx.fillText(`${min}′`, x - 8, h - 8);
    });

    // Ev (Türkiye) xG — dolgu alanı
    const gradient = ctx.createLinearGradient(0, pad.t, 0, h - pad.b);
    gradient.addColorStop(0, 'rgba(232,0,29,0.5)');
    gradient.addColorStop(1, 'rgba(232,0,29,0.05)');
    ctx.beginPath();
    xGHistory.forEach((p, i) => {
      const x = xScale(i), y = yScale(p.homeXG);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.lineTo(xScale(xGHistory.length - 1), h - pad.b);
    ctx.lineTo(xScale(0), h - pad.b);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Ev çizgisi
    ctx.beginPath();
    ctx.strokeStyle = '#e8001d';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    xGHistory.forEach((p, i) => {
      const x = xScale(i), y = yScale(p.homeXG);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Deplasman xG çizgisi
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(156,163,175,0.8)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    xGHistory.forEach((p, i) => {
      const x = xScale(i), y = yScale(p.awayXG);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Son nokta highlight
    const last = xGHistory[xGHistory.length - 1];
    const lx = xScale(xGHistory.length - 1);
    const lyH = yScale(last.homeXG);
    ctx.beginPath();
    ctx.arc(lx, lyH, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#e8001d';
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Etiketler
    ctx.fillStyle = '#e8001d';
    ctx.font = 'bold 11px Outfit';
    ctx.fillText(`🇹🇷 xG: ${last.homeXG.toFixed(2)}`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = 'rgba(156,163,175,0.9)';
    ctx.fillText(`${state.match.awayFlag} xG: ${last.awayXG.toFixed(2)}`, pad.l + 120, pad.t + 14);

  }, [xGHistory, state.match.awayFlag]);

  return (
    <div className="card card-p" style={{ marginBottom: 'var(--space-4)' }}>
      <div className="card-header">
        <div className="card-title">
          <Target size={16} style={{ color: 'var(--accent)' }} />
          Beklenen Gol (xG) Grafiği
        </div>
        {state.match.status === 'live' && <span className="badge badge-accent">Canlı</span>}
      </div>
      <canvas ref={canvasRef} style={{ width: '100%', height: '160px', borderRadius: 'var(--radius-md)' }} />
    </div>
  );
}

// ─── Momentum Çubuğu ─────────────────────────────────────────────────────────
function MomentumBar() {
  const { state } = useApp();
  const latest = state.match.momentumHistory[state.match.momentumHistory.length - 1];
  const value = latest?.value ?? 0; // -100 ile +100 arası

  const homeWidth = Math.max(20, Math.min(80, 50 + value / 2));
  const awayWidth = 100 - homeWidth;

  return (
    <div className="card card-p" style={{ marginBottom: 'var(--space-4)' }}>
      <div className="card-header">
        <div className="card-title">
          <Zap size={16} style={{ color: 'var(--accent)' }} />
          Anlık Momentum
        </div>
        <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
          {state.match.minute}. dk
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
        <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-primary)', fontWeight: 'var(--weight-bold)', minWidth: '36px' }}>🇹🇷</span>
        <div style={{ flex: 1, height: '16px', borderRadius: 'var(--radius-full)', overflow: 'hidden', background: 'var(--bg-surface)', display: 'flex' }}>
          <div style={{ width: `${homeWidth}%`, background: 'linear-gradient(90deg, #e8001d, #ff6b35)', transition: 'width 1s ease', borderRadius: 'var(--radius-full) 0 0 var(--radius-full)' }} />
          <div style={{ width: `${awayWidth}%`, background: 'linear-gradient(90deg, #4b5563, #6b7280)', transition: 'width 1s ease', borderRadius: '0 var(--radius-full) var(--radius-full) 0' }} />
        </div>
        <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-muted)', minWidth: '36px', textAlign: 'right' }}>{state.match.awayFlag}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
        <span className="text-accent font-bold">{homeWidth.toFixed(0)}%</span>
        <span>Momentum</span>
        <span>{awayWidth.toFixed(0)}%</span>
      </div>
    </div>
  );
}

// ─── İstatistik Barları ───────────────────────────────────────────────────────
function StatBars() {
  const { state } = useApp();
  const { stats } = state.match;
  const locale = state.preferences.locale;

  const rows = [
    { key: t('match.possession', locale), home: stats.possession.home, away: stats.possession.away, suffix: '%' },
    { key: t('match.shots', locale), home: stats.shots.home, away: stats.shots.away },
    { key: t('match.shotsOnTarget', locale), home: stats.shotsOnTarget.home, away: stats.shotsOnTarget.away },
    { key: t('match.corners', locale), home: stats.corners.home, away: stats.corners.away },
    { key: t('match.fouls', locale), home: stats.fouls.home, away: stats.fouls.away },
    { key: t('match.passAccuracy', locale), home: stats.passAccuracy.home, away: stats.passAccuracy.away, suffix: '%' },
  ];

  return (
    <div className="card card-p" style={{ marginBottom: 'var(--space-4)' }}>
      <div className="card-header">
        <div className="card-title">📊 Maç İstatistikleri</div>
      </div>
      {rows.map(row => {
        const total = row.home + row.away || 1;
        const homeW = (row.home / total) * 100;
        return (
          <div key={row.key} style={{ marginBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)', marginBottom: '4px' }}>
              <span className="text-accent font-bold">{row.home}{row.suffix ?? ''}</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 'var(--weight-medium)' }}>{row.key}</span>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 'var(--weight-semibold)' }}>{row.away}{row.suffix ?? ''}</span>
            </div>
            <div style={{ height: '6px', borderRadius: 'var(--radius-full)', overflow: 'hidden', background: 'var(--bg-surface)', display: 'flex' }}>
              <div style={{ width: `${homeW}%`, background: 'linear-gradient(90deg, #e8001d, #ff6b35)', transition: 'width 0.8s ease', borderRadius: 'var(--radius-full) 0 0 var(--radius-full)' }} />
              <div style={{ flex: 1, background: 'linear-gradient(90deg, #4b5563, #6b7280)', borderRadius: '0 var(--radius-full) var(--radius-full) 0' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Taktik Saha ─────────────────────────────────────────────────────────────
function TacticalPitch() {
  const { state } = useApp();
  const { homeSquad } = state.match;
  const [heatmap, setHeatmap] = useState(false);

  return (
    <div className="card card-p" style={{ marginBottom: 'var(--space-4)' }}>
      <div className="card-header">
        <div className="card-title">🏟️ Taktik Diziliş · {homeSquad.formation}</div>
        <button className="btn btn-ghost btn-sm" onClick={() => setHeatmap(h => !h)}>
          {heatmap ? '⚽ Diziliş' : '🔥 Isı Haritası'}
        </button>
      </div>
      <div className="pitch" style={{ height: '420px', position: 'relative' }}>
        {/* Saha çizgileri SVG */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.3 }}>
          {/* Orta çizgi */}
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="1.5" />
          {/* Orta daire */}
          <circle cx="50%" cy="50%" r="15%" stroke="white" strokeWidth="1.5" fill="none" />
          <circle cx="50%" cy="50%" r="1%" fill="white" />
          {/* Kale alanları */}
          <rect x="30%" y="2%" width="40%" height="12%" stroke="white" strokeWidth="1.5" fill="none" />
          <rect x="38%" y="2%" width="24%" height="7%" stroke="white" strokeWidth="1.5" fill="none" />
          <rect x="30%" y="86%" width="40%" height="12%" stroke="white" strokeWidth="1.5" fill="none" />
          <rect x="38%" y="91%" width="24%" height="7%" stroke="white" strokeWidth="1.5" fill="none" />
          {/* Köşe çeyrek daireleri */}
          <path d="M 0,0 Q 3%,0 3%,3%" stroke="white" strokeWidth="1" fill="none" />
          <path d="M 100%,0 Q 97%,0 97%,3%" stroke="white" strokeWidth="1" fill="none" />
          <path d="M 0,100% Q 3%,100% 3%,97%" stroke="white" strokeWidth="1" fill="none" />
          <path d="M 100%,100% Q 97%,100% 97%,97%" stroke="white" strokeWidth="1" fill="none" />
        </svg>

        {/* Isı Haritası Overlay */}
        {heatmap && (
          <div className="heatmap-overlay">
            {homeSquad.players.map(({ x, y }, i) => (
              <div key={i} className="heatmap-zone" style={{
                left: `${x}%`, top: `${y}%`,
                width: `${60 + Math.random() * 40}px`,
                height: `${60 + Math.random() * 40}px`,
                background: `radial-gradient(circle, hsla(${10 + i * 15}, 100%, 55%, 0.7) 0%, transparent 70%)`,
                animationDelay: `${i * 0.3}s`,
              }} />
            ))}
          </div>
        )}

        {/* Oyuncu Markerları */}
        {homeSquad.players.map(({ player, x, y }) => (
          <div key={player.id} className="player-marker" style={{ left: `${x}%`, top: `${y}%` }}>
            <div className="player-circle">
              {player.number}
            </div>
            <div className="player-name-tag">{player.shortName}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Olay Zaman Çizelgesi ─────────────────────────────────────────────────────
function Timeline() {
  const { state } = useApp();
  const events = [...state.match.events].reverse();

  const iconMap: Record<string, string> = {
    goal: '⚽', yellow_card: '🟨', red_card: '🟥',
    substitution: '🔄', shot_on_target: '🎯', shot_off_target: '💨',
    corner: '🏁', foul: '⚠️', match_start: '🏟️', halftime: '⏸️',
  };

  return (
    <div className="card card-p" style={{ marginBottom: 'var(--space-4)' }}>
      <div className="card-header">
        <div className="card-title">⏱️ Olay Zaman Çizelgesi</div>
        <span className="badge badge-muted">{events.length} Olay</span>
      </div>
      <div className="timeline" style={{ maxHeight: '320px', overflowY: 'auto' }}>
        {events.map(ev => (
          <div key={ev.id} className="timeline-item">
            <div className="timeline-minute">{ev.minute}′</div>
            <div className="timeline-icon">{iconMap[ev.type] ?? '•'}</div>
            <div className="timeline-desc">{ev.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Canlı Veri Konsolu ───────────────────────────────────────────────────────
function LiveConsole() {
  const { state, dispatch, addGoal, addShot, addYellowCard, addRedCard, addSubstitution } = useApp();

  return (
    <div className="console-panel">
      <div className="card-header">
        <div className="card-title">🖥️ {t('console.title', state.preferences.locale)}</div>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Hız: {state.simSpeed}x</span>
          <input
            type="range" min="0.5" max="5" step="0.5"
            value={state.simSpeed}
            onChange={e => dispatch({ type: 'SET_SIM_SPEED', speed: Number(e.target.value) })}
            style={{ width: '80px', accentColor: 'var(--accent)', cursor: 'pointer' }}
            aria-label="Simülasyon Hızı"
          />
          <button
            id="btn-sim-toggle"
            className={`btn btn-sm ${state.simRunning ? 'btn-ghost' : 'btn-primary'}`}
            onClick={() => dispatch({ type: 'SET_SIM_RUNNING', running: !state.simRunning })}
            aria-label={state.simRunning ? 'Duraklat' : 'Devam Et'}
          >
            {state.simRunning ? <Pause size={14} /> : <Play size={14} />}
            {state.simRunning ? 'Duraklat' : 'Devam'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
        {/* Türkiye Olayları */}
        <div>
          <div style={{ fontSize: 'var(--font-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--accent)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            🇹🇷 Türkiye
          </div>
          <div className="console-grid">
            <button id="btn-goal-turkey" className="btn btn-primary btn-sm" onClick={() => addGoal('home')} aria-label="Türkiye Gol">⚽ Gol</button>
            <button id="btn-shot-turkey" className="btn btn-ghost btn-sm" onClick={() => addShot('home')} aria-label="Türkiye Şut">🎯 Şut</button>
            <button id="btn-yellow-turkey" className="btn btn-warning btn-sm" onClick={() => addYellowCard('home')} aria-label="Türkiye Sarı Kart">🟨 S.Kart</button>
            <button id="btn-red-turkey" className="btn btn-danger btn-sm" onClick={() => addRedCard('home')} aria-label="Türkiye Kırmızı Kart">🟥 K.Kart</button>
            <button id="btn-sub-turkey" className="btn btn-ghost btn-sm" onClick={() => addSubstitution('home')} aria-label="Türkiye Değişiklik">🔄 Değiş.</button>
          </div>
        </div>

        {/* Deplasman Olayları */}
        <div>
          <div style={{ fontSize: 'var(--font-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {state.match.awayFlag} {state.match.awayTeam}
          </div>
          <div className="console-grid">
            <button id="btn-goal-away" className="btn btn-ghost btn-sm" onClick={() => addGoal('away')} aria-label="Deplasman Gol">⚽ Gol</button>
            <button id="btn-shot-away" className="btn btn-ghost btn-sm" onClick={() => addShot('away')} aria-label="Deplasman Şut">🎯 Şut</button>
            <button id="btn-yellow-away" className="btn btn-ghost btn-sm" onClick={() => addYellowCard('away')} aria-label="Deplasman Sarı Kart">🟨 S.Kart</button>
            <button id="btn-red-away" className="btn btn-ghost btn-sm" onClick={() => addRedCard('away')} aria-label="Deplasman Kırmızı Kart">🟥 K.Kart</button>
            <button id="btn-sub-away" className="btn btn-ghost btn-sm" onClick={() => addSubstitution('away')} aria-label="Deplasman Değişiklik">🔄 Değiş.</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Ana MatchCenter Bileşeni ──────────────────────────────────────────────────
export default function MatchCenter() {
  const { state, dispatch } = useApp();
  const { match, showConsole } = state;
  const [activeView, setActiveView] = useState<'overview' | 'analysis' | 'tactics'>('overview');

  return (
    <div className="fade-in">
      {/* Skor Ekranı */}
      <div className="score-display mb-4" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="score-team">
          <div className="score-team-flag">{match.homeFlag}</div>
          <div className="score-team-name">{match.homeTeam}</div>
        </div>
        <div className="score-center">
          {(match.status === 'scheduled' || match.status === 'upcoming') && <span className="badge badge-muted" style={{ marginBottom: 'var(--space-2)' }}>MAÇ ÖNCESİ</span>}
          {match.status === 'live' && <span className="badge badge-live" style={{ marginBottom: 'var(--space-2)' }}>● CANLI</span>}
          {match.status === 'halftime' && <span className="badge badge-warning" style={{ marginBottom: 'var(--space-2)' }}>DEVRE ARASI</span>}
          {match.status === 'finished' && <span className="badge badge-muted" style={{ marginBottom: 'var(--space-2)' }}>MAÇ SONU</span>}
          <div className="score-numbers">
            {match.status === 'scheduled' || match.status === 'upcoming' ? '-' : match.score.home}<span className="score-divider" style={{ margin: '0 8px', WebkitTextFillColor: 'var(--text-muted)' }}>:</span>{match.status === 'scheduled' || match.status === 'upcoming' ? '-' : match.score.away}
          </div>
          <div className="score-time">{match.minute}′</div>
          <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: '4px' }}>
            {match.stadium} · {match.city}
          </div>
          <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
            {match.weather.icon} {match.weather.temperature}°C · 👤 {match.attendance.toLocaleString()}
          </div>
        </div>
        <div className="score-team">
          <div className="score-team-flag">{match.awayFlag}</div>
          <div className="score-team-name">{match.awayTeam}</div>
        </div>
      </div>

      {/* Sekme Seçici */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
        {(['overview', 'analysis', 'tactics'] as const).map(view => (
          <button key={view} id={`btn-match-${view}`}
            className={`btn btn-sm ${activeView === view ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveView(view)}
          >
            {view === 'overview' ? '📊 Özet' : view === 'analysis' ? '🧠 Analiz' : '🏟️ Taktik'}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button id="btn-toggle-console" className={`btn btn-sm ${showConsole ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => dispatch({ type: 'TOGGLE_CONSOLE' })}>
          🖥️ Konsol
        </button>
      </div>

      {/* Konsol */}
      {showConsole && <LiveConsole />}
      <div style={{ marginTop: showConsole ? 'var(--space-4)' : 0 }} />

      {/* İçerik */}
      {activeView === 'overview' && (
        <div>
          <MomentumBar />
          <XGChart />
          <StatBars />
          <Timeline />
        </div>
      )}

      {activeView === 'analysis' && (
        <div>
          <XGChart />
          <div className="card card-p mb-4">
            <div className="card-title mb-3">🤖 Canlı AI Taktik Yorumu</div>
            {match.events.filter(e => e.type === 'goal').map(ev => (
              <div key={ev.id} style={{
                padding: 'var(--space-3)', marginBottom: 'var(--space-3)',
                background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                fontSize: 'var(--font-sm)', color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}>
                <strong style={{ color: 'var(--accent)' }}>⚽ {ev.minute}. dk</strong> — {ev.description}<br />
                <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-xs)' }}>
                  Bu gol sonrası Türkiye xG: {ev.xGAfter?.toFixed(2)} (öncesi: {ev.xGBefore?.toFixed(2)})
                </span>
              </div>
            ))}
          </div>
          <StatBars />
        </div>
      )}

      {activeView === 'tactics' && <TacticalPitch />}
    </div>
  );
}
