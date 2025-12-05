import { useState, useEffect } from 'react';
import { Calendar, Filter, Search, Users, CheckCircle, Clock, XCircle } from 'lucide-react';
import Layout from '../components/layout/Layout';
import BookingCard from '../components/reservations/BookingCard';
import ReservationDetails from '../components/reservations/ReservationDetails';
import Loader from '../components/common/Loader';
import reservationService from '../services/reservationService';
import { useToast } from '../hooks/useToast';
import { RESERVATION_STATUS, PAYMENT_STATUS } from '../utils/mockReservations';

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    paymentStatus: 'all',
    search: ''
  });
  const toast = useToast();

  useEffect(() => {
    loadReservations();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, reservations]);

  const loadReservations = async () => {
    try {
      const data = await reservationService.getTodayReservations();
      setReservations(data);
      setFilteredReservations(data);
    } catch (error) {
      console.error('Erreur chargement réservations:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    try {
      const filtered = await reservationService.filterReservations(filters);
      setFilteredReservations(filtered);
    } catch (error) {
      console.error('Erreur filtrage:', error);
    }
  };

  const handleCancelReservation = async (reservation) => {
    const reason = prompt('Raison de l\'annulation:');
    if (!reason) return;

    try {
      await reservationService.cancelReservation(reservation.id, reason);
      toast('Réservation annulée', 'success');
      setSelectedReservation(null);
      loadReservations();
    } catch (error) {
      toast('Erreur lors de l\'annulation', 'error');
    }
  };

  const handleEditReservation = (reservation) => {
    toast('Fonctionnalité de modification à venir', 'info');
  };

  if (loading) {
    return (
      <Layout title="Réservations">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh' 
        }}>
          <Loader size="lg" text="Chargement des réservations..." />
        </div>
      </Layout>
    );
  }

  const stats = {
    total: reservations.length,
    confirmed: reservations.filter(r => r.status === 'confirmed').length,
    scanned: reservations.filter(r => r.status === 'scanned').length,
    cancelled: reservations.filter(r => r.status === 'cancelled').length
  };

  return (
    <Layout title="Réservations du Jour">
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
            background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(255, 140, 66, 0.3)'
          }}>
            <Calendar size={28} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              Réservations
            </h2>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.9375rem' }}>
              Gestion des réservations du jour
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-xl)'
      }}>
        {/* Total */}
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
            {stats.total}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total réservations</p>
        </div>

        {/* Confirmées */}
        <div style={{
          background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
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
          <Clock size={24} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
          <p style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>
            {stats.confirmed}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Confirmées</p>
        </div>

        {/* Scannées */}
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
          <CheckCircle size={24} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
          <p style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>
            {stats.scanned}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Scannées</p>
        </div>

        {/* Annulées */}
        <div style={{
          background: 'linear-gradient(135deg, #EF4444, #F87171)',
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
          <XCircle size={24} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
          <p style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>
            {stats.cancelled}
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Annulées</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 style={{ 
            fontSize: '1.125rem', 
            fontWeight: 600, 
            marginBottom: 'var(--spacing-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Filter size={20} color="#FF8C42" />
            Filtres de recherche
          </h3>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 'var(--spacing-md)'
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
                  color: 'var(--color-gray-400)',
                  zIndex: 1
                }} 
              />
              <input
                type="text"
                placeholder="Nom, email ou code QR..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>

            {/* Statut */}
            <select
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              className="form-select"
            >
              <option value="all">📋 Tous les statuts</option>
              {Object.entries(RESERVATION_STATUS).map(([key, value]) => (
                <option key={key} value={key}>{value.label}</option>
              ))}
            </select>

            {/* Paiement */}
            <select
              value={filters.paymentStatus}
              onChange={(e) => setFilters({...filters, paymentStatus: e.target.value})}
              className="form-select"
            >
              <option value="all">💳 Tous les paiements</option>
              {Object.entries(PAYMENT_STATUS).map(([key, value]) => (
                <option key={key} value={key}>{value.label}</option>
              ))}
            </select>
          </div>

          {/* Compteur de résultats */}
          {filters.search || filters.status !== 'all' || filters.paymentStatus !== 'all' ? (
            <div style={{
              marginTop: 'var(--spacing-md)',
              padding: 'var(--spacing-sm)',
              background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              color: '#0369a1',
              fontWeight: 600,
              textAlign: 'center'
            }}>
              {filteredReservations.length} résultat{filteredReservations.length > 1 ? 's' : ''} trouvé{filteredReservations.length > 1 ? 's' : ''}
            </div>
          ) : null}
        </div>
      </div>

      {/* Liste des réservations */}
      {filteredReservations.length === 0 ? (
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
            <Calendar size={40} color="var(--color-gray-400)" />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            Aucune réservation
          </h3>
          <p style={{ color: 'var(--color-gray-600)' }}>
            {filters.search || filters.status !== 'all' || filters.paymentStatus !== 'all'
              ? 'Aucune réservation ne correspond à vos critères'
              : 'Aucune réservation pour aujourd\'hui'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {filteredReservations.map((reservation) => (
            <BookingCard
              key={reservation.id}
              reservation={reservation}
              onClick={() => setSelectedReservation(reservation)}
            />
          ))}
        </div>
      )}

      {/* Modal détails */}
      {selectedReservation && (
        <ReservationDetails
          reservation={selectedReservation}
          onClose={() => setSelectedReservation(null)}
          onEdit={handleEditReservation}
          onCancel={handleCancelReservation}
        />
      )}
    </Layout>
  );
}
