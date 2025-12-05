export const MOCK_RESERVATIONS = [
  {
    id: 'booking-001',
    reference: 'BINI-ABC123',
    bookingDate: new Date().toISOString(),
    visitDate: new Date().toISOString(),
    timeSlot: '09:00',
    visitorName: 'Laurent Durand',
    visitorPhone: '+225 07 12 34 56 78',
    visitorEmail: 'laurent.d@gmail.com',
    guests: 4,
    activities: ['Tyrolienne', 'Baignade'],
    status: 'scanned', // confirmed, pending, paid, scanned, cancelled
    paymentStatus: 'paid', // paid, pending, failed
    paymentMethod: 'mobile_money', // mobile_money, card, cash
    amount: 60000,
    scannedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    scannedBy: 'AG001',
    siteId: 'site-001',
    notes: null
  },
  {
    id: 'booking-002',
    reference: 'BINI-XYZ456',
    bookingDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    visitDate: new Date().toISOString(),
    timeSlot: '10:30',
    visitorName: 'Marie Martin',
    visitorPhone: '+225 05 98 76 54 32',
    visitorEmail: 'marie.martin@yahoo.fr',
    guests: 2,
    activities: ['Canoë'],
    status: 'confirmed',
    paymentStatus: 'pending',
    paymentMethod: null,
    amount: 30000,
    scannedAt: null,
    scannedBy: null,
    siteId: 'site-001',
    notes: null
  },
  {
    id: 'booking-003',
    reference: 'BINI-DEF789',
    bookingDate: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    visitDate: new Date().toISOString(),
    timeSlot: '14:00',
    visitorName: 'Jean Dupont',
    visitorPhone: '+225 01 23 45 67 89',
    visitorEmail: 'jean.dupont@outlook.com',
    guests: 6,
    activities: ['Tyrolienne', 'Tyrolienne', 'Tyrolienne'],
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    amount: 90000,
    scannedAt: null,
    scannedBy: null,
    siteId: 'site-001',
    notes: 'ALERTE: 1.5x capacité normale'
  },
  {
    id: 'booking-004',
    reference: 'BINI-GHI012',
    bookingDate: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    visitDate: new Date().toISOString(),
    timeSlot: '11:30',
    visitorName: 'Kouassi Adjoua',
    visitorPhone: '+225 07 88 99 00 11',
    visitorEmail: 'adjoua.k@gmail.com',
    guests: 3,
    activities: ['Baignade', 'Pique-nique'],
    status: 'paid',
    paymentStatus: 'paid',
    paymentMethod: 'mobile_money',
    amount: 45000,
    scannedAt: null,
    scannedBy: null,
    siteId: 'site-001',
    notes: null
  },
  {
    id: 'booking-005',
    reference: 'BINI-JKL345',
    bookingDate: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    visitDate: new Date().toISOString(),
    timeSlot: '15:30',
    visitorName: 'Touré Ibrahim',
    visitorPhone: '+225 05 44 55 66 77',
    visitorEmail: null,
    guests: 8,
    activities: ['Tyrolienne', 'Canoë', 'Baignade'],
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'mobile_money',
    amount: 120000,
    scannedAt: null,
    scannedBy: null,
    siteId: 'site-001',
    notes: 'Annulé par client - météo'
  },
  {
    id: 'booking-006',
    reference: 'BINI-MNO678',
    bookingDate: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    visitDate: new Date().toISOString(),
    timeSlot: '16:00',
    visitorName: 'Diabaté Sarah',
    visitorPhone: '+225 07 11 22 33 44',
    visitorEmail: 'sarah.diabate@gmail.com',
    guests: 2,
    activities: ['Tyrolienne'],
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: null,
    amount: 30000,
    scannedAt: null,
    scannedBy: null,
    siteId: 'site-001',
    notes: null
  }
];

export const RESERVATION_STATUS = {
  pending: { label: 'En attente', color: '#F59E0B', icon: '⏳' },
  confirmed: { label: 'Confirmé', color: '#3B82F6', icon: '✓' },
  paid: { label: 'Payé', color: '#22C55E', icon: '💰' },
  scanned: { label: 'Scanné', color: '#4CAF50', icon: '✓✓' },
  cancelled: { label: 'Annulé', color: '#EF4444', icon: '🚫' }
};

export const PAYMENT_STATUS = {
  pending: { label: 'En attente', color: '#F59E0B' },
  paid: { label: 'Payé', color: '#22C55E' },
  failed: { label: 'Échoué', color: '#EF4444' },
  refunded: { label: 'Remboursé', color: '#6B7280' }
};

export const PAYMENT_METHODS = {
  mobile_money: { label: 'Mobile Money', icon: '📱' },
  card: { label: 'Carte Bancaire', icon: '💳' },
  cash: { label: 'Espèces', icon: '💵' }
};
