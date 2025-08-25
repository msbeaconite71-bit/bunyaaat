'use client';

import { useState, useEffect, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Search, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types/product';
import { ProductService } from '@/services/productService';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('bunyaat-recent-searches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const searchProducts = async () => {
      if (query.trim().length < 2) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        const searchResult = await ProductService.searchProducts(
          { search: query },
          1,
          6
        );
        setResults(searchResult.products);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchProducts, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      // Add to recent searches
      const updated = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('bunyaat-recent-searches', JSON.stringify(updated));
      
      // Navigate to shop with search
      onClose();
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('bunyaat-recent-searches');
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-25 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto p-4 sm:p-6 md:p-20">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="mx-auto max-w-2xl transform divide-y divide-gray-100 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition-all">
              {/* Search Input */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  className="h-12 w-full border-0 bg-transparent pl-11 pr-4 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query.trim()) {
                      handleSearch(query);
                    }
                  }}
                />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Search Results */}
              {query.trim().length >= 2 && (
                <div className="max-h-96 overflow-y-auto py-4">
                  {loading ? (
                    <div className="px-6 py-14 text-center text-sm sm:px-14">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                      <p className="mt-4 font-semibold text-gray-900">Searching...</p>
                    </div>
                  ) : results.length > 0 ? (
                    <div className="space-y-2">
                      <AnimatePresence>
                        {results.map((product, index) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                          >
                            <Link
                              href={`/product/${product.id}`}
                              onClick={onClose}
                              className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors"
                            >
                              <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="ml-4 flex-1">
                                <p className="text-sm font-medium text-gray-900">
                                  {product.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                  ${product.price}
                                </p>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      
                      {results.length === 6 && (
                        <div className="px-6 py-4 border-t">
                          <button
                            onClick={() => handleSearch(query)}
                            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            View all results for &quot;{query}&quot; →
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="px-6 py-14 text-center text-sm sm:px-14">
                      <Search className="mx-auto h-6 w-6 text-gray-400" />
                      <p className="mt-4 font-semibold text-gray-900">No products found</p>
                      <p className="mt-2 text-gray-500">
                        Try searching for something else.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Recent Searches */}
              {query.trim().length < 2 && recentSearches.length > 0 && (
                <div className="py-4">
                  <div className="flex items-center justify-between px-6 pb-2">
                    <h3 className="text-sm font-medium text-gray-900">Recent searches</h3>
                    <button
                      onClick={clearRecentSearches}
                      className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(search)}
                        className="flex w-full items-center px-6 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Search className="h-4 w-4 text-gray-400 mr-3" />
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {query.trim().length < 2 && recentSearches.length === 0 && (
                <div className="px-6 py-14 text-center text-sm sm:px-14">
                  <Search className="mx-auto h-6 w-6 text-gray-400" />
                  <p className="mt-4 font-semibold text-gray-900">Search our collection</p>
                  <p className="mt-2 text-gray-500">
                    Find the perfect handcrafted piece for you.
                  </p>
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
