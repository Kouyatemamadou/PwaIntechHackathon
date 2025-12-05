import { Clock } from 'lucide-react';
import { useState } from 'react';
import { DAYS_OF_WEEK } from '../../utils/mockSiteData';

export default function ScheduleEditor({ schedule, onUpdate, readOnly = false }) {
  const [editingDay, setEditingDay] = useState(null);

  const handleSave = (day, newSchedule) => {
    onUpdate(day, newSchedule);
    setEditingDay(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
      {Object.entries(schedule).map(([day, daySchedule]) => (
        <div
          key={day}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 'var(--spacing-md)',
            background: daySchedule.closed ? 'var(--color-gray-100)' : 'white',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-gray-200)'
          }}
        >
          <span style={{ fontWeight: 500, minWidth: '100px' }}>
            {DAYS_OF_WEEK[day]}
          </span>
          
          {daySchedule.closed ? (
            <span style={{ color: 'var(--color-gray-600)', fontSize: '0.875rem' }}>
              Fermé
            </span>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={16} color="var(--color-gray-600)" />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                {daySchedule.open} - {daySchedule.close}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
