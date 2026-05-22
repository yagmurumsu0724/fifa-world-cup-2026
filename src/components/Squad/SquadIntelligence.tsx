import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';
import { TURKEY_SQUAD } from '../../data/turkeyData';
import type { Player } from '../../types';

// ─── SVG Radar Grafiği ────────────────────────────────────────────────────────
function RadarChart({ players }: { players: [Player, Player] }) {
  const attrs = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical', 'tactical'] as const;
  const labels: Record<string, string> = { pace: 'Hız', shooting: 'Şut', passing: 'Pas', dribbling: 'Top Knt.', defending: 'Savunma', physical: 'Fizik', tactical: 'Taktik' };
  const CX = 160, CY = 160, R = 120;

  const getPoint = (idx: number, value: number) => {
    const angle = (idx / attrs.length) * 2 * Math.PI - Math.PI / 2;
    const r = (value / 100) * R;
    return { x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle) };
  };

  const getLabelPoint = (idx: number) => {
    const angle = (idx / attrs.length) * 2 * Math.PI - Math.PI / 2;
    const r = R + 22;
    return { x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle) };
  };

  const makePolygon = (player: Player) => {
    return attrs.map((a, i) => {
      const p = getPoint(i, player.stats[a] ?? 0);
      return `${p.x},${p.y}`;
    }).join(' ');
  };

  return (
    <svg viewBox="0 0 320 320" style={{ width: '100%', maxWidth: '320px' }}>
      {/* Izgara halkalar */}
      {[20, 40, 60, 80, 100].map(pct => {
        const pts = attrs.map((_, i) => {
          const a = (i / attrs.length) * 2 * Math.PI - Math.PI / 2;
          const r = (pct / 100) * R;
          return `${CX + r * Math.cos(a)},${CY + r * Math.sin(a)}`;
        }).join(' ');
        return <polygon key={pct} points={pts} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />;
      })}

      {/* Eksen çizgileri */}
      {attrs.map((_, i) => {
        const pt = getPoint(i, 100);
        return <line key={i} x1={CX} y1={CY} x2={pt.x} y2={pt.y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />;
      })}

      {/* Oyuncu 1 (kırmızı) */}
      <polygon
        points={makePolygon(players[0])}
        fill="rgba(232,0,29,0.25)"
        stroke="#e8001d"
        strokeWidth="2"
      />

      {/* Oyuncu 2 (mavi/gri) */}
      <polygon
        points={makePolygon(players[1])}
        fill="rgba(99,102,241,0.2)"
        stroke="#818cf8"
        strokeWidth="2"
      />

      {/* Etiketler */}
      {attrs.map((a, i) => {
        const lp = getLabelPoint(i);
        return (
          <text key={a} x={lp.x} y={lp.y}
            textAnchor="middle" dominantBaseline="middle"
            fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="Outfit,sans-serif" fontWeight="600">
            {labels[a]}
          </text>
        );
      })}

      {/* Merkez nokta */}
      <circle cx={CX} cy={CY} r="3" fill="rgba(255,255,255,0.4)" />
    </svg>
  );
}

// ─── Pozisyon Chip ─────────────────────────────────────────────────────────────
function PosChip({ pos }: { pos: string }) {
  const colors: Record<string, string> = {
    GK: '#f59e0b', CB: '#3b82f6', LB: '#3b82f6', RB: '#3b82f6',
    LWB: '#3b82f6', RWB: '#3b82f6', CDM: '#22c55e', CM: '#22c55e',
    CAM: '#8b5cf6', LW: '#e8001d', RW: '#e8001d', ST: '#e8001d',
  };
  const color = colors[pos] ?? '#9ca3af';
  return (
    <span style={{
      fontSize: '10px', fontWeight: '700', padding: '2px 7px',
      borderRadius: '999px', background: `${color}22`, color, border: `1px solid ${color}55`,
    }}>
      {pos}
    </span>
  );
}

