'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isVerified = product.type === 'inventory';

  return (
    <Link href={`/products/${product.id}`} className="block group animate-in zoom-in-95 duration-500 fill-mode-both">
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
        <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden bg-gray-50 flex items-center justify-center">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-5 left-5 flex flex-col gap-2">
            <span 
              className={`w-max px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border ${
                isVerified 
                  ? 'bg-blue-600/90 text-white border-blue-400' 
                  : 'bg-emerald-500/90 text-white border-emerald-300'
              } shadow-lg shadow-black/10`}
            >
              {isVerified ? 'Verified' : 'Community'}
            </span>
            {parseInt(product.id.replace(/\D/g, '') || '0') % 3 === 0 && (
               <span className="w-max px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-600 text-white shadow-lg animate-pulse">
                 🔥 Only {parseInt(product.id.replace(/\D/g, '') || '0') % 3 + 2} left
               </span>
            )}
          </div>

          {/* Quick View Overlay (Hover only) */}
          <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/60 to-transparent">
             <span className="text-white font-bold text-sm flex items-center justify-center gap-2">
                View Details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
             </span>
          </div>
        </div>
        
        <div className="p-8">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-gray-900 line-clamp-1 font-poppins transition-colors group-hover:text-blue-600">
              {product.name}
            </h3>
          </div>
          
          <p className="text-gray-500 line-clamp-2 mb-6 font-roboto leading-relaxed text-sm h-10">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <div className="space-y-1">
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-medium text-gray-400">₹</span>
                <span className="text-3xl font-black text-blue-600 font-poppins">
                  {product.price.toLocaleString()}
                </span>
                <span className="text-sm font-medium text-gray-400 lowercase">/mo</span>
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Deposit: ₹{product.deposit.toLocaleString()}
              </p>
            </div>
            
            <div className="bg-gray-50 text-gray-900 h-14 w-14 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-inner">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
               </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
