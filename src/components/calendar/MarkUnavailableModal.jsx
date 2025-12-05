import { X, Calendar, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import Button from '../common/Button';
import { UNAVAILABLE_REASONS } from '../../utils/mockUnavailableDates';
import { formatDate } from '../../utils/formatters';

export default function MarkUnavailableModal({ date, onConfirm, onClose }) {
  const [formData, setFormData] = useState({
    reason: 'maintenance',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(formData.reason, formData.description);
  };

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
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: 'white',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '500px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.5rem',
          borderBottom: '1px solid var(--color-gray-200)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={24} color="#F59E0B" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              Marquer comme indisponible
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
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem' }}>
          {/* Date sélectionnée */}
          <div style={{
            padding: 'var(--spacing-md)',
            background: '#FEF3C7',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--spacing-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Calendar size={20} color="#92400E" />
            <span style={{ fontWeight: 600, color: '#92400E' }}>
              {formatDate(date)}
            </span>
          </div>

          {/* Raison */}
          <div className="form-group">
            <label className="form-label">Raison de l'indisponibilité</label>
            <select
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
              className="form-select"
              required
            >
              {Object.entries(UNAVAILABLE_REASONS).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.icon} {value.label}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description détaillée</label>
            <textarea
              placeholder="Ex: Maintenance de la tyrolienne principale..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="form-textarea"
              rows={4}
              required
            />
          </div>

          {/* Avertissement */}
          <div style={{
            padding: 'var(--spacing-md)',
            background: '#FEE2E2',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.875rem',
            color: '#991B1B',
            marginBottom: 'var(--spacing-lg)'
          }}>
            ⚠️ <strong>Attention :</strong> Cette date sera bloquée pour toutes nouvelles réservations. Les réservations existantes seront notifiées.
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              variant="danger"
              icon={<AlertTriangle size={18} />}
              style={{ flex: 1 }}
            >
              Confirmer
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
