import { MapPin, Calendar, FileText, AlertTriangle, BarChart3, History, Clock } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '../../config/routes';

export default function BottomMenu({ onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { 
      icon: MapPin, 
      label: 'Mon Site', 
      path: ROUTES.SITE,
      color: '#3B82F6'
    },
    { 
      icon: Calendar, 
      label: 'Calendrier', 
      path: ROUTES.CALENDAR,
      color: '#8B5CF6'
    },
    { 
      icon: AlertTriangle, 
      label: 'Anomalies', 
      path: ROUTES.MESSAGES,
      color: '#F59E0B'
    },
    { 
      icon: History, // ✅ Nouveau : Historique
      label: 'Historique', 
      path: ROUTES.HISTORY,
      color: '#10B981'
    },
    { 
      icon: BarChart3, 
      label: 'Rapports', 
      path: ROUTES.REPORTS, // ✅ Nouvelle route
      color: '#085617'
    },
    { 
      icon: Clock, 
      label: 'Reservations', 
      path: ROUTES.RESERVATIONS, // ✅ Nouvelle route
      color: '#074914'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      <div 
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999
        }}
        onClick={onClose}
      />

      <div 
        style={{
          position: 'fixed',
          bottom: '80px',
          right: '1rem',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
          zIndex: 1000,
          minWidth: '220px',
          overflow: 'hidden',
          animation: 'fadeInUp 0.2s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <button
              key={index}
              onClick={() => handleNavigation(item.path)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem',
                background: isActive ? `${item.color}15` : 'white',
                border: 'none',
                borderBottom: index < menuItems.length - 1 ? '1px solid var(--color-gray-100)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'var(--color-gray-50)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isActive ? `${item.color}15` : 'white';
              }}
            >
              <item.icon 
                size={20} 
                color={isActive ? item.color : 'var(--color-gray-600)'} 
              />
              <span style={{
                fontSize: '0.9375rem',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? item.color : 'var(--color-gray-900)'
              }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
