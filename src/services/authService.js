import { MOCK_AGENTS } from '../utils/mockData';
import storageService from './storageService';

class AuthService {
  constructor() {
    this.currentUser = null;
  }

  // Connexion
  async login(email, password) {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 800));

    // Chercher l'utilisateur
    const user = MOCK_AGENTS.find(
      agent => agent.email === email && agent.password === password
    );

    if (!user) {
      throw new Error('Email ou mot de passe incorrect');
    }

    // Créer un token simple (en prod: JWT)
    const token = btoa(JSON.stringify({ id: user.id, timestamp: Date.now() }));

    // Données utilisateur sans mot de passe
    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      zone: user.zone,
      phone: user.phone,
      avatar: user.avatar
    };

    // Sauvegarder en localStorage
    storageService.set('auth_token', token);
    storageService.set('user_data', userData);

    this.currentUser = userData;

    return { user: userData, token };
  }

  // Déconnexion
  logout() {
    storageService.remove('auth_token');
    storageService.remove('user_data');
    this.currentUser = null;
  }

  // Vérifier si connecté
  isAuthenticated() {
    return storageService.has('auth_token');
  }

  // Récupérer l'utilisateur actuel
  getCurrentUser() {
    if (this.currentUser) {
      return this.currentUser;
    }

    const userData = storageService.get('user_data');
    if (userData) {
      this.currentUser = userData;
      return userData;
    }

    return null;
  }

  // Récupérer le token
  getToken() {
    return storageService.get('auth_token');
  }

  // Vérifier le rôle
  hasRole(role) {
    const user = this.getCurrentUser();
    return user && user.role === role;
  }
}

export default new AuthService();
