'use client';

import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data Models ---

type FeatureRenderType = 'text' | 'primary-dot' | 'secondary-dot' | 'cross';

interface FeatureValue {
  type: FeatureRenderType;
  value?: string;
}

interface FeatureRow {
  label: string;
  values: FeatureValue[];
}

interface SpecItem {
  label: string;
  value: string;
}

// --- Mock Data ---

const BRANDS = ['OUR BRAND', '& OTHERS...', 'BRAND B', 'BRAND C'];

const COMPARISON_DATA: FeatureRow[] = [
  {
    label: 'PRICE',
    values: [
      { type: 'text', value: '$82.00' },
      { type: 'text', value: '$199.00' },
      { type: 'text', value: '$245.00' },
      { type: 'text', value: '$495.00' },
    ],
  },
  {
    label: 'SAVINGS (%)',
    values: [
      { type: 'primary-dot' },
      { type: 'text', value: '59%' },
      { type: 'text', value: '67%' },
      { type: 'text', value: '83%' },
    ],
  },
  {
    label: 'RECYCLED POLYESTER',
    values: [
      { type: 'primary-dot' },
      { type: 'cross' },
      { type: 'secondary-dot' },
      { type: 'cross' },
    ],
  },
  {
    label: 'WATER REPELLENT',
    values: [
      { type: 'primary-dot' },
      { type: 'cross' },
      { type: 'cross' },
      { type: 'cross' },
    ],
  },
  {
    label: 'ORTHOLITE INSOLE',
    values: [
      { type: 'primary-dot' },
      { type: 'cross' },
      { type: 'secondary-dot' },
      { type: 'cross' },
    ],
  },
  {
    label: 'FREE SHIPPING',
    values: [
      { type: 'primary-dot' },
      { type: 'secondary-dot' },
      { type: 'secondary-dot' },
      { type: 'secondary-dot' },
    ],
  },
  {
    label: 'FREE RETURNS',
    values: [
      { type: 'text', value: '365 days' },
      { type: 'text', value: '14 days' },
      { type: 'text', value: '30 days' },
      { type: 'text', value: '30 days' },
    ],
  },
];

const SPECIFICATION_DATA: SpecItem[] = [
  { label: 'Materials', value: '100% Post-consumer Recycled Polyester exterior; Ortholite® sustainable insole foam.' },
  { label: 'Water Resistance', value: 'Treated with an eco-friendly DWR (Durable Water Repellent) finish.' },
  { label: 'Care', value: 'Machine wash cold on gentle cycle. Air dry flat. Do not bleach.' },
  { label: 'Fit', value: 'True to size. If between sizes, size up for a comfortable fit with thicker socks.' },
  { label: 'Origin', value: 'Responsibly manufactured in Guimarães, Portugal under fair trade conditions.' },
  { label: 'Weight', value: 'Lightweight design coming in at only 8.5 oz per shoe (Size 9).' }
];

// --- Subcomponents ---

const RenderFeatureValue = ({ item }: { item: FeatureValue }) => {
  switch (item.type) {
    case 'text':
      return <span className="text-[15px] font-normal text-gray-800">{item.value}</span>;
    case 'primary-dot':
      return <div className="w-[14px] h-[14px] rounded-full bg-[#f2a585] mx-auto shadow-sm" />;
    case 'secondary-dot':
      return <div className="w-[14px] h-[14px] rounded-full bg-[#d6d6d6] mx-auto" />;
    case 'cross':
      return <X className="w-5 h-5 text-gray-800 mx-auto stroke-[1.5]" />;
    default:
      return null;
  }
};

export default function ComparisonWidget() {
  const [activeTab, setActiveTab] = useState<'benefits' | 'specs'>('benefits');

  return (
    <div className="w-full max-w-[850px] mx-auto font-sans bg-white p-4 sm:p-8">
      
      {/* Toggles */}
      <div className="flex justify-center space-x-12 mb-10 border-b border-gray-100">
        <button
          onClick={() => setActiveTab('benefits')}
          className={`pb-4 text-sm font-semibold tracking-wider uppercase transition-colors relative ${
            activeTab === 'benefits' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Key Benefits
          {activeTab === 'benefits' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute bottom-0 left-0 w-full h-[2px] bg-gray-900"
              initial={false}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab('specs')}
          className={`pb-4 text-sm font-semibold tracking-wider uppercase transition-colors relative ${
            activeTab === 'specs' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Item Specifications
          {activeTab === 'specs' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute bottom-0 left-0 w-full h-[2px] bg-gray-900"
              initial={false}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
        </button>
      </div>

      <div className="relative min-h-[500px]">
        <AnimatePresence mode="wait">
          
          {/* COMPARISON TAB */}
          {activeTab === 'benefits' && (
            <motion.div
              key="benefits"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <div className="flex items-center gap-2 mb-8 ml-2">
                <h2 className="text-[13px] font-semibold tracking-[0.12em] text-gray-900 uppercase">
                  Beyond Compare
                </h2>
                <Info className="w-4 h-4 text-gray-400 stroke-[1.5]" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] border-collapse">
                  <thead>
                    <tr>
                      <th className="w-[28%] p-0 align-bottom">
                         {/* Empty top-left cell */}
                      </th>
                      {BRANDS.map((brand, index) => (
                        <th
                          key={index}
                          className={`w-[18%] pb-6 pt-4 text-center align-bottom ${
                            index === 0 ? 'bg-[#f7f7f7]' : ''
                          }`}
                        >
                          <span className={`text-[12px] font-medium tracking-[0.08em] uppercase ${index === 0 ? 'text-gray-900' : 'text-gray-600'}`}>
                            {brand}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_DATA.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-[#ececec]">
                        <td className="py-6 pr-4 align-middle">
                          <span className="text-[11px] font-semibold tracking-[0.08em] text-gray-900 uppercase ml-2">
                            {row.label}
                          </span>
                        </td>
                        {row.values.map((val, valIndex) => (
                          <td
                            key={valIndex}
                            className={`py-6 px-2 text-center align-middle ${
                              valIndex === 0 ? 'bg-[#f7f7f7]' : ''
                            }`}
                          >
                            <RenderFeatureValue item={val} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* SPECIFICATIONS TAB */}
          {activeTab === 'specs' && (
            <motion.div
              key="specs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl mx-auto"
            >
               <h2 className="text-xl font-medium tracking-tight text-gray-900 mb-8 border-b border-gray-100 pb-4">
                  Product Specifications
               </h2>
               <dl className="space-y-6">
                 {SPECIFICATION_DATA.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                       <dt className="text-sm font-semibold tracking-wide uppercase text-gray-900">
                          {spec.label}
                       </dt>
                       <dd className="text-[15px] leading-relaxed text-gray-600 sm:col-span-2">
                          {spec.value}
                       </dd>
                    </div>
                 ))}
               </dl>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
