import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import calendarService from '../../services/calendarService';

export default function CalendarView({ 
  unavailableDates, 
  currentMonth, 
  onMonthChange, 
  onDateClick 
}) {
  const [occupancyData, setOccupancyData] = useState({});

  useEffect(() => {
    loadOccupancyData();
  }, [currentMonth]);

  const loadOccupancyData = async () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const data = {};
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const occupancy = await calendarService.getOccupancyRate(date);
      const dateStr = date.toISOString().split('T')[0];
      data[dateStr] = occupancy;
    }
    
    setOccupancyData(data);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const days = [];
    const startPadding = firstDay.getDay();
    
    // Jours du mois précédent
    for (let i = 0; i < startPadding; i++) {
      days.push(null);
    }
    
    // Jours du mois actuel
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const isDateUnavailable = (date) => {
    if (!date) return false;
    const dateStr = date.toISOString().split('T')[0];
    return unavailableDates.some(d => {
      const unavailableDate = new Date(d.date).toISOString().split('T')[0];
      return unavailableDate === dateStr;
    });
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isPast = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

const getDateStyle = (date) => {
  if (!date) return {};
  
  const dateStr = date.toISOString().split('T')[0];
  const occupancy = occupancyData[dateStr];
  const unavailable = isDateUnavailable(date);
  const past = isPast(date);
  const today = isToday(date);
  
  let backgroundColor = 'white';
  let color = 'var(--color-gray-900)';
  let border = '1px solid var(--color-gray-200)';
  let cursor = 'pointer';
  let opacity = 1;
  
  // Jour passé
  if (past) {
    backgroundColor = '#f9fafb';
    color = 'var(--color-gray-400)';
    cursor = 'not-allowed';
    opacity = 0.6;
  }
  // Date indisponible (marquée manuellement)
  else if (unavailable) {
    backgroundColor = 'rgba(239, 68, 68, 0.15)'; // Rouge léger
    color = '#991b1b';
    border = '2px solid #ef4444';
  }
  // Date complète (100%)
  else if (occupancy && occupancy.isFull) {
    backgroundColor = 'rgba(239, 68, 68, 0.15)'; // Rouge léger
    color = '#991b1b';
    border = '2px solid #ef4444';
    cursor = 'not-allowed';
  }
  // Date presque complète (≥80%)
  else if (occupancy && occupancy.isAlmostFull) {
    backgroundColor = 'rgba(251, 146, 60, 0.15)'; // Orange léger
    color = '#9a3412';
    border = '1px solid #fb923c';
  }
  // Date avec réservations (<80%)
  else if (occupancy && occupancy.occupancyRate > 0) {
    backgroundColor = 'rgba(76, 175, 80, 0.12)'; // Vert léger
    color = '#065f46';
    border = '1px solid rgba(76, 175, 80, 0.3)';
  }
  
  // Aujourd'hui
  if (today && !past) {
    border = '3px solid #4CAF50';
  }
  
  return {
    backgroundColor,
    color,
    border,
    cursor,
    opacity,
    transition: 'all 0.2s'
  };
};


  const handleDateClick = (date) => {
    if (!date || isPast(date)) return;
    
    const dateStr = date.toISOString().split('T')[0];
    const occupancy = occupancyData[dateStr];
    
    if (occupancy && occupancy.isFull) {
      return; // Ne rien faire si complet
    }
    
    onDateClick(date);
  };

  const previousMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    onMonthChange(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    onMonthChange(newDate);
  };

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="card">
      <div className="card-body">
        {/* En-tête navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--spacing-lg)'
        }}>
          <button
            onClick={previousMonth}
            style={{
              background: 'white',
              border: '1px solid var(--color-gray-300)',
              borderRadius: 'var(--radius-md)',
              padding: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-gray-50)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
          >
            <ChevronLeft size={20} />
          </button>

          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h2>

          <button
            onClick={nextMonth}
            style={{
              background: 'white',
              border: '1px solid var(--color-gray-300)',
              borderRadius: 'var(--radius-md)',
              padding: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-gray-50)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Grille calendrier */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '8px'
        }}>
          {/* En-têtes jours */}
          {dayNames.map(day => (
            <div
              key={day}
              style={{
                textAlign: 'center',
                fontWeight: 600,
                fontSize: '0.875rem',
                color: 'var(--color-gray-600)',
                padding: '0.5rem'
              }}
            >
              {day}
            </div>
          ))}

          {/* Jours du mois */}
          {days.map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} />;
            }

            const dateStr = date.toISOString().split('T')[0];
            const occupancy = occupancyData[dateStr];
            const style = getDateStyle(date);

            return (
              <div
                key={date.toISOString()}
                onClick={() => handleDateClick(date)}
                style={{
                  ...style,
                  minHeight: '100px',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  if (style.cursor === 'pointer') {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  marginBottom: '0.25rem'
                }}>
                  {date.getDate()}
                </div>
                
                {occupancy && occupancy.occupancyRate > 0 && (
                  <div style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: occupancy.isFull ? '#9a3412' : occupancy.isAlmostFull ? '#ea580c' : '#065f46'
                  }}>
                    {occupancy.occupancyRate}%
                  </div>
                )}

                {isDateUnavailable(date) && (
                  <div style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    fontSize: '0.75rem',
                    background: '#ef4444',
                    color: 'white',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontWeight: 600
                  }}>
                    Fermé
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Légende */}

        <div style={{
          marginTop: 'var(--spacing-lg)',
          padding: 'var(--spacing-md)',
          background: 'var(--color-gray-50)',
          borderRadius: 'var(--radius-md)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 'var(--spacing-md)',
          fontSize: '0.875rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              background: 'rgba(76, 175, 80, 0.12)',
              border: '1px solid rgba(76, 175, 80, 0.3)'
            }} />
            <span style={{ fontWeight: 500 }}>Disponible (&lt; 80%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              background: 'rgba(251, 146, 60, 0.15)',
              border: '1px solid #fb923c'
            }} />
            <span style={{ fontWeight: 500 }}>Presque complet (≥ 80%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '2px solid #ef4444'
            }} />
            <span style={{ fontWeight: 500 }}>Complet (100%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              background: '#f9fafb',
              border: '1px solid var(--color-gray-300)'
            }} />
            <span style={{ fontWeight: 500, color: 'var(--color-gray-500)' }}>Passé</span>
          </div>
        </div>

      </div>
    </div>
  );
}
