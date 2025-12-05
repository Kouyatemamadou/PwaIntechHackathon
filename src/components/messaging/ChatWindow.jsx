import { useState, useEffect, useRef } from 'react';
import { Send, AlertCircle, Users } from 'lucide-react';
import { formatTime, formatRelativeTime } from '../../utils/formatters';

export default function ChatWindow({ messages, onSendMessage, agents }) {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
    }
  };

  const getMessageIcon = (type) => {
    if (type === 'anomaly') return <AlertCircle size={16} color="#EF4444" />;
    return null;
  };

  return (
    <div className="card" style={{ height: 'calc(100vh - 250px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div className="card-header" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 'var(--spacing-md)' 
      }}>
        <Users size={20} />
        <span>{agents.filter(a => a.online).length} agents en ligne</span>
      </div>

      {/* Messages */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: 'var(--spacing-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-md)'
      }}>
        {messages.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: 'var(--spacing-xl)',
            color: 'var(--color-gray-600)'
          }}>
            Aucun message pour le moment
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: msg.senderId === 'CURRENT_USER' ? 'flex-end' : 'flex-start'
              }}
            >
              {msg.senderId !== 'CURRENT_USER' && (
                <span style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--color-gray-600)',
                  marginBottom: '0.25rem'
                }}>
                  {msg.senderName}
                </span>
              )}
              <div style={{
                background: msg.senderId === 'CURRENT_USER' 
                  ? 'var(--color-primary)' 
                  : msg.type === 'anomaly' 
                    ? '#FEE2E2'
                    : 'var(--color-gray-200)',
                color: msg.senderId === 'CURRENT_USER' 
                  ? 'white' 
                  : msg.type === 'anomaly'
                    ? '#991B1B'
                    : 'var(--color-gray-900)',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                maxWidth: '80%',
                wordBreak: 'break-word'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  {getMessageIcon(msg.type)}
                  <p style={{ margin: 0 }}>{msg.content}</p>
                </div>
                <span style={{ 
                  fontSize: '0.75rem',
                  opacity: 0.8
                }}>
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form 
        onSubmit={handleSend} 
        style={{ 
          padding: 'var(--spacing-md)',
          borderTop: '1px solid var(--color-gray-200)',
          display: 'flex',
          gap: 'var(--spacing-md)'
        }}
      >
        <input
          type="text"
          placeholder="Écrire un message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="form-input"
          style={{ flex: 1 }}
        />
        <button 
          type="submit" 
          disabled={!newMessage.trim()}
          className="btn btn-primary"
          style={{ 
            padding: '0.75rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <Send size={20} />
          Envoyer
        </button>
      </form>
    </div>
  );
}
