import { useState, useEffect } from 'react';
import { History as HistoryIcon, Search, Download, Filter, FileText, Calendar, Users, DollarSign } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ScanHistoryCard from '../components/qr-scanner/ScanHistoryCard';
import ScanDetailsModal from '../components/qr-scanner/ScanDetailsModal';
import Loader from '../components/common/Loader';
import ticketService from '../services/ticketService';
import { useToast } from '../hooks/useToast';
import { formatCurrency } from '../utils/formatters';
import { generateHistoryPDF } from '../utils/generateHistoryPDF';

export default function History() {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [selectedScan, setSelectedScan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const toast = useToast();

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, filterType, history]);

  const loadHistory = async () => {
    try {
      const data = await ticketService.getValidationHistory(100);
      setHistory(data);
      setFilteredHistory(data);
    } catch (error) {
      console.error('Erreur chargement historique:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...history];

    if (filterType !== 'all') {
      filtered = filtered.filter(h => h.ticketType === filterType);
    }

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(h =>
        h.visitorName.toLowerCase().includes(search) ||
        h.qrCode.toLowerCase().includes(search)
      );
    }

    setFilteredHistory(filtered);
  };

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await generateHistoryPDF(filteredHistory, {
        searchTerm,
        filterType
      });
      toast('✅ PDF exporté avec succès !', 'success');
    } catch (error) {
      console.error(error);
      toast('❌ Erreur lors de l\'export', 'error');
    } finally {
      setExporting(false);
    }
  };

  // Stats
  const totalScans = filteredHistory.length;
  const totalPeople = filteredHistory.reduce((sum, h) => sum + h.groupSize, 0);
  const totalRevenue = filteredHistory.reduce((sum, h) => sum + h.price, 0);

  if (loading) {
    return (
      <Layout title="Historique">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh' 
        }}>
          <Loader size="lg" text="Chargement de l'historique..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Historique des Scans">
      {/* Header */}
      <div style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: 'var(--spacing-sm)'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)'
          }}>
            <HistoryIcon size={28} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              Historique des Scans
            </h2>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.9375rem' }}>
              Suivi complet de toutes les validations
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-xl)'
      }}>
        {/* Total Scans */}
        <div style={{
          background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
          <Calendar size={24} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
          <p style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>
            {totalScans}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Scans</p>
        </div>

        {/* Total Personnes */}
        <div style={{
          background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
          <Users size={24} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
          <p style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>
            {totalPeople}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Personnes accueillies</p>
        </div>

        {/* Revenus */}
        <div style={{
          background: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
          <DollarSign size={24} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
          <p style={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>
            {formatCurrency(totalRevenue)}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Revenus générés</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 'var(--spacing-md)',
            marginBottom: 'var(--spacing-md)'
          }}>
            {/* Recherche */}
            <div style={{ position: 'relative' }}>
              <Search 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '0.75rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-gray-400)'
                }} 
              />
              <input
                type="text"
                placeholder="Rechercher un nom ou code QR..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>

            {/* Filtre par type */}
            <div style={{ position: 'relative' }}>
              <Filter 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '0.75rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-gray-400)',
                  zIndex: 1
                }} 
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="form-select"
                style={{ paddingLeft: '2.5rem' }}
              >
                <option value="all">Tous les types</option>
                <option value="adulte">👤 Adultes</option>
                <option value="enfant">👶 Enfants</option>
                <option value="groupe">👥 Groupes</option>
                <option value="vip">⭐ VIP</option>
              </select>
            </div>
          </div>

          {/* Bouton Export PDF */}
          <button
            onClick={handleExportPDF}
            disabled={exporting || filteredHistory.length === 0}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.875rem',
              background: exporting || filteredHistory.length === 0
                ? 'var(--color-gray-300)'
                : 'linear-gradient(135deg, #EF4444, #F87171)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: exporting || filteredHistory.length === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              boxShadow: exporting || filteredHistory.length === 0
                ? 'none'
                : '0 4px 12px rgba(239, 68, 68, 0.3)'
            }}
            onMouseEnter={(e) => {
              if (!exporting && filteredHistory.length > 0) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(239, 68, 68, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = filteredHistory.length === 0
                ? 'none'
                : '0 4px 12px rgba(239, 68, 68, 0.3)';
            }}
          >
            {exporting ? (
              <>
                <div style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid white',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite'
                }} />
                Export en cours...
              </>
            ) : (
              <>
                <FileText size={20} />
                Exporter en PDF ({filteredHistory.length} entrée{filteredHistory.length > 1 ? 's' : ''})
              </>
            )}
          </button>
        </div>
      </div>

      {/* Liste historique */}
      {filteredHistory.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--spacing-lg)'
          }}>
            <HistoryIcon size={40} color="var(--color-gray-400)" />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            Aucun historique
          </h3>
          <p style={{ color: 'var(--color-gray-600)' }}>
            {searchTerm || filterType !== 'all' 
              ? 'Aucun résultat ne correspond à vos critères' 
              : 'Les scans validés apparaîtront ici'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {filteredHistory.map((scan) => (
            <ScanHistoryCard
              key={scan.id}
              scan={scan}
              onClick={() => setSelectedScan(scan)}
            />
          ))}
        </div>
      )}

      {/* Modal détails */}
      {selectedScan && (
        <ScanDetailsModal
          scan={selectedScan}
          onClose={() => setSelectedScan(null)}
        />
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Layout>
  );
}
