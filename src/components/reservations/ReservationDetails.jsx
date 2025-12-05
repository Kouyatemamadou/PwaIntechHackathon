import { X, Phone, Mail, Calendar, Clock, Users, MapPin, CreditCard, Edit, Ban } from 'lucide-react';
import Button from '../common/Button';
import { formatCurrency, formatDateTime, formatDate } from '../../utils/formatters';
import { RESERVATION_STATUS, PAYMENT_STATUS, PAYMENT_METHODS } from '../../utils/mockReservations';

export default function ReservationDetails({ reservation, onClose, onEdit, onCancel, onCall }) {
  if (!reservation) return null;

  const statusInfo = RESERVATION_STATUS[reservation.status];
  const paymentInfo = PAYMENT_STATUS[reservation.paymentStatus];
  const paymentMethodInfo = PAYMENT_METHODS[reservation.paymentMethod];

  const handleCall = () => {
    const cleanPhone = reservation.visitorPhone.replace(/\s/g, '');
    window.location.href = `tel:${cleanPhone}`;
  };

  return (
    <div style={{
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
          maxWidth: '600px',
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
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              Réservation
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
              {reservation.reference}
            </p>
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
          {/* Statut */}
          <div style={{ 
            display: 'flex', 
            gap: '0.5rem', 
            marginBottom: 'var(--spacing-lg)'
          }}>
            <span style={{
              background: statusInfo.color + '20',
              color: statusInfo.color,
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              fontSize: '0.875rem',
              fontWeight: 600
            }}>
              {statusInfo.icon} {statusInfo.label}
            </span>
            <span style={{
              background: paymentInfo.color + '20',
              color: paymentInfo.color,
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              fontSize: '0.875rem',
              fontWeight: 600
            }}>
              {paymentInfo.label}
            </span>
          </div>

          {/* Visiteur */}
          <div style={{
            padding: 'var(--spacing-lg)',
            background: 'var(--color-gray-50)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--spacing-lg)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--spacing-md)' }}>
              {reservation.visitorName}
            </h3>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 'var(--spacing-sm)',
              fontSize: '0.875rem'
            }}>
              {reservation.visitorPhone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={16} color="var(--color-gray-600)" />
                  <span>{reservation.visitorPhone}</span>
                </div>
              )}
              {reservation.visitorEmail && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} color="var(--color-gray-600)" />
                  <span>{reservation.visitorEmail}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={16} color="var(--color-gray-600)" />
                <span>{reservation.guests} personne{reservation.guests > 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>

          {/* Détails */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-md)',
            marginBottom: 'var(--spacing-lg)'
          }}>
            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>Date de visite</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} color="#FF8C42" />
                <span style={{ fontWeight: 500 }}>{formatDate(reservation.visitDate)}</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>Créneau horaire</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} color="#FF8C42" />
                <span style={{ fontWeight: 500 }}>{reservation.timeSlot}</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>Activités</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {reservation.activities.map((activity, index) => (
                  <span 
                    key={index}
                    style={{
                      background: '#FF8C42' + '30',
                      color: '#FF8C42',
                      padding: '0.5rem 1rem',
                      borderRadius: '999px',
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }}
                  >
                    {activity}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600" style={{ marginBottom: '0.25rem' }}>Paiement</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CreditCard size={18} color="#4CAF50" />
                  <span style={{ fontWeight: 500 }}>
                    {paymentMethodInfo?.icon} {paymentMethodInfo?.label || 'Non défini'}
                  </span>
                </div>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FF8C42' }}>
                  {formatCurrency(reservation.amount)}
                </span>
              </div>
            </div>

            {reservation.scannedAt && (
              <div style={{
                padding: 'var(--spacing-md)',
                background: '#D1FAE5',
                borderRadius: 'var(--radius-md)'
              }}>
                <p className="text-sm" style={{ color: '#065F46', marginBottom: '0.25rem' }}>
                  ✅ Scanné le {formatDateTime(reservation.scannedAt)}
                </p>
                <p className="text-xs" style={{ color: '#065F46' }}>
                  Par: {reservation.scannedBy}
                </p>
              </div>
            )}

            {reservation.notes && (
              <div style={{
                padding: 'var(--spacing-md)',
                background: '#FEF3C7',
                borderRadius: 'var(--radius-md)'
              }}>
                <p className="text-sm" style={{ color: '#92400E' }}>
                  ⚠️ {reservation.notes}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div style={{
          padding: '1.5rem',
          borderTop: '1px solid var(--color-gray-200)',
          display: 'flex',
          gap: 'var(--spacing-md)',
          flexWrap: 'wrap'
        }}>
          {reservation.status !== 'cancelled' && reservation.status !== 'scanned' && (
            <>
              {reservation.visitorPhone && (
                <Button
                  variant="success"
                  icon={<Phone size={18} />}
                  onClick={handleCall}
                  style={{ flex: 1 }}
                >
                  Appeler
                </Button>
              )}
              <Button
                variant="outline"
                icon={<Edit size={18} />}
                onClick={() => onEdit(reservation)}
                style={{ flex: 1 }}
              >
                Modifier
              </Button>
              <Button
                variant="danger"
                icon={<Ban size={18} />}
                onClick={() => onCancel(reservation)}
                style={{ flex: 1 }}
              >
                Annuler
              </Button>
            </>
          )}
          
          {reservation.status === 'cancelled' && (
            <Button
              variant="secondary"
              onClick={onClose}
              style={{ width: '100%' }}
            >
              Fermer
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
