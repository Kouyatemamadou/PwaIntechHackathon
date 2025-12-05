import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { notification, setNotification } = useApp();

  if (!notification) return null;

  const { msg, type } = notification;

  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />,
    warning: <AlertCircle size={20} />,
    info: <Info size={20} />
  };

  return (
    <div className={`toast toast-${type || 'info'}`}>
      {icons[type] || icons.info}
      <span style={{ flex: 1 }}>{msg}</span>
      <button 
        onClick={() => setNotification(null)}
        style={{ 
          background: 'none', 
          border: 'none', 
          cursor: 'pointer', 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          padding: 0
        }}
      >
        <X size={18} />
      </button>
    </div>
  );
}
