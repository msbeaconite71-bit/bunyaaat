import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Adorable Bear Keychain',
    price: 15,
    image: '/images/products/crochetkeychains-bear.png',
    description: 'Cute handcrafted crochet bear keychain perfect for bags, keys, or as a charming gift. Made with soft, durable yarn in beautiful colors.',
    rating: '★★★★★',
    ratingCount: 32,
    category: 'accessories',
    inStock: true,
    images: [
      '/images/products/crochetkeychains-bear.png'
    ],
    sizes: ['One Size'],
    colors: ['Brown', 'Cream', 'Pink'],
    materials: ['100% Cotton Yarn', 'Polyester Filling'],
    careInstructions: ['Hand wash cold', 'Air dry', 'Do not bleach'],
    dimensions: { length: 8, width: 6, height: 3 },
    tags: ['keychain', 'bear', 'cute', 'gift', 'handmade']
  },
  {
    id: '2',
    name: 'Sweet Bee Keychain',
    price: 15,
    image: '/images/products/crochetkeychains-bee.png',
    description: 'Delightful handcrafted crochet bee keychain with intricate details. A perfect little companion that brings joy wherever you go.',
    rating: '★★★★★',
    ratingCount: 28,
    category: 'accessories',
    inStock: true,
    images: [
      '/images/products/crochetkeychains-bee.png'
    ],
    sizes: ['One Size'],
    colors: ['Yellow', 'Black', 'White'],
    materials: ['100% Cotton Yarn', 'Polyester Filling'],
    careInstructions: ['Hand wash cold', 'Air dry', 'Do not bleach'],
    dimensions: { length: 7, width: 5, height: 4 },
    tags: ['keychain', 'bee', 'cute', 'gift', 'handmade']
  },
  {
    id: '3',
    name: 'Floral Crochet Tote Bag',
    price: 45,
    image: '/images/products/crochettotes-flower1.png',
    description: 'Beautiful handcrafted tote bag featuring elegant floral design. Perfect for shopping, beach trips, or everyday use. Spacious and durable.',
    rating: '★★★★★',
    ratingCount: 24,
    category: 'bags',
    inStock: true,
    images: [
      '/images/products/crochettotes-flower1.png'
    ],
    sizes: ['Large'],
    colors: ['Natural', 'Cream', 'Beige'],
    materials: ['100% Cotton Yarn', 'Cotton Lining'],
    careInstructions: ['Hand wash cold', 'Air dry', 'Iron on low heat'],
    dimensions: { length: 35, width: 30, height: 12 },
    tags: ['tote', 'bag', 'floral', 'shopping', 'handmade']
  },
  {
    id: '4',
    name: 'Cozy Baby Blanket',
    price: 65,
    image: 'https://picsum.photos/300/400?random=100',
    description: 'Soft and warm handcrafted baby blanket perfect for little ones. Made with hypoallergenic yarn in gentle colors.',
    rating: '★★★★★',
    ratingCount: 18,
    category: 'home-decor',
    inStock: true,
    images: [
      'https://picsum.photos/300/400?random=100'
    ],
    sizes: ['Baby Size'],
    colors: ['Pink', 'Blue', 'Cream', 'Yellow'],
    materials: ['100% Baby Yarn', 'Hypoallergenic'],
    careInstructions: ['Machine wash gentle', 'Tumble dry low', 'Use baby detergent'],
    dimensions: { length: 80, width: 80, height: 2 },
    tags: ['blanket', 'baby', 'soft', 'gift', 'handmade']
  },
  {
    id: '5',
    name: 'Boho Wall Art',
    price: 95,
    image: 'https://picsum.photos/300/400?random=6',
    description: 'Unique bohemian wall hanging that brings texture and artistic flair to any room. Handcrafted with attention to detail.',
    rating: '★★★★★',
    ratingCount: 31,
    category: 'home-decor',
    inStock: true,
    images: [
      'https://picsum.photos/300/400?random=6',
      'https://picsum.photos/300/400?random=61',
      'https://picsum.photos/300/400?random=62'
    ],
    sizes: ['Medium', 'Large'],
    colors: ['Natural', 'Multi-color'],
    materials: ['Macrame Cord', 'Wood'],
    careInstructions: ['Dust gently', 'Avoid direct sunlight', 'Spot clean only'],
    dimensions: { length: 60, width: 40, height: 5 },
    tags: ['wall-art', 'boho', 'macrame', 'decorative']
  },
  {
    id: '6',
    name: 'Chic Cardigan',
    price: 250,
    image: 'https://picsum.photos/300/400?random=8',
    description: 'Elegant and versatile cardigan perfect for layering. Made with soft, high-quality yarn for ultimate comfort.',
    rating: '★★★★★',
    ratingCount: 27,
    category: 'clothing',
    inStock: true,
    images: [
      'https://picsum.photos/300/400?random=8',
      'https://picsum.photos/300/400?random=81',
      'https://picsum.photos/300/400?random=82'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Camel', 'Charcoal'],
    materials: ['Merino Wool', 'Cashmere Blend'],
    careInstructions: ['Hand wash cold', 'Lay flat to dry', 'Professional dry clean recommended'],
    tags: ['cardigan', 'layering', 'elegant', 'wool']
  },
  {
    id: '7',
    name: 'Cozy Throw',
    price: 140,
    image: 'https://picsum.photos/300/400?random=9',
    description: 'Soft and warm throw blanket perfect for snuggling up on the couch or adding texture to your bedroom.',
    rating: '★★★★☆',
    ratingCount: 19,
    category: 'home-decor',
    inStock: true,
    images: [
      'https://picsum.photos/300/400?random=9',
      'https://picsum.photos/300/400?random=91',
      'https://picsum.photos/300/400?random=92'
    ],
    sizes: ['130x180cm'],
    colors: ['Ivory', 'Grey', 'Dusty Pink'],
    materials: ['Alpaca Wool', 'Cotton'],
    careInstructions: ['Machine wash cold', 'Gentle cycle', 'Air dry'],
    dimensions: { length: 180, width: 130, height: 3 },
    tags: ['throw', 'blanket', 'cozy', 'home']
  },
  {
    id: '8',
    name: 'Vintage Hat',
    price: 75,
    image: 'https://picsum.photos/300/400?random=10',
    description: 'Classic vintage-style hat with modern comfort. Perfect accessory for any season.',
    rating: '★★★★★',
    ratingCount: 15,
    category: 'accessories',
    inStock: true,
    images: [
      'https://picsum.photos/300/400?random=10',
      'https://picsum.photos/300/400?random=101',
      'https://picsum.photos/300/400?random=102'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Natural', 'Black', 'Brown'],
    materials: ['Wool Felt', 'Cotton Lining'],
    careInstructions: ['Spot clean only', 'Store in hat box', 'Avoid moisture'],
    tags: ['hat', 'vintage', 'accessory', 'classic']
  },
  {
    id: '9',
    name: 'Woven Basket',
    price: 65,
    image: 'https://picsum.photos/300/400?random=11',
    description: 'Handwoven storage basket that combines functionality with beautiful craftsmanship.',
    rating: '★★★★☆',
    ratingCount: 22,
    category: 'home-decor',
    inStock: true,
    images: [
      'https://picsum.photos/300/400?random=11',
      'https://picsum.photos/300/400?random=111',
      'https://picsum.photos/300/400?random=112'
    ],
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['Natural', 'White', 'Black'],
    materials: ['Seagrass', 'Cotton'],
    careInstructions: ['Wipe clean with damp cloth', 'Air dry completely', 'Avoid soaking'],
    dimensions: { length: 35, width: 35, height: 25 },
    tags: ['basket', 'storage', 'woven', 'organization']
  }
];

// Helper functions for product management
export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const filterProducts = (filters: {
  search?: string;
  categories?: string[];
  priceMin?: number;
  priceMax?: number;
  inStock?: boolean;
}): Product[] => {
  let filtered = [...products];

  if (filters.search) {
    filtered = searchProducts(filters.search);
  }

  if (filters.categories && filters.categories.length > 0 && !filters.categories.includes('all')) {
    filtered = filtered.filter(product => 
      filters.categories!.includes(product.category || '')
    );
  }

  if (filters.priceMin !== undefined) {
    filtered = filtered.filter(product => product.price >= filters.priceMin!);
  }

  if (filters.priceMax !== undefined) {
    filtered = filtered.filter(product => product.price <= filters.priceMax!);
  }

  if (filters.inStock !== undefined) {
    filtered = filtered.filter(product => product.inStock === filters.inStock);
  }

  return filtered;
};

export const sortProducts = (products: Product[], sortBy: string): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'newest':
      return sorted.reverse(); // Assuming newer products are at the end
    case 'rating':
      return sorted.sort((a, b) => {
        const aRating = a.ratingCount || 0;
        const bRating = b.ratingCount || 0;
        return bRating - aRating;
      });
    case 'featured':
    default:
      return sorted;
  }
};
