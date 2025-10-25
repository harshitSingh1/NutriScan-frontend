export const API_BASE_URL = 'https://foodscan-backend.onrender.com/api';
export const ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    GOOGLE: '/auth/google',
    FACEBOOK: '/auth/facebook',
  },
  PRODUCTS: '/products',
  SCANS: '/scans',
  USER: '/user/me',
};

export const SAMPLE_BARCODES = [
  '3017620422003', // Nutella
  '7613034626844', // Lindt Chocolate
  '8000500310427', // Barilla Pasta
  '5449000000996', // Coca-Cola
  '3017620402003', // Ferrero Rocher
  '5000159459221', // Kit Kat
  '4014400904172', // Ritter Sport
  '4001724814809', // Haribo
];

export const HEALTH_GRADE_COLORS = {
  'A': 'bg-score-a border-score-a text-white',
  'B': 'bg-score-b border-score-b text-foreground', 
  'C': 'bg-score-c border-score-c text-foreground',
  'D': 'bg-score-d border-score-d text-white',
  'E': 'bg-score-e border-score-e text-white',
};