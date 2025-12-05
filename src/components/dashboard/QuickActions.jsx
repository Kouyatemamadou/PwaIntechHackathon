import { QrCode, Calendar, History, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/routes';

export default function QuickActions() {
  const navigate = useNavigate();

  const quickActions = [
    { 
      icon: QrCode, 
      label: 'Scanner QR', 
      path: ROUTES.SCANNER, 
      variant: 'filled',
      color: '#FF8C42' // Orange
    },
        { 
      icon: AlertCircle, 
      label: 'Signaler', 
      path: ROUTES.MESSAGES, 
      variant: 'outline',
      color: '#FF8C42' // Orange
    },
    { 
      icon: Calendar, 
      label: 'Réservations', 
      path: ROUTES.RESERVATIONS, 
      variant: 'filled',
      color: '#4CAF50' // Vert
    },
    { 
      icon: History, 
      label: 'Historique', 
      path: ROUTES.HISTORY, 
      variant: 'outline',
      color: '#4CAF50' // Vert
    },

  ];

  const getButtonStyle = (variant, color, isHover = false) => {
    // Couleur hover plus foncée
    const hoverColor = color === '#FF8C42' ? '#FF7A2E' : '#45A049';
    const lightBg = color === '#FF8C42' ? '#FFF4EC' : '#E8F5E9';
    
    if (variant === 'filled') {
      return {
        background: isHover ? hoverColor : color,
        border: 'none',
        color: 'white'
      };
    } else {
      return {
        background: isHover ? lightBg : 'white',
        border: `2px solid ${color}`,
        color: color
      };
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 'var(--spacing-md)'
    }}>
      {quickActions.map((action, index) => {
        const IconComponent = action.icon;
        const baseStyle = getButtonStyle(action.variant, action.color);
        
        return (
          <button
            key={index}
            onClick={() => navigate(action.path)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--spacing-sm)',
              padding: '1.5rem 1rem',
              ...baseStyle,
              borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              minHeight: '120px'
            }}
            onMouseEnter={(e) => {
              const hoverStyle = getButtonStyle(action.variant, action.color, true);
              e.currentTarget.style.background = hoverStyle.background;
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = action.variant === 'filled' 
                ? `0 8px 16px ${action.color}40` 
                : `0 8px 16px ${action.color}20`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = baseStyle.background;
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <IconComponent 
              size={32} 
              color={action.variant === 'filled' ? 'white' : action.color} 
            />
            <span style={{
              fontSize: '0.9375rem',
              fontWeight: 600
            }}>
              {action.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
