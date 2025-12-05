import { MOCK_TICKETS, MOCK_VALIDATION_HISTORY } from '../utils/mockData';
import { isTicketExpired } from '../utils/dateHelpers';
import { TICKET_STATUS } from '../utils/constants';
import authService from './authService';
import storageService from './storageService';

class TicketService {
  constructor() {
    this.historyKey = 'validation_history';
    
    // ✅ Configuration API (vide = utilise le proxy Vite)
    this.API_URL = '';
    this.API_BASE = '/api/v1/bookings';
    
    const savedHistory = storageService.get(this.historyKey);
    this.validationHistory = savedHistory || [...MOCK_VALIDATION_HISTORY];
    
    this.mode = 'api';
    
    console.log('🔧 TicketService initialisé');
    console.log('📡 API URL:', this.API_URL || 'Proxy');
    console.log('📍 API Base:', this.API_BASE);
    console.log('🎯 Mode:', this.mode);
  }

  saveToStorage() {
    storageService.set(this.historyKey, this.validationHistory);
  }

  /**
   * ✅ DIAGNOSTIC : Tester la connectivité complète
   */
  async diagnoseConnection(reference = 'BINI-MIRDGDPR') {
    const results = {
      step1_ping: null,
      step2_get: null,
      step3_put: null
    };

    // ÉTAPE 1 : Ping serveur
    try {
      alert('🔍 ÉTAPE 1/3: Test connexion serveur...');
      const pingUrl = this.API_URL || window.location.origin;
      const pingResponse = await fetch(pingUrl, {
        method: 'GET',
        mode: 'no-cors',
        signal: AbortSignal.timeout(5000)
      });
      results.step1_ping = { success: true, type: pingResponse.type };
      alert(`✅ ÉTAPE 1 OK: Serveur répond!`);
    } catch (e) {
      results.step1_ping = { success: false, error: e.message };
      alert(`❌ ÉTAPE 1 ÉCHEC: Serveur inaccessible\n\n${e.message}`);
      return results;
    }

    // ÉTAPE 2 : GET booking
    try {
      alert('🔍 ÉTAPE 2/3: Test GET booking...');
      const getUrl = `${this.API_URL}${this.API_BASE}/${reference}`;
      
      const getResponse = await fetch(getUrl, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(10000)
      });
      
      results.step2_get = {
        success: getResponse.ok,
        status: getResponse.status
      };
      
      if (getResponse.ok) {
        const data = await getResponse.json();
        alert(`✅ ÉTAPE 2 OK: GET fonctionne!\n\nNom: ${data.visitorName}\nPersonnes: ${data.numberOfPeople}\nPrix: ${data.totalPrice}`);
      } else {
        alert(`⚠️ ÉTAPE 2: Erreur ${getResponse.status}\n\nLa référence n'existe peut-être pas.`);
      }
    } catch (e) {
      results.step2_get = { success: false, error: e.message };
      alert(`❌ ÉTAPE 2 ÉCHEC: GET ne fonctionne pas\n\n${e.message}\n\nVérifiez le proxy Vite ou CORS.`);
      return results;
    }

