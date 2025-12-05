import { Circle } from 'lucide-react';
import { getInitials } from '../../utils/formatters';

export default function AgentsList({ agents }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Agents en Ligne ({agents.length})</h3>
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {agents.map((agent) => (
            <div 
              key={agent.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-md)',
                padding: 'var(--spacing-md)',
                background: 'var(--color-gray-50)',
                borderRadius: 'var(--radius-md)'
              }}
            >
              {/* Avatar */}
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'var(--color-primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '1.125rem',
                position: 'relative'
              }}>
                {getInitials(agent.name)}
                {/* Indicateur en ligne */}
                {agent.online && (
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '14px',
                    height: '14px',
                    background: 'var(--color-success)',
                    border: '2px solid white',
                    borderRadius: '50%'
                  }}></div>
                )}
              </div>

              {/* Infos */}
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  {agent.name}
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                  {agent.zone}
                </p>
              </div>

              {/* Statut */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: agent.online ? 'var(--color-success)' : 'var(--color-gray-600)'
              }}>
                <Circle size={8} fill={agent.online ? 'var(--color-success)' : 'var(--color-gray-400)'} />
                {agent.online ? 'En ligne' : 'Hors ligne'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
