import { MOCK_RESERVATIONS } from '../utils/mockReservations';
import storageService from './storageService';

class ReservationService {
  constructor() {
    const saved = storageService.get('reservations');
    this.reservations = saved || [...MOCK_RESERVATIONS];
    this.saveToStorage();
  }

  saveToStorage() {
    storageService.set('reservations', this.reservations);
  }

  // Récupérer toutes les réservations
  async getAllReservations() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...this.reservations];
  }

  // Réservations du jour
  async getTodayReservations() {
    await new Promise(resolve => setTimeout(resolve, 300));
    const today = new Date().toDateString();
    return this.reservations.filter(r => {
      const visitDate = new Date(r.visitDate).toDateString();
      return visitDate === today;
    });
  }

  // Filtrer réservations
  async filterReservations(filters) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    let filtered = [...this.reservations];

    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(r => r.status === filters.status);
    }

    if (filters.paymentStatus && filters.paymentStatus !== 'all') {
      filtered = filtered.filter(r => r.paymentStatus === filters.paymentStatus);
    }

    if (filters.timeSlot) {
      filtered = filtered.filter(r => r.timeSlot === filters.timeSlot);
    }

    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(r => 
        r.visitorName.toLowerCase().includes(search) ||
        r.reference.toLowerCase().includes(search) ||
        r.visitorPhone.includes(search)
      );
    }

    return filtered;
  }

  // Récupérer une réservation par ID
  async getReservationById(id) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.reservations.find(r => r.id === id);
  }

  // Récupérer par référence
  async getReservationByReference(reference) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.reservations.find(r => r.reference === reference);
  }

  // Modifier une réservation
  async updateReservation(id, updates) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const index = this.reservations.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Réservation non trouvée');
    }

    this.reservations[index] = {
      ...this.reservations[index],
      ...updates
    };

    this.saveToStorage();
    return this.reservations[index];
  }

  // Annuler une réservation
  async cancelReservation(id, reason) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const reservation = this.reservations.find(r => r.id === id);
    if (!reservation) {
      throw new Error('Réservation non trouvée');
    }

    reservation.status = 'cancelled';
    reservation.notes = reason || 'Annulé';
    
    // Si payé, marquer comme remboursé
    if (reservation.paymentStatus === 'paid') {
      reservation.paymentStatus = 'refunded';
    }

    this.saveToStorage();
    return reservation;
  }

  // Changer horaire
  async changeTimeSlot(id, newTimeSlot) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return this.updateReservation(id, { timeSlot: newTimeSlot });
  }

  // Marquer comme scanné
  async markAsScanned(reference, scannedBy) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const reservation = this.reservations.find(r => r.reference === reference);
    if (reservation) {
      reservation.status = 'scanned';
      reservation.scannedAt = new Date().toISOString();
      reservation.scannedBy = scannedBy;
      this.saveToStorage();
    }
    
    return reservation;
  }

  // Stats réservations
  async getReservationStats() {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const today = new Date().toDateString();
    const todayReservations = this.reservations.filter(r => {
      const visitDate = new Date(r.visitDate).toDateString();
      return visitDate === today;
    });

    return {
      total: todayReservations.length,
      confirmed: todayReservations.filter(r => r.status === 'confirmed').length,
      scanned: todayReservations.filter(r => r.status === 'scanned').length,
      pending: todayReservations.filter(r => r.status === 'pending').length,
      cancelled: todayReservations.filter(r => r.status === 'cancelled').length,
      totalGuests: todayReservations
        .filter(r => r.status !== 'cancelled')
        .reduce((sum, r) => sum + r.guests, 0),
      totalRevenue: todayReservations
        .filter(r => r.paymentStatus === 'paid')
        .reduce((sum, r) => sum + r.amount, 0)
    };
  }
}

export default new ReservationService();