    // ÉTAPE 3 : PUT status
    try {
      alert('🔍 ÉTAPE 3/3: Test PUT status...');
      const putUrl = `${this.API_URL}${this.API_BASE}/${reference}/status`;
      
      const putResponse = await fetch(putUrl, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ isScanned: false }),
        signal: AbortSignal.timeout(10000)
      });
      
      results.step3_put = {
        success: putResponse.ok,
        status: putResponse.status
      };
      
      if (putResponse.ok) {
        alert(`✅ ÉTAPE 3 OK: PUT fonctionne!\n\n🎉 TOUS LES TESTS PASSÉS!\n\nVous pouvez scanner maintenant.`);
      } else {
        alert(`⚠️ ÉTAPE 3: Erreur ${putResponse.status}`);
      }
    } catch (e) {
      results.step3_put = { success: false, error: e.message };
      alert(`❌ ÉTAPE 3 ÉCHEC: PUT ne fonctionne pas\n\n${e.message}`);
    }

    return results;
  }

  /**
   * ✅ ÉTAPE 1 : Récupérer les infos du ticket
   */
  async getBookingByRef(reference) {
    const url = `${this.API_URL}${this.API_BASE}/${reference}`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        signal: AbortSignal.timeout(15000)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ticket non trouvé (${response.status})`);
      }

      const data = await response.json();
      return data;
      
    } catch (error) {
      console.error('❌ Erreur GET:', error);
      throw error;
    }
  }

  /**
   * ✅ ÉTAPE 2 : Mettre à jour le status du ticket (PUT)
   */
  async updateBookingStatus(reference, isScanned = true) {
    const url = `${this.API_URL}${this.API_BASE}/${reference}/status`;
    
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ isScanned }),
        signal: AbortSignal.timeout(15000)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Échec de la mise à jour (${response.status})`);
      }

      const data = await response.json();
      return data;
      
    } catch (error) {
      console.error('❌ Erreur PUT:', error);
      throw error;
    }
  }

  /**
   * ✅ MÉTHODE PRINCIPALE : Valider via l'API
   */
  async validateTicketAPI(reference) {
    try {
      // ✅ ÉTAPE 1 : Récupérer le ticket
      const bookingData = await this.getBookingByRef(reference);
      
      // ✅ ÉTAPE 2 : Vérifier si déjà scanné
      if (bookingData.isScanned === true) {
        return {
          success: false,
          message: `Ce ticket a déjà été validé`,
          ticket: this.transformAPIDataToTicket(bookingData),
          alreadyValidated: true,
          scannedAt: bookingData.updatedAt
        };
      }

      // ✅ ÉTAPE 3 : Mettre à jour le status
      const updatedBooking = await this.updateBookingStatus(reference, true);

      // ✅ Transformer les données
      const ticket = this.transformAPIDataToTicket(updatedBooking);
      
      // ✅ Ajouter à l'historique local
      const currentUser = authService.getCurrentUser();
      this.validationHistory.unshift({
        id: `VAL${Date.now()}`,
        ticketId: updatedBooking.id || bookingData.id,
        qrCode: reference,
        visitorName: bookingData.visitorName,
        ticketType: this.determineTicketType(bookingData.numberOfPeople),
        groupSize: bookingData.numberOfPeople,
        price: bookingData.totalPrice,
        validatedBy: currentUser?.id || 'system',
        validatorName: currentUser?.name || 'Système',
        timestamp: new Date().toISOString(),
        zone: currentUser?.zone,
        siteId: bookingData.siteId
      });

      this.saveToStorage();

      return {
        success: true,
        message: `Ticket validé avec succès pour ${bookingData.numberOfPeople} personne${bookingData.numberOfPeople > 1 ? 's' : ''}`,
        ticket,
        peopleCount: bookingData.numberOfPeople,
        revenue: bookingData.totalPrice
      };

    } catch (error) {
      console.error('❌ Erreur validation API:', error);
      
      // Messages d'erreur personnalisés
      if (error.name === 'AbortError' || error.name === 'TimeoutError') {
        throw new Error('La requête a expiré. Vérifiez votre connexion.');
      }
      
      if (error.message.includes('Failed to fetch') || error.message.includes('Load failed')) {
        throw new Error('Impossible de se connecter au serveur. Vérifiez votre connexion.');
      }
      
      throw error;
    }
  }


/**
 * ✅ Transformer les données API en format ticket
 */
