import { X, Phone, Mail, Calendar, Clock, Award, Edit, Trash2, UserX, Briefcase } from 'lucide-react';
import Button from '../common/Button';
import { getInitials, formatDate } from '../../utils/formatters';
import { EMPLOYEE_STATUS, DAYS_OF_WEEK } from '../../utils/mockEmployees';

export default function EmployeeDetailsModal({ employee, onClose, onEdit, onDelete, onChangeStatus, canEdit = false }) {
  if (!employee) return null;

  const statusInfo = EMPLOYEE_STATUS[employee.status];
  const workingDays = Object.entries(employee.schedule || {}).filter(([_, day]) => day.working);
  
  // Couleur selon le rôle
  const primaryColor = employee.role === 'superviseur' ? '#FF8C42' : '#4CAF50';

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
        {/* Header coloré */}
        <div style={{
          background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)`,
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 1 }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'white',
              color: primaryColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              fontWeight: 700,
              boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)'
            }}>
              {getInitials(employee.fullName)}
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                {employee.fullName}
              </h2>
              <p style={{ fontSize: '1rem', opacity: 0.9, marginBottom: '0.5rem' }}>
                {employee.position}
                {employee.role === 'superviseur' && ' ⭐'}
              </p>
              <span style={{
                background: 'rgba(255, 255, 255, 0.25)',
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 600
              }}>
                {statusInfo.icon} {statusInfo.label}
              </span>
            </div>
          </div>
        </div>

        {/* Content avec scroll */}
        <div style={{ 
          padding: '1.5rem',
          maxHeight: 'calc(90vh - 250px)',
          overflowY: 'auto'
        }}>
          {/* Contact */}
          <div style={{
            padding: 'var(--spacing-lg)',
            background: `${primaryColor}08`,
            border: `1px solid ${primaryColor}20`,
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--spacing-lg)'
          }}>
            <h3 style={{ 
              fontSize: '1rem', 
              fontWeight: 600, 
              marginBottom: 'var(--spacing-md)',
              color: primaryColor,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Phone size={18} />
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="var(--color-gray-600)" />
                <a href={`tel:${employee.phone}`} style={{ color: primaryColor, fontWeight: 500 }}>
                  {employee.phone}
                </a>
              </div>
              {employee.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} color="var(--color-gray-600)" />
                  <a href={`mailto:${employee.email}`} style={{ color: primaryColor, fontSize: '0.875rem' }}>
                    {employee.email}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Horaires */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <h3 style={{ 
              fontSize: '1rem', 
              fontWeight: 600, 
              marginBottom: 'var(--spacing-md)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              color: 'var(--color-gray-900)'
            }}>
              <Clock size={18} color={primaryColor} />
              Horaires de travail
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {workingDays.length > 0 ? (
                workingDays.map(([day, schedule]) => (
                  <div key={day} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    background: 'var(--color-gray-50)',
                    border: '1px solid var(--color-gray-200)',
                    borderRadius: 'var(--radius-md)',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = `${primaryColor}08`}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-gray-50)'}
                  >
                    <span style={{ fontWeight: 600, color: 'var(--color-gray-700)' }}>
                      {DAYS_OF_WEEK[day]}
                    </span>
                    <span style={{ color: 'var(--color-gray-600)', fontWeight: 500 }}>
                      {schedule.start} - {schedule.end}
                    </span>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--color-gray-600)', fontSize: '0.875rem', padding: 'var(--spacing-md)' }}>
                  Aucun horaire défini
                </p>
              )}
            </div>
          </div>

          {/* Spécialités */}
          {employee.specialties && employee.specialties.length > 0 && (
            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <h3 style={{ 
                fontSize: '1rem', 
                fontWeight: 600, 
                marginBottom: 'var(--spacing-md)', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                color: 'var(--color-gray-900)'
              }}>
                <Award size={18} color={primaryColor} />
                Spécialités
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {employee.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    style={{
                      background: `${primaryColor}15`,
                      color: primaryColor,
                      padding: '0.5rem 1rem',
                      borderRadius: '999px',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      border: `1px solid ${primaryColor}30`
                    }}
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Info embauche */}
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
            <Briefcase size={16} />
            <span><strong>Embauché le</strong> {formatDate(employee.hireDate)}</span>
          </div>

          {/* Info congé */}
          {employee.leaveInfo && (
            <div style={{
              marginTop: 'var(--spacing-md)',
              padding: 'var(--spacing-md)',
              background: '#FEF3C7',
              border: '1px solid #FCD34D',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              color: '#92400E'
            }}>
              <p style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.9375rem' }}>
                ✈️ En congé
              </p>
              <p style={{ marginBottom: '0.25rem' }}>
                <strong>Du</strong> {formatDate(employee.leaveInfo.startDate)} <strong>au</strong> {formatDate(employee.leaveInfo.endDate)}
              </p>
              <p style={{ fontSize: '0.8125rem', opacity: 0.9 }}>
                <strong>Raison :</strong> {employee.leaveInfo.reason}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        {canEdit && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--color-gray-200)',
            background: 'var(--color-gray-50)',
            display: 'flex',
            gap: 'var(--spacing-md)',
            flexWrap: 'wrap'
          }}>
            <Button
              variant="primary"
              icon={<Edit size={18} />}
              onClick={() => onEdit(employee)}
              style={{ flex: 1 }}
            >
              Modifier
            </Button>
            {employee.status === 'active' && (
              <Button
                variant="secondary"
                icon={<UserX size={18} />}
                onClick={() => onChangeStatus(employee)}
                style={{ flex: 1 }}
              >
                Congé
              </Button>
            )}
            <Button
              variant="danger"
              icon={<Trash2 size={18} />}
              onClick={() => onDelete(employee)}
            >
              Retirer
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
