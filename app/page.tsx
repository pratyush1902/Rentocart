import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/Container';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Home() {
  // Featured products: Pick one from each major category
  const featuredProducts = [
    products.find(p => p.id === 'bed-001'),
    products.find(p => p.id === 'table-003'),
    products.find(p => p.id === 'chair-004'),
    products.find(p => p.id === 'fridge-001'),
    products.find(p => p.id === 'wm-001'),
    products.find(p => p.id === 'fridge-004'),
  ].filter(Boolean);

  const categories = [
    { name: 'Bed', icon: '🛏️', href: '/products/bed' },
    { name: 'Table', icon: '🪑', href: '/products/table' },
    { name: 'Chair', icon: '💺', href: '/products/chair' },
    { name: 'Fridge', icon: '❄️', href: '/products/fridge' },
    { name: 'Washing Machine', icon: '🧺', href: '/products/washing-machine' },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-gray-50 rounded-3xl mt-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1920"
            alt="Hero background"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            priority
          />
        </div>
        <Container className="relative z-10">
          <div className="max-w-3xl animate-in fade-in slide-in-from-left-8 duration-1000">
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 font-poppins leading-tight">
              Set up your room without <span className="text-blue-600">buying anything</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-xl font-roboto leading-relaxed">
              Why buy when you can rent premium furniture and appliances at a fraction of the cost? 
              Starting from just ₹300/mo.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                href="/products"
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-200 text-center"
              >
                Browse All Products
              </Link>
              <button className="bg-white text-gray-900 border border-gray-200 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all text-center">
                Check Offers
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Categories Grid */}
      <section>
        <Container>
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 font-poppins mb-2">Shop by Category</h2>
              <p className="text-gray-500 font-roboto">Find exactly what you need for your space.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat) => (
              <Link 
                key={cat.name} 
                href={cat.href}
                className="group p-8 bg-white border border-gray-100 rounded-3xl hover:border-blue-600 transition-all duration-300 hover:shadow-lg text-center"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg font-poppins">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-20 rounded-[4rem]">
        <Container>
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 font-poppins mb-2">Featured Products</h2>
              <p className="text-gray-500 font-roboto">Most requested items this season.</p>
            </div>
            <Link href="/products" className="text-blue-600 font-bold hover:underline">
              View all products →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((p) => (
              p && <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Earn CTA Section */}
      <section>
        <Container>
          <div className="bg-emerald-50 border border-emerald-100 p-12 md:p-16 rounded-[4rem] text-center max-w-5xl mx-auto shadow-sm relative overflow-hidden group">
             {/* Background graphics */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 opacity-20 blur-[80px] -mr-32 -mt-32 transition-transform group-hover:scale-150"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-300 opacity-20 blur-[80px] -ml-32 -mb-32"></div>
             
             <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                   <span className="text-4xl">🪴</span>
                </div>
                <h2 className="text-4xl font-black text-gray-900 font-poppins mb-4">
                  Have unused furniture? <span className="text-emerald-600">Earn from it.</span>
                </h2>
                <p className="text-gray-600 font-roboto text-lg max-w-xl mb-10 leading-relaxed text-center mx-auto">
                  Turn your idle inventory or pre-loved furniture into a passive income stream. List your items securely on the Rentokart Community Marketplace today.
                </p>
                <Link
                  href="/list-item"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-emerald-200 hover:-translate-y-1 hover:shadow-emerald-300"
                >
                  List Now
                </Link>
             </div>
          </div>
        </Container>
      </section>

      {/* How it Works */}
      <section>
        <Container>
          <div className="bg-gray-900 text-white p-16 rounded-[4rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 opacity-20 blur-[100px] -mr-48 -mt-48"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold font-poppins mb-16 text-center">How it works</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                {[
                  { step: "01", title: "Select", desc: "Browse our large inventory and choose what you love." },
                  { step: "02", title: "Book", desc: "Select your rent duration and complete a quick verification." },
                  { step: "03", title: "Delivered", desc: "Get it delivered and installed within 48 hours." },
                ].map((item, i) => (
                  <div key={i} className="text-center md:text-left">
                    <span className="text-6xl font-black text-white/10 font-poppins mb-4 block leading-none">
                      {item.step}
                    </span>
                    <h3 className="text-2xl font-bold mb-4 font-poppins">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed font-roboto">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
