import { Edit } from 'lucide-react';

export default function InfoCard({ title, icon: Icon, children, onEdit, canEdit = false }) {
  return (
    <div className="card">
      <div className="card-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {Icon && <Icon size={20} color="#FF8C42" />}
            <h3 className="card-title">{title}</h3>
          </div>
          {canEdit && onEdit && (
            <button
              onClick={onEdit}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                color: '#FF8C42'
              }}
              title="Modifier"
            >
              <Edit size={18} />
            </button>
          )}
        </div>
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}
