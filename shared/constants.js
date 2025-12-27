// User role constants
export const USER_ROLES = {
  BORROWER: 'borrower',
  LENDER: 'lender',
  ADMIN: 'admin',
};

// Loan status constants
export const LOAN_STATUS = {
  ACTIVE: 'active',
  MATCHED: 'matched',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  DEFAULTED: 'defaulted',
  DISPUTED: 'disputed',
};

// Payment status constants
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  DISPUTED: 'disputed',
};

// Payment methods
export const PAYMENT_METHODS = {
  ONLINE: 'online',
  CASH: 'cash',
};

// API error messages
export const API_ERRORS = {
  UNAUTHORIZED: 'Unauthorized access',
  INVALID_CREDENTIALS: 'Invalid credentials',
  USER_NOT_FOUND: 'User not found',
  LOAN_NOT_FOUND: 'Loan not found',
  NETWORK_ERROR: 'Network error',
};
