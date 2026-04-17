'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Container from '@/components/Container';
import ProductCard from '@/components/ProductCard';
import { products as staticProducts } from '@/data/products';
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react';
import { ProductCategory, Product } from '@/types/product';

type SortOrder = 'low-to-high' | 'high-to-low';

const ProductsPage: React.FC = () => {
  // State Management
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [priceLimit, setPriceLimit] = useState<number>(5000);
  const [sortOrder, setSortOrder] = useState<SortOrder>('low-to-high');
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load and merge user listings from localStorage (Approved items only)
    const saved = localStorage.getItem('rentokart_user_listings');
    const userListings: Product[] = saved 
      ? JSON.parse(saved).filter((item: any) => item.status === 'Approved' && !item.isBooked) 
      : [];

    setAllProducts([...staticProducts, ...userListings]);
    setIsLoading(false);
  }, []);

  const categories: (ProductCategory | 'all')[] = ['all', 'bed', 'chair', 'table', 'fridge', 'washing machine'];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    const result = allProducts.filter((p) => {
      const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const priceMatch = p.price <= priceLimit;
      return categoryMatch && priceMatch;
    });

    // Sorting Logic: Verified First, then Marketplace
    result.sort((a, b) => {
      // Primary Sort: Inventory Priority
      if (a.type === 'inventory' && b.type !== 'inventory') return -1;
      if (a.type !== 'inventory' && b.type === 'inventory') return 1;

      // Secondary Sort: Price
      return sortOrder === 'low-to-high' ? a.price - b.price : b.price - a.price;
    });

    return result;
  }, [allProducts, selectedCategory, priceLimit, sortOrder]);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar / Filters */}
          <aside className="w-full lg:w-72 space-y-10">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2 font-poppins">Catalog</h1>
              <p className="text-gray-500 font-roboto text-sm">Discover {allProducts.length} products verified for quality.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-8">
              {/* Category Filter */}
              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Categories</label>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold text-left transition-all capitalize border ${
                        selectedCategory === cat 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                          : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Max Price</label>
                  <span className="text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded text-sm">₹{priceLimit}</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="5000"
                  step={100}
                  value={priceLimit}
                  onChange={(e) => setPriceLimit(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                  <span>₹300</span>
                  <span>₹5,000+</span>
                </div>
              </div>

              {/* Sort Order */}
              <div className="space-y-4 pt-4 border-t border-gray-50">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Sort By</label>
                <select 
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="w-full bg-gray-50 border-none rounded-xl text-sm font-bold py-3 px-4 focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer"
                >
                  <option value="low-to-high">Price: Low to High</option>
                  <option value="high-to-low">Price: High to Low</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-grow">
            <div className="flex justify-between items-center mb-8">
              <p className="text-sm font-medium text-gray-500">
                {isLoading ? (
                  <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin text-blue-600" /> Refreshing marketplace...</span>
                ) : (
                  <>Showing <span className="text-gray-900 font-bold">{filteredProducts.length}</span> results</>
                )}
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center bg-gray-50 border border-dashed border-gray-300 rounded-[3rem] animate-in slide-in-from-bottom-8 duration-500 shadow-inner">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-100">
                   <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 font-poppins mb-2">No products found</h3>
                <p className="text-gray-500 max-w-sm mx-auto font-roboto leading-relaxed">
                   We couldn&apos;t find anything matching your exact criteria. Try removing some filters or expanding your budget range.
                </p>
                <button 
                   onClick={() => {
                     setSelectedCategory('all');
                     setPriceLimit(5000);
                   }}
                   className="mt-8 bg-gray-900 hover:bg-blue-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg shadow-gray-200"
                >
                   Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </Container>
    </div>
  );
};

export default ProductsPage;
