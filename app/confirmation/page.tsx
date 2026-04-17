'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Container from '@/components/Container';
import { useBooking } from '@/context/BookingContext';

const ConfirmationPage: React.FC = () => {
  const { latestOrder: order } = useBooking();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Small delay to allow context to hydrate safely
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 md:py-24 flex justify-center animate-pulse">
        <Container>
          <div className="max-w-2xl mx-auto bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mb-8"></div>
            <div className="h-10 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-2/3 mb-10"></div>
            <div className="w-full bg-gray-50 rounded-3xl p-8 mb-10 border border-gray-100 h-48"></div>
            <div className="h-16 bg-gray-200 rounded-2xl w-48"></div>
          </div>
        </Container>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12">
         <div className="text-6xl mb-6 opacity-30">🔍</div>
         <h1 className="text-3xl font-bold text-gray-900 font-poppins mb-4">No recent order found</h1>
         <Link 
            href="/products"
            className="text-blue-600 font-bold border-b-2 border-blue-600 hover:border-blue-400 transition-all mt-4"
         >
            Back to Catalog
         </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 md:py-24">
      <Container>
        <div className="max-w-2xl mx-auto bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col items-center text-center animate-in zoom-in-95 duration-500 fade-in">
          
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 relative">
            <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-75"></div>
            <svg className="w-12 h-12 text-green-600 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl font-black text-gray-900 font-poppins mb-4">Order Confirmed!</h1>
          <p className="text-lg text-gray-500 font-roboto mb-10">
            Thank you for choosing Rentokart, <span className="font-bold text-gray-900">{order.userName}</span>.
          </p>

          <div className="w-full bg-gray-50 rounded-3xl p-8 mb-10 border border-gray-100 text-left">
             <div className="grid grid-cols-2 gap-y-6">
                <div>
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Order ID</p>
                   <p className="font-bold text-gray-900 font-poppins">#{order.orderId}</p>
                </div>
                <div>
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Status</p>
                   <p className="font-bold text-emerald-600 flex items-center gap-1.5 bg-emerald-50 w-max px-2 py-0.5 rounded uppercase tracking-wider text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {order.status}
                   </p>
                </div>
                <div className="col-span-2 border-t border-gray-200 pt-6">
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Product</p>
                   <p className="font-bold text-gray-900 text-lg">{order.productName}</p>
                </div>
                <div className="col-span-2">
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Expected Delivery</p>
                   <p className="font-bold text-blue-600">{new Date(order.deliveryDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
             </div>
          </div>

          <Link href="/">
             <button className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all hover:scale-105 shadow-xl shadow-gray-200 flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
             </button>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default ConfirmationPage;
