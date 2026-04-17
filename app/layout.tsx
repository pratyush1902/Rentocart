import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Container from "@/components/Container";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RentoKart | Rent Smarter",
  description: "Your one-stop destination for renting everything you need.",
};

import { BookingProvider } from "@/context/BookingContext";

import { Toaster } from 'react-hot-toast';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="font-roboto min-h-full flex flex-col bg-gray-50 text-gray-900">
        <BookingProvider>
          <Navbar />
          <main className="flex-grow py-8">
            <Container>{children}</Container>
          </main>
          <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} RentoKart. All rights reserved.
          </footer>
          <Toaster position="bottom-right" reverseOrder={false} />
        </BookingProvider>
      </body>
    </html>
  );
}
