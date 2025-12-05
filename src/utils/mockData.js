import { DEFAULT_SITE } from './constants';

// ✅ AGENTS (inchangé)
export const MOCK_AGENTS = [
  { 
    id: 'AG001', 
    name: 'Konan Jean-Baptiste', 
    role: 'agent',
    email: 'konan@domainebini.ci',
    password: 'agent123',
    online: true,
    zone: 'Entrée Principale',
    phone: '+225 07 12 34 56 78',
    avatar: null,
    siteId: DEFAULT_SITE.id,
    siteName: DEFAULT_SITE.name
  },
  { 
    id: 'AG002', 
    name: 'Diabaté Marie-Claire', 
    role: 'agent',
    email: 'diabate@domainebini.ci',
    password: 'agent123',
    online: true,
    zone: 'Zone Lagune',
    phone: '+225 05 98 76 54 32',
    avatar: null,
    siteId: DEFAULT_SITE.id,
    siteName: DEFAULT_SITE.name
  },
  { 
    id: 'AG003', 
    name: 'Touré Ibrahim', 
    role: 'superviseur',
    email: 'toure@domainebini.ci',
    password: 'super123',
    online: false,
    zone: 'Restaurant',
    phone: '+225 01 23 45 67 89',
    avatar: null,
    siteId: DEFAULT_SITE.id,
    siteName: DEFAULT_SITE.name
  },
  { 
    id: 'AG004', 
    name: 'Koffi Aya', 
    role: 'agent',
    email: 'koffi@domainebini.ci',
    password: 'agent123',
    online: true,
    zone: 'Plantation',
    phone: '+225 07 11 22 33 44',
    avatar: null,
    siteId: DEFAULT_SITE.id,
    siteName: DEFAULT_SITE.name
  }
];

