import { Clock, Users, Phone, Mail, AlertTriangle, CheckCircle } from 'lucide-react';
import { formatCurrency, formatTime } from '../../utils/formatters';
import { RESERVATION_STATUS, PAYMENT_STATUS, PAYMENT_METHODS } from '../../utils/mockReservations';

export default function BookingCard({ reservation, onClick }) {
  const statusInfo = RESERVATION_STATUS[reservation.status];
  const paymentInfo = PAYMENT_STATUS[reservation.paymentStatus];
  const paymentMethodInfo = PAYMENT_METHODS[reservation.paymentMethod];

  const isAlert = reservation.guests > 5;

  return (
    <div 
      className="card"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        transition: 'all 0.2s',
        border: isAlert ? '2px solid #F59E0B' : undefined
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
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: 'var(--spacing-md)'
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <Clock size={16} color="var(--color-gray-600)" />
              <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                {reservation.timeSlot}
              </span>
              <span style={{
                background: statusInfo.color + '20',
                color: statusInfo.color,
                padding: '0.25rem 0.5rem',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>
                {statusInfo.icon} {statusInfo.label}
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>
              Réf: {reservation.reference}
            </p>
          </div>
          
          {isAlert && (
            <AlertTriangle size={24} color="#F59E0B" />
          )}
        </div>

        {/* Visiteur */}
        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            {reservation.visitorName}
          </h3>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '0.25rem',
            fontSize: '0.875rem',
            color: 'var(--color-gray-600)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={14} />
              <span>{reservation.guests} personne{reservation.guests > 1 ? 's' : ''}</span>
            </div>
            {reservation.visitorPhone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={14} />
                <span>{reservation.visitorPhone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Activités */}
        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {reservation.activities.map((activity, index) => (
              <span 
                key={index}
                style={{
                  background: '#FF8C42' + '20',
                  color: '#FF8C42',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 500
                }}
              >
                {activity}
              </span>
            ))}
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
          <div>
            <span style={{
              background: paymentInfo.color + '20',
              color: paymentInfo.color,
              padding: '0.25rem 0.75rem',
              borderRadius: '12px',
              fontSize: '0.75rem',
              fontWeight: 600
            }}>
              {paymentMethodInfo?.icon} {paymentInfo.label}
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-gray-900)' }}>
              {formatCurrency(reservation.amount)}
            </p>
          </div>
        </div>

        {/* Alert notes */}
        {reservation.notes && (
          <div style={{
            marginTop: 'var(--spacing-md)',
            padding: 'var(--spacing-sm)',
            background: '#FEF3C7',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.75rem',
            color: '#92400E'
          }}>
            ⚠️ {reservation.notes}
          </div>
        )}

        {/* Scan info */}
        {reservation.scannedAt && (
          <div style={{
            marginTop: 'var(--spacing-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.75rem',
            color: '#4CAF50'
          }}>
            <CheckCircle size={14} />
            <span>Scanné {formatTime(reservation.scannedAt)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
