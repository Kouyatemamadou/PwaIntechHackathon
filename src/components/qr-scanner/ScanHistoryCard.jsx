import { CheckCircle, Users, Clock, MapPin } from 'lucide-react';
import { formatTime, formatCurrency } from '../../utils/formatters';
import { TICKET_TYPES } from '../../utils/constants';

export default function ScanHistoryCard({ scan, onClick }) {
  const typeInfo = TICKET_TYPES[scan.ticketType] || TICKET_TYPES.adulte;

  return (
    <div 
      className="card"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        transition: 'all 0.2s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
    >
      <div className="card-body">
        {/* Header avec heure */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 'var(--spacing-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={20} color="#4CAF50" />
            <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>
              {formatTime(scan.timestamp)}
            </span>
          </div>
          <span style={{
            background: typeInfo.color + '20',
            color: typeInfo.color,
            padding: '0.25rem 0.75rem',
            borderRadius: '12px',
            fontSize: '0.75rem',
            fontWeight: 600
          }}>
            {typeInfo.icon} {typeInfo.label}
          </span>
        </div>

        {/* Nom visiteur */}
        <h3 style={{ 
          fontSize: '1.125rem', 
          fontWeight: 600, 
          marginBottom: 'var(--spacing-sm)',
          color: 'var(--color-gray-900)'
        }}>
          {scan.visitorName}
        </h3>

        {/* Infos */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          fontSize: '0.875rem',
          color: 'var(--color-gray-600)',
          marginBottom: 'var(--spacing-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={14} />
            <span>{scan.groupSize} personne{scan.groupSize > 1 ? 's' : ''}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={14} />
            <span>{scan.zone || 'Entrée principale'}</span>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 'var(--spacing-md)',
          borderTop: '1px solid var(--color-gray-200)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>
            {scan.qrCode}
          </span>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: '#FF8C42' }}>
            {formatCurrency(scan.price)}
          </span>
        </div>
      </div>
    </div>
  );
}
