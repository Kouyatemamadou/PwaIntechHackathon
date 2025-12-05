import { useState } from 'react';
import { X, User, Phone, Mail, Briefcase, Calendar, MapPin, Camera, Upload, DollarSign } from 'lucide-react';

export default function AddEmployeeModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    position: '',
    department: '',
    hireDate: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    salary: '',
    photo: null
  });

  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const positions = [
    'Gardien',
    'Réceptionniste',
    'Jardinier',
    'Agent d\'entretien',
    'Cuisinier',
    'Serveur',
    'Technicien',
    'Électricien',
    'Plombier',
    'Chauffeur',
    'Autre'
  ];

  const departments = [
    'Sécurité',
    'Accueil',
    'Jardinage',
    'Entretien',
    'Restauration',
    'Maintenance',
    'Transport',
    'Administration'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, photo: 'La photo ne doit pas dépasser 5MB' }));
        return;
      }

      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, photo: 'Le fichier doit être une image' }));
        return;
      }

      setFormData(prev => ({ ...prev, photo: file }));
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      setErrors(prev => ({ ...prev, photo: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Le nom complet est requis';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    } else if (!/^\+?[\d\s-]{8,}$/.test(formData.phone)) {
      newErrors.phone = 'Numéro de téléphone invalide';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.position) {
      newErrors.position = 'Le poste est requis';
    }

    if (!formData.department) {
      newErrors.department = 'Le département est requis';
    }

    if (!formData.hireDate) {
      newErrors.hireDate = 'La date d\'embauche est requise';
    }

    if (formData.salary && isNaN(formData.salary)) {
      newErrors.salary = 'Le salaire doit être un nombre';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-md)',
        animation: 'fadeIn 0.3s ease-out'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: 'white',
          borderRadius: 'var(--radius-xl)',
          width: '100%',
          maxWidth: '650px',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          animation: 'slideUp 0.3s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, #FF8C42 0%, #FFB574 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.08)'
          }} />
          
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 1
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User size={28} color="white" />
              </div>
              <div>
                <h2 style={{ 
                  fontSize: '1.75rem', 
                  fontWeight: 700,
                  color: 'white',
                  marginBottom: '0.25rem',
                  lineHeight: 1
                }}>
                  Nouvel Employé
                </h2>
                <p style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 500
                }}>
                  Ajouter un membre à l'équipe
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '12px',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                transition: 'all 0.2s',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.transform = 'rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'rotate(0deg)';
              }}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} style={{ 
          flex: 1, 
          overflowY: 'auto',
          padding: 'var(--spacing-xl)'
        }}>
          {/* Photo Upload */}
          <div style={{ marginBottom: 'var(--spacing-xl)', textAlign: 'center' }}>
            <label style={{
              display: 'inline-block',
              cursor: 'pointer',
              position: 'relative'
            }}>
              <div style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                background: photoPreview 
                  ? `url(${photoPreview}) center/cover` 
                  : 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '4px solid white',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 12px 24px rgba(255, 140, 66, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
              }}
              >
                {!photoPreview && (
                  <Camera size={40} color="var(--color-gray-400)" />
                )}
                <div style={{
                  position: 'absolute',
                  bottom: '8px',
                  right: '8px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
                }}>
                  <Upload size={18} color="white" />
                </div>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                style={{ display: 'none' }}
              />
              <p style={{
                marginTop: 'var(--spacing-sm)',
                fontSize: '0.875rem',
                color: 'var(--color-gray-600)',
                fontWeight: 500
              }}>
                Cliquez pour ajouter une photo
              </p>
            </label>
            {errors.photo && (
              <p style={{ 
                color: 'var(--color-error)', 
                fontSize: '0.875rem', 
                marginTop: '0.5rem',
                fontWeight: 500 
              }}>
                ⚠️ {errors.photo}
              </p>
            )}
          </div>

          {/* Section: Informations personnelles */}
          <div style={{
            background: 'linear-gradient(135deg, #f9fafb, #f3f4f6)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--spacing-lg)',
            border: '1px solid var(--color-gray-200)'
          }}>
            <h3 style={{ 
              fontSize: '1.125rem', 
              fontWeight: 700, 
              marginBottom: 'var(--spacing-md)',
              color: 'var(--color-gray-900)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <User size={20} color="#FF8C42" />
              Informations personnelles
            </h3>

            <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
              {/* Nom complet */}
              <div>
                <label className="form-label" style={{ fontWeight: 600 }}>
                  Nom complet <span style={{ color: 'var(--color-error)' }}>*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ex: Jean Dupont"
                  style={{
                    borderColor: errors.fullName ? 'var(--color-error)' : 'var(--color-gray-300)'
                  }}
                />
                {errors.fullName && (
                  <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                {/* Téléphone */}
                <div>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    <Phone size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                    Téléphone <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+225 07 XX XX XX XX"
                    style={{
                      borderColor: errors.phone ? 'var(--color-error)' : 'var(--color-gray-300)'
                    }}
                  />
                  {errors.phone && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    <Mail size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="jean.dupont@example.com"
                    style={{
                      borderColor: errors.email ? 'var(--color-error)' : 'var(--color-gray-300)'
                    }}
                  />
                  {errors.email && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Adresse */}
              <div>
                <label className="form-label" style={{ fontWeight: 600 }}>
                  <MapPin size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                  Adresse
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ex: Cocody, Abidjan"
                />
              </div>
            </div>
          </div>

          {/* Section: Informations professionnelles */}
          <div style={{
            background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--spacing-lg)',
            border: '1px solid #fbbf24'
          }}>
            <h3 style={{ 
              fontSize: '1.125rem', 
              fontWeight: 700, 
              marginBottom: 'var(--spacing-md)',
              color: 'var(--color-gray-900)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Briefcase size={20} color="#f59e0b" />
              Informations professionnelles
            </h3>

            <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                {/* Poste */}
                <div>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Poste <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <select
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className="form-select"
                    style={{
                      borderColor: errors.position ? 'var(--color-error)' : 'var(--color-gray-300)'
                    }}
                  >
                    <option value="">Sélectionner...</option>
                    {positions.map(pos => (
                      <option key={pos} value={pos}>{pos}</option>
                    ))}
                  </select>
                  {errors.position && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                      {errors.position}
                    </p>
                  )}
                </div>

                {/* Département */}
                <div>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    Département <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="form-select"
                    style={{
                      borderColor: errors.department ? 'var(--color-error)' : 'var(--color-gray-300)'
                    }}
                  >
                    <option value="">Sélectionner...</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                  {errors.department && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                      {errors.department}
                    </p>
                  )}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                {/* Date d'embauche */}
                <div>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    <Calendar size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                    Date d'embauche <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    type="date"
                    name="hireDate"
                    value={formData.hireDate}
                    onChange={handleChange}
                    className="form-input"
                    max={new Date().toISOString().split('T')[0]}
                    style={{
                      borderColor: errors.hireDate ? 'var(--color-error)' : 'var(--color-gray-300)'
                    }}
                  />
                  {errors.hireDate && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                      {errors.hireDate}
                    </p>
                  )}
                </div>

                {/* Salaire */}
                <div>
                  <label className="form-label" style={{ fontWeight: 600 }}>
                    <DollarSign size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                    Salaire (FCFA)
                  </label>
                  <input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="150000"
                    min="0"
                    style={{
                      borderColor: errors.salary ? 'var(--color-error)' : 'var(--color-gray-300)'
                    }}
                  />
                  {errors.salary && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.375rem', fontWeight: 500 }}>
                      {errors.salary}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section: Contact d'urgence */}
          <div style={{
            background: 'linear-gradient(135deg, #fecaca, #fca5a5)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid #f87171'
          }}>
            <h3 style={{ 
              fontSize: '1.125rem', 
              fontWeight: 700, 
              marginBottom: 'var(--spacing-md)',
              color: 'var(--color-gray-900)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Phone size={20} color="#ef4444" />
              Contact d'urgence
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
              <div>
                <label className="form-label" style={{ fontWeight: 600 }}>Nom du contact</label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ex: Marie Dupont"
                />
              </div>

              <div>
                <label className="form-label" style={{ fontWeight: 600 }}>Téléphone</label>
                <input
                  type="tel"
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="+225 07 XX XX XX XX"
                />
              </div>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div style={{
          padding: 'var(--spacing-lg)',
          borderTop: '2px solid var(--color-gray-100)',
          display: 'flex',
          gap: 'var(--spacing-md)',
          background: 'white'
        }}>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            style={{
              flex: 1,
              padding: '0.875rem',
              borderRadius: 'var(--radius-lg)',
              border: '2px solid var(--color-gray-300)',
              background: 'white',
              color: 'var(--color-gray-700)',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              opacity: loading ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.background = 'var(--color-gray-50)';
                e.currentTarget.style.borderColor = 'var(--color-gray-400)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.borderColor = 'var(--color-gray-300)';
            }}
          >
            Annuler
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={loading}
            style={{ 
              flex: 1,
              padding: '0.875rem',
              borderRadius: 'var(--radius-lg)',
              border: 'none',
              background: loading 
                ? 'var(--color-gray-400)' 
                : 'linear-gradient(135deg, #FF8C42, #FFB574)',
              color: 'white',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              boxShadow: loading ? 'none' : '0 4px 12px rgba(255, 140, 66, 0.3)'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(255, 140, 66, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 140, 66, 0.3)';
            }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid white',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite'
                }} />
                Ajout en cours...
              </span>
            ) : (
              '✓ Ajouter l\'employé'
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
