// Image imports
import purpleHazeImg from '@/assets/products/purple-haze.jpg';
import ogKushImg from '@/assets/products/og-kush.jpg';
import gelatoImg from '@/assets/products/gelato.jpg';
import blueDreamImg from '@/assets/products/blue-dream.jpg';
import gorillaGlueImg from '@/assets/products/gorilla-glue.jpg';
import prerollSingleImg from '@/assets/products/preroll-single.jpg';
import prerollPackImg from '@/assets/products/preroll-pack.jpg';
import prerollVarietyImg from '@/assets/products/preroll-variety.jpg';
import liveResinImg from '@/assets/products/live-resin.jpg';

// ================= TYPES =================

export type ProductCategory =
  | 'aaa-flowers'
  | 'a-plus-flowers'
  | 'greenhouse-flowers'
  | 'tunnel-flowers'
  | 'pre-rolls'
  | 'vapes';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  description: string;
  weights?: { label: string; price: number }[];
  inStock: boolean;
}

// ================= PRODUCTS =================

export const products: Product[] = [

  // ===== AAA FLOWER (Former Boutique) =====
  {
    id: 'aaa',
    name: 'AAA Flower',
    category: 'aaa-flowers',
    price: 150,
    image: purpleHazeImg,
    description: 'Premium AAA indoor flower.',
    weights: [
      { label: '1g', price: 150 },
      { label: '5g', price: 700 },
    ],
    inStock: true,
  },

  // ===== A+ FLOWER =====
  {
    id: 'aplus',
    name: 'A+ Flower',
    category: 'a-plus-flowers',
    price: 120,
    image: ogKushImg,
    description: 'High quality A+ indoor flower.',
    weights: [
      { label: '1g', price: 120 },
      { label: '5g', price: 600 },
    ],
    inStock: true,
  },

  // ===== TUNNEL =====
  {
    id: 'tunnel',
    name: 'Tunnel Flower',
    category: 'tunnel-flowers',
    price: 70,
    image: gelatoImg,
    description: 'Tunnel grown flower.',
    weights: [
      { label: '1g', price: 70 },
      { label: '10g', price: 600 },
    ],
    inStock: true,
  },

  // ===== GREENHOUSE =====
  {
    id: 'greenhouse',
    name: 'Greenhouse Flower',
    category: 'greenhouse-flowers',
    price: 50,
    image: gorillaGlueImg,
    description: 'Greenhouse flower.',
    weights: [
      { label: '1g', price: 50 },
      { label: '10g', price: 400 },
    ],
    inStock: true,
  },

  // ===== DISCOUNT GREENHOUSE =====
  {
    id: 'discount-greenhouse',
    name: 'Discount Greenhouse',
    category: 'greenhouse-flowers',
    price: 40,
    image: blueDreamImg,
    description: 'Discount greenhouse (seeds found).',
    weights: [
      { label: '1g', price: 40 },
      { label: '3g', price: 100 },
    ],
    inStock: true,
  },

  // ===== PREROLLS =====

  {
    id: 'pr-standard',
    name: 'Standard Indoor King Size',
    category: 'pre-rolls',
    price: 80,
    image: prerollSingleImg,
    description: 'Standard range king size joint.',
    weights: [
      { label: '1 Joint', price: 60 },
      { label: '2 Joints', price: 100 },
    ],
    inStock: true,
  },

  {
    id: 'pr-a-range',
    name: 'A Range King Size',
    category: 'pre-rolls',
    price: 90,
    image: prerollVarietyImg,
    description: 'A range king size joint.',
    weights: [
      { label: '1 Joint', price: 90 },
      { label: '2 Joints', price: 160 },
    ],
    inStock: true,
  },

  {
    id: 'pr-aplus-range',
    name: 'A+ Range King Size',
    category: 'pre-rolls',
    price: 120,
    image: prerollPackImg,
    description: 'A+ range king size joint.',
    weights: [
      { label: '1 Joint', price: 120 },
      { label: '2 Joints', price: 220 },
    ],
    inStock: true,
  },

  {
    id: 'pr-boutique-range',
    name: 'Boutique Range King Size',
    category: 'pre-rolls',
    price: 150,
    image: prerollPackImg,
    description: 'Boutique range king size joint.',
    weights: [
      { label: '1 Joint', price: 150 },
      { label: '2 Joints', price: 280 },
    ],
    inStock: true,
  },

  {
    id: 'pr-greenhouse',
    name: 'Greenhouse Preroll',
    category: 'pre-rolls',
    price: 50,
    image: prerollSingleImg,
    description: 'Greenhouse single joint.',
    weights: [
      { label: '1 Joint', price: 50 },
    ],
    inStock: true,
  },

  // ===== VAPES =====
  {
    id: 'vape-1',
    name: 'Disposable Distillate Vape',
    category: 'vapes',
    price: 550,
    image: liveResinImg,
    description: 'Disposable 1ML distillate vape.',
    weights: [
      { label: '1 Vape', price: 550 },
    ],
    inStock: true,
  },

];


// ================= HELPERS =================

export const getProductsByCategory = (category: ProductCategory) => {
  return products.filter((p) => p.category === category);
};

export const getProductById = (id: string) => {
  return products.find((p) => p.id === id);
};


// ================= CATEGORIES =================

export const categories = [
  { id: 'aaa-flowers', label: 'AAA Flower', icon: '💎' },
  { id: 'a-plus-flowers', label: 'A+ Flower', icon: '🌿' },
  { id: 'tunnel-flowers', label: 'Tunnel', icon: '🍃' },
  { id: 'greenhouse-flowers', label: 'Greenhouse', icon: '🌱' },
  { id: 'pre-rolls', label: 'Pre-Rolls', icon: '🚬' },
  { id: 'vapes', label: 'Vapes', icon: '💨' },
];
