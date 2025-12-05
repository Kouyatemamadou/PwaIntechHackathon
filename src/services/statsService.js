import { DEFAULT_SITE } from '../utils/constants';
import storageService from './storageService';
import authService from './authService';

class StatsService {
  constructor() {
    this.currentSite = DEFAULT_SITE;
    this.statsKey = 'daily_stats';
    this.historyKey = 'validation_history';
    
    // ✅ DEBUG : Vérifier que DEFAULT_SITE est chargé correctement
    console.log('🔍 DEFAULT_SITE chargé:', this.currentSite);
    console.log('🔍 maxCapacity:', this.currentSite?.maxCapacity);
    
    // ✅ Protection si maxCapacity est undefined
    if (!this.currentSite || !this.currentSite.maxCapacity) {
      console.error('❌ ERREUR: maxCapacity non défini dans DEFAULT_SITE');
      this.currentSite = {
        id: 'site_01',
        name: 'Domaine Bini',
        maxCapacity: 350
      };
    }
    
    // Charger les stats sauvegardées ou initialiser
    const savedStats = storageService.get(this.statsKey);
    const today = new Date().toDateString();
    
    // Si on est dans une nouvelle journée, réinitialiser
    if (!savedStats || savedStats.date !== today) {
      this.initializeNewDay();
    } else {
      this.stats = savedStats;
      
      // ✅ IMPORTANT: Vérifier que maxCapacity existe dans les stats sauvegardées
      if (!this.stats.maxCapacity) {
        console.warn('⚠️ maxCapacity manquant dans les stats sauvegardées, réinitialisation...');
        this.stats.maxCapacity = this.currentSite.maxCapacity;
        this.saveStats();
      }
    }

    // Charger l'historique
    const savedHistory = storageService.get(this.historyKey);
    this.validationHistory = savedHistory || [];
    
    console.log('✅ StatsService initialisé avec maxCapacity:', this.stats.maxCapacity);
  }

  // ✅ Initialiser une nouvelle journée
  initializeNewDay() {
    const today = new Date().toDateString();
    const maxCap = this.currentSite.maxCapacity || 350;
    
    console.log('🔄 Initialisation nouvelle journée - maxCapacity:', maxCap);
    
    this.stats = {
      date: today,
      onSite: 0,
      pending: maxCap,
      validated: 0,
      revenue: 0,
      maxCapacity: maxCap, // ✅ CRUCIAL
      occupancyRate: 0,
      byType: {
        adulte: 0,
        enfant: 0,
        groupe: 0,
        vip: 0
      },
      byHour: []
    };
    
    this.saveStats();
    console.log('✅ Stats initialisées:', this.stats);
  }

  // Sauvegarder les stats
  saveStats() {
    storageService.set(this.statsKey, this.stats);
  }

  // Sauvegarder l'historique
  saveHistory() {
    storageService.set(this.historyKey, this.validationHistory);
  }

  // ✅ Vérifier si on est dans une nouvelle journée
  checkNewDay() {
    const today = new Date().toDateString();
    if (this.stats.date !== today) {
      console.log('🔄 Nouvelle journée détectée, réinitialisation...');
      this.initializeNewDay();
    }
  }

  // ✅ Récupérer toutes les stats
  async getStats() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    this.checkNewDay();
    
    // ✅ PROTECTION: S'assurer que maxCapacity existe toujours
    if (!this.stats.maxCapacity) {
      console.error('❌ maxCapacity est undefined dans stats, correction...');
      this.stats.maxCapacity = this.currentSite.maxCapacity || 350;
      this.saveStats();
    }
    
    // Calculer le taux d'occupation
    this.stats.occupancyRate = (this.stats.onSite / this.stats.maxCapacity) * 100;
    
    // Calculer la capacité en attente
    this.stats.pending = this.stats.maxCapacity - this.stats.onSite;
    
    const result = {
      onSite: this.stats.onSite || 0,
      pending: this.stats.pending || this.stats.maxCapacity,
      validated: this.stats.validated || 0,
      revenue: this.stats.revenue || 0,
      maxCapacity: this.stats.maxCapacity, // ✅ CRUCIAL
      occupancyRate: this.stats.occupancyRate || 0
    };
    
    console.log('📊 getStats() retourne:', result);
    
