import { useState } from 'react';
import { Send, Users, Phone } from 'lucide-react';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/formatters';

export default function DirectMessage({ agents, onSendMessage }) {
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [message, setMessage] = useState('');
  const [selectAll, setSelectAll] = useState(false);
  const { user } = useAuth();

  const isSupervisor = user?.role === 'superviseur' || user?.role === 'admin';

  const toggleAgent = (agentId) => {
    if (selectedAgents.includes(agentId)) {
      setSelectedAgents(selectedAgents.filter(id => id !== agentId));
    } else {
      setSelectedAgents([...selectedAgents, agentId]);
    }
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedAgents([]);
    } else {
      setSelectedAgents(agents.map(a => a.id));
    }
    setSelectAll(!selectAll);
  };

  const handleSend = () => {
    if (message.trim() && selectedAgents.length > 0) {
      onSendMessage(message, selectedAgents);
      setMessage('');
      setSelectedAgents([]);
      setSelectAll(false);
    }
  };

  // ✅ Appeler directement avec l'app téléphone native
  const handleCall = (phone) => {
    // Nettoyer le numéro (enlever espaces et caractères spéciaux)
    const cleanPhone = phone.replace(/\s/g, '');
    window.location.href = `tel:${cleanPhone}`;
  };

  if (!isSupervisor) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
        <p style={{ color: 'var(--color-gray-600)' }}>
          Fonctionnalité réservée aux superviseurs
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Message Direct</h3>
      </div>
      <div className="card-body">
        {/* Sélection des destinataires */}
        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: 'var(--spacing-sm)'
          }}>
            <label className="form-label" style={{ margin: 0 }}>
              <Users size={16} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
              Destinataires ({selectedAgents.length} sélectionné{selectedAgents.length > 1 ? 's' : ''})
            </label>
            <button
              type="button"
              onClick={toggleSelectAll}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-primary)',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              {selectAll ? 'Tout désélectionner' : 'Tout sélectionner'}
            </button>
          </div>

          {/* Liste des agents */}
          <div style={{
            border: '1px solid var(--color-gray-200)',
            borderRadius: 'var(--radius-md)',
            maxHeight: '400px',
            overflowY: 'auto'
          }}>
            {agents.map((agent) => (
              <div
                key={agent.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-md)',
                  padding: 'var(--spacing-md)',
                  borderBottom: '1px solid var(--color-gray-100)',
                  background: selectedAgents.includes(agent.id) ? '#F0FDF4' : 'white',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onClick={() => toggleAgent(agent.id)}
              >
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={selectedAgents.includes(agent.id)}
                  onChange={() => toggleAgent(agent.id)}
                  onClick={(e) => e.stopPropagation()}
                  style={{ cursor: 'pointer' }}
                />

                {/* Avatar */}
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--color-primary)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '1rem',
                  position: 'relative'
                }}>
                  {getInitials(agent.name)}
                  {agent.online && (
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: '12px',
                      height: '12px',
                      background: 'var(--color-success)',
                      border: '2px solid white',
                      borderRadius: '50%'
                    }}></div>
                  )}
                </div>

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{agent.name}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>
                    {agent.zone} • {agent.online ? '🟢 En ligne' : '⚫ Hors ligne'}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', marginTop: '0.25rem' }}>
                    {agent.phone}
                  </p>
                </div>

                {/* ✅ Bouton d'appel unique */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCall(agent.phone);
                  }}
                  style={{
                    background: 'var(--color-success)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '44px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
                  }}
                  title={`Appeler ${agent.name}`}
                >
                  <Phone size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="form-group">
          <label className="form-label">Message</label>
          <textarea
            placeholder="Écrivez votre instruction..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="form-textarea"
            rows={4}
            disabled={selectedAgents.length === 0}
          />
        </div>

        {/* Bouton envoi */}
        <Button
          onClick={handleSend}
          disabled={!message.trim() || selectedAgents.length === 0}
          icon={<Send size={20} />}
          style={{ width: '100%' }}
        >
          Envoyer à {selectedAgents.length} agent{selectedAgents.length > 1 ? 's' : ''}
        </Button>
      </div>
    </div>
  );
}
