export const SECTORS = [
  'Technology',
  'Healthcare',
  'Financials',
  'Consumer Discretionary',
  'Communication Services',
  'Industrials',
  'Consumer Staples',
  'Energy',
  'Utilities',
  'Real Estate',
  'Materials'
];

export const TRADE_TYPES = {
  BUY: 'BUY',
  SELL: 'SELL'
};

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  EXECUTED: 'EXECUTED',
  CANCELLED: 'CANCELLED',
  FAILED: 'FAILED'
};

export const CHART_PERIODS = [
  { label: '1D', value: '1d' },
  { label: '7D', value: '7d' },
  { label: '1M', value: '1m' },
  { label: '3M', value: '3m' },
  { label: '1Y', value: '1y' },
  { label: 'ALL', value: 'all' }
];

export const PORTFOLIO_TABS = [
  { id: 'holdings', label: 'Holdings' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'performance', label: 'Performance' }
];

export const PRICE_CHANGE_COLORS = {
  positive: '#00d09c',
  negative: '#eb5757',
  neutral: '#666666'
};

export const DEFAULT_PAGINATION = {
  page: 0,
  size: 20,
  sort: 'id,desc'
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    PROFILE: '/user/profile'
  },
  STOCKS: {
    LIST: '/stocks',
    DETAILS: '/stocks/:symbol',
    CHART: '/stocks/:symbol/chart'
  },
  PORTFOLIO: {
    LIST: '/portfolio',
    SUMMARY: '/portfolio/summary',
    BUY: '/portfolio/buy',
    SELL: '/portfolio/sell'
  },
  TRANSACTIONS: {
    LIST: '/transactions',
    DETAILS: '/transactions/:id'
  },
  USER: {
    PROFILE: '/user/profile',
    ADD_FUNDS: '/user/add-funds'
  }
};

export const VALIDATION_RULES = {
  email: {
    required: true,
    email: true,
    requiredMessage: 'Email is required',
    emailMessage: 'Please enter a valid email address'
  },
  password: {
    required: true,
    password: true,
    requiredMessage: 'Password is required',
    passwordMessage: 'Password must be at least 6 characters'
  },
  name: {
    required: true,
    name: true,
    requiredMessage: 'Name is required',
    nameMessage: 'Name must be 2-50 characters'
  },
  phone: {
    phone: true,
    phoneMessage: 'Please enter a valid phone number'
  },
  quantity: {
    required: true,
    integer: true,
    min: 1,
    requiredMessage: 'Quantity is required',
    integerMessage: 'Quantity must be a positive integer'
  },
  amount: {
    required: true,
    positiveNumber: true,
    requiredMessage: 'Amount is required',
    positiveNumberMessage: 'Amount must be greater than 0'
  }
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  THEME: 'theme',
  USER_PREFERENCES: 'userPreferences'
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  FORBIDDEN: 'You are not authorized to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Internal server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  INSUFFICIENT_FUNDS: 'Insufficient funds for this transaction.',
  INSUFFICIENT_SHARES: 'Insufficient shares to sell.',
  MARKET_CLOSED: 'Markets are currently closed.',
  DEFAULT: 'Something went wrong. Please try again.'
};