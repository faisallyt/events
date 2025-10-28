import { MenuItem } from '../types';

export const MENU_CATEGORIES = [
  'All',
  'Veg',
  'Non-Veg',
  'Jain',
  'Fusion',
  'International',
];

export const CUISINES = [
  'North Indian',
  'South Indian',
  'Chinese',
  'Continental',
  'Italian',
  'Mexican',
  'Thai',
  'Japanese',
  'Mughlai',
  'Punjabi',
  'Bengali',
  'Rajasthani',
];

export const POPULAR_MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Paneer Tikka',
    category: 'veg',
    cuisine: 'North Indian',
    description: 'Marinated cottage cheese grilled to perfection',
    isPopular: true,
  },
  {
    id: '2',
    name: 'Butter Chicken',
    category: 'non-veg',
    cuisine: 'North Indian',
    description: 'Creamy tomato-based chicken curry',
    isPopular: true,
  },
  // Add more items...
];

export const LIVE_COUNTERS = [
  'Chaat Counter',
  'Pasta Counter',
  'Dosa Counter',
  'Pav Bhaji Counter',
  'Golgappa Station',
  'Ice Cream Bar',
  'Mocktail Bar',
  'Coffee & Dessert Counter',
  'BBQ Grill',
  'Sushi Bar',
];