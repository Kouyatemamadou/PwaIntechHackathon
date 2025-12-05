import { AlertTriangle, CheckCircle, Clock, MapPin, Camera } from 'lucide-react';
import { formatRelativeTime } from '../../utils/formatters';
import { ANOMALY_TYPES } from '../../utils/constants';

export default function AnomalyList({ anomalies }) {
  if (!anomalies || anomalies.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
        <CheckCircle size={48} color="var(--color-success)" style={{ margin: '0 auto var(--spacing-md)' }} />
        <p style={{ color: 'var(--color-gray-600)' }}>
          Aucune anomalie signalée
        </p>
      </div>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'nouveau':
        return <AlertTriangle size={20} color="var(--color-danger)" />;
      case 'en_cours':
        return <Clock size={20} color="var(--color-warning)" />;
      case 'resolu':
        return <CheckCircle size={20} color="var(--color-success)" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      nouveau: { bg: '#FEE2E2', color: '#991B1B', label: 'Nouveau' },
      en_cours: { bg: '#FEF3C7', color: '#92400E', label: 'En cours' },
      resolu: { bg: '#D1FAE5', color: '#065F46', label: 'Résolu' }
    };

    const style = styles[status] || styles.nouveau;

    return (
      <span style={{
        background: style.bg,
        color: style.color,
        padding: '0.25rem 0.75rem',
        borderRadius: '12px',
        fontSize: '0.75rem',
        fontWeight: 600
      }}>
        {style.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: { bg: '#FEE2E2', color: '#991B1B', label: '🔥 Urgent' },
      normal: { bg: '#DBEAFE', color: '#1E40AF', label: 'Normal' },
      low: { bg: '#F3F4F6', color: '#6B7280', label: 'Faible' }
    };

    const style = styles[priority] || styles.normal;

    return (
      <span style={{
        background: style.bg,
        color: style.color,
        padding: '0.25rem 0.75rem',
        borderRadius: '12px',
        fontSize: '0.75rem',
        fontWeight: 600
      }}>
        {style.label}
      </span>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      {anomalies.map((anomaly) => (
        <div key={anomaly.id} className="card">
          <div className="card-body">
            {/* Header */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-start',
              marginBottom: 'var(--spacing-md)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                {getStatusIcon(anomaly.status)}
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    {ANOMALY_TYPES[anomaly.type]}
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>
                    {formatRelativeTime(anomaly.timestamp)} • {anomaly.reporterName}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {getStatusBadge(anomaly.status)}
                {anomaly.priority && getPriorityBadge(anomaly.priority)}
              </div>
            </div>

            {/* Description */}
            <p style={{ 
              color: 'var(--color-gray-800)', 
              marginBottom: 'var(--spacing-md)',
              lineHeight: '1.5'
            }}>
              {anomaly.description}
            </p>

            {/* ✅ Photo */}
            {anomaly.photo && (
              <div style={{
                marginBottom: 'var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '2px solid var(--color-gray-200)'
              }}>
                <img 
                  src={anomaly.photo} 
                  alt="Photo de l'anomalie" 
                  style={{
                    width: '100%',
                    maxHeight: '300px',
                    objectFit: 'contain',
                    background: 'var(--color-gray-100)'
                  }}
                />
              </div>
            )}

            {/* Détails */}
            <div style={{
              background: 'var(--color-gray-100)',
              padding: 'var(--spacing-sm)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-gray-600)' }}>
                  <MapPin size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                  Zone:
                </span>
                <span style={{ fontWeight: 500 }}>{anomaly.zone}</span>
              </div>
              
              {/* ✅ Coordonnées GPS */}
              {anomaly.coordinates && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-gray-600)' }}>📍 GPS:</span>
                  <span style={{ fontWeight: 500, fontSize: '0.75rem' }}>
                    {anomaly.coordinates.latitude.toFixed(6)}, {anomaly.coordinates.longitude.toFixed(6)}
                  </span>
                </div>
              )}
              
              {anomaly.ticketId && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-gray-600)' }}>Ticket:</span>
                  <span style={{ fontWeight: 500 }}>{anomaly.ticketId}</span>
                </div>
              )}
            </div>

            {/* Résolution si résolu */}
            {anomaly.status === 'resolu' && anomaly.resolution && (
              <div style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-md)',
                background: '#D1FAE5',
                borderLeft: '4px solid var(--color-success)',
                borderRadius: 'var(--radius-md)'
              }}>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#065F46', marginBottom: '0.25rem' }}>
                  ✅ Résolution
                </p>
                <p style={{ fontSize: '0.875rem', color: '#065F46' }}>
                  {anomaly.resolution}
                </p>
                {anomaly.resolvedAt && (
                  <p style={{ fontSize: '0.75rem', color: '#065F46', marginTop: '0.5rem' }}>
                    Résolu {formatRelativeTime(anomaly.resolvedAt)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
