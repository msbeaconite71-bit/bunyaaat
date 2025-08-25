import { Product, ProductFilter } from '@/types/product';
import { 
  products, 
  getProductById, 
  getProductsByCategory, 
  filterProducts, 
  sortProducts 
} from '@/data/products';

// Simulate API delay for realistic behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class ProductService {
  static async getAllProducts(): Promise<Product[]> {
    await delay(100);
    return products;
  }

  static async getProductById(id: string): Promise<Product | null> {
    await delay(100);
    return getProductById(id) || null;
  }

  static async getProductsByCategory(category: string): Promise<Product[]> {
    await delay(100);
    return getProductsByCategory(category);
  }

  static async searchProducts(
    filters: ProductFilter,
    page: number = 1,
    limit: number = 12
  ): Promise<{
    products: Product[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    await delay(200);

    let filtered = filterProducts({
      search: filters.search,
      categories: filters.categories,
      priceMin: filters.priceMin,
      priceMax: filters.priceMax,
      inStock: filters.inStock,
    });

    if (filters.sort) {
      filtered = sortProducts(filtered, filters.sort);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filtered.slice(startIndex, endIndex);

    return {
      products: paginatedProducts,
      total,
      page,
      totalPages,
    };
  }

  static async getFeaturedProducts(limit: number = 8): Promise<Product[]> {
    await delay(100);
    // Prioritize your actual products (the ones with local images) first
    const actualProducts = products.filter(product =>
      product.image.startsWith('/images/products/')
    );

    // Then add other products with high ratings
    const otherProducts = products
      .filter(product =>
        !product.image.startsWith('/images/products/') &&
        (product.ratingCount || 0) > 15
      );

    // Combine them, prioritizing actual products
    const featured = [...actualProducts, ...otherProducts].slice(0, limit);
    return featured;
  }

  static async getRelatedProducts(productId: string, limit: number = 4): Promise<Product[]> {
    await delay(100);
    const product = getProductById(productId);
    if (!product) return [];

    // Get products from the same category, excluding the current product
    return products
      .filter(p => p.id !== productId && p.category === product.category)
      .slice(0, limit);
  }

  static async getNewArrivals(limit: number = 8): Promise<Product[]> {
    await delay(100);
    // Return the last products (assuming they are newer)
    return products.slice(-limit).reverse();
  }

  static async getProductsByPriceRange(min: number, max: number): Promise<Product[]> {
    await delay(100);
    return products.filter(product => product.price >= min && product.price <= max);
  }

  static async getAvailableCategories(): Promise<string[]> {
    await delay(50);
    const categories = new Set(
      products
        .map(product => product.category)
        .filter((category): category is string => Boolean(category))
    );
    return Array.from(categories);
  }

  static async getPriceRange(): Promise<{ min: number; max: number }> {
    await delay(50);
    const prices = products.map(product => product.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }
}

// Hook for using the product service with React
export const useProducts = () => {
  return {
    getAllProducts: ProductService.getAllProducts,
    getProductById: ProductService.getProductById,
    getProductsByCategory: ProductService.getProductsByCategory,
    searchProducts: ProductService.searchProducts,
    getFeaturedProducts: ProductService.getFeaturedProducts,
    getRelatedProducts: ProductService.getRelatedProducts,
    getNewArrivals: ProductService.getNewArrivals,
    getProductsByPriceRange: ProductService.getProductsByPriceRange,
    getAvailableCategories: ProductService.getAvailableCategories,
    getPriceRange: ProductService.getPriceRange,
  };
};
