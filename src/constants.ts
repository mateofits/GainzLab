export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  category: 'protein' | 'creatine' | 'pre-workout' | 'fat-burner' | 'vitamins';
  images: string[];
  rating: number;
  reviewsCount: number;
  benefits: string[];
  description: string;
  flavors?: string[];
  sizes: string[];
  stock: number;
  isBestSeller?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'iso-pure-pro',
    name: 'ISO PURE LABS',
    tagline: 'Pure Whey Isolate for Clean Muscle Growth',
    price: 45.99,
    originalPrice: 59.99,
    category: 'protein',
    images: ['https://images.unsplash.com/photo-1593095191850-b2b13875ef71?auto=format&fit=crop&q=80&w=800'],
    rating: 4.9,
    reviewsCount: 1240,
    benefits: ['25g Protein per scoop', '0g Sugar / 0g Fat', 'Rapid Absorption', 'Lactose Free'],
    description: 'Our flagship Whey Isolate. Engineered in GainzLab for athletes who demand pure performance without fillers.',
    flavors: ['Chocolate Silk', 'Vanilla Bean', 'Cookies & Cream'],
    sizes: ['2 lbs', '5 lbs'],
    stock: 12,
    isBestSeller: true
  },
  {
    id: 'crea-ultra-5',
    name: 'CREA-ULTRA 5000',
    tagline: 'Micronized Creatine Monohydrate',
    price: 24.99,
    category: 'creatine',
    images: ['https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800'],
    rating: 4.8,
    reviewsCount: 850,
    benefits: ['100% Pure Micronized', 'Increased Strength', 'Enhanced Recovery', 'No Bloating'],
    description: 'Pharmaceutically pure creatine monohydrate. No flavor, no grit, just explosive power.',
    sizes: ['300g', '600g'],
    stock: 45,
    isBestSeller: true
  },
  {
    id: 'ignite-pre',
    name: 'IGNITE-V3',
    tagline: 'Explosive Focus & Skin-Splitting Pumps',
    price: 39.99,
    originalPrice: 49.99,
    category: 'pre-workout',
    images: ['https://images.unsplash.com/photo-1579722822860-12000282bc72?auto=format&fit=crop&q=80&w=800'],
    rating: 5.0,
    reviewsCount: 320,
    benefits: ['300mg Caffeine', '6g L-Citrulline', 'Focus Matrix', 'No Crash Formula'],
    description: 'Not for beginners. IGNITE-V3 delivers the intensity needed for high-volume sessions.',
    flavors: ['Sour Blue Razz', 'Electric Lime', 'Blood Orange'],
    sizes: ['30 Servings'],
    stock: 5
  }
];
