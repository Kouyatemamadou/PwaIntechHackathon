import apiClient from './apiClient';
import { API_CONFIG } from '../config/api';

class ReservationApiService {
  
  /**
   * Valider une réservation par référence (QR code scanné)
   * @param {string} reference - La référence scannée (ex: "BINI-MIRDGDPR")
   * @returns {Promise} Données de validation
   */
  async validateReservation(reference) {
    try {
      console.log('📡 Appel API validation:', reference);
      
      // ✅ Appel à l'API backend
      const response = await apiClient.post(API_CONFIG.ENDPOINTS.VALIDATE_RESERVATION, {
        reference: reference
      });

      console.log('📥 Réponse API:', response);

      // ✅ Transformer la réponse
      return this.transformValidationResponse(response);
      
    } catch (error) {
      console.error('❌ Erreur API validation:', error);
      throw this.handleValidationError(error);
    }
  }

  /**
   * Transformer la réponse de l'API au format attendu
   */
  transformValidationResponse(apiData) {
    // ✅ Vérifier si déjà scanné
    if (apiData.isScanned === true) {
      return {
        success: false,
        alreadyScanned: true,
        message: `Ce ticket a déjà été validé`,
        ticket: this.formatTicketData(apiData),
        scannedAt: apiData.updatedAt
      };
    }

    // ✅ Validation réussie
    return {
      success: true,
      alreadyScanned: false,
      message: 'Ticket validé avec succès !',
      ticket: this.formatTicketData(apiData),
      peopleCount: apiData.numberOfPeople,
      revenue: apiData.totalPrice,
      scannedAt: new Date().toISOString()
    };
  }

  /**
   * Formater les données du ticket
   */
  formatTicketData(apiData) {
    return {
      // Identifiants
      id: apiData.id,
      qrCode: apiData.reference,
      
      // Informations visiteur
      visitorName: apiData.visitorName,
      visitorEmail: apiData.visitorEmail,
      visitorPhone: apiData.visitorPhone,
      visitorCountry: apiData.visitorCountry,
      visitorCity: apiData.visitorCity,
      
      // Détails réservation
      groupSize: apiData.numberOfPeople,
      ticketType: this.determineTicketType(apiData.numberOfPeople),
      price: apiData.totalPrice,
      
      // Date et heure
      visitDate: apiData.startDate,
      visitTime: apiData.time,
      
      // Site
      site: {
        id: apiData.siteId,
        name: apiData.site?.name || 'Site inconnu',
        location: apiData.site?.location || '',
        city: apiData.site?.city || '',
        country: apiData.site?.country || '',
        activities: apiData.site?.activities || [],
        maxCapacity: apiData.site?.maxCapacity || 0
      },
      
      // Paiement
      paymentMethod: apiData.paymentMethod,
      paymentProvider: apiData.paymentProvider,
      paymentMobile: apiData.paymentMobile,
      paymentStatus: apiData.paymentStatus,
      
      // Statuts
      status: apiData.status,
      isScanned: apiData.isScanned,
      
      // Autres
      notes: apiData.notes || '',
      createdAt: apiData.createdAt,
      updatedAt: apiData.updatedAt
    };
  }

  /**
   * Déterminer le type de ticket
   */
  determineTicketType(numberOfPeople) {
    if (numberOfPeople === 1) return 'adulte';
    if (numberOfPeople === 2) return 'enfant'; // ou 'couple'
    if (numberOfPeople <= 5) return 'groupe';
    return 'vip';
  }

  /**
   * Gérer les erreurs
   */
  handleValidationError(error) {
    // Messages d'erreur personnalisés
    const errorMessages = {
      'Reservation not found': 'QR code invalide ou réservation introuvable',
      'Reservation already scanned': 'Ce ticket a déjà été validé',
      'Reservation cancelled': 'Cette réservation a été annulée',
      'Payment not completed': 'Le paiement n\'a pas été finalisé',
      'Invalid reference': 'Référence invalide'
    };

    const message = errorMessages[error.message] || error.message || 'Erreur de validation';
    
    return new Error(message);
  }

  /**
   * Vérifier la connexion à l'API
   */
  async checkConnection() {
    try {
      const response = await apiClient.get('/api/health');
      return { connected: true, message: 'API connectée' };
    } catch (error) {
      return { connected: false, message: 'API non disponible' };
    }
  }
}

export default new ReservationApiService();
