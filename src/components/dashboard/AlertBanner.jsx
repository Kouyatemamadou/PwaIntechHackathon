import { AlertTriangle, Info } from 'lucide-react';

export default function AlertBanner({ type = 'info', message }) {
  const styles = {
    warning: {
      bg: '#fef3c7',
      color: '#92400e',
      icon: <AlertTriangle size={20} />
    },
    info: {
      bg: '#dbeafe',
      color: '#1e40af',
      icon: <Info size={20} />
    }
  };

  const style = styles[type] || styles.info;

  return (
    <div style={{
      backgroundColor: style.bg,
      color: style.color,
      padding: 'var(--spacing-md)',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--spacing-md)',
      marginBottom: 'var(--spacing-md)'
    }}>
      {style.icon}
      <span style={{ flex: 1, fontSize: '0.875rem', fontWeight: 500 }}>
        {message}
      </span>
    </div>
  );
}
