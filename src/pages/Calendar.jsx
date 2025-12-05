import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';
import Layout from '../components/layout/Layout';
import CalendarView from '../components/calendar/CalendarView';
import MarkUnavailableModal from '../components/calendar/MarkUnavailableModal';
import UnavailableDatesList from '../components/calendar/UnavailableDatesList';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import calendarService from '../services/calendarService';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../context/AuthContext';

export default function Calendar() {
  const [unavailableDates, setUnavailableDates] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showMarkModal, setShowMarkModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const { user } = useAuth();

  const isSupervisor = user?.role === 'superviseur' || user?.role === 'admin';

  useEffect(() => {
    loadUnavailableDates();
  }, []);

  useEffect(() => {
  // Générer des réservations fictives pour la démo (une seule fois)
  const hasGenerated = localStorage.getItem('mock_reservations_generated');
  if (!hasGenerated) {
    calendarService.generateMockReservations();
    localStorage.setItem('mock_reservations_generated', 'true');
  }
  
  loadUnavailableDates();
}, []);


  const loadUnavailableDates = async () => {
    try {
      const dates = await calendarService.getUnavailableDates();
      setUnavailableDates(dates);
    } catch (error) {
      console.error('Erreur chargement dates:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDateClick = async (date) => {
    // Vérifier si déjà indisponible
    const isUnavailable = await calendarService.isDateUnavailable(date);
    
    if (isUnavailable) {
      const info = await calendarService.getUnavailableDateInfo(date);
      toast(`Cette date est déjà indisponible: ${info.description}`, 'warning');
      return;
    }

    if (!isSupervisor) {
      toast('Seuls les superviseurs peuvent marquer des dates', 'warning');
      return;
    }

    setSelectedDate(date);
    setShowMarkModal(true);
  };

  const handleMarkUnavailable = async (reason, description) => {
    try {
      await calendarService.markDateUnavailable(selectedDate, reason, description);
      toast('Date marquée comme indisponible', 'success');
      setShowMarkModal(false);
      setSelectedDate(null);
      loadUnavailableDates();
    } catch (error) {
      toast(error.message || 'Erreur lors du marquage', 'error');
    }
  };

  const handleRemoveUnavailable = async (id) => {
    if (!isSupervisor) {
      toast('Seuls les superviseurs peuvent retirer des dates', 'warning');
      return;
    }

    if (!confirm('Voulez-vous vraiment retirer cette date indisponible ?')) {
      return;
    }

    try {
      await calendarService.removeUnavailableDate(id);
      toast('Date retirée avec succès', 'success');
      loadUnavailableDates();
    } catch (error) {
      toast('Erreur lors de la suppression', 'error');
    }
  };

  if (loading) {
    return (
      <Layout title="Calendrier">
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
    <Layout title="Calendrier">
      {/* Info superviseur */}
      {isSupervisor && (
        <div style={{
          padding: 'var(--spacing-md)',
          background: '#DBEAFE',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--spacing-lg)',
          fontSize: '0.875rem',
          color: '#1E40AF'
        }}>
          💡 <strong>Cliquez sur une date</strong> pour la marquer comme indisponible
        </div>
      )}

      {/* Calendrier */}
      <div style={{ marginBottom: 'var(--spacing-xl)' }}>
        <CalendarView
          unavailableDates={unavailableDates}
          currentMonth={currentMonth}
          onMonthChange={setCurrentMonth}
          onDateClick={handleDateClick}
        />
      </div>

      {/* Liste des dates indisponibles */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--spacing-md)'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>
            Dates indisponibles ({unavailableDates.length})
          </h2>
        </div>

        <UnavailableDatesList
          dates={unavailableDates}
          onRemove={handleRemoveUnavailable}
          canRemove={isSupervisor}
        />
      </div>

      {/* Modal marquer indisponible */}
      {showMarkModal && selectedDate && (
        <MarkUnavailableModal
          date={selectedDate}
          onConfirm={handleMarkUnavailable}
          onClose={() => {
            setShowMarkModal(false);
            setSelectedDate(null);
          }}
        />
      )}
    </Layout>
  );
}
