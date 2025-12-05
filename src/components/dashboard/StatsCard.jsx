import { TrendingUp } from 'lucide-react';

export default function StatsCard({ 
  title, 
  value, 
  icon, 
  color = '#FF8C42', 
  subtitle = null,
  badge = null,
  trend = null 
}) {
  return (
    <div style={{ 
      background: color,
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--spacing-lg)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer',
      minHeight: '160px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = `0 12px 24px ${color}60`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
    }}
    >
      {/* Header avec icône et badge */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--spacing-md)'
      }}>
        <div style={{
          fontSize: '1.75rem',
          opacity: 0.9
        }}>
          {icon}
        </div>
        
        {badge && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: 600
          }}>
            {badge}
          </div>
        )}

        {!badge && (
          <TrendingUp size={20} style={{ opacity: 0.7 }} />
        )}
      </div>

      {/* Valeur principale */}
      <div style={{ marginBottom: 'var(--spacing-sm)' }}>
        <p style={{ 
          fontSize: '2.5rem', 
          fontWeight: 700,
          lineHeight: 1,
          marginBottom: '0.5rem'
        }}>
          {value}
        </p>
        <p style={{ 
          fontSize: '0.9375rem',
          opacity: 0.9,
          fontWeight: 500
        }}>
          {title}
        </p>
      </div>

      {/* Tendance ou sous-titre */}
      {(trend || subtitle) && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.8125rem',
          opacity: 0.9
        }}>
          {trend && (
            <>
              <TrendingUp size={14} />
              <span>{trend}</span>
            </>
          )}
          {!trend && subtitle && <span>{subtitle}</span>}
        </div>
      )}

      {/* Pattern décoratif (optionnel) */}
      <div style={{
        position: 'absolute',
        top: '-20px',
        right: '-20px',
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        pointerEvents: 'none'
      }} />
    </div>
  );
}
