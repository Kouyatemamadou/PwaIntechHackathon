export const MOCK_UNAVAILABLE_DATES = [
  {
    id: 'unavail-001',
    date: new Date(2025, 11, 5).toISOString(), // 5 décembre 2025
    reason: 'maintenance',
    description: 'Maintenance tyrolienne principale',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(2025, 10, 28).toISOString(),
    siteId: 'site-001'
  },
  {
    id: 'unavail-002',
    date: new Date(2025, 11, 15).toISOString(), // 15 décembre 2025
    reason: 'event',
    description: 'Événement privé - Entreprise XYZ',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(2025, 10, 29).toISOString(),
    siteId: 'site-001'
  },
  {
    id: 'unavail-003',
    date: new Date(2025, 11, 25).toISOString(), // 25 décembre 2025
    reason: 'holiday',
    description: 'Noël - Fermeture annuelle',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(2025, 10, 20).toISOString(),
    siteId: 'site-001'
  }
];

export const UNAVAILABLE_REASONS = {
  maintenance: { 
    label: 'Maintenance programmée', 
    color: '#F59E0B',
    icon: '🔧'
  },
  event: { 
    label: 'Événement privé', 
    color: '#8B5CF6',
    icon: '🎉'
  },
  weather: { 
    label: 'Conditions météo', 
    color: '#3B82F6',
    icon: '🌧️'
  },
  holiday: { 
    label: 'Fermeture administrative', 
    color: '#EF4444',
    icon: '🔒'
  },
  other: { 
    label: 'Autre raison', 
    color: '#6B7280',
    icon: '📋'
  }
};