// ✅ TICKETS - TOUS LES 15 TICKETS DU FICHIER HTML
export const MOCK_TICKETS = [
  {
    id: 'T001',
    qrCode: 'BINI-2024-001',
    visitorName: 'Kouassi Adjoua',
    phone: '+225 07 12 34 56 78',
    email: 'adjoua.k@gmail.com',
    ticketType: 'adulte',
    status: 'non_valide',
    zones: ['lagune', 'restaurant'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 1,
    price: 15000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T002',
    qrCode: 'BINI-2024-002',
    visitorName: 'Yao Famille',
    phone: '+225 05 98 76 54 32',
    email: 'yao.famille@gmail.com',
    ticketType: 'groupe',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 5,
    price: 75000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T003',
    qrCode: 'BINI-2024-003',
    visitorName: 'N\'Guessan Patrick',
    phone: '+225 01 23 45 67 89',
    email: 'patrick.ng@yahoo.fr',
    ticketType: 'vip',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation', 'zone_privee'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 1,
    price: 15000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T004',
    qrCode: 'BINI-2024-004',
    visitorName: 'Koné Enfants',
    phone: '+225 07 11 22 33 44',
    email: 'kone@outlook.com',
    ticketType: 'enfant',
    status: 'non_valide',
    zones: ['lagune'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 2,
    price: 30000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T005',
    qrCode: 'BINI-2024-005',
    visitorName: 'Bamba Issiaka',
    phone: '+225 05 44 55 66 77',
    email: null,
    ticketType: 'adulte',
    status: 'expire',
    zones: ['lagune', 'restaurant'],
    issueDate: new Date(Date.now() - 15 * 60 * 60 * 1000).toISOString(),
    validUntil: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    groupSize: 1,
    price: 15000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T006',
    qrCode: 'BINI-2024-006',
    visitorName: 'Traoré Grande Famille',
    phone: '+225 07 88 99 00 11',
    email: 'traore.fam@gmail.com',
    ticketType: 'groupe',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 12,
    price: 180000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T007',
    qrCode: 'BINI-2024-007',
    visitorName: 'Diabaté Couple',
    phone: '+225 05 77 88 99 00',
    email: 'diabate.couple@gmail.com',
    ticketType: 'adulte',
    status: 'non_valide',
    zones: ['lagune', 'restaurant'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 2,
    price: 30000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T008',
    qrCode: 'BINI-2024-008',
    visitorName: 'Sangaré Event',
    phone: '+225 01 11 22 33 44',
    email: 'sangare.event@yahoo.fr',
    ticketType: 'groupe',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation', 'zone_privee'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 20,
    price: 300000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T009',
    qrCode: 'BINI-2024-009',
    visitorName: 'Coulibaly Solo',
    phone: '+225 07 55 66 77 88',
    email: 'coulibaly@gmail.com',
    ticketType: 'adulte',
    status: 'non_valide',
    zones: ['lagune', 'restaurant'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 1,
    price: 15000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T010',
    qrCode: 'BINI-2024-010',
    visitorName: 'Ouattara Famille',
    phone: '+225 05 11 22 33 44',
    email: 'ouattara.fam@gmail.com',
    ticketType: 'groupe',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 8,
    price: 120000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T011',
    qrCode: 'BINI-2024-011',
    visitorName: 'Soro VIP',
    phone: '+225 01 99 88 77 66',
    email: 'soro.vip@yahoo.fr',
    ticketType: 'vip',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation', 'zone_privee'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 3,
    price: 45000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T012',
    qrCode: 'BINI-2024-012',
    visitorName: 'Koffi Enfants',
    phone: '+225 07 44 55 66 77',
    email: 'koffi.enfants@gmail.com',
    ticketType: 'enfant',
    status: 'non_valide',
    zones: ['lagune'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 4,
    price: 60000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T013',
    qrCode: 'BINI-2024-013',
    visitorName: 'Touré Entreprise',
    phone: '+225 05 88 99 00 11',
    email: 'toure.entreprise@gmail.com',
    ticketType: 'groupe',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation', 'zone_privee'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 15,
    price: 225000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T014',
    qrCode: 'BINI-2024-014',
    visitorName: 'Bakayoko Couple',
    phone: '+225 01 22 33 44 55',
    email: 'bakayoko.couple@yahoo.fr',
    ticketType: 'adulte',
    status: 'non_valide',
    zones: ['lagune', 'restaurant'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 2,
    price: 30000,
    siteId: DEFAULT_SITE.id
  },
  {
    id: 'T015',
    qrCode: 'BINI-2024-015',
    visitorName: 'Diomandé Groupe',
    phone: '+225 07 66 77 88 99',
    email: 'diomande.groupe@gmail.com',
    ticketType: 'groupe',
    status: 'non_valide',
    zones: ['lagune', 'restaurant', 'plantation'],
    issueDate: new Date().toISOString(),
    validUntil: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    groupSize: 10,
    price: 150000,
    siteId: DEFAULT_SITE.id
  }
];

// Stats, messages, anomalies... (gardez le reste identique)
export const MOCK_STATS = {
  visitorsOnSite: 0,
  validatedToday: 0,
  pendingCapacity: DEFAULT_SITE.maxCapacity,
  capacity: DEFAULT_SITE.maxCapacity,
  occupancyRate: 0,
  revenue: 0,
  byZone: {
    lagune: 0,
    restaurant: 0,
    plantation: 0,
    zone_privee: 0
  },
  byType: {
    adulte: 0,
    enfant: 0,
    groupe: 0,
    vip: 0
  },
  byHour: []
};

export const MOCK_MESSAGES = [
  {
    id: 'MSG001',
    senderId: 'AG002',
    senderName: 'Diabaté Marie-Claire',
    content: 'Affluence importante zone lagune, prévoir renfort',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    type: 'info',
    read: false
  },
  {
    id: 'MSG002',
    senderId: 'AG003',
    senderName: 'Touré Ibrahim',
    content: '⚠️ Scanner défectueux à l\'entrée principale',
    timestamp: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
    type: 'anomaly',
    read: true,
    priority: 'high'
  },
  {
    id: 'MSG003',
    senderId: 'AG004',
    senderName: 'Koffi Aya',
    content: 'Pause déjeuner terminée, je reprends le poste',
    timestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    type: 'info',
    read: true
  },
  {
    id: 'MSG004',
    senderId: 'AG001',
    senderName: 'Konan Jean-Baptiste',
    content: '✅ Problème technique résolu, tout fonctionne',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    type: 'info',
    read: false
  }
];

export const MOCK_ANOMALIES = [
  {
    id: 'ANO001',
    reportedBy: 'AG001',
    reporterName: 'Konan Jean-Baptiste',
    type: 'technique',
    description: 'Scanner QR code très lent, prend 10-15 secondes par scan',
    zone: 'Entrée Principale',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    status: 'en_cours',
    priority: 'normal'
  },
  {
    id: 'ANO002',
    reportedBy: 'AG002',
    reporterName: 'Diabaté Marie-Claire',
    type: 'securite',
    description: 'Tentative de double validation détectée sur ticket BINI-2024-045',
    ticketId: 'BINI-2024-045',
    zone: 'Zone Lagune',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'resolu',
    priority: 'high',
    resolution: 'Visiteur informé, ticket invalidé',
    resolvedAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString()
  }
];

export const MOCK_VALIDATION_HISTORY = [];
