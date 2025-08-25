'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import QuickView from '@/components/product/QuickView';
import { useCartStore } from '@/store/cartStore';
import { Product, ProductFilter, SORT_OPTIONS, PRODUCT_CATEGORIES } from '@/types/product';
import { ProductService } from '@/services/productService';

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<ProductFilter>({
    search: '',
    categories: ['all'],
    priceMin: 0,
    priceMax: 300,
    sort: 'featured'
  });

  const { addItem } = useCartStore();

  useEffect(() => {
    loadProducts();
  }, [filters, currentPage]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const result = await ProductService.searchProducts(filters, currentPage, 12);
      setProducts(result.products);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({ 
      ...prev, 
      categories: category === 'all' ? ['all'] : [category] 
    }));
    setCurrentPage(1);
  };

  const handleSortChange = (sort: ProductFilter['sort']) => {
    setFilters(prev => ({ ...prev, sort }));
    setCurrentPage(1);
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    setFilters(prev => ({ ...prev, priceMin: min, priceMax: max }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      categories: ['all'],
      priceMin: 0,
      priceMax: 300,
      sort: 'featured'
    });
    setCurrentPage(1);
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters(prev => ({ ...prev, search: searchQuery }));
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-bunyaat-background">
      {/* Breadcrumb */}
      <div className="w-full px-8 py-6">
        <nav className="text-sm text-bunyaat-dark">
          <Link href="/" className="hover:text-bunyaat-primary">Home</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-bunyaat-primary font-medium">Crochet Items</span>
        </nav>
      </div>

      {/* Search Section */}
      <div className="w-full px-8 mb-12">
        <form onSubmit={handleSearch} className="relative max-w-lg mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full px-4 py-4 text-4xl font-light text-bunyaat-dark bg-transparent border-none outline-none text-center placeholder-bunyaat-secondary"
          />
          <div className="absolute inset-x-0 bottom-0 h-px bg-bunyaat-secondary"></div>
        </form>
      </div>

      {/* Main Content */}
      <div className="w-full px-8 pb-12">
        <div className="flex gap-12">
          {/* Sidebar Filters */}
          <aside className="w-72 space-y-8">
            {/* Sort */}
            <div>
              <h3 className="text-sm font-bold text-bunyaat-primary mb-4 uppercase tracking-widest">SORT</h3>
              <select
                value={filters.sort}
                onChange={(e) => handleSortChange(e.target.value as ProductFilter['sort'])}
                className="w-full border-none bg-transparent text-sm text-bunyaat-dark focus:outline-none cursor-pointer font-medium"
              >
                <option value="featured">What's new</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
              <div className="h-px bg-bunyaat-secondary mt-3"></div>
            </div>

            {/* Filter */}
            <div>
              <h3 className="text-sm font-bold text-bunyaat-primary mb-4 uppercase tracking-widest">FILTER</h3>

              {/* Item Type */}
              <div className="mb-6">
                <button className="flex items-center justify-between w-full text-left text-sm text-bunyaat-dark py-3 font-medium hover:text-bunyaat-primary transition-colors">
                  <span>Item type</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="h-px bg-bunyaat-secondary"></div>
              </div>

              {/* Style */}
              <div className="mb-6">
                <button className="flex items-center justify-between w-full text-left text-sm text-gray-600 py-3 font-medium">
                  <span>Style</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="h-px bg-gray-300"></div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <button className="flex items-center justify-between w-full text-left text-sm text-gray-600 py-3 font-medium">
                  <span>Size</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="h-px bg-gray-300"></div>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <button className="flex items-center justify-between w-full text-left text-sm text-gray-600 py-3 font-medium">
                  <span>Brand</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="h-px bg-gray-300"></div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <button className="flex items-center justify-between w-full text-left text-sm text-gray-600 py-3 font-medium">
                  <span>Price range</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="h-px bg-gray-300"></div>
              </div>
            </div>

          </aside>

          {/* Products Grid */}
          <main className="flex-1 max-w-none">
            {loading ? (
              <div className="grid grid-cols-3 gap-10">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-10">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group cursor-pointer"
                  >
                    {/* Product Card */}
                    <div className="bunyaat-card">
                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden bg-bunyaat-light h-80 w-full">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          priority={index < 3}
                        />

                        {/* NEW Badge */}
                        {index < 3 && (
                          <div className="absolute top-6 right-6 bg-bunyaat-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                            NEW
                          </div>
                        )}

                        {/* Color Options */}
                        {product.colors && product.colors.length > 1 && (
                          <div className="absolute bottom-6 left-6 flex space-x-2">
                            {product.colors.slice(0, 3).map((color, colorIndex) => (
                              <div
                                key={colorIndex}
                                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                                style={{
                                  backgroundColor: color.toLowerCase() === 'natural' ? '#F5F5DC' :
                                                 color.toLowerCase() === 'cream' ? '#FFFDD0' :
                                                 color.toLowerCase() === 'brown' ? '#8B4513' :
                                                 color.toLowerCase() === 'yellow' ? '#FFD700' :
                                                 color.toLowerCase() === 'black' ? '#000000' :
                                                 color.toLowerCase() === 'white' ? '#FFFFFF' :
                                                 color.toLowerCase() === 'pink' ? '#FFC0CB' :
                                                 '#D1D5DB'
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="p-6">
                        <div className="mb-3">
                          <h3 className="font-bold text-lg text-bunyaat-primary mb-1">{product.name}</h3>
                          <p className="text-sm text-bunyaat-dark font-medium">{product.category}</p>
                        </div>

                        {/* Price and Add to Cart */}
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-bunyaat-primary">
                            ${product.price}
                          </span>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-bunyaat-primary text-white p-3 rounded-full hover:bg-bunyaat-accent hover:scale-110"
                          >
                            <ShoppingBag className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

          </main>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickView
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
    </div>
  );
}
