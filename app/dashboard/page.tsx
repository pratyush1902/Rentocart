'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/Container';
import { toast } from 'react-hot-toast';
import { 
  Plus, 
  LayoutDashboard, 
  TrendingUp, 
  Package, 
  Clock, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface Listing {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'Pending' | 'Approved';
  isBooked?: boolean;
  image: string | null;
  date: string;
}

const SupplierDashboard = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load from localStorage
    const savedListings = localStorage.getItem('rentokart_user_listings');
    if (savedListings) {
      setListings(JSON.parse(savedListings));
    }
    setIsLoading(false);
  }, []);

  const handleToggleStatus = (id: string) => {
    const updatedListings = listings.map(item => {
      if (item.id === id) {
        const newStatus = item.status === 'Pending' ? 'Approved' : 'Pending';
        toast.success(`Success! Item ${newStatus === 'Approved' ? 'approved and is now Live' : 'moved to review'}.`, {
          icon: newStatus === 'Approved' ? '🚀' : '⏳',
          style: { borderRadius: '14px', background: '#065f46', color: '#fff' }
        });
        return { ...item, status: newStatus as 'Pending' | 'Approved' };
      }
      return item;
    });

    setListings(updatedListings);
    localStorage.setItem('rentokart_user_listings', JSON.stringify(updatedListings));
  };

  const handleToggleBooking = (id: string) => {
    const updatedListings = listings.map(item => {
      if (item.id === id) {
        const newStatus = !item.isBooked;
        toast.success(`Success! Item ${newStatus ? 'marked as Rented' : 'made Available'}.`, {
          icon: newStatus ? '💰' : '🔓',
          style: { borderRadius: '14px', background: '#065f46', color: '#fff' }
        });
        return { ...item, isBooked: newStatus };
      }
      return item;
    });

    setListings(updatedListings);
    localStorage.setItem('rentokart_user_listings', JSON.stringify(updatedListings));
  };

  const stats = [
    { 
      label: 'Total Earnings', 
      value: `₹${listings.filter(l => l.isBooked).length * 500}`, 
      icon: TrendingUp, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50' 
    },
    { 
      label: 'Active Items', 
      value: listings.filter(l => l.status === 'Approved' && !l.isBooked).length.toString(), 
      icon: Package, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50' 
    },
    { 
      label: 'Pending Approval', 
      value: listings.filter(l => l.status === 'Pending').length.toString(), 
      icon: Clock, 
      color: 'text-amber-600', 
      bg: 'bg-amber-50' 
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900 font-poppins flex items-center gap-4">
              <LayoutDashboard className="w-10 h-10 text-emerald-600" />
              Supplier Dashboard
            </h1>
            <p className="text-gray-500 font-roboto mt-2">Manage your inventory and track your rental earnings.</p>
          </div>
          
          <Link 
            href="/list-item" 
            className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 group"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            Add New Item
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:shadow-md transition-shadow">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-gray-900 font-poppins">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Listings Section */}
        <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-10 py-8 border-b border-gray-50 flex items-center justify-between">
            <h2 className="text-2xl font-bold font-poppins text-gray-900">My Listings</h2>
            <div className="flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
               <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">Live Tracking</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            {listings.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-50">
                    <th className="px-10 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Item Details</th>
                    <th className="px-10 py-6 text-xs font-black uppercase tracking-widest text-gray-400 text-center">Status</th>
                    <th className="px-10 py-6 text-xs font-black uppercase tracking-widest text-gray-400 text-center">Monthly Payout</th>
                    <th className="px-10 py-6 text-xs font-black uppercase tracking-widest text-gray-400 text-center">Total Paid</th>
                    <th className="px-10 py-6 text-right text-xs font-black uppercase tracking-widest text-gray-400">Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {listings.map((item) => (
                    <tr key={item.id} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-gray-100 overflow-hidden relative border border-gray-100 shadow-inner">
                            {item.image ? (
                              <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300">
                                <Package className="w-8 h-8" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-extrabold text-gray-900 font-poppins">{item.name}</p>
                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Ref: {item.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8 text-center border-x border-gray-50/50">
                        <div className="flex flex-col items-center gap-2">
                           <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest w-max border transition-all ${
                             item.isBooked
                               ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-50'
                               : item.status === 'Approved' 
                                 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                                 : 'bg-amber-50 text-amber-700 border-amber-100'
                           }`}>
                             {item.isBooked ? 'Rented Out' : item.status}
                           </span>
                           {item.isBooked && (
                              <span className="text-[10px] font-bold text-indigo-500 flex items-center gap-1.5">
                                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
                                 Active Income
                              </span>
                           )}
                        </div>
                      </td>
                      <td className="px-10 py-8 text-center">
                        <p className={`text-sm font-black font-poppins transition-colors ${item.isBooked ? 'text-emerald-600' : 'text-gray-300'}`}>
                          {item.isBooked ? '₹500.00' : '₹0.00'}
                        </p>
                      </td>
                      <td className="px-10 py-8 text-center border-x border-gray-50/50">
                         <p className={`text-sm font-black font-poppins transition-colors ${item.isBooked ? 'text-emerald-600' : 'text-gray-300'}`}>
                           {item.isBooked ? '₹500.00' : '₹0.00'}
                         </p>
                      </td>
                      <td className="px-10 py-8 text-right">
                        <div className="flex items-center gap-3 justify-end">
                           {item.status === 'Approved' && (
                             <button 
                               onClick={() => handleToggleBooking(item.id)}
                               className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                                 item.isBooked
                                   ? 'bg-white text-indigo-600 border-indigo-100 hover:bg-indigo-50'
                                   : 'bg-indigo-600 text-white border-indigo-400 hover:bg-indigo-700 shadow-lg shadow-indigo-100'
                               }`}
                             >
                                {item.isBooked ? 'Set Available' : 'Simulate Rent'}
                             </button>
                           )}

                           {item.status === 'Pending' ? (
                             <button 
                               onClick={() => handleToggleStatus(item.id)}
                               className="bg-emerald-600 text-white font-black px-4 py-2.5 rounded-xl hover:bg-emerald-500 transition-all text-[10px] uppercase flex items-center gap-2 shadow-sm"
                             >
                                <CheckCircle className="w-3.5 h-3.5" />
                                Approve
                             </button>
                           ) : (
                             <button 
                               onClick={() => handleToggleStatus(item.id)}
                               className="bg-gray-100 text-gray-500 font-black px-4 py-2.5 rounded-xl hover:bg-gray-200 transition-all text-[10px] uppercase flex items-center gap-2"
                             >
                                <Clock className="w-3.5 h-3.5" />
                                Review
                             </button>
                           )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="py-24 text-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 font-poppins mb-2">No listings yet</h3>
                <p className="text-gray-500 max-w-xs mx-auto font-roboto mb-10">
                  Start listing your unused items today and turn them into a passive income stream.
                </p>
                <Link 
                  href="/list-item" 
                  className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-gray-100 inline-flex items-center gap-3"
                >
                  <Plus className="w-6 h-6" />
                  List Your First Item
                </Link>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SupplierDashboard;
