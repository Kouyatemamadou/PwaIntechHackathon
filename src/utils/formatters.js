import { formatDate as formatDateFns, formatDistance, format } from 'date-fns';
import { fr } from 'date-fns/locale';


// Formater un montant en FCFA
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount) + ' FCFA';
};


// Formater un numéro de téléphone
export const formatPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('225')) {
    return `+225 ${cleaned.slice(3, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7, 9)} ${cleaned.slice(9, 11)} ${cleaned.slice(11, 13)}`;
  }
  
  return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 6)} ${cleaned.slice(6, 8)} ${cleaned.slice(8, 10)}`;
};


// Formater une date (dd/MM/yyyy)
export const formatDate = (date) => {
  return format(new Date(date), 'dd/MM/yyyy', { locale: fr });
};


// Formater l'heure (HH:mm)
export const formatTime = (date) => {
  return format(new Date(date), 'HH:mm', { locale: fr });
};


// Formater date + heure (dd/MM/yyyy à HH:mm)
export const formatDateTime = (date) => {
  return format(new Date(date), 'dd/MM/yyyy à HH:mm', { locale: fr });
};


// Temps relatif (il y a X minutes)
export const formatRelativeTime = (date) => {
  return formatDistance(new Date(date), new Date(), { 
    addSuffix: true, 
    locale: fr 
  });
};

// ✅ Alias pour formatTimeAgo (utilisé dans InstructionCard)
export const formatTimeAgo = formatRelativeTime;


// Tronquer un texte
export const truncate = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};


// Capitaliser la première lettre
export const capitalize = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};


// Initiales d'un nom
export const getInitials = (name) => {
  if (!name) return '??';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};
