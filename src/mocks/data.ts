export interface Product {
  id: number;
  name: string;
  price: number;
  created_at: string;
  owner_id: number;
  ratings: { user_id: number; value: number }[];
  inStock: boolean;
  itemLeft: number;
}

export interface Card {
  name: string;
  price: number;
  quantity: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Stylo Bleu',
    price: 2.5,
    created_at: '2025-01-10T10:00:00Z',
    owner_id: 10,
    ratings: [{ user_id: 2, value: 4 }],
    inStock: true,
    itemLeft: 15,
  },
  {
    id: 2,
    name: 'Cahier A5',
    price: 3.9,
    created_at: '2025-02-01T09:30:00Z',
    owner_id: 11,
    ratings: [{ user_id: 3, value: 5 }],
    inStock: true,
    itemLeft: 8,
  },

  {
    id: 3,
    name: 'Classeur Rouge',
    price: 4.5,
    created_at: '2025-02-12T12:00:00Z',
    owner_id: 12,
    ratings: [{ user_id: 4, value: 3 }],
    inStock: true,
    itemLeft: 5,
  },
  {
    id: 4,
    name: 'Crayon HB',
    price: 1.2,
    created_at: '2025-03-01T08:45:00Z',
    owner_id: 13,
    ratings: [{ user_id: 2, value: 5 }],
    inStock: false,
    itemLeft: 0,
  },
  {
    id: 5,
    name: 'Règle 30cm',
    price: 1.5,
    created_at: '2025-03-05T07:20:00Z',
    owner_id: 14,
    ratings: [{ user_id: 1, value: 4 }],
    inStock: true,
    itemLeft: 12,
  },
  {
    id: 6,
    name: 'Gomme Blanche',
    price: 0.9,
    created_at: '2025-03-10T14:10:00Z',
    owner_id: 15,
    ratings: [{ user_id: 3, value: 4 }],
    inStock: true,
    itemLeft: 20,
  },
  {
    id: 7,
    name: 'Surligneur Jaune',
    price: 1.7,
    created_at: '2025-03-11T11:00:00Z',
    owner_id: 16,
    ratings: [{ user_id: 6, value: 5 }],
    inStock: true,
    itemLeft: 10,
  },
  {
    id: 8,
    name: 'Pochette Plastique',
    price: 0.3,
    created_at: '2025-03-12T09:00:00Z',
    owner_id: 17,
    ratings: [{ user_id: 3, value: 3 }],
    inStock: true,
    itemLeft: 50,
  },
  {
    id: 9,
    name: 'Feutre Noir',
    price: 2.0,
    created_at: '2025-03-15T10:30:00Z',
    owner_id: 18,
    ratings: [{ user_id: 5, value: 4 }],
    inStock: true,
    itemLeft: 18,
  },
  {
    id: 10,
    name: 'Bloc Notes',
    price: 3.0,
    created_at: '2025-03-20T16:00:00Z',
    owner_id: 19,
    ratings: [{ user_id: 7, value: 5 }],
    inStock: true,
    itemLeft: 25,
  },
  {
    id: 11,
    name: 'Feuilles A4',
    price: 4.0,
    created_at: '2025-03-22T12:40:00Z',
    owner_id: 20,
    ratings: [{ user_id: 2, value: 4 }],
    inStock: true,
    itemLeft: 15,
  },
  {
    id: 12,
    name: 'Trousse Bleue',
    price: 6.5,
    created_at: '2025-03-25T13:00:00Z',
    owner_id: 21,
    ratings: [{ user_id: 8, value: 5 }],
    inStock: true,
    itemLeft: 7,
  },
  {
    id: 13,
    name: 'Colle Bâton',
    price: 1.3,
    created_at: '2025-04-01T07:00:00Z',
    owner_id: 10,
    ratings: [{ user_id: 9, value: 3 }],
    inStock: true,
    itemLeft: 30,
  },
  {
    id: 14,
    name: 'Ruban Adhésif',
    price: 2.8,
    created_at: '2025-04-03T08:00:00Z',
    owner_id: 11,
    ratings: [{ user_id: 1, value: 4 }],
    inStock: true,
    itemLeft: 20,
  },
  {
    id: 15,
    name: 'Stylo Rouge',
    price: 2.5,
    created_at: '2025-04-05T10:20:00Z',
    owner_id: 12,
    ratings: [{ user_id: 3, value: 5 }],
    inStock: true,
    itemLeft: 15,
  },
  {
    id: 16,
    name: 'Feutres Couleur (Pack x10)',
    price: 7.9,
    created_at: '2025-04-10T14:00:00Z',
    owner_id: 13,
    ratings: [{ user_id: 6, value: 4 }],
    inStock: true,
    itemLeft: 10,
  },
  {
    id: 17,
    name: 'Pinceau Fin',
    price: 2.2,
    created_at: '2025-04-12T12:30:00Z',
    owner_id: 14,
    ratings: [{ user_id: 5, value: 3 }],
    inStock: true,
    itemLeft: 25,
  },
  {
    id: 18,
    name: 'Palette Aquarelle',
    price: 9.5,
    created_at: '2025-04-15T11:10:00Z',
    owner_id: 15,
    ratings: [{ user_id: 8, value: 5 }],
    inStock: true,
    itemLeft: 8,
  },
  {
    id: 19,
    name: 'Marqueur Effaçable',
    price: 3.4,
    created_at: '2025-04-18T09:40:00Z',
    owner_id: 16,
    ratings: [{ user_id: 2, value: 4 }],
    inStock: false,
    itemLeft: 0,
  },
  {
    id: 20,
    name: 'Tampon Encreur',
    price: 5.0,
    created_at: '2025-04-20T15:00:00Z',
    owner_id: 17,
    ratings: [{ user_id: 9, value: 4 }],
    inStock: true,
    itemLeft: 12,
  },
];

export const cards: Card[] = [
  { name: 'Stylo Bleu', price: 2.5, quantity: 10 },
  { name: 'Cahier A5', price: 3.9, quantity: 5 },
  { name: 'Classeur Rouge', price: 4.5, quantity: 7 },
  { name: 'Crayon HB', price: 1.2, quantity: 20 },
];

export const userMockup = {
  id: 'u123',
  username: 'demo_user',
  email: 'demo@example.com',
  fullName: 'Demo User',
  defaultAddress: {
    street: '123 Main St',
    city: 'Paris',
    zip: '75001',
    country: 'France',
  },
  preferences: {
    newsletter: true,
    defaultMinRating: 3,
  },
  orders: [
    { id: 101, status: 'confirmed', total: 1200, date: '2025-11-01' },
    { id: 102, status: 'shipped', total: 800, date: '2025-11-10' },
  ],
};

export interface Review {
  id: number;
  productId: number;
  user: {
    id: string;
    username: string;
  };
  rating: number;
  comment: string;
  created_at: string;
}

export interface ReviewsResponse {
  count: number;
  results: Review[];
}

export const reviewsMock: Review[] = [
  {
    id: 1,
    productId: 11,
    user: {
      id: 'u123',
      username: 'demo_user',
    },
    rating: 5,
    comment: 'Excellent product! High quality and fast shipping.',
    created_at: '2025-11-10',
  },
  {
    id: 2,
    productId: 11,
    user: {
      id: 'u456',
      username: 'sarah_dev',
    },
    rating: 4,
    comment: 'Great value for the price.',
    created_at: '2025-11-12',
  },
  {
    id: 3,
    productId: 12,
    user: {
      id: 'u789',
      username: 'alpha_test',
    },
    rating: 3,
    comment: 'Decent but could be improved.',
    created_at: '2025-11-13',
  },
];
