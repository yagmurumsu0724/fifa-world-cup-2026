import React from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';
import { GROUP_STANDINGS, HISTORICAL_MATCHES } from '../../data/turkeyData';

export function TournamentTracker() {
  const { state } = useApp();
  const locale = state.preferences.locale;

  const KNOCKOUT = [
    { round: 'Son 16', matches: [
      { id: 'r16-1', home: '🇹🇷 Türkiye', away: '🇺🇸 ABD', score: '3-1', winner: 'home' },
      { id: 'r16-2', home: '🇧🇷 Brezilya', away: '🇵🇹 Portekiz', score: '2-0', winner: 'home' },
      { id: 'r16-3', home: '🇦🇷 Arjantin', away: '🇪🇸 İspanya', score: '?', winner: null },
      { id: 'r16-4', home: '🇫🇷 Fransa', away: '🇩🇪 Almanya', score: '?', winner: null },
    ]},
    { round: 'Çeyrek Final', matches: [
      { id: 'qf-1', home: '🇹🇷 Türkiye', away: '🇧🇷 Brezilya', score: '?', winner: null },
      { id: 'qf-2', home: '? Kazanan', away: '? Kazanan', score: '?', winner: null },
    ]},
    { round: 'Yarı Final', matches: [
      { id: 'sf-1', home: '? Kazanan', away: '? Kazanan', score: '?', winner: null },
    ]},
    { round: '🏆 Final', matches: [
      { id: 'f-1', home: '? Kazanan', away: '? Kazanan', score: '?', winner: null },
    ]},
  ];

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">{t('tournament.title', locale)}</h2>
        <p className="text-muted text-sm">2026 FIFA Dünya Kupası • ABD, Kanada, Meksika</p>
      </div>

      {/* F Grubu Puan Durumu */}
      <div className="card card-p mb-4" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header mb-3">
          <div className="card-title">🏆 {t('tournament.group', locale)}</div>
          <span className="badge badge-accent">Güncel</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="standings-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Takım</th>
                <th>{t('tournament.played', locale)}</th>
                <th>{t('tournament.won', locale)}</th>
                <th>{t('tournament.drawn', locale)}</th>
                <th>{t('tournament.lost', locale)}</th>
                <th>{t('tournament.gf', locale)}</th>
                <th>{t('tournament.ga', locale)}</th>
                <th>{t('tournament.gd', locale)}</th>
                <th>{t('tournament.points', locale)}</th>
                <th>Form</th>
              </tr>
            </thead>
            <tbody>
              {GROUP_STANDINGS.map(row => (
                <tr key={row.team} className={row.team === 'Türkiye' ? 'highlight-row' : ''}>
                  <td style={{ fontWeight: 'var(--weight-bold)', color: row.position <= 2 ? 'var(--accent)' : 'var(--text-muted)' }}>{row.position}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'var(--weight-semibold)' }}>
                      <span style={{ fontSize: '1.1rem' }}>{row.flag}</span>
                      <span>{row.team}</span>
                      {row.team === 'Türkiye' && <span style={{ fontSize: '10px', color: 'var(--accent)' }}>★ Lider</span>}
                    </div>
                  </td>
                  <td>{row.played}</td>
                  <td>{row.won}</td>
                  <td>{row.drawn}</td>
                  <td>{row.lost}</td>
                  <td>{row.goalsFor}</td>
                  <td>{row.goalsAgainst}</td>
                  <td style={{ color: row.goalDifference > 0 ? '#22c55e' : row.goalDifference < 0 ? '#ef4444' : 'var(--text-muted)' }}>
                    {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                  </td>
                  <td className="standings-points">{row.points}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {row.form.map((f, i) => (
                        <span key={i} className={`form-chip form-${f}`}>{f}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-xs)', color: 'var(--text-muted)', display: 'flex', gap: 'var(--space-4)' }}>
          <span>🟢 İlk 2 takım son 16'ya çıkar</span>
          <span>Son maç: Türkiye vs Çekya</span>
        </div>
      </div>

      {/* Eleme Tablosu */}
      <div className="card card-p">
        <div className="card-header mb-4">
          <div className="card-title">🏆 Eleme Tablosu</div>
          <span className="badge badge-success">Son 16 Başladı</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', minWidth: '700px' }}>
            {KNOCKOUT.map(({ round, matches }) => (
              <div key={round} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div style={{ fontSize: 'var(--font-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'center', marginBottom: 'var(--space-2)' }}>
                  {round}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', justifyContent: 'space-around', flex: 1 }}>
                  {matches.map(match => (
                    <div key={match.id} className="bracket-match">
                      <div className={`bracket-team${match.winner === 'home' ? ' winner' : ''}`}>
                        <div className="bracket-team-info">
                          <span style={{ fontSize: 'var(--font-xs)', fontWeight: 'var(--weight-medium)' }}>{match.home}</span>
                        </div>
                        <span className="bracket-score">
                          {match.score !== '?' ? match.score.split('-')[0] : '—'}
                        </span>
                      </div>
                      <div className={`bracket-team${match.winner === 'away' ? ' winner' : ''}`}>
                        <div className="bracket-team-info">
                          <span style={{ fontSize: 'var(--font-xs)', fontWeight: 'var(--weight-medium)' }}>{match.away}</span>
                        </div>
                        <span className="bracket-score">
                          {match.score !== '?' ? match.score.split('-')[1] : '—'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HistoricalArchive() {
  const { state } = useApp();
  const locale = state.preferences.locale;
  const [selected, setSelected] = React.useState<typeof HISTORICAL_MATCHES[0] | null>(null);

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">{t('archive.title', locale)}</h2>
        <p className="text-muted text-sm">Türk futbolunun altın sayfaları</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {HISTORICAL_MATCHES.map(match => (
          <div
            key={match.id}
            className="card card-p"
            style={{ cursor: 'pointer', transition: 'all var(--dur-normal)' }}
            onClick={() => setSelected(s => s?.id === match.id ? null : match)}
            role="button"
            tabIndex={0}
            aria-expanded={selected?.id === match.id}
            aria-label={`${match.year} ${match.tournament} ${match.stage}`}
            onKeyDown={e => e.key === 'Enter' && setSelected(s => s?.id === match.id ? null : match)}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
              {/* Yıl Chip */}
              <div style={{
                minWidth: '64px', padding: 'var(--space-2) var(--space-3)',
                background: 'var(--gradient-accent)', borderRadius: 'var(--radius-md)',
                textAlign: 'center', flexShrink: 0,
              }}>
                <div style={{ fontSize: 'var(--font-xl)', fontWeight: 'var(--weight-black)', color: 'white' }}>{match.year}</div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-1)' }}>
                  <span className="badge badge-accent">{match.tournament}</span>
                  <span className="badge badge-muted">{match.stage}</span>
                </div>
                <div style={{ fontSize: 'var(--font-xl)', fontWeight: 'var(--weight-black)', color: 'var(--text-primary)', marginBottom: 'var(--space-1)' }}>
                  {match.homeTeam} <span className="grad-text">{match.score.home}–{match.score.away}</span> {match.awayTeam}
                </div>
                <div style={{ fontSize: 'var(--font-sm)', color: 'var(--accent)', fontWeight: 'var(--weight-semibold)', marginBottom: 'var(--space-2)' }}>
                  ⭐ {match.significance}
                </div>
              </div>

              <div style={{ color: 'var(--accent)', fontSize: '1.2rem', transform: selected?.id === match.id ? 'rotate(90deg)' : 'none', transition: 'transform var(--dur-normal)' }}>▶</div>
            </div>

            {selected?.id === match.id && (
              <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)', animation: 'fadeIn 0.3s ease' }}>
                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 'var(--space-3)' }}>
                  {match.description}
                </p>

                {match.scorers.length > 0 && (
                  <div style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)', fontWeight: 'var(--weight-bold)', textTransform: 'uppercase', letterSpacing: '1px' }}>⚽ Goller</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                      {match.scorers.map((s, i) => (
                        <span key={i} className="badge badge-success">{s}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)', fontWeight: 'var(--weight-bold)', textTransform: 'uppercase', letterSpacing: '1px' }}>👑 Efsane Oyuncular</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    {match.players.map((p, i) => (
                      <span key={i} className="badge badge-accent">{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
