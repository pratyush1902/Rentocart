'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/Container';
import { products } from '@/data/products';
import { Product } from '@/types/product';
import { useBooking } from '@/context/BookingContext';
import { toast } from 'react-hot-toast';
import { 
  ShieldCheck, 
  User, 
  MapPin, 
  CheckCircle2
} from 'lucide-react';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const router = useRouter();
  const { setActiveBooking } = useBooking();
  const [product, setProduct] = useState<Product | null>(null);
  const [duration, setDuration] = useState<number>(3); // Default 3 months
  const [isBooked, setIsBooked] = useState(false);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    const productId = Array.isArray(id) ? id[0] : id;
    if (!productId) return;

    // Source 1: Static Inventory
    const foundProduct = products.find((p) => p.id === productId);
    if (foundProduct) {
      setProduct(foundProduct as any);
      return;
    } 

    // Source 2: Marketplace Listings (localStorage)
    const saved = localStorage.getItem('rentokart_user_listings');
    if (saved) {
      const userListings: any[] = JSON.parse(saved);
      const foundMarketItem = userListings.find(item => item.id === productId);
      if (foundMarketItem) {
        setProduct(foundMarketItem);
        return;
      }
    }

    router.push('/products');
  }, [id, router]);

  const handleBookNow = async () => {
    if (!product || isPending) return;
    setIsPending(true);

    // Simulate Network Latency
    await new Promise(resolve => setTimeout(resolve, 2000));

    const bookingData = {
      productId: product.id,
      productName: product.name,
      duration: duration,
      monthlyPrice: product.price,
      totalDeposit: product.deposit,
      timestamp: new Date().toISOString(),
    };

    setActiveBooking(bookingData);
    setIsPending(false);
    setIsBooked(true);
    toast.success('Successfully added to Secure Checkout!', {
       icon: '✅',
       style: { borderRadius: '14px', background: '#333', color: '#fff' }
    });
    
    setTimeout(() => {
        setIsBooked(false);
        router.push('/booking');
    }, 1500);
  };

  if (!product) {
    return (
      <div className="bg-gray-50 min-h-screen py-12 md:py-20 animate-pulse">
        <Container>
           <div className="h-6 bg-gray-200 rounded w-1/4 mb-8"></div>
           <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div className="aspect-square bg-gray-100 rounded-[2.5rem]"></div>
              <div className="space-y-6 pt-4">
                 <div className="h-12 bg-gray-100 rounded-xl w-3/4"></div>
                 <div className="h-24 bg-gray-100 rounded-xl w-full"></div>
                 <div className="h-10 bg-gray-100 rounded-xl w-1/3 mt-10"></div>
                 <div className="h-16 bg-gray-100 rounded-3xl w-full mt-10"></div>
              </div>
           </div>
        </Container>
      </div>
    );
  }

  const isVerified = product.type === 'inventory';
  // @ts-ignore
  const supplierName = product.supplierName || 'Verified Supplier';
  // @ts-ignore
  const supplierCity = product.city || 'Local Location';
  // @ts-ignore
  const itemCondition = product.condition || 'Good';

  return (
    <div className="bg-gray-50 min-h-screen py-12 md:py-20">
      <Container>
        {/* Breadcrumbs */}
        <nav className="flex mb-8 text-sm font-medium text-gray-400">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-blue-600">Catalog</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Product Visuals */}
            <div className="space-y-6">
              <div className="relative aspect-square w-full rounded-[2.5rem] overflow-hidden bg-gray-100 shadow-inner">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute top-6 left-6">
                  <span 
                    className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-md border ${
                      isVerified 
                        ? 'bg-blue-600/90 text-white border-blue-400' 
                        : 'bg-emerald-500/90 text-white border-emerald-300'
                    } shadow-lg shadow-black/10`}
                  >
                    {isVerified ? 'Verified' : 'Community'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                 <div className="aspect-square bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden relative opacity-50 contrast-75">
                    <Image src={product.image} alt="Thumbnail" fill sizes="33vw" className="object-cover" />
                 </div>
                 <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 font-bold border border-dashed border-gray-200">
                    +2
                 </div>
              </div>
            </div>

            {/* Right: Product Info & Actions */}
            <div className="flex flex-col">
              <div className="flex-grow space-y-8">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                      isVerified 
                        ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-100' 
                        : 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-100'
                    }`}>
                      {isVerified ? (
                        <span className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5" /> Verified Inventory</span>
                      ) : (
                        <span className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> Owned by local supplier</span>
                      )}
                    </span>
                    
                    {!isVerified && (
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Condition: {itemCondition}
                      </span>
                    )}
                  </div>

                  <h1 className="text-4xl md:text-5xl font-black text-gray-900 font-poppins leading-tight">
                    {product.name}
                  </h1>
                  <p className="text-lg text-gray-500 font-roboto leading-relaxed max-w-lg">
                    {product.description}
                  </p>

                  {!isVerified && supplierName && (
                    <div className="p-6 bg-emerald-50/30 rounded-[2.5rem] border border-emerald-100 mt-6">
                      <div className="flex items-center gap-5">
                         <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-emerald-50 text-xl font-bold">
                            🏡
                         </div>
                         <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-1">Local Supplier</p>
                            <p className="font-extrabold text-gray-900 text-lg">{supplierName}</p>
                            <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] mt-1.5 uppercase">
                               <MapPin className="w-3.5 h-3.5" />
                               {supplierCity}
                            </div>
                         </div>
                         <div className="ml-auto">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                               <ShieldCheck className="w-5 h-5 text-emerald-600" />
                            </div>
                         </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-12 py-8 border-y border-gray-50">
                  <div className="space-y-1">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Monthly Rent</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-medium text-blue-600">₹</span>
                      <span className="text-4xl font-black text-blue-600 font-poppins">
                        {product.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Security Deposit</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs font-medium text-gray-900">₹</span>
                      <span className="text-2xl font-bold text-gray-900 font-poppins">
                        {product.deposit.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interaction Section */}
                <div className="space-y-6 pt-4">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-900 uppercase tracking-wider">Rental Duration</label>
                    <div className="grid grid-cols-3 gap-3">
                       {[1, 3, 6].map((m) => (
                         <button
                           key={m}
                           onClick={() => setDuration(m)}
                           className={`py-4 rounded-2xl font-bold text-sm transition-all border-2 ${
                             duration === m 
                               ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-100 scale-105' 
                               : 'bg-white text-gray-600 border-gray-100 hover:border-gray-300'
                           }`}
                         >
                           {m} {m === 1 ? 'Month' : 'Months'}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div className="pt-8">
                    <button 
                      onClick={handleBookNow}
                      disabled={isBooked || isPending}
                      className={`w-full py-6 rounded-3xl font-black text-xl transition-all shadow-2xl relative overflow-hidden group ${
                        isBooked 
                          ? 'bg-emerald-500 text-white cursor-default' 
                          : isPending
                          ? 'bg-blue-400 text-white cursor-progress shadow-blue-200'
                          : 'bg-gray-900 text-white hover:bg-blue-600 shadow-gray-200 hover:shadow-blue-200'
                      }`}
                    >
                      <span className={`flex justify-center items-center gap-3 transition-transform duration-500 ${isBooked || isPending ? 'translate-y-10' : ''}`}>
                         Book Now
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                         </svg>
                      </span>
                      {isPending && (
                        <span className="absolute inset-0 flex items-center justify-center animate-in slide-in-from-bottom-full duration-500">
                           <div className="w-6 h-6 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                           <span className="ml-3">Securing Item...</span>
                        </span>
                      )}
                      {isBooked && (
                        <span className="absolute inset-0 flex items-center justify-center animate-in slide-in-from-bottom-full duration-500">
                           Selected Successfully!
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3">
                   <div className="bg-white p-2 rounded-lg shadow-sm">
                      🛡️
                   </div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-tighter">
                      Deposit Protection Verified
                   </p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-white p-2 rounded-lg shadow-sm">
                      🚚
                   </div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-tighter">
                      48 Hr Delivery Guaranteed
                   </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ProductDetailPage;
