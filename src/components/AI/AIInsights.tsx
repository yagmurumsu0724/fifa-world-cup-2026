import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';
import { Send, Bot, Lock } from 'lucide-react';

const QUICK_QUESTIONS = [
  'Arda Güler bu maçta nasıl bir rol üstlendi?',
  'Türkiye\'nin en büyük güçlü yönleri neler?',
  'Canlı maçı analiz et',
  'Hakan Çalhanoğlu taktik analizi',
  'Semih Kılıçsoy\'un potansiyeli',
];

export default function AIInsights() {
  const { state, sendAIMessage } = useApp();
  const locale = state.preferences.locale;
  const { aiMessages, sessionType, aiQueryCount } = state;
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isGuestLimited = sessionType === 'guest' && aiQueryCount >= 2;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages]);

  const handleSend = () => {
    if (!input.trim() || isGuestLimited) return;
    sendAIMessage(input.trim());
    setInput('');
    inputRef.current?.focus();
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Basit markdown render
  const renderMarkdown = (text: string) => {
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return <strong key={i} style={{ color: 'var(--accent)' }}>{line.slice(2, -2)}</strong>;
        }
        return line
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
      });
  };

  const formatMessage = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      const boldLine = line.replace(/\*\*(.*?)\*\*/g, (_, m) => `<span style="color:var(--accent);font-weight:700">${m}</span>`);
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: boldLine }} />
          {i < lines.length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">{t('ai.title', locale)}</h2>
        <p className="text-muted text-sm">Canlı maç verisiyle desteklenen yapay zeka taktik motoru</p>
      </div>

      {/* Durum Çubuğu */}
      <div style={{
        display: 'flex', gap: 'var(--space-3)', alignItems: 'center',
        padding: 'var(--space-3) var(--space-4)',
        background: 'var(--bg-glass)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)',
        flexWrap: 'wrap',
      }}>
        <Bot size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 'var(--font-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-primary)' }}>
            Türkiye 2026 AI Taktik Asistanı
          </div>
          <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
            Canlı maç verisi · Skor: {state.match.score.home}-{state.match.score.away} · {state.match.minute}. dk
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-2)' }}>
          {sessionType === 'guest' ? (
            <span className="badge badge-warning">👤 Misafir · {2 - aiQueryCount}/2 hak</span>
          ) : (
            <span className="badge badge-success">✅ Üye · Sınırsız</span>
          )}
        </div>
      </div>

      {/* Hızlı Sorular */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
        {QUICK_QUESTIONS.map((q, i) => (
          <button
            key={i}
            id={`btn-quick-q-${i}`}
            className="btn btn-ghost btn-sm"
            style={{ fontSize: '11px' }}
            onClick={() => !isGuestLimited && (setInput(q))}
            disabled={isGuestLimited}
            aria-label={`Hızlı soru: ${q}`}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Penceresi */}
      <div className="chat-container">
        <div className="chat-messages" role="log" aria-live="polite" aria-label="AI Sohbet Mesajları">
          {aiMessages.map(msg => (
            <div key={msg.id} className={`chat-bubble ${msg.role}${msg.isLoading ? ' loading' : ''}`}>
              {msg.isLoading ? (
                <>
                  <div className="chat-typing-dot" />
                  <div className="chat-typing-dot" />
                  <div className="chat-typing-dot" />
                </>
              ) : (
                <div>{formatMessage(msg.content)}</div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Misafir Limiti Uyarısı */}
        {isGuestLimited && (
          <div style={{
            padding: 'var(--space-3) var(--space-4)',
            background: 'rgba(234,179,8,0.1)',
            borderTop: '1px solid rgba(234,179,8,0.3)',
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          }}>
            <Lock size={16} style={{ color: '#f59e0b' }} />
            <span style={{ fontSize: 'var(--font-xs)', color: '#f59e0b' }}>
              {t('ai.guestLimit', locale)} —
            </span>
            <button
              className="btn btn-warning btn-sm"
              onClick={() => { /* Dispatch authenticate */ }}
            >
              Üye Ol
            </button>
          </div>
        )}

        {/* Input */}
        <div className="chat-input-area">
          <textarea
            ref={inputRef}
            id="chat-input"
            className="chat-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={isGuestLimited ? '🔒 Devam etmek için üye olun' : t('ai.placeholder', locale)}
            disabled={isGuestLimited}
            rows={2}
            maxLength={500}
            aria-label="AI'ya mesaj yaz"
            style={{ resize: 'none' }}
          />
          <button
            id="btn-chat-send"
            className="btn btn-primary"
            onClick={handleSend}
            disabled={!input.trim() || isGuestLimited}
            aria-label={t('ai.send', locale)}
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-2)', textAlign: 'center' }}>
        ℹ️ {t('ai.disclaimer', locale)}
      </p>
    </div>
  );
}
