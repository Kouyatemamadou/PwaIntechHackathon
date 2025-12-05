// Service pour gérer le localStorage de manière sécurisée
class StorageService {
  // Préfixe pour toutes les clés
  PREFIX = 'domaine_bini_';

  // Sauvegarder une valeur
  set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(this.PREFIX + key, serialized);
      return true;
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      return false;
    }
  }

  // Récupérer une valeur
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.PREFIX + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Erreur lors de la récupération:', error);
      return defaultValue;
    }
  }

  // Supprimer une valeur
  remove(key) {
    try {
      localStorage.removeItem(this.PREFIX + key);
      return true;
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      return false;
    }
  }

  // Vider tout le storage
  clear() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.PREFIX)) {
          localStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Erreur lors du vidage:', error);
      return false;
    }
  }

  // Vérifier si une clé existe
  has(key) {
    return localStorage.getItem(this.PREFIX + key) !== null;
  }
}

export default new StorageService();
