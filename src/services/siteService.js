import { MOCK_SITE_DATA } from '../utils/mockSiteData';
import storageService from './storageService';
import authService from './authService';

class SiteService {
  constructor() {
    const saved = storageService.get('site_data');
    this.siteData = saved || { ...MOCK_SITE_DATA };
    this.saveToStorage();
  }

  saveToStorage() {
    storageService.set('site_data', this.siteData);
  }

  // Récupérer les infos du site
  async getSiteInfo() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { ...this.siteData };
  }

  // Mettre à jour les infos générales
  async updateGeneralInfo(updates) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const currentUser = authService.getCurrentUser();
    
    this.siteData = {
      ...this.siteData,
      ...updates,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser.id
    };
    
    this.saveToStorage();
    return { ...this.siteData };
  }

  // Mettre à jour les horaires
  async updateSchedule(day, schedule) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    this.siteData.schedule[day] = schedule;
    this.siteData.updatedAt = new Date().toISOString();
    
    this.saveToStorage();
    return { ...this.siteData };
  }

  // Mettre à jour la capacité
  async updateCapacity(capacityData) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    this.siteData.capacity = {
      ...this.siteData.capacity,
      ...capacityData
    };
    this.siteData.updatedAt = new Date().toISOString();
    
    this.saveToStorage();
    return { ...this.siteData };
  }

  // Récupérer les activités
  async getActivities() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return [...this.siteData.activities];
  }

  // Ajouter une activité
  async addActivity(activityData) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newActivity = {
      id: `act-${Date.now()}`,
      ...activityData,
      active: true
    };
    
    this.siteData.activities.push(newActivity);
    this.saveToStorage();
    
    return newActivity;
  }

  // Modifier une activité
  async updateActivity(id, updates) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = this.siteData.activities.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Activité non trouvée');
    }
    
    this.siteData.activities[index] = {
      ...this.siteData.activities[index],
      ...updates
    };
    
    this.saveToStorage();
    return this.siteData.activities[index];
  }

  // Désactiver/Activer une activité
  async toggleActivity(id) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const activity = this.siteData.activities.find(a => a.id === id);
    if (activity) {
      activity.active = !activity.active;
      this.saveToStorage();
    }
    
    return activity;
  }

  // Calculer le taux d'occupation
  async getOccupancyRate() {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const { currentVisitors, maxVisitorsPerDay } = this.siteData.capacity;
    return Math.round((currentVisitors / maxVisitorsPerDay) * 100);
  }

  // Mettre à jour la météo
  async updateWeather(weather) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    this.siteData.weather = {
      ...weather,
      lastUpdate: new Date().toISOString()
    };
    
    this.saveToStorage();
    return { ...this.siteData.weather };
  }
}

export default new SiteService();