    return result;
  }

  // ✅ MÉTHODE PRINCIPALE : Incrémenter avec données API
  incrementVisitors(numberOfPeople, totalPrice, ticketData = null) {
    this.checkNewDay();
    
    console.log('📊 Increment Stats:', {
      numberOfPeople,
      totalPrice,
      ticketData: ticketData ? 'Présent' : 'Absent'
    });
    
    // ✅ Ajouter le nombre de personnes sur site
    this.stats.onSite += numberOfPeople;
    
    // ✅ Incrémenter le nombre de tickets validés
    this.stats.validated++;
    
    // ✅ Diminuer la capacité en attente
    this.stats.pending = this.stats.maxCapacity - this.stats.onSite;
    
    // ✅ Ajouter aux revenus
    this.stats.revenue += totalPrice;
    
    // ✅ Calculer le taux d'occupation
    this.stats.occupancyRate = (this.stats.onSite / this.stats.maxCapacity) * 100;
    
    // Mettre à jour les stats par type
    const ticketType = ticketData?.ticketType || 'adulte';
    if (this.stats.byType[ticketType] !== undefined) {
      this.stats.byType[ticketType] += numberOfPeople;
    }
    
    // Ajouter aux stats par heure
    this.updateHourlyStats(numberOfPeople, totalPrice);
    
    // ✅ Ajouter à l'historique des validations
    const currentUser = authService.getCurrentUser();
    
    this.validationHistory.unshift({
      id: `VAL${Date.now()}`,
      timestamp: new Date().toISOString(),
      numberOfPeople,
      revenue: totalPrice,
      ticketReference: ticketData?.qrCode || 'N/A',
      visitorName: ticketData?.visitorName || 'Inconnu',
      siteName: ticketData?.site?.name || currentUser?.siteName || this.currentSite.name,
      validatedBy: currentUser?.name || 'Système',
      validatorId: currentUser?.id || 'system',
      paymentMethod: ticketData?.paymentProvider || 'N/A',
      activities: ticketData?.site?.activities?.map(a => a.name).join(', ') || 'N/A',
      city: ticketData?.city || '',
      country: ticketData?.country || '',
      email: ticketData?.visitorEmail || '',
      phone: ticketData?.phone || ''
    });

    // Garder seulement les 100 dernières validations
    if (this.validationHistory.length > 100) {
      this.validationHistory = this.validationHistory.slice(0, 100);
    }
    
    // Sauvegarder
    this.saveStats();
    this.saveHistory();
    
    console.log('✅ Stats sauvegardées:', {
      onSite: this.stats.onSite,
      pending: this.stats.pending,
      validated: this.stats.validated,
      revenue: this.stats.revenue,
      maxCapacity: this.stats.maxCapacity
    });
  }

  // ✅ Mettre à jour les stats par heure
  updateHourlyStats(peopleCount, revenue) {
    const now = new Date();
    const currentHour = `${String(now.getHours()).padStart(2, '0')}h`;
    
    const hourEntry = this.stats.byHour.find(h => h.hour === currentHour);
    
    if (hourEntry) {
      hourEntry.count += peopleCount;
      hourEntry.revenue += revenue;
    } else {
      this.stats.byHour.push({
        hour: currentHour,
        count: peopleCount,
        revenue: revenue
      });
    }
    
    if (this.stats.byHour.length > 24) {
      this.stats.byHour = this.stats.byHour.slice(-24);
    }
  }

  // ✅ Récupérer l'historique des validations
  getValidationHistory(limit = 50) {
    return this.validationHistory.slice(0, limit);
  }

  // Stats par type
  async getStatsByType() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { ...this.stats.byType };
  }

  // Stats par heure
  async getStatsByHour() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...this.stats.byHour];
  }

  // Changer de site
  setSite(site) {
    this.currentSite = site;
    
    const savedStats = storageService.get(this.statsKey);
    if (!savedStats || savedStats.siteId !== site.id) {
      this.initializeNewDay();
      this.stats.siteId = site.id;
      this.saveStats();
    }
  }

  // Obtenir le site actuel
  getCurrentSite() {
    return this.currentSite;
  }

  // ✅ Réinitialiser les stats
  resetStats() {
    this.initializeNewDay();
    this.validationHistory = [];
    this.saveHistory();
    console.log('🗑️ Stats réinitialisées');
  }
}

export default new StatsService();
