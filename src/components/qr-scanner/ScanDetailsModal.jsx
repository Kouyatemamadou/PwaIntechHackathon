import { X, CheckCircle, Users, Calendar, Clock, MapPin, CreditCard, User } from 'lucide-react';
import { formatDateTime, formatCurrency } from '../../utils/formatters';
import { TICKET_TYPES } from '../../utils/constants';

export default function ScanDetailsModal({ scan, onClose }) {
  if (!scan) return null;

  const typeInfo = TICKET_TYPES[scan.ticketType] || TICKET_TYPES.adulte;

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
          borderRadius: '12px',
          width: '100%',
          maxWidth: '500px',
          maxHeight: '90vh',
          overflow: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.5rem',
          borderBottom: '1px solid var(--color-gray-200)',
          position: 'sticky',
          top: 0,
          background: 'white',
          zIndex: 1
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={24} color="#4CAF50" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              Scan Validé
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'flex'
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem' }}>
          {/* Badge type */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <span style={{
              background: typeInfo.color + '20',
              color: typeInfo.color,
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              fontSize: '0.875rem',
              fontWeight: 600
            }}>
              {typeInfo.icon} {typeInfo.label}
            </span>
          </div>

          {/* Visiteur */}
          <div style={{
            padding: 'var(--spacing-lg)',
            background: '#F0FDF4',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--spacing-lg)',
            borderLeft: '4px solid #4CAF50'
          }}>
            <h3 style={{ 
              fontSize: '1.5rem', 
              fontWeight: 700, 
              marginBottom: 'var(--spacing-sm)',
              color: '#065F46'
            }}>
              {scan.visitorName}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#065F46' }}>
              <Users size={18} />
              <span style={{ fontSize: '1rem', fontWeight: 500 }}>
                {scan.groupSize} personne{scan.groupSize > 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {/* Détails */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-md)'
          }}>
            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>
                Date et heure de scan
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} color="#FF8C42" />
                <span style={{ fontWeight: 500, fontSize: '1rem' }}>
                  {formatDateTime(scan.timestamp)}
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>
                Zone de validation
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={18} color="#FF8C42" />
                <span style={{ fontWeight: 500, fontSize: '1rem' }}>
                  {scan.zone || 'Entrée principale'}
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>
                Validé par
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} color="#FF8C42" />
                <span style={{ fontWeight: 500, fontSize: '1rem' }}>
                  {scan.validatorName || 'Agent'}
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>
                Code QR
              </p>
              <div style={{
                background: 'var(--color-gray-100)',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'monospace',
                fontSize: '0.875rem',
                fontWeight: 500
              }}>
                {scan.qrCode}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>
                Montant
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CreditCard size={18} color="#4CAF50" />
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FF8C42' }}>
                  {formatCurrency(scan.price)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '1.5rem',
          borderTop: '1px solid var(--color-gray-200)',
          background: 'var(--color-gray-50)'
        }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ width: '100%' }}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
