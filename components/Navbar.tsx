'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Container from './Container';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-md py-2' 
          : 'bg-white py-4'
      }`}
    >
      <Container>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900 font-poppins">
              Rento<span className="text-blue-600">Kart</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors duration-200">
              Home
            </Link>
            <Link href="/products" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors duration-200">
              Products
            </Link>
            <Link href="/list-item" className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors duration-200 flex items-center gap-1">
              Earn from your furniture
              <svg className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </Link>
            
            <div className="h-6 w-px bg-gray-200 mx-4"></div>
            
            <button className="text-sm font-semibold text-gray-900 bg-gray-100 hover:bg-gray-200 px-6 py-2.5 rounded-full transition-all duration-200">
              Log in
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl animate-in slide-in-from-top-4 duration-300 z-40">
            <div className="px-4 py-8 space-y-6 flex flex-col items-center">
              <Link 
                href="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-semibold text-gray-900 hover:text-blue-600 w-full text-center"
              >
                Home
              </Link>
              <Link 
                href="/products" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-semibold text-gray-900 hover:text-blue-600 w-full text-center"
              >
                Products
              </Link>
              <Link 
                href="/list-item" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-bold text-emerald-600 hover:text-emerald-700 w-full text-center flex items-center justify-center gap-2"
              >
                Earn from your furniture
              </Link>
              <div className="w-full pt-4 border-t border-gray-100">
                <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 active:scale-95 transition-transform">
                  Log in
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
};

export default Navbar;
