import { MOCK_MESSAGES, MOCK_ANOMALIES, MOCK_AGENTS } from '../utils/mockData';
import authService from './authService';
import storageService from './storageService';

class MessageService {
  constructor() {
    this.messages = [...MOCK_MESSAGES];
    this.anomalies = [...MOCK_ANOMALIES];
    this.agents = [...MOCK_AGENTS];
  }

  async getMessages() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...this.messages];
  }

  async sendMessage(content, type = 'info') {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const currentUser = authService.getCurrentUser();
    
    const newMessage = {
      id: `MSG${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      content,
      timestamp: new Date().toISOString(),
      type,
      read: true
    };
    
    this.messages.unshift(newMessage);
    return newMessage;
  }

  // ✅ Signaler une anomalie avec photo et coordonnées GPS
  async reportAnomaly(anomalyData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const currentUser = authService.getCurrentUser();
    
    // Convertir la photo en base64 pour le stockage (en production: upload vers serveur)
    let photoBase64 = null;
    if (anomalyData.photo) {
      photoBase64 = await this.convertBlobToBase64(anomalyData.photo);
    }
    
    const newAnomaly = {
      id: `ANO${Date.now()}`,
      reportedBy: currentUser.id,
      reporterName: currentUser.name,
      timestamp: new Date().toISOString(),
      status: 'nouveau',
      type: anomalyData.type,
      description: anomalyData.description,
      zone: anomalyData.zone,
      priority: anomalyData.priority,
      photo: photoBase64, // ✅ Photo en base64
      coordinates: anomalyData.coordinates, // ✅ Coordonnées GPS
    };
    
    this.anomalies.unshift(newAnomaly);
    
    // Sauvegarder dans localStorage
    storageService.set('anomalies', this.anomalies);
    
    // Créer aussi un message d'alerte avec les coordonnées
    let alertMessage = `⚠️ Anomalie signalée: ${anomalyData.description}`;
    if (anomalyData.coordinates) {
      alertMessage += ` 📍 (${anomalyData.coordinates.latitude.toFixed(4)}, ${anomalyData.coordinates.longitude.toFixed(4)})`;
    }
    
    await this.sendMessage(alertMessage, 'anomaly');
    
    return newAnomaly;
  }

  // Convertir Blob en Base64
  convertBlobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async getAnomalies() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...this.anomalies];
  }

  async getOnlineAgents() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.agents.filter(a => a.online);
  }

  async markAsRead(messageId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const message = this.messages.find(m => m.id === messageId);
    if (message) {
      message.read = true;
    }
    return true;
  }

  getUnreadCount() {
    const currentUser = authService.getCurrentUser();
    return this.messages.filter(m => !m.read && m.senderId !== currentUser.id).length;
  }
}

export default new MessageService();
