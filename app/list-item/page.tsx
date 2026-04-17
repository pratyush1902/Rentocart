'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/Container';
import { toast } from 'react-hot-toast';
import { ProductCategory } from '@/types/product';
import { 
  User, 
  Phone, 
  MapPin, 
  Package, 
  Info, 
  IndianRupee, 
  Image as ImageIcon, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Camera,
  ShoppingBag
} from 'lucide-react';

type Condition = 'New' | 'Good' | 'Used';

interface ListingFormData {
  fullName: string;
  phoneNumber: string;
  city: string;
  itemName: string;
  category: ProductCategory | '';
  condition: Condition;
  description: string;
  monthlyRent: string;
  securityDeposit: string;
  image: File | null;
}

const ListItemPage = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [formData, setFormData] = useState<ListingFormData>({
    fullName: '',
    phoneNumber: '',
    city: '',
    itemName: '',
    category: '',
    condition: 'Good',
    description: '',
    monthlyRent: '',
    securityDeposit: '',
    image: null,
  });

  const categories: { label: string; value: ProductCategory; icon: string }[] = [
    { label: 'Bed', value: 'bed', icon: '🛏️' },
    { label: 'Chair', value: 'chair', icon: '💺' },
    { label: 'Table', value: 'table', icon: '🪑' },
    { label: 'Fridge', value: 'fridge', icon: '❄️' },
    { label: 'Washing Machine', value: 'washing machine', icon: '🧺' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const validateStep = () => {
    switch (step) {
      case 1:
        return formData.fullName && formData.phoneNumber.length === 10 && formData.city;
      case 2:
        return formData.itemName && formData.category && formData.description.length >= 10;
      case 3:
        return formData.monthlyRent && formData.securityDeposit;
      case 4:
        return formData.image !== null;
      default:
        return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Persist to localStorage for Dashboard simulation
    const newListing = {
      id: 'RK-L-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
      name: formData.itemName,
      category: formData.category,
      price: Number(formData.monthlyRent),
      deposit: Number(formData.securityDeposit),
      type: 'marketplace', // Key for Community badge
      status: 'Pending',
      image: imagePreview, // Save the data URL for preview
      description: formData.description,
      condition: formData.condition,
      supplierName: formData.fullName,
      city: formData.city,
      date: new Date().toLocaleDateString()
    };

    const existingListings = JSON.parse(localStorage.getItem('rentokart_user_listings') || '[]');
    localStorage.setItem('rentokart_user_listings', JSON.stringify([...existingListings, newListing]));

    setIsSubmitting(false);
    setIsSuccess(true);
    toast.success('Listing created successfully!', {
      icon: '🚀',
      style: { borderRadius: '14px', background: '#065f46', color: '#fff' }
    });
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-12">
        <Container>
          <div className="max-w-2xl mx-auto bg-white rounded-[3rem] p-12 shadow-2xl border border-emerald-100 flex flex-col items-center text-center animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-8 relative">
              <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-25"></div>
              <CheckCircle2 className="w-12 h-12 text-emerald-600 relative z-10" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 font-poppins mb-4">You&apos;re all set!</h1>
            <p className="text-lg text-gray-500 font-roboto mb-10 max-w-md">
              Your listing <span className="font-bold text-gray-900">#{formData.itemName}</span> has been submitted for review. You&apos;ll start receiving rental requests soon!
            </p>
            
            <div className="w-full bg-emerald-50 rounded-3xl p-8 mb-10 border border-emerald-100 text-left">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600/60 mb-1">Status</p>
                  <p className="font-bold text-emerald-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Under Review
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600/60 mb-1">Estimated Earnings</p>
                  <p className="font-bold text-gray-900">₹{formData.monthlyRent}/mo</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <Link href="/" className="flex-1 bg-gray-900 text-white px-8 py-5 rounded-2xl font-bold hover:bg-black transition-all text-center">
                Return Home
              </Link>
              <Link href="/products" className="flex-1 bg-emerald-600 text-white px-8 py-5 rounded-2xl font-bold hover:bg-emerald-700 transition-all text-center shadow-lg shadow-emerald-100">
                Browse Marketplace
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-20">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 font-poppins mb-4">
              List Your <span className="text-emerald-600">Inventory</span>
            </h1>
            <p className="text-gray-500 font-roboto max-w-lg mx-auto">
              Follow these simple steps to start earning passive income from your unused furniture.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="mb-16 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            <div 
              className="absolute top-1/2 left-0 h-0.5 bg-emerald-500 -translate-y-1/2 z-0 transition-all duration-500 ease-in-out" 
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
            
            <div className="relative z-10 flex justify-between">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 border-2 ${
                    s <= step ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-white border-gray-200 text-gray-400'
                  }`}>
                    {s < step ? <CheckCircle2 className="w-6 h-6" /> : s}
                  </div>
                  <span className={`text-[10px] uppercase font-black tracking-widest mt-3 ${s <= step ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {s === 1 ? 'Basic' : s === 2 ? 'Details' : s === 3 ? 'Pricing' : 'Media'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-[3.5rem] shadow-sm border border-gray-100 overflow-hidden min-h-[500px] flex flex-col">
            <form onSubmit={handleSubmit} className="flex-grow p-8 md:p-14">
              
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-emerald-50 rounded-2xl">
                      <User className="text-emerald-600 w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-poppins">Basic Information</h2>
                      <p className="text-sm text-gray-400">Tell us who you are and where you&apos;re located.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all font-medium"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                        <input
                          type="tel"
                          name="phoneNumber"
                          required
                          maxLength={10}
                          value={formData.phoneNumber}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all font-medium"
                          placeholder="9876543210"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Current City</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                        <select
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all font-medium appearance-none"
                        >
                          <option value="">Select your city</option>
                          <option value="Mumbai">Mumbai</option>
                          <option value="Delhi">Delhi</option>
                          <option value="Bangalore">Bangalore</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Pune">Pune</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Product Details */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-emerald-50 rounded-2xl">
                      <Package className="text-emerald-600 w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-poppins">Product Specs</h2>
                      <p className="text-sm text-gray-400">Specify details about the item you want to rent out.</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Item Name</label>
                      <input
                        type="text"
                        name="itemName"
                        required
                        value={formData.itemName}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all font-medium"
                        placeholder="Premium Recliner Sofa"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Category</label>
                        <select
                          name="category"
                          required
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all font-medium appearance-none"
                        >
                          <option value="">Select Category</option>
                          {categories.map(cat => (
                            <option key={cat.value} value={cat.value}>{cat.icon} {cat.label}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Current Condition</label>
                        <div className="flex gap-4 p-1 bg-gray-50 rounded-2xl">
                          {(['New', 'Good', 'Used'] as Condition[]).map((cond) => (
                            <button
                              key={cond}
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, condition: cond }))}
                              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                                formData.condition === cond 
                                  ? 'bg-white text-emerald-600 shadow-sm' 
                                  : 'text-gray-400 hover:text-gray-600'
                              }`}
                            >
                              {cond}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Description (Min 10 chars)</label>
                      <textarea
                        name="description"
                        required
                        rows={4}
                        value={formData.description}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all font-medium resize-none"
                        placeholder="Tell us more about the material, usage, and special features..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Pricing */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-emerald-50 rounded-2xl">
                      <IndianRupee className="text-emerald-600 w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-poppins">Pricing</h2>
                      <p className="text-sm text-gray-400">How much do you want to earn per month?</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Expected Rent /mo</label>
                        <div className="relative">
                          <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-emerald-600">₹</span>
                          <input
                            type="number"
                            name="monthlyRent"
                            required
                            value={formData.monthlyRent}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl text-2xl font-black text-gray-900 focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all"
                            placeholder="0"
                          />
                        </div>
                      </div>
                      
                      <div className="p-6 bg-emerald-50/50 rounded-[2rem] border border-emerald-50 space-y-3">
                        <div className="flex items-start gap-3">
                          <Info className="w-4 h-4 text-emerald-600 mt-1" />
                          <p className="text-sm text-emerald-800 font-medium">You&apos;ll keep 90% of this amount. 10% goes towards platform maintenance.</p>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-emerald-100">
                          <span className="text-xs font-bold text-emerald-600">You Receive:</span>
                          <span className="font-black text-emerald-700">₹{Math.floor(Number(formData.monthlyRent) * 0.9 || 0).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Security Deposit</label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-gray-400">₹</span>
                        <input
                          type="number"
                          name="securityDeposit"
                          required
                          value={formData.securityDeposit}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl text-2xl font-black text-gray-900 focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all"
                          placeholder="0"
                        />
                      </div>
                      <p className="text-[10px] text-gray-400 px-2 font-medium">Refundable amount held by platform to protect your item.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Media Upload */}
              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-emerald-50 rounded-2xl">
                      <Camera className="text-emerald-600 w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-poppins">Product Images</h2>
                      <p className="text-sm text-gray-400">Upload a clear photo to attract potential renters.</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center pt-4">
                    {!imagePreview ? (
                      <label className="w-full cursor-pointer">
                        <div className="w-full aspect-video md:aspect-[21/9] border-4 border-dashed border-gray-100 bg-gray-50 rounded-[3rem] flex flex-col items-center justify-center gap-4 group hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300">
                          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                            <ImageIcon className="w-8 h-8 text-gray-400 group-hover:text-emerald-500" />
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-gray-900">Click to upload product image</p>
                            <p className="text-xs text-gray-400 font-medium mt-1">PNG, JPG or JPEG (Max 5MB)</p>
                          </div>
                        </div>
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                      </label>
                    ) : (
                      <div className="w-full relative group">
                        <div className="w-full aspect-video md:aspect-[21/9] rounded-[3rem] overflow-hidden shadow-2xl relative">
                          <Image src={imagePreview} alt="Preview" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                        </div>
                        <button 
                          type="button"
                          onClick={() => {setImagePreview(null); setFormData(prev => ({ ...prev, image: null }))}}
                          className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-red-500 hover:bg-red-50 transition-all"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <p className="text-center text-xs text-gray-400 mt-4 font-bold uppercase tracking-wider">Tap image icon to replace</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </form>

            {/* Sticky Actions Footer */}
            <div className="border-t border-gray-100 p-8 md:px-14 bg-gray-50/50 flex justify-between items-center">
              <button
                type="button"
                onClick={prevStep}
                className={`flex items-center gap-2 text-gray-600 font-bold transition-all px-4 py-2 rounded-xl hover:bg-gray-100 ${step === 1 ? 'opacity-0 invisible' : ''}`}
              >
                <ChevronLeft className="w-5 h-5" />
                Previous Step
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!validateStep()}
                  className={`flex items-center gap-2 bg-emerald-600 text-white font-bold px-10 py-4 rounded-2xl shadow-lg transition-all ${
                    validateStep() ? 'hover:bg-emerald-500 hover:-translate-y-0.5 shadow-emerald-200' : 'opacity-50 grayscale cursor-not-allowed'
                  }`}
                >
                  Continue to {step === 1 ? 'Specs' : step === 2 ? 'Pricing' : 'Media'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={!validateStep() || isSubmitting}
                  className={`flex items-center gap-3 bg-gray-900 text-white font-black px-12 py-5 rounded-2xl shadow-xl transition-all ${
                    validateStep() && !isSubmitting ? 'hover:bg-emerald-600 hover:-translate-y-1 shadow-gray-200' : 'opacity-50 grayscale cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                      Creating Listing...
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      List My Item Now
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
          
          {/* Trust Footer */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 px-10">
            <div className="flex items-center gap-4 text-gray-400">
               <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100">🛡️</div>
               <p className="text-[10px] font-black uppercase tracking-widest">End-to-End Insurance Covered</p>
            </div>
            <div className="flex items-center gap-4 text-gray-400">
               <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100">🔒</div>
               <p className="text-[10px] font-black uppercase tracking-widest">Secure Payments via RentoPay</p>
            </div>
            <div className="flex items-center gap-4 text-gray-400">
               <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100">🚚</div>
               <p className="text-[10px] font-black uppercase tracking-widest">Free Pickup on First Listing</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ListItemPage;