// ─── Oyuncu Detay Modalı ──────────────────────────────────────────────────────
function PlayerModal({ player, onClose }: { player: Player; onClose: () => void }) {
  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 500,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 'var(--space-4)',
      }}
      onClick={onClose}
      role="dialog" aria-modal="true" aria-label={`${player.name} Profili`}
    >
      <div
        className="card"
        style={{ maxWidth: '480px', width: '100%', padding: 'var(--space-6)', position: 'relative' }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}
          aria-label="Kapat"
        >✕</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '50%',
            background: 'var(--gradient-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 'var(--font-2xl)', fontWeight: 'var(--weight-black)', color: 'white',
            boxShadow: '0 0 30px var(--accent-glow)',
          }}>
            {player.number}
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-xl)', fontWeight: 'var(--weight-black)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              {player.name}
              {player.isCaptain && <span title="Kaptan" style={{ fontSize: '1.2rem' }}>🎖️</span>}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: '4px', flexWrap: 'wrap' }}>
              <PosChip pos={player.position} />
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{player.club}</span>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{player.age} yaş</span>
            </div>
          </div>
        </div>

        {/* İstatistikler */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
          {[['Maç', player.caps], ['Gol', player.goals], ['Asist', player.assists]].map(([k, v]) => (
            <div key={k} style={{ textAlign: 'center', background: 'var(--bg-glass)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <div className="grad-text" style={{ fontSize: 'var(--font-2xl)', fontWeight: 'var(--weight-black)' }}>{v}</div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{k}</div>
            </div>
          ))}
        </div>

        {/* Öznitelik Barları */}
        {(['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'] as const).map(attr => {
          const labels: Record<string, string> = { pace: 'Hız', shooting: 'Şut', passing: 'Pas', dribbling: 'Top Kontrolü', defending: 'Savunma', physical: 'Fizik' };
          const val = player.stats[attr] ?? 0;
          const color = val >= 85 ? '#22c55e' : val >= 70 ? '#f59e0b' : '#e8001d';
          return (
            <div key={attr} style={{ marginBottom: 'var(--space-2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginBottom: '3px' }}>
                <span>{labels[attr]}</span>
                <span style={{ color, fontWeight: 'var(--weight-bold)' }}>{val}</span>
              </div>
              <div style={{ height: '5px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ width: `${val}%`, height: '100%', background: color, borderRadius: 'var(--radius-full)', transition: 'width 0.8s ease' }} />
              </div>
            </div>
          );
        })}

        {/* Form */}
        <div style={{ marginTop: 'var(--space-3)' }}>
          <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>Son 5 Maç Formu</div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-end', height: '40px' }}>
            {player.form.map((f, i) => {
              const pct = ((f - 6) / 3) * 100;
              const color = f >= 8 ? '#22c55e' : f >= 7 ? '#f59e0b' : '#e8001d';
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                  <div style={{ width: '100%', height: `${Math.max(20, pct)}%`, background: color, borderRadius: '3px', transition: 'height 0.5s ease' }} />
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>{f.toFixed(1)}</span>
                </div>
              );
            })}
          </div>
        </div>

        {player.biography && (
          <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic', background: 'var(--bg-glass)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
            {player.biography}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Ana Kadro Bileşeni ────────────────────────────────────────────────────────
export default function SquadIntelligence() {
  const { state } = useApp();
  const locale = state.preferences.locale;
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [compareA, setCompareA] = useState<Player | null>(null);
  const [compareB, setCompareB] = useState<Player | null>(null);
  const [posFilter, setPosFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'roster' | 'compare'>('roster');

  const POS_GROUPS = ['ALL', 'GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST'];
  const filtered = posFilter === 'ALL' ? TURKEY_SQUAD : TURKEY_SQUAD.filter(p => p.position === posFilter);

  const handlePlayerClick = (player: Player) => {
    if (activeTab === 'compare') {
      if (!compareA) { setCompareA(player); return; }
      if (!compareB && player.id !== compareA.id) { setCompareB(player); return; }
      if (player.id === compareA.id) { setCompareA(null); return; }
      if (player.id === compareB?.id) { setCompareB(null); return; }
    } else {
      setSelectedPlayer(player);
    }
  };

  const isCompareSelected = (p: Player) => p.id === compareA?.id || p.id === compareB?.id;

  return (
    <div className="fade-in">
      <div className="card-header mb-4" style={{ marginBottom: 'var(--space-4)' }}>
        <div>
          <h2 className="text-2xl font-black grad-text">{t('squad.title', locale)}</h2>
          <p className="text-muted text-sm">2026 FIFA Dünya Kupası • A Milli Takım</p>
        </div>
        <div className="flex gap-2">
          <button id="btn-roster-tab" className={`btn btn-sm ${activeTab === 'roster' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveTab('roster')}>📋 Kadro</button>
          <button id="btn-compare-tab" className={`btn btn-sm ${activeTab === 'compare' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveTab('compare')}>⚖️ Karşılaştır</button>
        </div>
      </div>

      {activeTab === 'roster' && (
        <>
          {/* Pozisyon Filtresi */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
            {POS_GROUPS.map(pos => (
              <button key={pos} id={`btn-pos-${pos}`}
                className={`btn btn-sm ${posFilter === pos ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setPosFilter(pos)}
              >
                {pos === 'ALL' ? 'Tümü' : pos}
              </button>
            ))}
          </div>

          <div className="grid-auto">
            {filtered.map(player => (
              <div
                key={player.id}
                id={`player-card-${player.id}`}
                className="card player-card"
                onClick={() => handlePlayerClick(player)}
                role="button"
                tabIndex={0}
                aria-label={`${player.name} Profili`}
                onKeyDown={e => e.key === 'Enter' && handlePlayerClick(player)}
              >
                <div className="player-card-header">
                  <div className="player-avatar">{player.number}</div>
                  <div className="player-card-info">
                    <div className="player-card-name">
                      {player.name}
                      {player.isCaptain && ' 🎖️'}
                    </div>
                    <div className="player-card-club">{player.club}</div>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                      <PosChip pos={player.position} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="grad-text" style={{ fontSize: 'var(--font-xl)', fontWeight: 'var(--weight-black)' }}>{player.rating.toFixed(1)}</div>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Puan</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                  {[['Maç', player.caps], ['Gol', player.goals], ['Asist', player.assists]].map(([k, v]) => (
                    <div key={k} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 'var(--font-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>{v}</div>
                      <div style={{ fontSize: '9px', color: 'var(--text-muted)' }}>{k}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: '24px' }}>
                  {player.form.map((f, i) => {
                    const h = Math.max(20, ((f - 6) / 3) * 100);
                    const color = f >= 8 ? '#22c55e' : f >= 7 ? '#f59e0b' : '#e8001d';
                    return <div key={i} style={{ flex: 1, height: `${h}%`, background: color, borderRadius: '2px', opacity: 0.8 }} />;
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'compare' && (
        <div>
          <div style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3)', marginBottom: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
            ℹ️ Karşılaştırmak için aşağıdan iki oyuncu seçin. {compareA && <strong style={{ color: 'var(--accent)' }}>{compareA.name}</strong>} {compareA && compareB && '←→'} {compareB && <strong style={{ color: '#818cf8' }}>{compareB.name}</strong>}
          </div>

          {compareA && compareB && (
            <div className="card card-p mb-4" style={{ marginBottom: 'var(--space-4)' }}>
              <div className="card-header mb-4">
                <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 'var(--weight-bold)' }}>{compareA.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>vs</span>
                  <span style={{ color: '#818cf8', fontWeight: 'var(--weight-bold)' }}>{compareB.name}</span>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => { setCompareA(null); setCompareB(null); }}>Sıfırla</button>
              </div>
              <div className="radar-container">
                <RadarChart players={[compareA, compareB]} />
                <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-xs)' }}>
                    <div style={{ width: '16px', height: '3px', background: '#e8001d', borderRadius: '2px' }} />
                    <span>{compareA.shortName}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-xs)' }}>
                    <div style={{ width: '16px', height: '3px', background: '#818cf8', borderRadius: '2px' }} />
                    <span>{compareB.shortName}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid-auto">
            {TURKEY_SQUAD.map(player => (
              <div
                key={player.id}
                className={`card player-card${isCompareSelected(player) ? ' selected' : ''}`}
                onClick={() => handlePlayerClick(player)}
                role="button"
                tabIndex={0}
                aria-label={`${player.name} Karşılaştırmaya Ekle`}
                onKeyDown={e => e.key === 'Enter' && handlePlayerClick(player)}
                style={player.id === compareA?.id ? { borderColor: 'var(--accent)', boxShadow: '0 0 20px var(--accent-glow)' }
                  : player.id === compareB?.id ? { borderColor: '#818cf8', boxShadow: '0 0 20px rgba(129,140,248,0.4)' } : {}}
              >
                <div className="player-card-header">
                  <div className="player-avatar">{player.number}</div>
                  <div className="player-card-info">
                    <div className="player-card-name">{player.name}</div>
                    <div className="player-card-club">{player.club}</div>
                  </div>
                  <PosChip pos={player.position} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedPlayer && <PlayerModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />}
    </div>
  );
}
