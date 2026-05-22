import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrendingUp, Zap, Calendar, ChevronRight, Tv2, Clock, MapPin, Sparkles } from 'lucide-react';
import { TURKEY_SQUAD, INITIAL_MATCH } from '../../data/turkeyData';

function useCountdown(targetDate: Date) {
  const [diff, setDiff] = useState(targetDate.getTime() - Date.now());
  useEffect(() => {
    const id = setInterval(() => setDiff(targetDate.getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  const total = Math.max(0, diff);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((total % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

// Avustralya - Türkiye maçı: 14 Haziran 2026 07:00 TSİ
const NEXT_MATCH_DATE = new Date('2026-06-14T04:00:00Z'); // 07:00 TSİ -> 04:00 UTC

const NEWS_ITEMS = [
  { id: 'n1', emoji: '🏟️', text: 'Milli Takım Vancouver\'a ulaştı. BC Place Stadyumu\'nda ilk antrenman yarın.', time: '2 sa' },
  { id: 'n2', emoji: '🎙️', text: 'Vincenzo Montella: "Avustralya\'nın fiziksel gücüne karşı teknik kapasitemizi kullanacağız."', time: '5 sa' },
  { id: 'n3', emoji: '📊', text: 'FIFA 2026 Dünya Kupası D Grubu\'nda ABD ve Paraguay, Los Angeles\'ta turnuvayı açıyor.', time: '12 sa' },
  { id: 'n4', emoji: '⭐', text: 'Hakan Çalhanoğlu ve Arda Güler, FIFA.com\'un "Turnuvada İzlenmesi Gereken 10 İkili" listesinde.', time: '18 sa' },
  { id: 'n5', emoji: '🏥', text: 'Sağlık heyetinden açıklama: Kadroda eksik oyuncu bulunmuyor, tüm testler pozitif.', time: '24 sa' },
];

const AI_SNAPSHOT = [
  '🧠 **Taktik Rapor:** Avustralya\'nın katı 4-4-2 yapısına karşı Türkiye\'nin Ferdi Kadıoğlu ile yaratacağı genişlik maçın kilidini açacak.',
  '⚡ **İstatistik İnceleme:** Türkiye son 5 resmi maçında %62 topa sahip olma oranıyla oynadı. Merkezdeki Çalhanoğlu - Yüksek uyumu kusursuz.',
  '📈 **Turnuva Tahmini:** D Grubu\'nda ilk maçlar sıralamayı belirleyecek. Avustralya karşısında alınacak bir galibiyet, liderlik için büyük avantaj sağlayacak.',
];

export default function HomeDashboard() {
  const { state, dispatch } = useApp();
  const { match } = state;
  const countdown = useCountdown(NEXT_MATCH_DATE);
  const [aiIdx, setAiIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setAiIdx(i => (i + 1) % AI_SNAPSHOT.length), 5000);
    return () => clearInterval(id);
  }, []);

  const top5 = [...TURKEY_SQUAD].sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <div className="fade-in pb-12">
      {/* SİNEMATİK HERO ALANI */}
      <div 
        className="relative w-full rounded-2xl overflow-hidden shadow-2xl mb-8 group"
        style={{ minHeight: '400px' }}
      >
        {/* Arka Plan Görseli */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
          style={{ backgroundImage: 'url("/stadium_bg.png")' }}
        />
        {/* Gradyan Katmanları */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-base)] via-transparent to-transparent opacity-80" />

        {/* Hero İçerik */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 z-10">
          <div className="flex flex-col gap-4 max-w-4xl">
            {/* Maç Üst Bilgisi */}
            <div className="flex flex-wrap items-center gap-3 text-sm font-bold tracking-wider uppercase">
              <span className="bg-accent/20 text-accent px-3 py-1 rounded border border-accent/30">
                🏆 D Grubu · 1. Hafta
              </span>
              <span className="flex items-center gap-1 text-gray-300">
                <Calendar size={14} /> 14 Haz 2026
              </span>
              <span className="flex items-center gap-1 text-gray-300">
                <Clock size={14} /> 07:00 TSİ
              </span>
              <span className="flex items-center gap-1 text-gray-300">
                <MapPin size={14} /> BC Place, Vancouver
              </span>
            </div>

            {/* Takımlar ve Skor/Zaman */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-6 mt-2">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl sm:text-6xl drop-shadow-lg">🇦🇺</span>
                  <span className="text-3xl sm:text-5xl font-black text-white tracking-tight">AVUSTRALYA</span>
                </div>
                <div className="px-4 text-2xl font-black text-gray-500">VS</div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-5xl font-black text-accent tracking-tight">TÜRKİYE</span>
                  <span className="text-4xl sm:text-6xl drop-shadow-lg">🇹🇷</span>
                </div>
              </div>
            </div>

            {/* Geri Sayım & Aksiyonlar */}
            <div className="flex flex-wrap items-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                {[
                  { val: countdown.days, label: 'GÜN' },
                  { val: countdown.hours, label: 'SAAT' },
                  { val: countdown.minutes, label: 'DAKİKA' },
                ].map(({ val, label }) => (
                  <div key={label} className="bg-black/50 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 text-center">
                    <div className="text-2xl font-black font-mono text-white leading-none mb-1">
                      {String(val).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] text-gray-400 font-bold tracking-widest">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                className="btn btn-primary px-6 py-3 text-sm shadow-[0_0_20px_var(--accent-glow)] flex items-center gap-2"
                onClick={() => dispatch({ type: 'SET_TAB', tab: 'match' })}
              >
                <Tv2 size={16} />
                Maç Merkezine Git
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* AI Snapshot */}
        <div className="lg:col-span-2 card overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />
          <div className="card-header border-b border-border/50 pb-3">
            <div className="card-title flex items-center gap-2">
              <Sparkles size={18} className="text-accent" />
              AI Maç Analizi
            </div>
            <span className="text-xs text-muted">Otomatik Güncelleniyor</span>
          </div>
          <div className="p-5">
            <div className="min-h-[80px] text-sm text-secondary leading-relaxed transition-all duration-500">
              {AI_SNAPSHOT[aiIdx]}
            </div>
            <div className="flex gap-2 mt-4">
              {AI_SNAPSHOT.map((_, i) => (
                <div key={i} onClick={() => setAiIdx(i)} 
                     className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${i === aiIdx ? 'w-6 bg-accent' : 'w-2 bg-border hover:bg-muted'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Gerçekçi Haberler */}
        <div className="card flex flex-col">
          <div className="card-header border-b border-border/50 pb-3">
            <div className="card-title flex items-center gap-2">
              <TrendingUp size={18} className="text-accent" />
              Milli Takım Gündemi
            </div>
          </div>
          <div className="flex flex-col gap-1 p-2 flex-1 justify-between">
            {NEWS_ITEMS.map(item => (
              <div key={item.id} className="flex gap-3 p-2 rounded-md hover:bg-surface transition-colors cursor-pointer group">
                <span className="text-lg grayscale group-hover:grayscale-0 transition-all">{item.emoji}</span>
                <div>
                  <p className="text-xs text-secondary leading-snug group-hover:text-primary transition-colors">{item.text}</p>
                  <span className="text-[10px] text-muted mt-1 block">{item.time} önce</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Kadro Öne Çıkanlar */}
      <div className="card p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">⭐ En Yüksek Formlu Oyuncular</h2>
          <button className="btn btn-ghost btn-sm text-xs" onClick={() => dispatch({ type: 'SET_TAB', tab: 'squad' })}>
            Tüm Kadro <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          {top5.map(player => (
            <div key={player.id} className="min-w-[160px] bg-surface border border-border rounded-xl p-4 text-center shrink-0 hover:-translate-y-1 transition-transform cursor-pointer">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(255,255,255,0.05)] relative">
                <span className="text-xl font-black text-white">{player.number}</span>
                {player.isCaptain && <div className="absolute -bottom-1 -right-1 bg-accent text-[8px] font-bold px-1 rounded text-white">C</div>}
              </div>
              <div className="text-sm font-bold text-primary truncate mb-0.5">{player.shortName}</div>
              <div className="text-[10px] text-muted mb-3 truncate">{player.club}</div>
              <div className="text-2xl font-black grad-text">{player.rating.toFixed(1)}</div>
              
              <div className="flex justify-center gap-0.5 mt-3">
                {player.form.map((f, i) => (
                  <div key={i} className="w-1.5 rounded-sm bg-accent/80" 
                       style={{ height: `${(f - 6) * 12}px`, minHeight: '4px' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
