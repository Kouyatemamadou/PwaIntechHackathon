import { useState, useEffect } from 'react';
import { FileText, Plus, Filter, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Layout from '../components/layout/Layout';
import InstructionCard from '../components/instructions/InstructionCard';
import InstructionDetailsModal from '../components/instructions/InstructionDetailsModal';
import CreateInstructionModal from '../components/instructions/CreateInstructionModal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import instructionService from '../services/instructionService';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../context/AuthContext';

export default function Instructions() {
  const [instructions, setInstructions] = useState([]);
  const [selectedInstruction, setSelectedInstruction] = useState(null);
  const [readStats, setReadStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [unreadCount, setUnreadCount] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const toast = useToast();
  const { user } = useAuth();

  const isSupervisor = user?.role === 'superviseur' || user?.role === 'admin';

  useEffect(() => {
    loadInstructions();
  }, []);

  const loadInstructions = async () => {
    try {
      const data = await instructionService.getActiveInstructions(user?.role);
      const count = await instructionService.getUnreadCount(user?.id, user?.role);
      setInstructions(data);
      setUnreadCount(count);
    } catch (error) {
      console.error('Erreur chargement instructions:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (instructionId) => {
    try {
      await instructionService.markAsRead(instructionId, user?.id);
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Erreur marquage lecture:', error);
    }
  };

  const handleSelectInstruction = async (instruction) => {
    setSelectedInstruction(instruction);
    
    if (isSupervisor) {
      const stats = await instructionService.getReadStats(instruction.id);
      setReadStats(stats);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await instructionService.createInstruction({
        ...formData,
        createdBy: user?.id
      });
      toast('Instruction créée avec succès', 'success');
      loadInstructions();
    } catch (error) {
      toast('Erreur lors de la création', 'error');
      throw error;
    }
  };

  const handleArchive = async (id) => {
    if (!confirm('Voulez-vous archiver cette instruction ?')) return;

    try {
      await instructionService.archiveInstruction(id);
      toast('Instruction archivée', 'success');
      setSelectedInstruction(null);
      loadInstructions();
    } catch (error) {
      toast('Erreur lors de l\'archivage', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Voulez-vous vraiment supprimer cette instruction ?')) return;

    try {
      await instructionService.deleteInstruction(id);
      toast('Instruction supprimée', 'success');
      setSelectedInstruction(null);
      loadInstructions();
    } catch (error) {
      toast('Erreur lors de la suppression', 'error');
    }
  };

  const filteredInstructions = filterType === 'all' 
    ? instructions 
    : instructions.filter(i => i.type === filterType);

  const isRead = (instruction) => {
    return instruction.readBy.includes(user?.id);
  };

  if (loading) {
    return (
      <Layout title="Instructions">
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

  return (
    <Layout title="Instructions Équipe">
      {/* Alerte non lues */}
      {unreadCount > 0 && (
        <div style={{
          padding: 'var(--spacing-md)',
          background: 'linear-gradient(135deg, #FEE2E2, #FED7D7)',
          border: '2px solid #FCA5A5',
          borderRadius: 'var(--radius-lg)',
          marginBottom: 'var(--spacing-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.9375rem',
          color: '#991B1B',
          fontWeight: 600,
          boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)'
        }}>
          <AlertCircle size={24} color="#DC2626" />
          <span>Vous avez {unreadCount} instruction{unreadCount > 1 ? 's' : ''} non lue{unreadCount > 1 ? 's' : ''}</span>
        </div>
      )}

      {/* Stats colorées */}
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 700, 
        marginBottom: 'var(--spacing-lg)' 
      }}>
        Vue d'ensemble
      </h2>
      
      <div className="stats-grid" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {/* Total */}
        <div style={{
          background: '#3B82F6',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          minHeight: '140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '1.75rem', opacity: 0.9 }}>
            <FileText size={32} />
          </div>
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.5rem' }}>
              {instructions.length}
            </p>
            <p style={{ fontSize: '0.9375rem', opacity: 0.9, fontWeight: 500 }}>
              Total Instructions
            </p>
          </div>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
        </div>

        {/* Non lues */}
        <div style={{
          background: '#EF4444',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          minHeight: '140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '1.75rem', opacity: 0.9 }}>
            <AlertCircle size={32} />
          </div>
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.5rem' }}>
              {unreadCount}
            </p>
            <p style={{ fontSize: '0.9375rem', opacity: 0.9, fontWeight: 500 }}>
              Non Lues
            </p>
          </div>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
        </div>

        {/* Lues */}
        <div style={{
          background: '#22C55E',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          minHeight: '140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '1.75rem', opacity: 0.9 }}>
            <CheckCircle size={32} />
          </div>
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.5rem' }}>
              {instructions.length - unreadCount}
            </p>
            <p style={{ fontSize: '0.9375rem', opacity: 0.9, fontWeight: 500 }}>
              Lues
            </p>
          </div>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
        </div>

        {/* Bouton Créer (si superviseur) */}
        {isSupervisor && (
          <button
            onClick={() => setShowCreateModal(true)}
            style={{
              background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--spacing-lg)',
              color: 'white',
              minHeight: '140px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--spacing-sm)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(255, 140, 66, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Plus size={40} />
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>
              Créer Instruction
            </span>
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)'
            }} />
          </button>
        )}
      </div>

      {/* Filtres */}
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 700, 
        marginBottom: 'var(--spacing-md)' 
      }}>
        Liste des Instructions
      </h2>

      <div style={{ marginBottom: 'var(--spacing-lg)' }}>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="form-select"
        >
          <option value="all">Tous les types</option>
          <option value="urgent">🚨 Urgentes</option>
          <option value="daily">📌 Du jour</option>
          <option value="permanent">📝 Permanentes</option>
        </select>
      </div>

      {/* Liste */}
      {filteredInstructions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <FileText size={48} color="var(--color-gray-400)" style={{ margin: '0 auto var(--spacing-md)' }} />
          <p style={{ color: 'var(--color-gray-600)' }}>
            Aucune instruction disponible
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {filteredInstructions.map((instruction) => (
            <InstructionCard
              key={instruction.id}
              instruction={instruction}
              isRead={isRead(instruction)}
              onClick={handleSelectInstruction}
              onMarkRead={handleMarkAsRead}
            />
          ))}
        </div>
      )}

      {/* Modal de création */}
      {showCreateModal && (
        <CreateInstructionModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreate}
        />
      )}

      {/* Modal détails */}
      {selectedInstruction && (
        <InstructionDetailsModal
          instruction={selectedInstruction}
          readStats={readStats}
          onClose={() => {
            setSelectedInstruction(null);
            setReadStats(null);
          }}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      )}
    </Layout>
  );
}
