import { useState } from 'react';
import { X, Send, AlertCircle } from 'lucide-react';
import Button from '../common/Button';

const INSTRUCTION_TYPES = {
  urgent: { label: 'Urgente', icon: '🚨', color: '#EF4444' },
  daily: { label: 'Du jour', icon: '📌', color: '#F59E0B' },
  permanent: { label: 'Permanente', icon: '📝', color: '#3B82F6' }
};

const TARGET_ROLES = [
  { value: 'all', label: 'Tous les agents' },
  { value: 'agent', label: 'Agents uniquement' },
  { value: 'superviseur', label: 'Superviseurs uniquement' }
];

export default function CreateInstructionModal({ onClose, onCreate }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'daily',
    targetRoles: ['all'],
    priority: 'normal'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est requis';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Le titre doit contenir au moins 5 caractères';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Le contenu est requis';
    } else if (formData.content.length < 10) {
      newErrors.content = 'Le contenu doit contenir au moins 10 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    try {
      await onCreate(formData);
      onClose();
    } catch (error) {
      setErrors({ submit: 'Erreur lors de la création' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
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
          maxWidth: '600px',
          maxHeight: '90vh',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
          color: 'white',
          padding: '2rem 1.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />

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

          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, position: 'relative', zIndex: 1 }}>
            Créer une Instruction
          </h2>
          <p style={{ opacity: 0.9, marginTop: '0.5rem', position: 'relative', zIndex: 1 }}>
            Diffusez des consignes à votre équipe
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ 
            padding: '1.5rem',
            maxHeight: 'calc(90vh - 250px)',
            overflowY: 'auto'
          }}>
            {/* Erreur générale */}
            {errors.submit && (
              <div style={{
                padding: 'var(--spacing-md)',
                background: '#FEE2E2',
                border: '1px solid #FCA5A5',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--spacing-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#991B1B',
                fontSize: '0.875rem'
              }}>
                <AlertCircle size={16} />
                {errors.submit}
              </div>
            )}

            {/* Type */}
            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>
                Type d'instruction *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-sm)' }}>
                {Object.entries(INSTRUCTION_TYPES).map(([key, type]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleChange('type', key)}
                    style={{
                      padding: 'var(--spacing-md)',
                      border: `2px solid ${formData.type === key ? type.color : 'var(--color-gray-300)'}`,
                      background: formData.type === key ? `${type.color}15` : 'white',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s',
                      fontWeight: formData.type === key ? 600 : 400
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{type.icon}</div>
                    <div style={{ fontSize: '0.875rem', color: formData.type === key ? type.color : 'var(--color-gray-700)' }}>
                      {type.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Titre */}
            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <label htmlFor="title" style={{ display: 'block', fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>
                Titre *
              </label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Ex: Nouvelle procédure d'accueil"
                className="form-input"
                style={{ border: errors.title ? '2px solid #EF4444' : undefined }}
              />
              {errors.title && (
                <p style={{ color: '#EF4444', fontSize: '0.8125rem', marginTop: '0.25rem' }}>
                  {errors.title}
                </p>
              )}
            </div>

            {/* Contenu */}
            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <label htmlFor="content" style={{ display: 'block', fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>
                Contenu *
              </label>
              <textarea
                id="content"
                value={formData.content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Détaillez votre instruction..."
                className="form-input"
                rows={6}
                style={{ 
                  resize: 'vertical',
                  border: errors.content ? '2px solid #EF4444' : undefined
                }}
              />
              {errors.content && (
                <p style={{ color: '#EF4444', fontSize: '0.8125rem', marginTop: '0.25rem' }}>
                  {errors.content}
                </p>
              )}
              <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)', marginTop: '0.25rem' }}>
                {formData.content.length} caractères
              </p>
            </div>

            {/* Destinataires */}
            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>
                Destinataires *
              </label>
              <select
                value={formData.targetRoles[0]}
                onChange={(e) => handleChange('targetRoles', [e.target.value])}
                className="form-select"
              >
                {TARGET_ROLES.map(role => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Priorité */}
            <div style={{ marginBottom: 'var(--spacing-md)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={formData.priority === 'high'}
                  onChange={(e) => handleChange('priority', e.target.checked ? 'high' : 'normal')}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ fontWeight: 500 }}>Marquer comme prioritaire</span>
              </label>
            </div>
          </div>

          {/* Actions - Footer fixe */}
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--color-gray-200)',
            background: 'var(--color-gray-50)',
            display: 'flex',
            gap: 'var(--spacing-md)'
          }}>
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              variant="primary"
              icon={<Send size={18} />}
              style={{ flex: 1 }}
              disabled={loading}
            >
              {loading ? 'Création...' : 'Créer l\'instruction'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
