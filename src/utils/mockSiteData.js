export const MOCK_SITE_DATA = {
  id: 'site-001',
  name: 'Domaine Bini - Site Principal',
  slug: 'domaine-bini-principal',
  description: 'Espace naturel au cœur de la forêt avec activités aquatiques et aventure',
  
  // Localisation
  location: {
    address: 'Route de Grand-Bassam, Km 42',
    city: 'Grand-Bassam',
    region: 'Comoé',
    country: 'Côte d\'Ivoire',
    gps: {
      latitude: 5.2116,
      longitude: -3.7380
    }
  },

  // Contact
  contact: {
    phone: '+225 07 12 34 56 78',
    email: 'contact@domainebini.ci',
    whatsapp: '+225 07 12 34 56 78',
    facebook: 'domainebini',
    instagram: '@domainebini'
  },

  // Horaires
  schedule: {
    monday: { open: '08:00', close: '18:00', closed: false },
    tuesday: { open: '08:00', close: '18:00', closed: false },
    wednesday: { open: '08:00', close: '18:00', closed: false },
    thursday: { open: '08:00', close: '18:00', closed: false },
    friday: { open: '08:00', close: '18:00', closed: false },
    saturday: { open: '08:00', close: '19:00', closed: false },
    sunday: { open: '09:00', close: '19:00', closed: false }
  },

  // Capacité
  capacity: {
    maxVisitorsPerDay: 200,
    maxVisitorsPerSlot: 30,
    currentVisitors: 45,
    availableSpots: 155
  },

  // Infrastructure
  infrastructure: {
    facilities: [
      'Tyrolienne principale (500m)',
      'Tyrolienne secondaire (250m)',
      'Piscine naturelle',
      'Aire de pique-nique (20 tables)',
      'Sanitaires modernes',
      'Parking (50 places)',
      'Restaurant & Bar',
      'Boutique souvenirs'
    ],
    equipment: [
      'Harnais tyrolienne (30 unités)',
      'Gilets de sauvetage (50 unités)',
      'Canoës (10 unités)',
      'Équipement premiers secours',
      'Système sonorisation'
    ],
    lastMaintenance: new Date(2025, 10, 15).toISOString(),
    nextMaintenance: new Date(2025, 11, 15).toISOString()
  },

  // Images
  images: {
    cover: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
    gallery: [
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'
    ]
  },

  // Activités disponibles
  activities: [
    {
      id: 'act-001',
      name: 'Tyrolienne',
      duration: 30,
      price: 15000,
      maxParticipants: 1,
      difficulty: 'medium',
      active: true
    },
    {
      id: 'act-002',
      name: 'Baignade',
      duration: 120,
      price: 5000,
      maxParticipants: 50,
      difficulty: 'easy',
      active: true
    },
    {
      id: 'act-003',
      name: 'Canoë',
      duration: 60,
      price: 10000,
      maxParticipants: 2,
      difficulty: 'medium',
      active: true
    },
    {
      id: 'act-004',
      name: 'Pique-nique',
      duration: 180,
      price: 3000,
      maxParticipants: 20,
      difficulty: 'easy',
      active: true
    }
  ],

  // Statut
  status: 'open', // open, closed, maintenance
  weather: {
    current: 'sunny',
    temperature: 28,
    humidity: 75,
    lastUpdate: new Date().toISOString()
  },

  // Métadonnées
  createdAt: new Date(2023, 0, 1).toISOString(),
  updatedAt: new Date().toISOString(),
  updatedBy: 'AG003'
};

export const DAYS_OF_WEEK = {
  monday: 'Lundi',
  tuesday: 'Mardi',
  wednesday: 'Mercredi',
  thursday: 'Jeudi',
  friday: 'Vendredi',
  saturday: 'Samedi',
  sunday: 'Dimanche'
};

export const WEATHER_ICONS = {
  sunny: '☀️',
  cloudy: '☁️',
  rainy: '🌧️',
  stormy: '⛈️'
};

export const DIFFICULTY_LEVELS = {
  easy: { label: 'Facile', color: '#22C55E', icon: '😊' },
  medium: { label: 'Moyen', color: '#F59E0B', icon: '😐' },
  hard: { label: 'Difficile', color: '#EF4444', icon: '😰' }
};
