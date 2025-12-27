// Validation utilities
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePAN = (pan) => {
  const re = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return re.test(pan);
};

export const validatePhoneNumber = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

export const validateLoanAmount = (amount) => {
  return amount > 0 && amount <= 10000000; // Max 1 crore
};

export const validateInterestRate = (rate) => {
  return rate > 0 && rate <= 36; // 0-36% annual
};
