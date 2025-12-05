export const MOCK_INSTRUCTIONS = [
  {
    id: 'inst-001',
    type: 'urgent',
    title: 'Tyrolienne #2 en maintenance',
    content: 'Rediriger tous les clients vers la Tyrolienne #1. Proposer un rabais de 15% si demande. Maintenance prévue jusqu\'à 16h00.',
    priority: 'high',
    status: 'active',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // Il y a 2h
    expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // Dans 2h
    targetRoles: ['agent', 'superviseur'],
    readBy: ['AG003', 'AG001'],
    siteId: 'site-001'
  },
  {
    id: 'inst-002',
    type: 'permanent',
    title: 'Protocole d\'accueil clients VIP',
    content: 'Pour les clients VIP : accueil personnalisé à l\'entrée, boisson de bienvenue offerte, guide dédié pour la journée, accès prioritaire à toutes les activités.',
    priority: 'medium',
    status: 'active',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(2025, 10, 1).toISOString(),
    expiresAt: null,
    targetRoles: ['agent', 'superviseur'],
    readBy: ['AG003', 'AG001', 'AG002', 'AG004'],
    siteId: 'site-001'
  },
  {
    id: 'inst-003',
    type: 'daily',
    title: 'Consignes du jour - 1er décembre',
    content: 'Groupe scolaire attendu à 10h30 (45 élèves). Prévoir 3 guides. Activités : Tyrolienne + Baignade uniquement. Pique-nique de 12h30 à 13h30. Départ prévu 15h00.',
    priority: 'high',
    status: 'active',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Expire demain
    targetRoles: ['agent', 'superviseur'],
    readBy: ['AG003'],
    siteId: 'site-001'
  },
  {
    id: 'inst-004',
    type: 'permanent',
    title: 'Procédure d\'urgence',
    content: 'En cas d\'accident : 1) Sécuriser la zone 2) Appeler les secours (170) 3) Administrer premiers soins 4) Informer le responsable immédiatement 5) Remplir le rapport d\'incident',
    priority: 'high',
    status: 'active',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(2025, 0, 1).toISOString(),
    expiresAt: null,
    targetRoles: ['agent', 'superviseur'],
    readBy: ['AG003', 'AG001', 'AG002', 'AG004', 'AG005'],
    siteId: 'site-001'
  },
  {
    id: 'inst-005',
    type: 'urgent',
    title: 'Alerte météo - Orages prévus',
    content: 'Orages violents prévus entre 14h et 17h. Évacuer la piscine dès les premiers signes. Fermer temporairement les tyroliennes. Proposer report gratuit aux clients.',
    priority: 'critical',
    status: 'active',
    createdBy: 'AG003',
    createdByName: 'Touré Ibrahim',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // Il y a 30min
    expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), // Dans 6h
    targetRoles: ['agent', 'superviseur'],
    readBy: ['AG003'],
    siteId: 'site-001'
  }
];

export const INSTRUCTION_TYPES = {
  permanent: { 
    label: 'Permanente', 
    color: '#3B82F6', 
    icon: '📝',
    description: 'Protocoles standards'
  },
  daily: { 
    label: 'Du jour', 
    color: '#F59E0B', 
    icon: '📌',
    description: 'Instructions spécifiques au shift'
  },
  urgent: { 
    label: 'Urgente', 
    color: '#EF4444', 
    icon: '🚨',
    description: 'Alertes critiques immédiates'
  }
};

export const PRIORITY_LEVELS = {
  critical: { label: 'Critique', color: '#DC2626', icon: '🔴' },
  high: { label: 'Haute', color: '#F59E0B', icon: '🟠' },
  medium: { label: 'Moyenne', color: '#3B82F6', icon: '🔵' },
  low: { label: 'Basse', color: '#6B7280', icon: '⚪' }
};

export const INSTRUCTION_STATUS = {
  active: { label: 'Active', color: '#22C55E' },
  expired: { label: 'Expirée', color: '#6B7280' },
  archived: { label: 'Archivée', color: '#9CA3AF' }
};
