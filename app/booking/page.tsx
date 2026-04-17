'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Container from '@/components/Container';
import { useBooking, OrderData } from '@/context/BookingContext';
import { toast } from 'react-hot-toast';

interface FormData {
  name: string;
  phone: string;
  address: string;
  date: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  date?: string;
}

const BookingPage: React.FC = () => {
  const router = useRouter();
  const { activeBooking: booking, setLatestOrder } = useBooking();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    // Aesthetic simulated skeleton loading delay for premium UX
    const timer = setTimeout(() => setIsPageLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    address: '',
    date: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const DELIVERY_FEE = 500;

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
      isValid = false;
    }

    if (formData.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters long';
      isValid = false;
    }

    if (!formData.date) {
      newErrors.date = 'Please select a delivery date';
      isValid = false;
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate <= today) {
        newErrors.date = 'Delivery date must be in the future';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPending) return;

    if (validateForm()) {
      setIsPending(true);

      toast.success('Booking Confirmed!', { id: 'checkout-toast', duration: 3000 });

      // Sync Marketplace Booking Status to Supplier Dashboard
      if (booking?.productId?.startsWith('RK-L-')) {
        const saved = localStorage.getItem('rentokart_user_listings');
        if (saved) {
          const userListings: any[] = JSON.parse(saved);
          const updated = userListings.map(item => 
            item.id === booking.productId ? { ...item, isBooked: true } : item
          );
          localStorage.setItem('rentokart_user_listings', JSON.stringify(updated));
        }
      }

      setIsSuccess(true);
      
      const orderData: OrderData = {
        orderId: 'RK' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        productName: booking?.productName || 'Unknown Product',
        userName: formData.name,
        deliveryDate: formData.date,
        status: 'Confirmed'
      };
      
      setLatestOrder(orderData);
      setIsPending(false);
      
      setTimeout(() => {
        router.push('/confirmation');
      }, 1000);
    }
  };

  if (isPageLoading) {
    return (
      <div className="bg-gray-50 min-h-screen py-12 md:py-20 animate-pulse">
        <Container>
           <h1 className="h-10 bg-gray-200 rounded w-1/4 mb-10"></h1>
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-7 space-y-6">
                 <div className="h-64 bg-white rounded-3xl border border-gray-100"></div>
                 <div className="h-96 bg-white rounded-3xl border border-gray-100 mt-6"></div>
              </div>
              <div className="lg:col-span-5">
                 <div className="h-full min-h-[400px] bg-white rounded-3xl border border-gray-100"></div>
              </div>
           </div>
        </Container>
      </div>
    );
  }

  if (!booking && !isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <Container>
          <div className="bg-white p-12 rounded-[3rem] text-center max-w-lg mx-auto shadow-sm border border-gray-100">
            <div className="text-6xl mb-6 opacity-30">🛒</div>
            <h1 className="text-3xl font-bold text-gray-900 font-poppins mb-4">No Booking Found</h1>
            <p className="text-gray-500 font-roboto mb-8">You haven&apos;t selected any products to rent yet.</p>
            <Link 
              href="/products"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100 inline-block"
            >
              Browse Catalog
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <Container>
          <div className="bg-white p-12 rounded-[3rem] text-center max-w-lg mx-auto shadow-2xl border border-gray-100 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
               </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 font-poppins mb-4">Booking Confirmed!</h1>
            <p className="text-gray-500 font-roboto leading-relaxed">
              Thank you, {formData.name}. Your {booking?.productName} will be delivered on {new Date(formData.date).toLocaleDateString()}.
            </p>
            <p className="text-sm text-gray-400 mt-8">Redirecting to confirmation...</p>
          </div>
        </Container>
      </div>
    );
  }

  const totalRent = booking ? booking.monthlyPrice * booking.duration : 0;
  const grandTotal = booking ? totalRent + booking.totalDeposit + DELIVERY_FEE : 0;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <Container>
        <div className="mb-10">
          <h1 className="text-4xl font-black text-gray-900 font-poppins">Secure Checkout</h1>
          <p className="text-gray-500 mt-2 font-roboto flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0v4h8z" />
            </svg>
             Encrypted and secure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleConfirm} className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
              <h2 className="text-2xl font-bold text-gray-900 font-poppins border-b border-gray-50 pb-4">Delivery Details</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-gray-50 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100'} focus:outline-none focus:ring-4 transition-all`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs font-bold mt-2">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-gray-50 rounded-xl border ${errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100'} focus:outline-none focus:ring-4 transition-all`}
                    placeholder="9876543210"
                    maxLength={10}
                  />
                  {errors.phone && <p className="text-red-500 text-xs font-bold mt-2">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Delivery Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={3}
                    className={`w-full p-4 bg-gray-50 rounded-xl border ${errors.address ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100'} focus:outline-none focus:ring-4 transition-all resize-none`}
                    placeholder="Enter full flat number, building name, street, and landmark."
                  />
                  {errors.address && <p className="text-red-500 text-xs font-bold mt-2">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Preferred Delivery Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-gray-50 rounded-xl border ${errors.date ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100'} focus:outline-none focus:ring-4 transition-all`}
                    min={new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0]} // Tomorrow
                  />
                  {errors.date && <p className="text-red-500 text-xs font-bold mt-2">{errors.date}</p>}
                </div>
              </div>
            </form>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5">
            <div className="bg-gray-900 text-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl sticky top-24">
              <h2 className="text-2xl font-bold font-poppins border-b border-gray-800 pb-4 mb-6">Order Summary</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg leading-tight mb-1">{booking?.productName}</h3>
                    <p className="text-gray-400 text-sm">Duration: {booking?.duration} Months</p>
                  </div>
                </div>
                
                <div className="border-t border-gray-800 pt-6 space-y-4">
                  <div className="flex justify-between items-center text-gray-400">
                    <span className="text-sm">Total Rent (₹{booking?.monthlyPrice.toLocaleString()} × {booking?.duration})</span>
                    <span className="font-medium text-white">₹{totalRent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400">
                    <span className="text-sm">Security Deposit (Refundable)</span>
                    <span className="font-medium text-white">₹{booking?.totalDeposit.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400">
                    <span className="text-sm">Delivery & Installation</span>
                    <span className="font-medium text-white">₹{DELIVERY_FEE.toLocaleString()}</span>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-6 flex justify-between items-baseline">
                  <span className="text-lg font-bold">Total Payable</span>
                  <span className="text-4xl font-black text-blue-500 font-poppins">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={handleConfirm}
                disabled={isPending}
                className={`w-full text-white font-black text-lg py-5 rounded-2xl transition-all shadow-lg hover:-translate-y-1 ${
                  isPending ? 'bg-blue-400 cursor-progress shadow-blue-200' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900'
                }`}
              >
                {isPending ? 'Processing...' : 'Confirm Booking'}
              </button>
              
              <p className="text-center text-xs text-gray-500 mt-6">
                By confirming, you agree to our <span className="underline cursor-pointer hover:text-white">Terms of Rental</span>.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default BookingPage;
