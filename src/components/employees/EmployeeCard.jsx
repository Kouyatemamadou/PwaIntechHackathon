import { Phone, Mail, Calendar, Award } from 'lucide-react';
import { getInitials, formatDate } from '../../utils/formatters';
import { EMPLOYEE_STATUS } from '../../utils/mockEmployees';

export default function EmployeeCard({ employee, onClick }) {
  const statusInfo = EMPLOYEE_STATUS[employee.status];
  
  // ✅ Couleurs par rôle avec faible opacité
  const getCardColor = () => {
    if (employee.role === 'superviseur') {
      return {
        bg: 'rgba(255, 140, 66, 0.08)', // Orange très léger
        border: 'rgba(255, 140, 66, 0.2)'
      };
    } else if (employee.status === 'on_leave') {
      return {
        bg: 'rgba(245, 158, 11, 0.08)', // Jaune-orange très léger
        border: 'rgba(245, 158, 11, 0.2)'
      };
    } else {
      return {
        bg: 'rgba(76, 175, 80, 0.08)', // Vert très léger
        border: 'rgba(76, 175, 80, 0.2)'
      };
    }
  };

  const cardColors = getCardColor();

  return (
    <div 
      onClick={onClick}
      style={{
        background: cardColors.bg, // ✅ Fond coloré léger
        border: `1px solid ${cardColors.border}`, // ✅ Bordure colorée
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-lg)',
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: 'var(--shadow-sm)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
    >
      {/* Header avec avatar */}
      <div style={{ 
        display: 'flex', 
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-md)'
      }}>
        {/* Avatar */}
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: employee.role === 'superviseur' 
            ? 'linear-gradient(135deg, #FF8C42, #FFB574)' 
            : 'linear-gradient(135deg, #4CAF50, #81C784)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          fontWeight: 700,
          flexShrink: 0,
          boxShadow: employee.role === 'superviseur'
            ? '0 4px 12px rgba(255, 140, 66, 0.3)'
            : '0 4px 12px rgba(76, 175, 80, 0.3)'
        }}>
          {getInitials(employee.fullName)}
        </div>

        {/* Info */}
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            {employee.fullName}
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', marginBottom: '0.5rem' }}>
            {employee.position}
            {employee.role === 'superviseur' && ' ⭐'}
          </p>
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
      </div>

      {/* Contact */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.5rem',
        fontSize: '0.875rem',
        color: 'var(--color-gray-600)',
        marginBottom: 'var(--spacing-md)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Phone size={14} />
          <span>{employee.phone}</span>
        </div>
        {employee.email && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mail size={14} />
            <span style={{ fontSize: '0.75rem' }}>{employee.email}</span>
          </div>
        )}
      </div>

      {/* Spécialités */}
      {employee.specialties && employee.specialties.length > 0 && (
        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {employee.specialties.slice(0, 3).map((specialty, index) => (
              <span
                key={index}
                style={{
                  background: employee.role === 'superviseur' 
                    ? 'rgba(255, 140, 66, 0.15)' 
                    : 'rgba(76, 175, 80, 0.15)',
                  color: employee.role === 'superviseur' ? '#FF8C42' : '#4CAF50',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 500
                }}
              >
                {specialty}
              </span>
            ))}
            {employee.specialties.length > 3 && (
              <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>
                +{employee.specialties.length - 3}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        paddingTop: 'var(--spacing-md)',
        borderTop: '1px solid var(--color-gray-200)',
        fontSize: '0.75rem',
        color: 'var(--color-gray-600)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <Calendar size={14} />
        <span>Embauché le {formatDate(employee.hireDate)}</span>
      </div>

      {/* Info congé */}
      {employee.leaveInfo && (
        <div style={{
          marginTop: 'var(--spacing-sm)',
          padding: 'var(--spacing-sm)',
          background: '#FEF3C7',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.75rem',
          color: '#92400E'
        }}>
          ✈️ En congé jusqu'au {formatDate(employee.leaveInfo.endDate)}
        </div>
      )}
    </div>
  );
}
