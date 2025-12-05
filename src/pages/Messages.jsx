import { useState, useEffect } from 'react';
import { MessageSquare, AlertTriangle, Users, Send } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ChatWindow from '../components/messaging/ChatWindow';
import DirectMessage from '../components/messaging/DirectMessage';
import AnomalyList from '../components/messaging/AnomalyList';
import AgentsList from '../components/messaging/AgentsList';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import AnomalyReport from '../components/messaging/AnomalyReport';
import messageService from '../services/messageService';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../context/AuthContext';



export default function Messages() {
  const [activeTab, setActiveTab] = useState('messages');
  const [messages, setMessages] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAnomalyModal, setShowAnomalyModal] = useState(false);
  const toast = useToast();
  const { user } = useAuth();

  const isSupervisor = user?.role === 'superviseur' || user?.role === 'admin';

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [messagesData, anomaliesData, agentsData] = await Promise.all([
        messageService.getMessages(),
        messageService.getAnomalies(),
        messageService.getOnlineAgents()
      ]);

      setMessages(messagesData);
      setAnomalies(anomaliesData);
      setAgents(agentsData);
    } catch (error) {
      console.error('Erreur chargement données:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (content) => {
    try {
      const newMessage = await messageService.sendMessage(content, 'info');
      setMessages([newMessage, ...messages]);
      toast('Message envoyé', 'success');
    } catch (error) {
      toast('Erreur envoi message', 'error');
    }
  };

  const handleSendDirectMessage = async (content, recipientIds) => {
    try {
      const recipients = agents.filter(a => recipientIds.includes(a.id));
      const recipientNames = recipients.map(r => r.name).join(', ');
      
      const messageContent = `📢 [Message Direct à ${recipientNames}] ${content}`;
      const newMessage = await messageService.sendMessage(messageContent, 'info');
      
      setMessages([newMessage, ...messages]);
      toast(`Message envoyé à ${recipients.length} agent${recipients.length > 1 ? 's' : ''}`, 'success');
    } catch (error) {
      toast('Erreur envoi message', 'error');
    }
  };

  const handleReportAnomaly = async (anomalyData) => {
    try {
      const newAnomaly = await messageService.reportAnomaly(anomalyData);
      setAnomalies([newAnomaly, ...anomalies]);
      setShowAnomalyModal(false);
      toast('Anomalie signalée avec succès', 'success');
      
      const updatedMessages = await messageService.getMessages();
      setMessages(updatedMessages);
    } catch (error) {
      toast('Erreur lors du signalement', 'error');
    }
  };

  if (loading) {
    return (
      <Layout title="Messagerie">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh' 
        }}>
          <Loader size="lg" text="Chargement..." />
        </div>
      </Layout>
    );
  }

  const unreadCount = messageService.getUnreadCount();

  return (
    <Layout title="Messagerie">
      {/* Onglets */}
      <div style={{
        display: 'flex',
        gap: 'var(--spacing-sm)',
        marginBottom: 'var(--spacing-lg)',
        borderBottom: '2px solid var(--color-gray-200)',
        overflowX: 'auto'
      }}>
        <button
          onClick={() => setActiveTab('messages')}
          style={{
            padding: 'var(--spacing-md)',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'messages' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'messages' ? 'var(--color-primary)' : 'var(--color-gray-600)',
            fontWeight: activeTab === 'messages' ? 600 : 400,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)',
            position: 'relative'
          }}
        >
          <MessageSquare size={20} />
          <span>Messages</span>
          {unreadCount > 0 && (
            <span style={{
              background: 'var(--color-danger)',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 700
            }}>
              {unreadCount}
            </span>
          )}
        </button>

        {isSupervisor && (
          <button
            onClick={() => setActiveTab('direct')}
            style={{
              padding: 'var(--spacing-md)',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'direct' ? '3px solid var(--color-primary)' : 'none',
              color: activeTab === 'direct' ? 'var(--color-primary)' : 'var(--color-gray-600)',
              fontWeight: activeTab === 'direct' ? 600 : 400,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-sm)'
            }}
          >
            <Send size={20} />
            <span>Instructions</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('anomalies')}
          style={{
            padding: 'var(--spacing-md)',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'anomalies' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'anomalies' ? 'var(--color-primary)' : 'var(--color-gray-600)',
            fontWeight: activeTab === 'anomalies' ? 600 : 400,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)'
          }}
        >
          <AlertTriangle size={20} />
          <span>Anomalies</span>
          {anomalies.filter(a => a.status === 'nouveau').length > 0 && (
            <span style={{
              background: 'var(--color-warning)',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 700
            }}>
              {anomalies.filter(a => a.status === 'nouveau').length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('agents')}
          style={{
            padding: 'var(--spacing-md)',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'agents' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'agents' ? 'var(--color-primary)' : 'var(--color-gray-600)',
            fontWeight: activeTab === 'agents' ? 600 : 400,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)'
          }}
        >
          <Users size={20} />
          <span>Agents</span>
          <span style={{
            background: 'var(--color-success)',
            color: 'white',
            borderRadius: '50%',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 700
          }}>
            {agents.length}
          </span>
        </button>
      </div>

      {/* Contenu selon l'onglet actif */}
      {activeTab === 'messages' && (
        <div>
          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <Button
              variant="primary"
              onClick={() => setShowAnomalyModal(true)}
              icon={<AlertTriangle size={20} />}
            >
              Signaler une Anomalie
            </Button>
          </div>
          <ChatWindow 
            messages={messages}
            onSendMessage={handleSendMessage}
            agents={agents}
          />
        </div>
      )}

      {activeTab === 'direct' && isSupervisor && (
        <DirectMessage 
          agents={agents}
          onSendMessage={handleSendDirectMessage}
        />
      )}

      {activeTab === 'anomalies' && (
        <div>
          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <Button
              variant="primary"
              onClick={() => setShowAnomalyModal(true)}
              icon={<AlertTriangle size={20} />}
            >
              Signaler une Anomalie
            </Button>
          </div>
          <AnomalyList anomalies={anomalies} />
        </div>
      )}

      {activeTab === 'agents' && (
        <AgentsList agents={agents} />
      )}

      {/* Modal de signalement d'anomalie */}
      <Modal
        isOpen={showAnomalyModal}
        onClose={() => setShowAnomalyModal(false)}
        title="Signaler une Anomalie"
        size="lg"
      >
        <AnomalyReport
          onSubmit={handleReportAnomaly}
          onCancel={() => setShowAnomalyModal(false)}
        />
      </Modal>
    </Layout>
  );
}
