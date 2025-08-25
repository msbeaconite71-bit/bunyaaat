export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  rating?: string;
  ratingCount?: number;
  category?: string;
  inStock?: boolean;
  images?: string[];
  sizes?: string[];
  colors?: string[];
  materials?: string[];
  careInstructions?: string[];
  dimensions?: {
    length?: number;
    width?: number;
    height?: number;
  };
  weight?: number;
  sku?: string;
  tags?: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface ProductFilter {
  search?: string;
  categories?: string[];
  priceMin?: number;
  priceMax?: number;
  inStock?: boolean;
  rating?: number;
  sort?: 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  productCount?: number;
}

export type SortOption = {
  value: ProductFilter['sort'];
  label: string;
};

export const SORT_OPTIONS: SortOption[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: 'all', name: 'All Products', slug: 'all' },
  { id: 'clothing', name: 'Clothing', slug: 'clothing' },
  { id: 'accessories', name: 'Accessories', slug: 'accessories' },
  { id: 'home-decor', name: 'Home Decor', slug: 'home-decor' },
  { id: 'bags', name: 'Bags', slug: 'bags' },
];
