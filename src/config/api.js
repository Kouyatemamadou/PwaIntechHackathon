// Configuration de l'API
export const API_CONFIG = {
  // ✅ Remplacez par l'adresse IP de votre collaborateur
  BASE_URL: process.env.REACT_APP_API_URL || 'http://192.168.1.11:5000', // ← METTRE L'IP ICI
  
  ENDPOINTS: {
    // Validation de réservation
    VALIDATE_RESERVATION: '/api/v1/bookings',
    
    // Autres endpoints si nécessaire
    RESERVATIONS: '/api/reservations',
    SITES: '/api/sites'
  },
  
  TIMEOUT: 15000 // 15 secondes
};

// Headers par défaut
export const getHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};
