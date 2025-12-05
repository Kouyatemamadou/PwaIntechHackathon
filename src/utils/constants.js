// Statuts des tickets
export const TICKET_STATUS = {
  NON_VALIDE: 'non_valide',
  VALIDE: 'valide',
  EXPIRE: 'expire',
  INVALIDE: 'invalide'
};

// Types de tickets
export const TICKET_TYPES = {
  adulte: { label: 'Adulte', color: '#3B82F6', icon: '👤' },
  enfant: { label: 'Enfant', color: '#10B981', icon: '👶' },
  groupe: { label: 'Groupe', color: '#F59E0B', icon: '👥' },
  vip: { label: 'VIP', color: '#8B5CF6', icon: '⭐' }
};

// Zones du domaine
export const ZONES = {
  lagune: { name: 'Zone Lagune', color: '#06B6D4', icon: '🌊' },
  restaurant: { name: 'Restaurant', color: '#EF4444', icon: '🍽️' },
  plantation: { name: 'Plantation', color: '#22C55E', icon: '🌴' },
  zone_privee: { name: 'Zone Privée', color: '#A855F7', icon: '🔒' }
};

// ✅ SITES DU DOMAINE BINI
export const SITES = {
  ABIDJAN_LAGUNE: {
    id: 'site_01',
    name: 'Domaine Bini Lagune Abidjan',
    city: 'Abidjan',
    maxCapacity: 350,
    zones: ['lagune', 'restaurant', 'plantation']
  },
  ASSINIE: {
    id: 'site_02',
    name: 'Domaine Bini Assinie',
    city: 'Assinie',
    maxCapacity: 500,
    zones: ['lagune', 'restaurant', 'plantation', 'zone_privee']
  },
  GRAND_BASSAM: {
    id: 'site_03',
    name: 'Domaine Bini Grand-Bassam',
    city: 'Grand-Bassam',
    maxCapacity: 300,
    zones: ['lagune', 'restaurant']
  },
  YAMOUSSOUKRO: {
    id: 'site_04',
    name: 'Domaine Bini Yamoussoukro',
    city: 'Yamoussoukro',
    maxCapacity: 400,
    zones: ['restaurant', 'plantation', 'zone_privee']
  },
  SAN_PEDRO: {
    id: 'site_05',
    name: 'Domaine Bini San-Pédro',
    city: 'San-Pédro',
    maxCapacity: 250,
    zones: ['lagune', 'restaurant']
  },
  KORHOGO: {
    id: 'site_06',
    name: 'Domaine Bini Korhogo',
    city: 'Korhogo',
    maxCapacity: 200,
    zones: ['restaurant', 'plantation']
  },
  BOUAKE: {
    id: 'site_07',
    name: 'Domaine Bini Bouaké',
    city: 'Bouaké',
    maxCapacity: 300,
    zones: ['restaurant', 'plantation']
  },
  MAN: {
    id: 'site_08',
    name: 'Domaine Bini Man',
    city: 'Man',
    maxCapacity: 180,
    zones: ['plantation', 'restaurant']
  },
  DALOA: {
    id: 'site_09',
    name: 'Domaine Bini Daloa',
    city: 'Daloa',
    maxCapacity: 220,
    zones: ['restaurant', 'plantation']
  },
  ODIENNE: {
    id: 'site_10',
    name: 'Domaine Bini Odienné',
    city: 'Odienné',
    maxCapacity: 150,
    zones: ['restaurant']
  },
  BONDOUKOU: {
    id: 'site_11',
    name: 'Domaine Bini Bondoukou',
    city: 'Bondoukou',
    maxCapacity: 180,
    zones: ['restaurant', 'plantation']
  }
};

// Site par défaut pour les tests (Abidjan Lagune)
export const DEFAULT_SITE = SITES.ABIDJAN_LAGUNE;

// Types de messages
export const MESSAGE_TYPES = {
  INFO: 'info',
  ANOMALY: 'anomaly',
  URGENT: 'urgent'
};

// Types d'anomalies
export const ANOMALY_TYPES = {
  technique: 'Problème Technique',
  securite: 'Problème Sécurité',
  affluence: 'Affluence Importante',
  fraude: 'Tentative de Fraude',
  autre: 'Autre'
};

// Priorités
export const PRIORITIES = {
  low: { label: 'Basse', color: '#6B7280' },
  normal: { label: 'Normale', color: '#3B82F6' },
  high: { label: 'Urgente', color: '#EF4444' }
};

// Rôles utilisateurs
export const ROLES = {
  AGENT: 'agent',
  SUPERVISEUR: 'superviseur',
  ADMIN: 'admin'
};

// Configuration
export const CONFIG = {
  SCAN_TIMEOUT: 30000,
  SYNC_INTERVAL: 60000,
  TOAST_DURATION: 3000,
  CAMERA_FACING: 'environment'
};
