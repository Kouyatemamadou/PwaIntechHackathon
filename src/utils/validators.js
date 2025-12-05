// Validation email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validation téléphone ivoirien
export const isValidPhoneCI = (phone) => {
  const regex = /^(\+225)?[0-9]{10}$/;
  return regex.test(phone.replace(/\s/g, ''));
};

// Validation QR code format
export const isValidQRCode = (code) => {
  const regex = /^BINI-\d{4}-\d{3,}$/;
  return regex.test(code);
};

// Validation mot de passe
export const isValidPassword = (password) => {
  return password.length >= 6;
};

// Validation champ requis
export const isRequired = (value) => {
  return value && value.toString().trim().length > 0;
};
