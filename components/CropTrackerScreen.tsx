
import React, { useState } from 'react';
import { Plus, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CropTrackerScreenProps {
  onBack: () => void;
}

const CropTrackerScreen: React.FC<CropTrackerScreenProps> = ({ onBack }) => {
  const { activeCrops } = useApp();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-4">
      <button onClick={onBack} className="mb-4 text-green-600 font-medium">← Back to Dashboard</button>
      
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-green-800">My Crops</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white p-2 rounded-full shadow-lg"
        >
          <Plus size={24} />
        </button>
      </div>

      <div className="space-y-3">
        {activeCrops.map(crop => (
          <div key={crop.id} className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-5xl">{crop.image}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{crop.name}</h3>
                <div className="text-xs text-gray-500">{crop.stage}</div>
              </div>
            </div>
            
            <div className="mb-2">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Progress</span>
                <span>{crop.progress}%</span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${crop.progress}%` }} />
              </div>
            </div>

            <div className="bg-amber-50 p-2 rounded-lg flex items-center gap-2">
              <Sun className="text-amber-600" size={16} />
              <span className="text-xs text-amber-800 font-medium">{crop.nextAction}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold text-green-800 mb-4">Add New Crop</h3>
            <p className="text-sm text-gray-600 mb-4">Feature coming soon!</p>
            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-green-600 text-white py-3 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CropTrackerScreen;
