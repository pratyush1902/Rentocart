'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Shared Interfaces
export interface BookingData {
  productId: string;
  productName: string;
  duration: number;
  monthlyPrice: number;
  totalDeposit: number;
  timestamp: string;
}

export interface OrderData {
  orderId: string;
  productName: string;
  userName: string;
  deliveryDate: string;
  status: string;
}

interface BookingContextType {
  activeBooking: BookingData | null;
  latestOrder: OrderData | null;
  setActiveBooking: (booking: BookingData | null) => void;
  setLatestOrder: (order: OrderData | null) => void;
  clearBookingData: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeBooking, setActiveBookingState] = useState<BookingData | null>(null);
  const [latestOrder, setLatestOrderState] = useState<OrderData | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Parse Initial State
  useEffect(() => {
    try {
      const storedBookings = localStorage.getItem('rentokart_bookings');
      if (storedBookings) {
        const parsedBookings: BookingData[] = JSON.parse(storedBookings);
        if (parsedBookings.length > 0) {
          setActiveBookingState(parsedBookings[parsedBookings.length - 1]);
        }
      }

      const storedOrder = localStorage.getItem('rentokart_latest_order');
      if (storedOrder) {
        setLatestOrderState(JSON.parse(storedOrder));
      }
    } catch (error) {
      console.error('Error loading booking context from localStorage:', error);
    }
    
    // Defer rendering until state is hydrated to prevent mismatch
    setIsInitialized(true);
  }, []);

  const setActiveBooking = (booking: BookingData | null) => {
    setActiveBookingState(booking);
    if (booking) {
      // Eager write
      const existingBookings = JSON.parse(localStorage.getItem('rentokart_bookings') || '[]');
      localStorage.setItem('rentokart_bookings', JSON.stringify([...existingBookings, booking]));
    } else {
      localStorage.removeItem('rentokart_bookings');
    }
  };

  const setLatestOrder = (order: OrderData | null) => {
    setLatestOrderState(order);
    if (order) {
      localStorage.setItem('rentokart_latest_order', JSON.stringify(order));
    } else {
      localStorage.removeItem('rentokart_latest_order');
    }
  };

  const clearBookingData = () => {
    setActiveBookingState(null);
    setLatestOrderState(null);
    localStorage.removeItem('rentokart_bookings');
    localStorage.removeItem('rentokart_latest_order');
  };

  if (!isInitialized) return null; // Avoid Hydration Mismatch

  return (
    <BookingContext.Provider
      value={{
        activeBooking,
        latestOrder,
        setActiveBooking,
        setLatestOrder,
        clearBookingData,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
