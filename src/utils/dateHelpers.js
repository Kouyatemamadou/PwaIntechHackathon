import { format, formatDistance, isAfter, isBefore, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

// Formater une date
export const formatDate = (date, pattern = 'dd/MM/yyyy') => {
  return format(new Date(date), pattern, { locale: fr });
};

// Formater l'heure
export const formatTime = (date) => {
  return format(new Date(date), 'HH:mm', { locale: fr });
};

// Formater date + heure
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

// Vérifier si un ticket est expiré
export const isTicketExpired = (validUntil) => {
  return isBefore(new Date(validUntil), new Date());
};

// Vérifier si un ticket est encore valide
export const isTicketValid = (issueDate, validUntil) => {
  const now = new Date();
  return isAfter(now, new Date(issueDate)) && isBefore(now, new Date(validUntil));
};
