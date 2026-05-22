import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { AppNotification } from '../../types';

function ToastItem({ notif, onDismiss }: { notif: AppNotification; onDismiss: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, notif.priority === 'CRITICAL' ? 6000 : 4000);
    return () => clearTimeout(timer);
  }, [notif.id, notif.priority, onDismiss]);

  return (
    <div
      className={`toast toast-${notif.priority === 'CRITICAL' ? 'critical' : 'info'}`}
      role="alert"
      aria-live="assertive"
      style={{ cursor: 'pointer' }}
      onClick={onDismiss}
    >
      <div className="toast-title">{notif.title}</div>
      <div className="toast-message">{notif.message}</div>
      <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginTop: '4px' }}>
        {new Date(notif.timestamp).toLocaleTimeString('tr-TR')} · Kapatmak için tıkla
      </div>
    </div>
  );
}

export default function ToastContainer() {
  const { state, dispatch } = useApp();
  const [visible, setVisible] = useState<AppNotification[]>([]);

  useEffect(() => {
    const recent = state.notifications.filter(n => !n.isRead && n.priority !== 'LOW');
    const toShow = recent.slice(0, 3);
    setVisible(toShow);
  }, [state.notifications]);

  const dismiss = (id: string) => {
    dispatch({ type: 'MARK_NOTIFICATION_READ', id });
    setVisible(v => v.filter(n => n.id !== id));
  };

  if (!state.preferences.notificationsEnabled || visible.length === 0) return null;

  return (
    <div className="toast-container" aria-label="Bildirimler">
      {visible.map(notif => (
        <ToastItem key={notif.id} notif={notif} onDismiss={() => dismiss(notif.id)} />
      ))}
    </div>
  );
}
