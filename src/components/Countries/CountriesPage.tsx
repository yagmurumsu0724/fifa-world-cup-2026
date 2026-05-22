import { useState, useMemo } from 'react';
import { Search, Globe2, ChevronRight, Trophy, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WC_TEAMS, WC_GROUPS } from '../../data/worldCupData';
import type { WCTeam } from '../../data/worldCupData';

export default function CountriesPage() {
  const { dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filterConfed, setFilterConfed] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'groups'>('grid');

  // Filtrelenmiş takımlar
  const filteredTeams = useMemo(() => {
    return WC_TEAMS.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || 
                          t.nameEn.toLowerCase().includes(search.toLowerCase());
      const matchConfed = filterConfed === 'all' || t.confederation === filterConfed;
      return matchSearch && matchConfed;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [search, filterConfed]);

  const confederations = [...new Set(WC_TEAMS.map(t => t.confederation))].sort();

  return (
    <div className="fade-in pb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black mb-1 flex items-center gap-2">
            <Globe2 className="text-accent" />
            2026 Dünya Kupası Ülkeleri
          </h1>
          <p className="text-secondary text-sm">Turnuvaya katılan 48 takımın tamamı</p>
        </div>
        <div className="flex gap-2 bg-surface p-1 rounded border border-border">
          <button 
            className={`px-3 py-1 text-sm rounded ${viewMode === 'grid' ? 'bg-primary text-base font-medium' : 'text-muted hover:text-primary'}`}
            onClick={() => setViewMode('grid')}
          >
            A-Z Liste
          </button>
          <button 
            className={`px-3 py-1 text-sm rounded ${viewMode === 'groups' ? 'bg-primary text-base font-medium' : 'text-muted hover:text-primary'}`}
            onClick={() => setViewMode('groups')}
          >
            Gruplara Göre
          </button>
        </div>
      </div>

      {/* Arama ve Filtreler */}
      <div className="card card-p mb-6 flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input 
            type="text" 
            placeholder="Ülke ara (Türkçe veya İngilizce)..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-surface border border-border rounded-md pl-10 pr-4 py-2 text-primary focus:border-accent focus:outline-none transition-colors"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
          <button 
            className={`btn btn-sm shrink-0 ${filterConfed === 'all' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilterConfed('all')}
          >
            Tümü (48)
          </button>
          {confederations.map(c => (
            <button 
              key={c}
              className={`btn btn-sm shrink-0 ${filterConfed === c ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilterConfed(c)}
            >
              {c} ({WC_TEAMS.filter(t => t.confederation === c).length})
            </button>
          ))}
        </div>
      </div>

      {/* Grid Görünümü (A-Z) */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTeams.map(team => (
            <CountryCard key={team.id} team={team} onSelect={() => {}} />
          ))}
          {filteredTeams.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">Sonuç bulunamadı.</div>
          )}
        </div>
      )}

      {/* Grup Görünümü */}
      {viewMode === 'groups' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WC_GROUPS.map(group => {
            const groupTeams = group.teams.map(tid => WC_TEAMS.find(t => t.id === tid)!).filter(Boolean);
            if (groupTeams.length === 0) return null;
            return (
              <div key={group.id} className="card overflow-hidden">
                <div className="bg-surface border-b border-border px-4 py-2 flex justify-between items-center">
                  <h3 className="font-bold text-lg">Grup {group.id}</h3>
                </div>
                <div className="flex flex-col">
                  {groupTeams.map((team, idx) => (
                    <div 
                      key={team.id} 
                      className={`flex items-center gap-3 p-3 transition-colors hover:bg-surface cursor-pointer ${idx !== groupTeams.length - 1 ? 'border-b border-border/50' : ''}`}
                    >
                      <span className="text-2xl w-8 text-center">{team.flag}</span>
                      <div className="flex-1">
                        <div className={`font-medium ${team.id === 'tur' ? 'text-accent font-bold' : 'text-primary'}`}>
                          {team.name}
                        </div>
                        <div className="text-xs text-muted">FIFA #{team.fifaRank}</div>
                      </div>
                      <ChevronRight size={16} className="text-muted" />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CountryCard({ team, onSelect }: { team: WCTeam, onSelect: () => void }) {
  return (
    <div 
      className={`card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer flex flex-col gap-3 relative overflow-hidden group`}
      style={{
        borderColor: team.id === 'tur' ? 'var(--accent)' : 'var(--border)',
        background: team.id === 'tur' ? 'linear-gradient(145deg, rgba(232,0,29,0.05) 0%, transparent 100%)' : 'var(--bg-glass)'
      }}
      onClick={onSelect}
    >
      <div className="absolute -right-4 -top-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity grayscale">
        {team.flag}
      </div>

      <div className="flex justify-between items-start relative z-10">
        <span className="text-4xl drop-shadow-sm">{team.flag}</span>
        <span className="badge badge-muted text-xs">Grup {team.group}</span>
      </div>

      <div className="relative z-10 mt-2">
        <h3 className={`text-lg font-bold mb-1 ${team.id === 'tur' ? 'text-accent' : 'text-primary'}`}>{team.name}</h3>
        <p className="text-xs text-secondary">{team.nameEn}</p>
      </div>

      <div className="mt-2 pt-3 border-t border-border flex justify-between items-center text-xs relative z-10">
        <div className="flex items-center gap-1 text-muted">
          <Trophy size={12} />
          FIFA #{team.fifaRank}
        </div>
        <div className="flex items-center gap-1 text-muted">
          <Globe2 size={12} />
          {team.confederation}
        </div>
      </div>
    </div>
  );
}
