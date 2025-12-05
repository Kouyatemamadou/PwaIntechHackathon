import storageService from './storageService';

class CalendarService {
  constructor() {
    this.unavailableDatesKey = 'unavailable_dates';
    this.reservationsKey = 'reservations_by_date';
    
    // Capacité maximale par jour (à ajuster selon vos besoins)
    this.dailyCapacity = 100;
  }

  // ✅ NOUVEAU : Récupérer le taux d'occupation d'une date
  async getOccupancyRate(date) {
    const dateStr = date.toISOString().split('T')[0];
    const reservations = storageService.get(this.reservationsKey) || {};
    const dateReservations = reservations[dateStr] || [];
    
    // Compter le nombre total de personnes réservées
    const totalPeople = dateReservations.reduce((sum, res) => sum + (res.groupSize || 1), 0);
    
    // Calculer le pourcentage
    const occupancyRate = Math.min(100, Math.round((totalPeople / this.dailyCapacity) * 100));
    
    return {
      occupancyRate,
      totalPeople,
      capacity: this.dailyCapacity,
      isFull: occupancyRate >= 100,
      isAlmostFull: occupancyRate >= 80
    };
  }

  // ✅ NOUVEAU : Ajouter une réservation (simulé)
  async addReservation(date, groupSize = 1) {
    const dateStr = date.toISOString().split('T')[0];
    const reservations = storageService.get(this.reservationsKey) || {};
    
    if (!reservations[dateStr]) {
      reservations[dateStr] = [];
    }
    
    const occupancy = await this.getOccupancyRate(date);
    
    if (occupancy.isFull) {
      throw new Error('Cette date est complète');
    }
    
    reservations[dateStr].push({
      id: Date.now(),
      groupSize,
      createdAt: new Date().toISOString()
    });
    
    storageService.set(this.reservationsKey, reservations);
    return true;
  }

  // Récupérer toutes les dates indisponibles
  async getUnavailableDates() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return storageService.get(this.unavailableDatesKey) || [];
  }

  // Vérifier si une date est indisponible
  async isDateUnavailable(date) {
    const dates = await this.getUnavailableDates();
    const dateStr = date.toISOString().split('T')[0];
    
    return dates.some(d => {
      const unavailableDate = new Date(d.date).toISOString().split('T')[0];
      return unavailableDate === dateStr;
    });
  }

  // Récupérer les infos d'une date indisponible
  async getUnavailableDateInfo(date) {
    const dates = await this.getUnavailableDates();
    const dateStr = date.toISOString().split('T')[0];
    
    return dates.find(d => {
      const unavailableDate = new Date(d.date).toISOString().split('T')[0];
      return unavailableDate === dateStr;
    });
  }

  // Marquer une date comme indisponible
  async markDateUnavailable(date, reason, description) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const dates = await this.getUnavailableDates();
    const dateStr = date.toISOString().split('T')[0];
    
    // Vérifier si déjà indisponible
    const exists = dates.some(d => {
      const unavailableDate = new Date(d.date).toISOString().split('T')[0];
      return unavailableDate === dateStr;
    });
    
    if (exists) {
      throw new Error('Cette date est déjà marquée comme indisponible');
    }
    
    const newEntry = {
      id: Date.now(),
      date: date.toISOString(),
      reason,
      description,
      markedBy: 'current-user',
      markedAt: new Date().toISOString()
    };
    
    dates.push(newEntry);
    storageService.set(this.unavailableDatesKey, dates);
    
    return newEntry;
  }

  // Retirer une date indisponible
  async removeUnavailableDate(id) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const dates = await this.getUnavailableDates();
    const filtered = dates.filter(d => d.id !== id);
    
    storageService.set(this.unavailableDatesKey, filtered);
    return true;
  }

  // ✅ NOUVEAU : Générer des réservations fictives pour la démo
  generateMockReservations() {
    const reservations = {};
    const today = new Date();
    
    // Générer des réservations pour les 30 prochains jours
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Nombre aléatoire de réservations (0-120 personnes)
      const totalPeople = Math.floor(Math.random() * 120);
      
      if (totalPeople > 0) {
        // Créer plusieurs réservations pour atteindre ce total
        const numReservations = Math.ceil(totalPeople / 10);
        reservations[dateStr] = [];
        
        for (let j = 0; j < numReservations; j++) {
          reservations[dateStr].push({
            id: Date.now() + j,
            groupSize: Math.min(10, totalPeople - (j * 10)),
            createdAt: new Date().toISOString()
          });
        }
      }
    }
    
    storageService.set(this.reservationsKey, reservations);
  }
}

export default new CalendarService();
