import { useState, useMemo } from 'react';
import { Calendar, Filter, MapPin, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WC_FIXTURES, WC_GROUPS, getTeamById } from '../../data/worldCupData';

export default function FixturePage() {
  const { state } = useApp();
  const [filter, setFilter] = useState<'all' | 'turkey' | 'group'>('all');
  const [selectedGroup, setSelectedGroup] = useState<string>('D');

  // Gruplama ve filtreleme
  const filteredMatches = useMemo(() => {
    let matches = WC_FIXTURES;
    if (filter === 'turkey') {
      matches = matches.filter(m => m.isTurkeyMatch);
    } else if (filter === 'group') {
      matches = matches.filter(m => m.group === selectedGroup);
    }
    
    // Tarihe göre grupla
    const grouped = matches.reduce((acc, match) => {
      if (!acc[match.date]) acc[match.date] = [];
      acc[match.date].push(match);
      return acc;
    }, {} as Record<string, typeof matches>);

    // Tarihleri sırala
    return Object.keys(grouped).sort().map(date => ({
      date,
      matches: grouped[date].sort((a, b) => a.timeUTC.localeCompare(b.timeUTC))
    }));
  }, [filter, selectedGroup]);

  // Tarih formatlayıcı (Örn: "13 Haziran 2026")
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
  };

  return (
    <div className="fade-in pb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black mb-1">🗓 2026 Dünya Kupası Fikstürü</h1>
          <p className="text-secondary text-sm">Gerçek zamanlı maç takvimi (TSİ)</p>
        </div>
      </div>

      {/* Filtreler */}
      <div className="card card-p mb-6 flex flex-wrap gap-2 items-center">
        <Filter size={16} className="text-muted mr-2" />
        <button 
          className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setFilter('all')}
        >
          Tüm Maçlar
        </button>
        <button 
          className={`btn btn-sm ${filter === 'turkey' ? 'btn-accent' : 'btn-ghost'}`}
          onClick={() => setFilter('turkey')}
        >
          🇹🇷 Sadece Türkiye
        </button>
        <div className="flex items-center gap-1 ml-auto">
          <button 
            className={`btn btn-sm ${filter === 'group' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter('group')}
          >
            Grup Seç
          </button>
          {filter === 'group' && (
            <select 
              className="bg-surface border border-border rounded px-2 py-1 text-sm text-primary"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
            >
              {WC_GROUPS.map(g => (
                <option key={g.id} value={g.id}>Grup {g.id}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Fikstür Listesi */}
      <div className="flex flex-col gap-6">
        {filteredMatches.map(({ date, matches }) => (
          <div key={date}>
            <div className="flex items-center gap-2 mb-3 px-2">
              <Calendar size={18} className="text-accent" />
              <h2 className="text-lg font-bold">{formatDate(date)}</h2>
              <div className="flex-1 h-px bg-border ml-2" />
            </div>
            
            <div className="grid gap-3">
              {matches.map(match => {
                const home = getTeamById(match.homeTeamId);
                const away = getTeamById(match.awayTeamId);
                const isTBD = match.homeTeamId === '' || match.awayTeamId === '';

                return (
                  <div 
                    key={match.id} 
                    className="card p-4 transition-all duration-300 hover:border-accent"
                    style={{ 
                      borderColor: match.isTurkeyMatch ? 'var(--accent)' : 'var(--border)',
                      background: match.isTurkeyMatch ? 'linear-gradient(to right, rgba(232,0,29,0.05), transparent)' : 'var(--bg-glass)'
                    }}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="badge badge-muted text-xs">
                        {match.round === 'group' ? `Grup ${match.group}` : 
                         match.round === 'r32' ? 'Son 32' : 
                         match.round.toUpperCase()}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-muted">
                        <span className="flex items-center gap-1"><MapPin size={12}/> {match.stadium}, {match.city}</span>
                        <span className="flex items-center gap-1 text-primary font-medium"><Clock size={12}/> {match.timeTR} TSİ</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      {/* Ev Sahibi */}
                      <div className="flex items-center gap-3 w-5/12">
                        <span className="text-2xl">{isTBD ? '❓' : home?.flag}</span>
                        <span className={`font-bold ${isTBD ? 'text-muted' : ''} ${home?.id === 'tur' ? 'text-accent' : ''}`}>
                          {isTBD ? 'TBD' : home?.name}
                        </span>
                      </div>

                      {/* Skor / VS */}
                      <div className="w-2/12 text-center">
                        <div className="bg-surface px-3 py-1 rounded-full text-sm font-black text-secondary inline-block border border-border">
                          VS
                        </div>
                      </div>

                      {/* Deplasman */}
                      <div className="flex items-center gap-3 w-5/12 justify-end text-right">
                        <span className={`font-bold ${isTBD ? 'text-muted' : ''} ${away?.id === 'tur' ? 'text-accent' : ''}`}>
                          {isTBD ? 'TBD' : away?.name}
                        </span>
                        <span className="text-2xl">{isTBD ? '❓' : away?.flag}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        {filteredMatches.length === 0 && (
          <div className="text-center py-12 text-muted">
            Bu kriterlere uygun maç bulunamadı.
          </div>
        )}
      </div>
    </div>
  );
}
