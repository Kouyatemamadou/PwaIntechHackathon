import { X, Archive, Trash2, Users, Clock, Eye } from 'lucide-react';
import Button from '../common/Button';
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

export default function InstructionDetailsModal({ 
  instruction, 
  readStats, 
  onClose, 
  onArchive, 
  onDelete 
}) {
  if (!instruction) return null;

  // ✅ Récupérer le type avec valeur par défaut
  const typeInfo = INSTRUCTION_TYPES[instruction.type] || INSTRUCTION_TYPES.daily;
  const isSupervisor = true; // À adapter selon le contexte

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        overflow: 'auto'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: 'white',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '700px',
          maxHeight: '90vh',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header coloré */}
        <div style={{
          background: `linear-gradient(135deg, ${typeInfo.color}, ${typeInfo.color}dd)`,
          color: 'white',
          padding: '2rem 1.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Pattern décoratif */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.08)'
          }} />

          {/* Bouton fermer */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '50%',
              display: 'flex',
              color: 'white',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
          >
            <X size={24} />
          </button>

          {/* Info principale */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>{typeInfo.icon}</span>
              <span style={{
                background: 'rgba(255, 255, 255, 0.25)',
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 600
              }}>
                {typeInfo.label}
              </span>
            </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              {instruction.title}
            </h2>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: 0.9,
              fontSize: '0.875rem'
            }}>
              <Clock size={16} />
              <span>Publié le {formatDate(instruction.createdAt)}</span>
              <span>•</span>
              <span>Par {instruction.createdByName || 'Administrateur'}</span>
            </div>
          </div>
        </div>

        {/* Content avec scroll */}
        <div style={{ 
          padding: '1.5rem',
          maxHeight: 'calc(90vh - 300px)',
          overflowY: 'auto'
        }}>
          {/* Contenu */}
          <div style={{
            padding: 'var(--spacing-lg)',
            background: 'var(--color-gray-50)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--spacing-lg)',
            lineHeight: 1.7,
            whiteSpace: 'pre-wrap'
          }}>
            {instruction.content}
          </div>

          {/* Stats de lecture (superviseur uniquement) */}
          {isSupervisor && readStats && (
            <div style={{
              padding: 'var(--spacing-lg)',
              background: `${typeInfo.color}08`,
              border: `1px solid ${typeInfo.color}30`,
              borderRadius: 'var(--radius-lg)',
              marginBottom: 'var(--spacing-lg)'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: 600,
                marginBottom: 'var(--spacing-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: typeInfo.color
              }}>
                <Eye size={18} />
                Statistiques de lecture
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-lg)' }}>
                <div>
                  <p style={{ fontSize: '2rem', fontWeight: 700, color: typeInfo.color }}>
                    {readStats.readCount}/{readStats.totalTargets}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                    Agents ont lu
                  </p>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    background: 'var(--color-gray-200)',
                    borderRadius: '999px',
                    height: '12px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      background: typeInfo.color,
                      height: '100%',
                      width: `${readStats.percentage}%`,
                      transition: 'width 0.3s'
                    }} />
                  </div>
                  <p style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-gray-600)',
                    marginTop: '0.5rem'
                  }}>
                    {readStats.percentage}% de l'équipe
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Destinataires */}
          <div style={{
            padding: 'var(--spacing-md)',
            background: '#DBEAFE',
            border: '1px solid #93C5FD',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            color: '#1E40AF'
          }}>
            <Users size={16} />
            <span>
              <strong>Destinataires :</strong>{' '}
              {instruction.targetRoles.includes('all') 
                ? 'Tous les agents'
                : instruction.targetRoles.map(r => 
                    r === 'agent' ? 'Agents' : 'Superviseurs'
                  ).join(', ')
              }
            </span>
          </div>
        </div>

        {/* Actions */}
        {isSupervisor && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--color-gray-200)',
            background: 'var(--color-gray-50)',
            display: 'flex',
            gap: 'var(--spacing-md)',
            flexWrap: 'wrap'
          }}>
            <Button
              variant="secondary"
              icon={<Archive size={18} />}
              onClick={() => onArchive(instruction.id)}
              style={{ flex: 1 }}
            >
              Archiver
            </Button>
            <Button
              variant="danger"
              icon={<Trash2 size={18} />}
              onClick={() => onDelete(instruction.id)}
            >
              Supprimer
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
