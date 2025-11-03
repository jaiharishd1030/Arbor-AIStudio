
import React from 'react';
import { Leaf, Sun, TrendingUp, BookOpen, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface DashboardScreenProps {
  onNavigate: (screen: 'grow-guide' | 'crop-tracker' | 'disease-detection') => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onNavigate }) => {
  const { activeCrops, userName } = useApp();

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-green-800">Welcome Back, {userName}! 🌿</h1>
          <p className="text-green-600 text-sm">Member</p>
        </div>
        <div className="bg-green-100 p-3 rounded-full">
          <Leaf className="text-green-600" size={24} />
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 rounded-2xl text-white shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm opacity-90">Eco-Score</span>
          <TrendingUp size={20} />
        </div>
        <div className="text-4xl font-bold">82 🌎</div>
        <div className="text-xs opacity-90 mt-1">Keep up the great work!</div>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-md">
        <h3 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
          <Leaf size={18} className="text-green-600" />
          Active Crops
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {activeCrops.map(crop => (
            <div key={crop.id} className="text-center">
              <div className="text-4xl mb-1">{crop.image}</div>
              <div className="text-xs text-gray-600">{crop.name}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => onNavigate('crop-tracker')}
          className="w-full mt-4 bg-green-50 text-green-700 py-2 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors"
        >
          View All Crops
        </button>
      </div>

      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
        <div className="flex gap-3">
          <Sun className="text-amber-500 flex-shrink-0" size={24} />
          <div>
            <div className="font-medium text-amber-900 text-sm">Today's Tip</div>
            <div className="text-xs text-amber-700 mt-1">
              Don't overwater during cloudy days! Your plants need less water when there's limited sunlight.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onNavigate('grow-guide')}
          className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
        >
          <BookOpen className="text-green-600 mb-2" size={28} />
          <div className="text-sm font-semibold text-gray-800">Grow Guide</div>
        </button>
        <button
          onClick={() => onNavigate('disease-detection')}
          className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
        >
          <Camera className="text-green-600 mb-2" size={28} />
          <div className="text-sm font-semibold text-gray-800">Scan Plant</div>
        </button>
      </div>
    </div>
  );
}

export default DashboardScreen;
