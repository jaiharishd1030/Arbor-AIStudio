
import React from 'react';
import { Filter, MapPin } from 'lucide-react';
import { MOCK_MARKETPLACE } from '../data/mockData';

export default function MarketplaceScreen() {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-green-800">Marketplace</h2>
        <button className="bg-green-100 p-2 rounded-lg">
          <Filter className="text-green-600" size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {MOCK_MARKETPLACE.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-6 text-center">
              <span className="text-5xl">{item.image}</span>
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-gray-800 text-sm mb-1 truncate">{item.name}</h3>
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                <MapPin size={12} />
                <span>{item.distance}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 truncate">{item.seller}</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${item.type === 'Swap' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                  {item.type === 'Swap' ? '🔁 Swap' : item.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
