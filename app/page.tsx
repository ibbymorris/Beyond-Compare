import React from 'react';
import ComparisonWidget from '@/components/comparison-widget';

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Utility / Announcement Bar */}
      <div className="w-full bg-gray-900 text-white text-xs py-2 text-center tracking-wider uppercase font-medium">
        Free Shipping on all orders over $50
      </div>

      {/* Faux Header */}
      <header className="w-full bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter">LOOM & CO</div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-800">
            <a href="#" className="hover:text-gray-500">Women</a>
            <a href="#" className="hover:text-gray-500">Men</a>
            <a href="#" className="hover:text-gray-500">Home</a>
            <a href="#" className="hover:text-gray-500">About</a>
          </nav>
          <div className="flex space-x-4 text-sm font-medium">
            <button className="hover:text-gray-500">Search</button>
            <button className="hover:text-gray-500">Cart (0)</button>
          </div>
        </div>
      </header>

      {/* Main Content Area mimicking a Product Page */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 flex flex-col items-center">
        
        {/* Intro context */}
        <div className="w-full max-w-3xl text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-medium tracking-tight text-gray-900 mb-6">
            The Everywhere Sneaker
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Experience uncompromised quality without the traditional retail markup. 
            We build premium essentials matching the world&apos;s top luxury brands, straight to you.
          </p>
        </div>

        {/* The Requested Widget */}
        <div className="w-full rounded-xl shadow-sm border border-gray-100 overflow-hidden bg-white">
          <ComparisonWidget />
        </div>

      </main>

      {/* Faux Footer */}
      <footer className="w-full bg-white border-t border-gray-200 mt-auto py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-400">
           &copy; 2026 Loom & Co. All rights reserved. 
        </div>
      </footer>
    </div>
  );
}
