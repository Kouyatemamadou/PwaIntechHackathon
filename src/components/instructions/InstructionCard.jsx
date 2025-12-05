import { Clock, Eye, CheckCircle } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

// ✅ Définir les types d'instructions avec leurs couleurs
const INSTRUCTION_TYPES = {
  urgent: {
    label: 'Urgente',
    icon: '🚨',
    color: '#EF4444',
    bgColor: '#FEE2E2'
  },
  daily: {
    label: 'Du jour',
    icon: '📌',
    color: '#F59E0B',
    bgColor: '#FEF3C7'
  },
  permanent: {
    label: 'Permanente',
    icon: '📝',
    color: '#3B82F6',
    bgColor: '#DBEAFE'
  }
};

export default function InstructionCard({ instruction, isRead, onClick, onMarkRead }) {
  // ✅ Récupérer le type avec valeur par défaut
  const typeInfo = INSTRUCTION_TYPES[instruction.type] || INSTRUCTION_TYPES.daily;

  const handleMarkRead = (e) => {
    e.stopPropagation();
    onMarkRead(instruction.id);
  };

  return (
    <div
      onClick={() => onClick(instruction)}
      style={{
        background: isRead ? 'white' : `${typeInfo.bgColor}40`,
        border: `2px solid ${isRead ? 'var(--color-gray-200)' : typeInfo.color}`,
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-lg)',
        cursor: 'pointer',
        transition: 'all 0.2s',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Badge non lu */}
      {!isRead && (
        <div style={{
          position: 'absolute',
          top: '-8px',
          right: '-8px',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: '#EF4444',
          border: '2px solid white',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
        }} />
      )}

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--spacing-sm)',
        gap: 'var(--spacing-md)'
      }}>
        {/* Type badge */}
        <span style={{
          background: typeInfo.color,
          color: 'white',
          padding: '0.25rem 0.75rem',
          borderRadius: '999px',
          fontSize: '0.75rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
          flexShrink: 0
        }}>
          <span>{typeInfo.icon}</span>
          <span>{typeInfo.label}</span>
        </span>

        {/* Date */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
          fontSize: '0.75rem',
          color: 'var(--color-gray-600)',
          flexShrink: 0
        }}>
          <Clock size={14} />
          <span>{formatDate(instruction.createdAt)}</span>
        </div>
      </div>

      {/* Titre */}
      <h3 style={{
        fontSize: '1.125rem',
        fontWeight: 600,
        marginBottom: 'var(--spacing-sm)',
        color: 'var(--color-gray-900)'
      }}>
        {instruction.title}
      </h3>

      {/* Extrait du contenu */}
      <p style={{
        fontSize: '0.875rem',
        color: 'var(--color-gray-600)',
        marginBottom: 'var(--spacing-md)',
        lineHeight: 1.5,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {instruction.content}
      </p>

      {/* Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 'var(--spacing-sm)',
        borderTop: '1px solid var(--color-gray-200)'
      }}>
        {/* Auteur */}
        <span style={{
          fontSize: '0.75rem',
          color: 'var(--color-gray-600)'
        }}>
          Par {instruction.createdByName || 'Administrateur'}
        </span>

        {/* Bouton marquer comme lu */}
        {!isRead ? (
          <button
            onClick={handleMarkRead}
            style={{
              background: typeInfo.color,
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8125rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'opacity 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            <CheckCircle size={14} />
            Marquer comme lu
          </button>
        ) : (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#22C55E',
            fontSize: '0.8125rem',
            fontWeight: 600
          }}>
            <CheckCircle size={14} />
            Lu
          </div>
        )}
      </div>
    </div>
  );
}
