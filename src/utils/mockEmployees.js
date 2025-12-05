export const MOCK_EMPLOYEES = [
  {
    id: 'AG001',
    firstName: 'Marie',
    lastName: 'Assemian',
    fullName: 'Marie Assemian',
    email: 'marie.assemian@domainebini.ci',
    phone: '+225 07 88 99 00 11',
    photo: null,
    role: 'agent',
    position: 'Guide Principal',
    specialties: ['Tyrolienne', 'Rafting', 'Premiers secours'],
    status: 'active',
    
    schedule: {
      monday: { working: true, start: '08:00', end: '17:00' },
      tuesday: { working: true, start: '08:00', end: '17:00' },
      wednesday: { working: true, start: '08:00', end: '17:00' },
      thursday: { working: true, start: '08:00', end: '17:00' },
      friday: { working: true, start: '08:00', end: '17:00' },
      saturday: { working: false },
      sunday: { working: false }
    },
    
    leaveInfo: null,
    hireDate: new Date(2023, 2, 15).toISOString(),
    siteId: 'site-001',
    createdAt: new Date(2023, 2, 15).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'AG002',
    firstName: 'Jean',
    lastName: 'Kouame',
    fullName: 'Jean Kouame',
    email: 'jean.kouame@domainebini.ci',
    phone: '+225 05 44 55 66 77',
    photo: null,
    role: 'agent',
    position: 'Guide',
    specialties: ['Canoë', 'Animation'],
    status: 'on_leave',
    
    schedule: {
      monday: { working: false },
      tuesday: { working: true, start: '10:00', end: '18:00' },
      wednesday: { working: true, start: '10:00', end: '18:00' },
      thursday: { working: true, start: '10:00', end: '18:00' },
      friday: { working: true, start: '10:00', end: '18:00' },
      saturday: { working: true, start: '10:00', end: '18:00' },
      sunday: { working: false }
    },
    
    leaveInfo: {
      startDate: new Date(2025, 11, 1).toISOString(),
      endDate: new Date(2025, 11, 5).toISOString(),
      reason: 'Congé annuel'
    },
    hireDate: new Date(2023, 5, 10).toISOString(),
    siteId: 'site-001',
    createdAt: new Date(2023, 5, 10).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'AG003',
    firstName: 'Touré',
    lastName: 'Ibrahim',
    fullName: 'Touré Ibrahim',
    email: 'toure.ibrahim@domainebini.ci',
    phone: '+225 07 11 22 33 44',
    photo: null,
    role: 'superviseur',
    position: 'Responsable de Site',
    specialties: ['Gestion', 'Sécurité', 'Formation'],
    status: 'active',
    
    schedule: {
      monday: { working: true, start: '07:00', end: '19:00' },
      tuesday: { working: true, start: '07:00', end: '19:00' },
      wednesday: { working: true, start: '07:00', end: '19:00' },
      thursday: { working: true, start: '07:00', end: '19:00' },
      friday: { working: true, start: '07:00', end: '19:00' },
      saturday: { working: true, start: '08:00', end: '18:00' },
      sunday: { working: true, start: '09:00', end: '17:00' }
    },
    
    leaveInfo: null,
    hireDate: new Date(2023, 0, 1).toISOString(),
    siteId: 'site-001',
    createdAt: new Date(2023, 0, 1).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'AG004',
    firstName: 'Diabaté',
    lastName: 'Sarah',
    fullName: 'Diabaté Sarah',
    email: 'sarah.diabate@domainebini.ci',
    phone: '+225 01 23 45 67 89',
    photo: null,
    role: 'agent',
    position: 'Agent d\'accueil',
    specialties: ['Accueil', 'Billetterie'],
    status: 'active',
    
    schedule: {
      monday: { working: true, start: '08:00', end: '16:00' },
      tuesday: { working: true, start: '08:00', end: '16:00' },
      wednesday: { working: true, start: '08:00', end: '16:00' },
      thursday: { working: true, start: '08:00', end: '16:00' },
      friday: { working: true, start: '08:00', end: '16:00' },
      saturday: { working: true, start: '09:00', end: '17:00' },
      sunday: { working: false }
    },
    
    leaveInfo: null,
    hireDate: new Date(2024, 1, 1).toISOString(),
    siteId: 'site-001',
    createdAt: new Date(2024, 1, 1).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'AG005',
    firstName: 'Koffi',
    lastName: 'Ange',
    fullName: 'Koffi Ange',
    email: 'koffi.ange@domainebini.ci',
    phone: '+225 07 99 88 77 66',
    photo: null,
    role: 'agent',
    position: 'Maintenance',
    specialties: ['Maintenance', 'Réparations', 'Électricité'],
    status: 'active',
    
    schedule: {
      monday: { working: true, start: '07:00', end: '15:00' },
      tuesday: { working: true, start: '07:00', end: '15:00' },
      wednesday: { working: true, start: '07:00', end: '15:00' },
      thursday: { working: true, start: '07:00', end: '15:00' },
      friday: { working: true, start: '07:00', end: '15:00' },
      saturday: { working: false },
      sunday: { working: false }
    },
    
    leaveInfo: null,
    hireDate: new Date(2023, 8, 1).toISOString(),
    siteId: 'site-001',
    createdAt: new Date(2023, 8, 1).toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// ✅ Ajoutez cette constante
export const DAYS_OF_WEEK = {
  monday: 'Lundi',
  tuesday: 'Mardi',
  wednesday: 'Mercredi',
  thursday: 'Jeudi',
  friday: 'Vendredi',
  saturday: 'Samedi',
  sunday: 'Dimanche'
};

export const EMPLOYEE_STATUS = {
  active: { label: 'Actif', color: '#22C55E', icon: '✓' },
  on_leave: { label: 'En congé', color: '#F59E0B', icon: '✈️' },
  suspended: { label: 'Suspendu', color: '#EF4444', icon: '🚫' }
};

export const POSITIONS = [
  'Guide Principal',
  'Guide',
  'Responsable de Site',
  'Agent d\'accueil',
  'Maintenance',
  'Sécurité',
  'Animateur',
  'Chef d\'équipe'
];

export const SPECIALTIES = [
  'Tyrolienne',
  'Rafting',
  'Canoë',
  'Baignade',
  'Animation',
  'Premiers secours',
  'Gestion',
  'Sécurité',
  'Formation',
  'Accueil',
  'Billetterie',
  'Maintenance',
  'Réparations',
  'Électricité'
];
