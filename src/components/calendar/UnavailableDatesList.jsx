import { Trash2, Calendar, User } from 'lucide-react';
import { formatDate, formatDateTime } from '../../utils/formatters';
import { UNAVAILABLE_REASONS } from '../../utils/mockUnavailableDates';
import Button from '../common/Button';

export default function UnavailableDatesList({ dates, onRemove, canRemove = true }) {
  if (!dates || dates.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
        <Calendar size={48} color="var(--color-gray-400)" style={{ margin: '0 auto var(--spacing-md)' }} />
        <p style={{ color: 'var(--color-gray-600)' }}>
          Aucune date indisponible
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      {dates.map((unavailDate) => {
        const reasonInfo = UNAVAILABLE_REASONS[unavailDate.reason];
        
        return (
          <div key={unavailDate.id} className="card">
            <div className="card-body">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 'var(--spacing-md)'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <Calendar size={18} color={reasonInfo.color} />
                    <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>
                      {formatDate(unavailDate.date)}
                    </span>
                  </div>
                  <span style={{
                    background: reasonInfo.color + '20',
                    color: reasonInfo.color,
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {reasonInfo.icon} {reasonInfo.label}
                  </span>
                </div>

                {canRemove && (
                  <button
                    onClick={() => onRemove(unavailDate.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '0.5rem',
                      color: 'var(--color-danger)'
                    }}
                    title="Retirer"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>

              <p style={{
                color: 'var(--color-gray-700)',
                marginBottom: 'var(--spacing-md)',
                lineHeight: '1.5'
              }}>
                {unavailDate.description}
              </p>

              <div style={{
                fontSize: '0.75rem',
                color: 'var(--color-gray-600)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <User size={14} />
                <span>Par {unavailDate.createdByName}</span>
                <span>•</span>
                <span>{formatDateTime(unavailDate.createdAt)}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