transformAPIDataToTicket(apiData) {
  return {
    // Identifiants
    id: apiData.id,
    qrCode: apiData.reference,
    
    // Informations visiteur
    visitorName: apiData.visitorName || 'Visiteur',
    visitorEmail: apiData.visitorEmail || '',
    phone: apiData.visitorPhone || '',
    country: apiData.visitorCountry || '',
    city: apiData.visitorCity || '',
    
    // Détails réservation
    groupSize: apiData.numberOfPeople || 1,
    ticketType: this.determineTicketType(apiData.numberOfPeople || 1),
    price: apiData.totalPrice || 0,
    
    // Dates et horaires
    visitDate: apiData.startDate,
    visitTime: apiData.time,
    validUntil: apiData.endDate,
    
    // Status
    status: apiData.isScanned ? 'validé' : 'non_validé',
    validatedAt: apiData.isScanned ? apiData.updatedAt : null,
    bookingStatus: apiData.status, // 'pending', 'confirmed', etc.
    
    // Site
    site: {
      id: apiData.siteId,
      name: apiData.site?.name || 'Site inconnu',
      location: apiData.site?.location || '',
      city: apiData.site?.city || '',
      country: apiData.site?.country || '',
      activities: apiData.site?.activities || [],
      image: apiData.site?.image || '',
      images: apiData.site?.images || [],
      openHours: apiData.site?.openHours || '',
      maxCapacity: apiData.site?.maxCapacity || 0,
      rating: apiData.site?.rating || 0,
      tags: apiData.site?.tags || []
    },
    
    // Paiement
    paymentMethod: apiData.paymentMethod,
    paymentProvider: apiData.paymentProvider,
    paymentMobile: apiData.paymentMobile || '',
    paymentStatus: apiData.paymentStatus,
    currency: apiData.site?.currency || 'XOF',
    
    // Autres
    notes: apiData.notes || '',
    createdAt: apiData.createdAt,
    updatedAt: apiData.updatedAt
  };
}


  determineTicketType(numberOfPeople) {
    if (numberOfPeople === 1) return 'adulte';
    if (numberOfPeople === 2) return 'enfant';
    if (numberOfPeople <= 5) return 'groupe';
    return 'vip';
  }

  async validateTicket(qrCode) {
    const cleanQR = qrCode.trim();
    
    if (!cleanQR) {
      throw new Error('QR code vide ou invalide');
    }

    console.log('🎯 Mode actuel:', this.mode);

    if (this.mode === 'api') {
      return await this.validateTicketAPI(cleanQR);
    }

    return await this.validateTicketMock(cleanQR);
  }

  async validateTicketMock(qrCode) {
    await new Promise(resolve => setTimeout(resolve, 600));

    const ticket = MOCK_TICKETS.find(t => t.qrCode === qrCode);
    
    if (!ticket) {
      throw new Error('Ticket non trouvé');
    }

    if (ticket.status === TICKET_STATUS.VALIDE) {
      return {
        success: false,
        message: `Ticket déjà validé le ${ticket.validatedAt ? new Date(ticket.validatedAt).toLocaleString('fr-FR') : 'N/A'}`,
        ticket,
        alreadyValidated: true
      };
    }

    if (isTicketExpired(ticket.validUntil)) {
      ticket.status = TICKET_STATUS.EXPIRE;
      return {
        success: false,
        message: 'Ce ticket a expiré',
        ticket,
        expired: true
      };
    }

    const currentUser = authService.getCurrentUser();
    ticket.status = TICKET_STATUS.VALIDE;
    ticket.validatedAt = new Date().toISOString();
    ticket.validatedBy = currentUser.id;
    ticket.validatorName = currentUser.name;

    this.validationHistory.unshift({
      id: `VAL${Date.now()}`,
      ticketId: ticket.id,
      qrCode: ticket.qrCode,
      visitorName: ticket.visitorName,
      ticketType: ticket.ticketType,
      groupSize: ticket.groupSize,
      price: ticket.price,
      validatedBy: currentUser.id,
      validatorName: currentUser.name,
      timestamp: ticket.validatedAt,
      zone: currentUser.zone,
      siteId: currentUser.siteId
    });

    this.saveToStorage();

    return {
      success: true,
      message: `Ticket validé avec succès pour ${ticket.groupSize} personne${ticket.groupSize > 1 ? 's' : ''}`,
      ticket,
      peopleCount: ticket.groupSize,
      revenue: ticket.price
    };
  }

  async getTicketByQR(qrCode) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const ticket = MOCK_TICKETS.find(t => t.qrCode === qrCode);
    if (!ticket) throw new Error('Ticket non trouvé');
    if (isTicketExpired(ticket.validUntil)) ticket.status = TICKET_STATUS.EXPIRE;
    return ticket;
  }

  async getAllTickets() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...MOCK_TICKETS];
  }

  async getValidationHistory(limit = 50) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.validationHistory.slice(0, limit);
  }

  async getPeopleOnSite() {
    const validatedTickets = MOCK_TICKETS.filter(t => t.status === TICKET_STATUS.VALIDE);
    return validatedTickets.reduce((sum, ticket) => sum + ticket.groupSize, 0);
  }

  async getValidatedTodayCount() {
    const today = new Date().toDateString();
    const validatedToday = this.validationHistory.filter(v => {
      const valDate = new Date(v.timestamp).toDateString();
      return valDate === today;
    });
    return validatedToday.length;
  }

  async searchTicket(query) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const lowerQuery = query.toLowerCase();
    return MOCK_TICKETS.filter(t => 
      t.visitorName.toLowerCase().includes(lowerQuery) ||
      t.qrCode.toLowerCase().includes(lowerQuery) ||
      t.phone.includes(query)
    );
  }

  resetAllTickets() {
    MOCK_TICKETS.forEach(ticket => {
      ticket.status = TICKET_STATUS.NON_VALIDE;
      ticket.validatedAt = null;
      ticket.validatedBy = null;
      ticket.validatorName = null;
    });
    this.saveToStorage();
  }

  async testConnection() {
    try {
      const response = await fetch(`${this.API_URL}${this.API_BASE}/TEST`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(5000)
      });
      return { 
        connected: response.ok || response.status === 404,
        status: response.status,
        url: `${this.API_URL}${this.API_BASE}`
      };
    } catch (error) {
      return { 
        connected: false, 
        error: error.message,
        url: `${this.API_URL}${this.API_BASE}`
      };
    }
  }

  setMode(mode) {
    if (mode !== 'api' && mode !== 'mock') {
      throw new Error('Mode invalide. Utilisez "api" ou "mock"');
    }
    this.mode = mode;
    console.log('🔄 Mode changé:', mode);
  }

  getMode() {
    return this.mode;
  }

  clearHistory() {
    this.validationHistory = [];
    this.saveToStorage();
    console.log('🗑️ Historique effacé');
  }
}

export default new TicketService();
